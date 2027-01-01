/* Quest Lab Online — Firebase 공통 도우미 (학생 앱 · 선생님 검토 화면이 함께 써요) */
(function () {
  const CFG = window.QL_FIREBASE;
  const Q = new URLSearchParams(location.search);
  const EMU = Q.get('emu') === '1' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const QL = window.QL = { on: false, emu: EMU };
  /* 반 이름 → 과정. 새 과정을 열 때 여기에 한 줄 더해요 */
  QL.bookOf = cls => /(^|[^a-z])(SP|Sprout)\s*-?\s*1(?!\d)/i.test(String(cls || '')) ? 'SP1-2' : 'SD1-2';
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
    return fs.collection('subs').add(doc);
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
