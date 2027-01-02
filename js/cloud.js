/* Quest Lab Online — Firebase 공통 도우미 (학생 앱 · 선생님 검토 화면이 함께 써요) */
(function () {
  const CFG = window.QL_FIREBASE;
  const Q = new URLSearchParams(location.search);
  const EMU = Q.get('emu') === '1' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const QL = window.QL = { on: false, emu: EMU };
  /* 반 이름 → 과정(SD1, SD2, SP1~SP3). 모르는 이름은 SD1 */
  QL.levelOf = cls => { const m = /(?:^|[^a-z])(SD|Seed|SP|Sprout)\s*-?\s*([1-3])(?!\d)/i.exec(String(cls || '')); return m ? (/^s(d|e)/i.test(m[1]) ? 'SD' : 'SP') + m[2] : 'SD1' };
  /* 반 이름과 날짜 → 지금 배우는 권(예: SD1-3). 수업일을 모르는 반은 2권 */
  QL.booksOf = (cls, now) => { const r = window.DSSched && DSSched.books(cls, now), lv = QL.levelOf(cls); return { now: `${lv}-${r ? r.now : 2}`, open: (r ? r.open : [1, 2, 3]).map(b => `${lv}-${b}`) } };
  QL.bookOf = (cls, now) => QL.booksOf(cls, now).now;
  /* 검토한 제출물이 받는 몫(0~1): 승인하지 않으면 0, 쓰기는 채점 점수만큼, 점수 없이 승인하면(녹음 포함) 1. 학생 화면과 선생님 화면이 함께 써요 */
  QL.part = s => { const r = (s && s.review) || {}; return !r.ok ? 0 : s.kind === 'writing' && typeof r.score === 'number' ? Math.max(0, Math.min(1, r.score / 100)) : 1 };
  /* ?demo=1 이면 Firebase 없이 시험 모드 (이 기기에만 저장) */
  if (Q.get('demo') === '1' || !window.firebase || (!CFG && !EMU)) return;

  const cfg = (!EMU && CFG) || { apiKey: 'demo-key', authDomain: 'localhost', projectId: 'demo-questlab', storageBucket: 'demo-questlab.appspot.com', appId: 'demo' };
  const app = firebase.initializeApp(cfg);
  const auth = app.auth(), fs = app.firestore(), st = app.storage();
  if (EMU) {
    auth.useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
    fs.useEmulator('127.0.0.1', 8080);
    st.useEmulator('127.0.0.1', 9199);
  }
  Object.assign(QL, { on: true, app, auth, fs, st, FV: firebase.firestore.FieldValue });

  /* 학생 ID → 로그인용 이메일 (실제로 메일이 가지 않는 주소) */
  const encSid = sid => String(sid).trim().toLowerCase().replace(/[^a-z0-9._-]/g, c => '_' + c.codePointAt(0).toString(16));
  QL.sidEmail = (sid, v) => `${encSid(sid)}${v > 1 ? '.v' + v : ''}@students.questlab.invalid`;
  QL.cleanSid = sid => String(sid || '').trim();
  QL.newPin = () => String(Math.floor(100000 + Math.random() * 900000));

  /* 학생 로그인: 학생 ID + 6자리 비밀번호 */
  QL.studentLogin = async (sid, pin) => {
    sid = QL.cleanSid(sid);
    let v = 1;
    try { const d = await fs.doc('logins/' + sid).get(); if (d.exists) v = +d.data().v || 1; } catch (e) { }
    await auth.signInWithEmailAndPassword(QL.sidEmail(sid, v), String(pin).trim());
    return QL.member();
  };
  QL.member = async () => {
    const u = auth.currentUser; if (!u) return null;
    const d = await fs.doc('members/' + u.uid).get();
    return d.exists ? { uid: u.uid, ...d.data() } : null;
  };

  /* 레슨 내용(교재 지문 포함): 로그인한 학생과 선생님만 읽어요. 중첩 배열을 못 넣어서 JSON 글자로 저장해요 */
  QL.getContent = async id => { const d = await fs.doc('content/' + id).get(); return d.exists ? JSON.parse(d.data().json) : null };
  QL.putContent = async c => fs.doc('content/' + c.id).set({ title: c.title || c.id, v: c.v || '', n: c.lessons.length, json: JSON.stringify(c), at: Date.now(), by: auth.currentUser?.email || '' });

  /* 레슨 음성 (미리 만든 mp3 묶음). content/voice_{과정}_L{레슨} = 목록, …_{버전}_{번호} = 소리 조각(문서 1MB 제한).
     content 규칙을 그대로 써요: 로그인한 학생과 선생님만 읽고, 관리자만 올려요 */
  const vdoc = id => fs.doc('content/voice_' + id);
  const VC = 'ql-voice';
  /* 글과 다르게 읽은 음성(should join을 You should join으로 읽는 등)은 빼고 기기 음성으로 읽어요. 묶음 버전별로 적어서, 새로 만든 묶음을 올리면 저절로 안 쓰여요 */
  const MISREAD = {}, SJ = 'should join', ND = 'need you to dance', SM = 'am saving up for a smartphone', SI = 'show many items', BT = 'better', NR = 'need the right lights';
  for (const [vs, ks] of [['6bb9f014 fa737615', [SJ]], ['f31b1a69 4fac67c5', [SJ, ND]], ['c5f65d88 fb1136ca', [SM]], ['d481ac26 4de97543', [SM, SI, BT]], ['5a0508ac 66c3f5dd', [SI, BT]], ['70ee5256 ada3d3c5 335cf66e eb86725c', [NR]]]) for (const v of vs.split(' ')) MISREAD[v] = ks;
  QL.getVoice = async id => {
    const d = await vdoc(id).get(); if (!d.exists) return null;
    const { v, n, idx } = d.data(), url = `${location.origin}/__voice/${encodeURIComponent(id)}?v=${encodeURIComponent(v)}`;
    let c = null, b = null;
    try { c = await caches.open(VC); const r = await c.match(url); if (r) b = await r.blob(); } catch (e) { }
    if (!b) {
      const P = await Promise.all([...Array(n).keys()].map(i => vdoc(`${id}_${v}_${i}`).get()));
      if (P.some(x => !x.exists)) return null;
      b = new Blob(P.map(x => x.data().b.toUint8Array()));
      try { for (const k of await c.keys()) if (k.url.split('?')[0] === url.split('?')[0]) await c.delete(k); await c.put(url, new Response(b)); } catch (e) { }
    }
    const out = {};
    for (const [k, [o, l, marks]] of Object.entries(JSON.parse(idx))) { if (MISREAD[v]?.includes(k)) continue; const src = URL.createObjectURL(b.slice(o, o + l, 'audio/mpeg')); out[k] = marks ? { src, marks } : src; }
    return out;
  };
  /* 올린 음성 목록 (선생님) → {과정: [[레슨, 올린 때], …]}. clips가 있는 문서만 골라서 무거운 소리 조각은 읽지 않아요 */
  QL.listVoice = async () => {
    const q = await fs.collection('content').where('clips', '>', 0).get(), out = {};
    for (const d of q.docs) { const m = /^voice_(.+)_L(\d+)$/.exec(d.id); if (m) (out[m[1]] ||= []).push([+m[2], d.data().at]) }
    for (const k in out) out[k].sort((a, b) => a[0] - b[0]);
    return out;
  };
  /* 음성 파일 올리기 (관리자): 조각을 모두 올린 다음 목록을 바꿔서, 올리는 중에도 쓰던 음성이 끊기지 않아요.
     이미 같은 음성이 있는 레슨은 올린 때만 새로 적어요. 한 번에 올린 레슨은 올린 때가 모두 같아요 */
  QL.putVoice = async (p, step) => {
    const L = Object.entries(p.lessons), SZ = 900000, at = Date.now(); let done = 0;
    for (const [n, x] of L) {
      const id = `${p.id}_L${n}`, old = await vdoc(id).get(), o = old.exists ? old.data() : null;
      if (!o || o.v !== x.v) {
        const raw = atob(x.b64), u = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) u[i] = raw.charCodeAt(i);
        const k = Math.ceil(u.length / SZ);
        for (let i = 0; i < k; i++) await vdoc(`${id}_${x.v}_${i}`).set({ b: firebase.firestore.Blob.fromUint8Array(u.slice(i * SZ, (i + 1) * SZ)) });
        await vdoc(id).set({ v: x.v, n: k, idx: JSON.stringify(x.idx), size: u.length, clips: Object.keys(x.idx).length, at, by: auth.currentUser?.email || '' });
        if (o) for (let i = 0; i < o.n; i++) await vdoc(`${id}_${o.v}_${i}`).delete().catch(() => { });
      } else await vdoc(id).update({ at, by: auth.currentUser?.email || '' });
      step && step(++done, L.length);
    }
  };

  /* 녹음 올리기 → 경로. ai: 보호자가 AI 채점에 동의한 학생의 녹음이면 표시를 붙여요(채점 계정은 이 표시가 있는 것만 들어요) */
  QL.uploadAudio = async (blob, act, lesson, ai) => {
    const u = auth.currentUser; if (!u) throw new Error('로그인이 필요해요');
    const type = (blob.type || 'audio/webm').split(';')[0];
    const ext = /mp4|m4a|aac/.test(type) ? 'm4a' : /mpeg|mp3/.test(type) ? 'mp3' : /ogg/.test(type) ? 'ogg' : /wav/.test(type) ? 'wav' : 'webm';
    const path = `rec/${u.uid}/L${lesson}-${act}-${Date.now()}.${ext}`;
    await st.ref(path).put(blob, { contentType: /^audio\//.test(type) ? type : 'audio/webm', ...(ai ? { customMetadata: { ai: '1' } } : {}) });
    return { path, type, size: blob.size };
  };

  /* 제출물 저장 */
  QL.submit = async (m, data) => {
    const u = auth.currentUser; if (!u || !m) throw new Error('로그인이 필요해요');
    const doc = { uid: u.uid, sid: m.sid, name: m.name || '', eng: m.eng || '', cls: m.cls || '', book: window.QL_BOOK || '', ...data, at: firebase.firestore.FieldValue.serverTimestamp() };
    for (const k of Object.keys(doc)) if (doc[k] === undefined) delete doc[k];
    const ref = fs.collection('subs').doc(), b = fs.batch();
    b.set(ref, doc); b.set(fs.doc('marks/' + ref.id), QL.mark(doc));
    try { await b.commit() } catch (e) { if (e.code !== 'permission-denied') throw e; await ref.set(doc) } // 새 규칙을 게시하기 전에는 제출물만 저장
    return ref;
  };
  /* 포인트용 점수표(marks) 한 장: 제출물에서 점수 계산에 쓰는 값만. 글·녹음·이름은 넣지 않아요 */
  QL.mark = (s, r = s.review) => {
    const m = { uid: s.uid, sid: s.sid, book: s.book || '', lesson: s.lesson, act: s.act, kind: s.kind, status: s.status, at: s.at };
    for (const k of ['ok', 'n']) if (s[k] !== undefined) m[k] = s[k];
    if (r) { m.pass = !!r.ok; if (typeof r.score === 'number') m.score = r.score }
    return m;
  };

  /* 선생님: 구글 로그인 */
  QL.staffLogin = () => auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  QL.staffDoc = async () => {
    const u = auth.currentUser; if (!u || !u.email) return null;
    try { const d = await fs.doc('staff/' + u.email.toLowerCase()).get(); return d.exists ? { email: u.email.toLowerCase(), ...d.data() } : null; } catch (e) { return null; }
  };

  /* 선생님: 학생 계정 만들기 (보조 앱으로 만들어서 선생님 로그인은 그대로 둬요) */
  let sec = null;
  QL.createStudentAccount = async (sid, pin, v) => {
    if (!sec) {
      sec = firebase.initializeApp(cfg, 'ql-secondary');
      if (EMU) sec.auth().useEmulator('http://127.0.0.1:9099', { disableWarnings: true });
    }
    const a = sec.auth();
    const cred = await a.createUserWithEmailAndPassword(QL.sidEmail(sid, v), pin);
    const uid = cred.user.uid;
    await a.signOut();
    return uid;
  };
})();
