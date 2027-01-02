/* Quest Lab 선생님 검토 화면 */
{
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600) };
const QL = window.QL || { on: false };
const LESSONS = [1, 2, 3, 4, 5, 6, 7, 8];
const ACT = { A: '단어 퀴즈', V: '단어 따라 읽기', W: '단어 쓰기', K: '듣고 받아쓰기', B: '청크 고르기', C: '지문 듣고 읽기', P: '짝 맞추기 게임', X: '지난 레슨 섞어 풀기', D: '문장 구조 쓰기', M: '청크로 내 문장 쓰기', S: '섀도잉', R: '소리 내어 읽기', N: '청크 패턴으로 문장 만들기', G: '문법', T: '이야기 · 발표 말하기' };
const NEEDS_REVIEW = new Set(['V', 'S', 'R', 'D', 'M', 'N', 'T']);
/* 포인트북 줄 ↔ 활동 (운영시스템 포인트북 탭의 줄 이름과 같아요)
   매일 밤 자동 입력(프로젝트 폴더 온라인학습/포인트입력/points.py)도 같은 표와 계산을 써요. 여기를 바꾸면 그쪽도 같이 바꿔요 */
const GROUPS = [
  ['[Online] i-L Preview', ['A', 'V', 'W', 'K', 'B', 'C']],
  ['[Online] i-L Vclass', ['P', 'X', 'G']],
  ['[Online] i-L Shadow', ['S']],
  ['[Online] i-L SP', ['R']],
  ['[Online] i-L WR', ['D', 'M']],
];
/* Sprout 1: 말하기는 이야기·발표(T)와 읽기(R), 글쓰기는 패턴 문장(N)·문단(D)·형식별 글(M) */
const GROUPS_SP = [
  ['[Online] i-L Preview', ['A', 'V', 'W', 'K', 'B', 'C']],
  ['[Online] i-L Vclass', ['X', 'G']],
  ['[Online] i-L Shadow', ['S']],
  ['[Online] i-L SP', ['T', 'R']],
  ['[Online] i-L WR', ['N', 'D', 'M']],
];
const bookOf = c => QL.bookOf ? QL.bookOf(c) : 'SD1-2';
const groupsOf = c => bookOf(c).startsWith('SP') ? GROUPS_SP : GROUPS;
const GRADES = ['A+', 'A', 'B', 'C', 'F', 'NA'];
const PTS_HINT = { 'A+': 50, A: 30, B: -20, C: -40, F: -50, NA: 0 };

const S = { staff: null, subs: [], students: [], staffList: [], grades: {}, urls: {}, unsub: [] };
const tsMs = t => t?.toMillis ? t.toMillis() : (+t || 0);
const when = t => { const d = new Date(tsMs(t)); return isNaN(d) || !tsMs(t) ? '' : `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` };
const classes = () => [...new Set([...S.students.map(s => s.cls), ...S.subs.map(s => s.cls)].filter(Boolean))].sort();
const fillSel = (el, opts, all) => { const v = el.value; el.innerHTML = (all ? `<option value="">${all}</option>` : '') + opts.map(o => Array.isArray(o) ? o : [o, o]).map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join(''); if ([...el.options].some(o => o.value === v)) el.value = v };

/* ---------- 로그인 · 권한 ---------- */
function gate(html) { $('#gate').hidden = !html; $('#gate').innerHTML = html || ''; $('#nav').hidden = !!html; for (const s of document.querySelectorAll('section')) s.classList.toggle('on', !html && s.id === 'v-' + view()); }
if (!QL.on) gate('<h2>아직 Firebase가 연결되지 않았어요</h2><p class="muted">js/firebase-config.js 에 Firebase 설정을 넣으면 이 화면이 열려요. 설정 방법은 저장소의 SETUP.md를 봐 주세요.</p>');
else {
  QL.auth.onAuthStateChanged(async u => {
    S.unsub.forEach(f => f()); S.unsub = [];
    $('#out').hidden = !u; $('#me').textContent = u ? (u.email || '') : '';
    if (!u) { gate('<h2>선생님 로그인</h2><p class="muted">학원에서 등록한 구글 계정으로 들어와요.</p><button class="pri" id="in">구글 계정으로 로그인</button>'); return }
    if (u.email && /@students\.questlab\.invalid$/.test(u.email)) { gate('<h2>학생 계정이에요</h2><p class="muted">선생님 구글 계정으로 다시 로그인해 주세요.</p>'); return }
    S.staff = await QL.staffDoc();
    if (!S.staff) { gate(`<h2>등록되지 않은 계정이에요</h2><p class="muted">${esc(u.email)} 은 선생님 목록에 없어요. 관리자에게 이 주소를 추가해 달라고 해 주세요.</p>`); return }
    $('#navStaff').hidden = !S.staff.admin;
    gate('');
    start(); renderContent(); renderGrader();
  });
}
document.addEventListener('click', e => { if (e.target.id === 'in') QL.staffLogin().catch(er => toast('로그인하지 못했어요: ' + (er.code || er.message))); if (e.target.id === 'out') QL.auth.signOut() });

function start() {
  const fs = QL.fs;
  S.unsub.push(fs.collection('subs').onSnapshot(q => { S.subs = q.docs.map(d => ({ id: d.id, ...d.data() })); (S.ready ||= {}).subs = 1; healMarks(); render() }, e => toast('제출물을 읽지 못했어요: ' + e.code)));
  S.unsub.push(fs.collection('students').onSnapshot(q => { S.students = q.docs.map(d => ({ id: d.id, ...d.data() })); (S.ready ||= {}).students = 1; healMarks(); render() }));
  S.unsub.push(fs.collection('grades').onSnapshot(q => { S.grades = Object.fromEntries(q.docs.map(d => [d.id, d.data()])); render() }));
  if (S.staff.admin) S.unsub.push(fs.collection('staff').onSnapshot(q => { S.staffList = q.docs.map(d => ({ id: d.id, ...d.data() })); renderStaff() }));
}

/* 포인트용 점수표(marks)와 계정 만든 때가 빠졌거나 다르면 하루 한 번 채워요. 매일 밤 포인트북 자동 입력이 이 값을 읽어요.
   다 맞춘 때를 marks/_sync 에 남겨요. 이 기록이 마감 뒤여야 '안 함' 점수를 넣어요 (빠진 제출물을 안 함으로 보지 않게) */
let healing = false;
async function healMarks() {
  const today = new Date().toDateString(), t0 = Date.now();
  if (healing || !S.ready?.subs || !S.ready?.students || localStorage.getItem('dsMarks') === today) return; healing = true;
  try {
    const [M, G] = await Promise.all(['marks', 'logins'].map(c => QL.fs.collection(c).get())), m = new Map(M.docs.map(d => [d.id, d.data()])), W = [];
    for (const s of S.subs) { const x = m.get(s.id), y = QL.mark(s); if (s.uid && tsMs(s.at) && (!x || ['status', 'pass', 'score'].some(k => x[k] !== y[k]))) W.push(['marks/' + s.id, y]) }
    const g = new Map(G.docs.map(d => [d.id, d.data()]));
    for (const s of S.students) { const x = g.get(s.id); if (s.uid && x && (!x.at || !!x.off !== !!s.blocked)) W.push(['logins/' + s.id, { ...x, at: x.at || s.accFrom || s.accAt || Date.now(), off: !!s.blocked }]) }
    for (let i = 0; i < W.length; i += 400) { const b = QL.fs.batch(); for (const [p, d] of W.slice(i, i + 400)) b.set(QL.fs.doc(p), d); await b.commit() }
    await QL.fs.doc('marks/_sync').set({ at: t0 }); localStorage.setItem('dsMarks', today); healing = false;
  } catch (e) { console.warn('marks', e) } // 새 규칙을 게시하기 전이면 다음에 열 때 다시 해요
}

/* ---------- 화면 전환 ---------- */
const VIEWS = ['review', 'grades', 'students', 'staff'];
const view = () => VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'review';
function route() { for (const a of document.querySelectorAll('nav a')) a.classList.toggle('on', a.getAttribute('href') === '#' + view()); if (!$('#nav').hidden) for (const s of document.querySelectorAll('section')) s.classList.toggle('on', s.id === 'v-' + view()); render() }
addEventListener('hashchange', route);
function render() { if (!S.staff) return; const C = classes(); for (const id of ['#rCls', '#gCls', '#sCls']) fillSel($(id), C, id === '#gCls' ? '' : '전체 반'); if (!$('#gCls').value && C[0]) $('#gCls').value = C[0];
  { const c = $('#gCls').value, n = bookOf(c).split('-').pop(); fillSel($('#gBook'), [1, 2, 3].map(b => [b, b + '권']), `지금 배우는 권 (${n}권)`) }
  fillSel($('#rLes'), LESSONS.map(n => [n, 'L' + n]), '전체 레슨'); fillSel($('#gLes'), LESSONS.map(n => [n, 'L' + n]));
  try { renderReview() } catch (e) { console.warn(e) } try { renderGrades() } catch (e) { console.warn(e) } try { renderStudents() } catch (e) { console.warn(e) } try { renderMsg() } catch (e) { console.warn(e) } }
document.addEventListener('change', e => { if (/^(rCls|rLes|rSt|rKind|gCls|gBook|gLes|sCls)$/.test(e.target.id)) render() });
document.addEventListener('input', e => { if (e.target.id === 'sQ') renderStudents() });

/* ---------- 검토할 제출물 ---------- */
const audioUrl = async p => { if (S.urls[p]) return S.urls[p]; const u = await QL.st.ref(p).getDownloadURL(); S.urls[p] = u; return u };
let drafts = {};
const aiLine = s => `<p class="muted small" style="margin:6px 0">클로드 채점: ${s.ai?.status === 'done' || (s.ai?.status === 'trial' && s.status === 'done') ? `<b>${esc(s.ai.score)}점</b> ${esc(s.ai.note || '')}` : s.ai?.status === 'trial' ? '시험 중이에요. 선생님이 평가를 저장하면 비교 점수가 보여요' : s.ai?.status === 'wait' ? `기다리는 중${window.QL_AI?.when ? ` (${esc(window.QL_AI.when)})` : ''}. 먼저 채점하셔도 돼요` : window.QL_AI ? 'AI 채점 동의가 없어서 선생님이 채점해요' : '연결 전 (선생님이 직접 채점)'}</p>`;
function renderReview() {
  const el = $('#rList'); if (el.contains(document.activeElement) && document.activeElement.tagName !== 'BUTTON') return;
  const c = $('#rCls').value, l = +$('#rLes').value || 0, st = $('#rSt').value, k = $('#rKind').value;
  const L = S.subs.filter(s => (k === 'quiz' ? s.kind === 'quiz' : (s.kind === 'audio' || s.kind === 'writing')) && (!c || s.cls === c) && (!l || s.lesson === l) && (k === 'quiz' || !st || (st === 'new' ? s.status !== 'done' : st === 'ai' ? s.ai?.status === 'done' : s.status === 'done')) && (!k || s.kind === k)).sort((a, b) => tsMs(a.at) - tsMs(b.at));
  /* 녹음 자동채점 시험: 선생님 평가와 자동 점수 비교 (읽기 70점, 말하기 60점부터 통과) */
  const T = S.subs.filter(s => s.ai?.status === 'trial' && s.status === 'done'), pass = s => s.ai.score >= (s.ai.cut || 70), N = (a, b) => T.filter(s => !!s.review?.ok === a && pass(s) === b).length;
  $('#rCount').textContent = `${L.length}건` + (T.length ? ` · 자동채점 비교 ${T.length}건: 선생님과 같음 ${N(true, true) + N(false, false)}, 선생님은 승인인데 자동은 다시 ${N(true, false)}, 선생님은 다시인데 자동은 통과 ${N(false, true)}` : '');
  el.innerHTML = L.length ? L.map(card).join('') : '<p class="muted">조건에 맞는 제출물이 없어요.</p>';
  for (const a of el.querySelectorAll('audio[data-p]')) audioUrl(a.dataset.p).then(u => { a.src = u }, () => { a.replaceWith(Object.assign(document.createElement('p'), { className: 'no small', textContent: '녹음을 불러오지 못했어요' })) });
}
function card(s) {
  const r = s.review || {}, d = drafts[s.id] || {};
  const ok = d.ok ?? r.ok;
  if (s.kind === 'quiz') return `<div class="card"><h3 style="margin:0 0 4px;font-size:17px">${esc(s.name)} <span class="muted" style="font-weight:400">${esc(s.eng || '')}</span></h3><div class="muted small">${esc(s.cls)} · ${esc(String(s.book || 'SD1-2').split('-').pop())}권 L${esc(s.lesson)} · ${esc(s.actName || ACT[s.act] || s.act)} · ${esc(when(s.at))}${s.first ? '' : ' · 다시 풀기'}</div><p style="margin:6px 0 0"><b>${esc(s.ok)} / ${esc(s.n)}</b> 정답</p></div>`;
  let h = `<div class="card sub" data-id="${esc(s.id)}"><h3>${esc(s.name)} <span class="muted" style="font-weight:400">${esc(s.eng || '')}</span></h3>
  <div class="muted small">${esc(s.cls)} · ${esc(String(s.book || 'SD1-2').split('-').pop())}권 L${esc(s.lesson)} · ${esc(s.actName || ACT[s.act] || s.act)} · ${esc(when(s.at))} ${s.status === 'done' ? `<span class="chip ${r.ok ? 'c-ok' : 'c-no'}">${r.ok ? '승인' : '다시'}</span>` : '<span class="chip c-warn">검토 대기</span>'}</div>`;
  if (s.kind === 'audio') {
    h += `<audio controls preload="none" data-p="${esc(s.audio?.path || '')}"></audio><div class="muted small">녹음 ${esc(s.sec || '?')}초${s.words ? ` · 지문 ${esc(s.words)}단어` : ''}${s.wcpm ? ` · 학생이 잰 속도 ${esc(s.wcpm)} WCPM` : ''}</div>`;
    if (s.act === 'T') h += (s.texts || []).map(t => `<details class="txt"><summary class="small" style="cursor:pointer">${esc(t.tag || '')}: ${esc(t.q)}</summary><div style="white-space:pre-wrap">${esc(t.a)}</div></details>`).join('') + '<p class="muted small" style="margin:6px 0">볼 점: 장면마다 내용이 있는지 · 연결어로 이어 말하는지 · 목소리와 발음 · 나만의 결말이나 예</p>';
    if (s.act === 'R') {
      const err = d.err ?? r.err ?? '', w = d.wcpm ?? r.wcpm ?? s.wcpm ?? '';
      h += `<div class="grid2" style="margin-top:8px"><label class="small">틀리게 읽은 단어 수<input type="number" min="0" data-f="err" value="${esc(err)}"></label><label class="small">최종 WCPM<input type="number" min="0" data-f="wcpm" value="${esc(w)}"></label></div>`;
    }
    if (window.QL_AI?.rec || (s.ai && s.ai.status !== 'off')) h += aiLine(s);
  } else {
    h += (s.texts || []).map(t => `<div class="txt">${t.q ? `<div class="muted small">${esc(t.tag || (t.free ? '써 볼 말' : '청크'))}: ${esc(t.q)}${t.auto != null ? ` · 형식 ${t.auto ? '<span class="ok">통과</span>' : '<span class="no">확인 필요</span>'}` : ''}</div>` : ''}<div style="white-space:pre-wrap">${esc(t.a)}</div></div>`).join('') || '<p class="muted">글이 없어요</p>';
    if (s.act === 'M' && (s.book || bookOf(s.cls)).startsWith('SP')) h += `<p class="muted small" style="margin:6px 0">볼 점: 형식에 맞는지 · 연결어로 문장이 이어지는지 · 이유나 예가 있는지 · 문법</p>`;
    h += aiLine(s);
  }
  if (s.kind === 'writing') h += `<label class="small">점수 (100점 만점, 비우면 승인할 때 만점)<input type="number" min="0" max="100" step="1" data-f="score" value="${esc(d.score ?? r.score ?? '')}"></label>`;
  h += `<textarea data-f="fb" placeholder="학생에게 보이는 한마디 (선택)">${esc(d.fb ?? r.fb ?? '')}</textarea>
  <div class="row" style="margin:8px 0 0"><button class="sm${ok === true ? ' pri' : ''}" data-ok="1">승인</button><button class="sm${ok === false ? ' pri' : ''}" data-ok="0">다시 해 오기</button><button class="pri" data-save>저장</button>${r.by ? `<span class="muted small">${esc(r.by)} · ${esc(when(r.at))}</span>` : ''}</div></div>`;
  return h;
}
document.addEventListener('input', e => { const c = e.target.closest?.('.sub'); const f = e.target.dataset?.f; if (!c || !f) return; const d = drafts[c.dataset.id] ||= {}; d[f] = e.target.value;
  if (f === 'err') { const s = S.subs.find(x => x.id === c.dataset.id); const n = +e.target.value || 0; if (s?.words && s.wcpm) { const min = s.words / s.wcpm; d.wcpm = String(Math.max(0, Math.round((s.words - n) / min))); c.querySelector('[data-f=wcpm]').value = d.wcpm } } });
document.addEventListener('click', async e => {
  const c = e.target.closest?.('.sub'); if (!c) return; const id = c.dataset.id, d = drafts[id] ||= {};
  if (e.target.dataset.ok != null) { d.ok = e.target.dataset.ok === '1'; for (const b of c.querySelectorAll('[data-ok]')) b.classList.toggle('pri', b === e.target); return }
  if (e.target.dataset.save == null) return;
  const s = S.subs.find(x => x.id === id); const r = s.review || {}; const ok = d.ok ?? r.ok;
  if (ok == null) { toast('승인 또는 다시 해 오기를 먼저 골라 주세요'); return }
  const review = { ok, fb: String(d.fb ?? r.fb ?? '').trim().slice(0, 500), by: S.staff.name || S.staff.email, at: Date.now() };
  if (s.act === 'R') { const w = d.wcpm ?? r.wcpm ?? s.wcpm; if (w !== '' && w != null) review.wcpm = +w; const er = d.err ?? r.err; if (er !== '' && er != null) review.err = +er }
  if (s.kind === 'writing') { const v = String(d.score ?? r.score ?? '').trim(); if (v !== '') { if (!/^\d+$/.test(v) || +v > 100) { toast('점수는 0부터 100까지 숫자로 넣어 주세요'); return } review.score = +v } }
  e.target.disabled = true; document.activeElement?.blur?.();
  try { await saveReview(s, review); delete drafts[id]; toast('저장했어요') } catch (er) { toast('저장하지 못했어요: ' + er.code); e.target.disabled = false }
});

async function saveReview(s, review) {
  const u = { review, status: 'done' }, b = QL.fs.batch();
  b.update(QL.fs.doc('subs/' + s.id), u); b.set(QL.fs.doc('marks/' + s.id), QL.mark({ ...s, ...u }));
  try { await b.commit() } catch (e) { if (e.code !== 'permission-denied') throw e; await QL.fs.doc('subs/' + s.id).update(u) } // 새 규칙을 게시하기 전
}

/* ---------- 레슨 성적 ---------- */
/* 성적을 볼 권: 고르지 않으면 그 반이 지금 배우는 권 */
const gBook = c => { const b = $('#gBook').value, lv = QL.levelOf ? QL.levelOf(c) : 'SD1'; return b ? `${lv}-${b}` : bookOf(c) };
const gKey = (c, l) => (c + (gBook(c) === 'SD1-2' ? '' : '_' + gBook(c)) + '_L' + l).replace(/[\/\s]+/g, '_');
/* 퀴즈는 처음 푼 결과만, 녹음·쓰기는 마지막 제출을 봐요 */
function latest(sid, les, act, book) { const L = S.subs.filter(s => (s.book || 'SD1-2') === book && s.sid === sid && s.lesson === les && s.act === act).sort((a, b) => tsMs(b.at) - tsMs(a.at)); return NEEDS_REVIEW.has(act) ? L[0] : L[L.length - 1] }
function autoGrade(sid, les, acts, book) {
  const A = acts.filter(a => !(a === 'X' && les === 1));
  if (!A.length) return ['NA', ''];
  let done = 0, wait = 0, ok = 0, n = 0;
  for (const a of A) {
    const s = latest(sid, les, a, book); if (!s) continue;
    if (NEEDS_REVIEW.has(a) && s.status !== 'auto') { if (s.status !== 'done') { wait++; continue } if (!s.review?.ok) continue }
    done++; if (s.kind !== 'audio' && s.n) { ok += s.ok || 0; n += s.n }
  }
  if (wait && done + wait >= A.length) return ['', '검토 대기'];
  if (!done && !wait) return ['F', ''];
  if (done === A.length) { const acc = n ? ok / n : 1; return [acc >= .9 ? 'A+' : acc >= .7 ? 'A' : 'B', `정답률 ${Math.round(acc * 100)}%`] }
  return [done * 2 >= A.length ? 'B' : 'C', `${done}/${A.length} 완료${wait ? ` · 검토 대기 ${wait}` : ''}`];
}
/* 봄학기(2027-03-01)부터: 등급 대신 받은 점수를 그대로 보내요. 한 줄 50점 만점 = 그 줄 활동 점수의 평균.
   퀴즈는 처음 푼 정답률, 녹음은 승인하면 만점, 쓰기는 채점 점수만큼(QL.part). 한 번도 안 낸 줄은 -50, 내고 승인받지 못하면 0 */
const SCORE_FROM = new Date('2027-03-01T00:00:00+09:00').getTime();
const scoreMode = () => $('#gMode').value === 'score';
function autoScore(sid, les, acts, book) {
  const A = acts.filter(a => !(a === 'X' && les === 1));
  if (!A.length) return ['NA', ''];
  let sent = 0, done = 0, wait = 0, sum = 0;
  for (const a of A) {
    const s = latest(sid, les, a, book); if (!s) continue; sent++;
    if (NEEDS_REVIEW.has(a) && s.status !== 'auto') { if (s.status !== 'done') { wait++; continue } if (!s.review?.ok) continue; done++; sum += QL.part(s); continue }
    done++; sum += s.n ? Math.min(1, (s.ok || 0) / s.n) : 1;
  }
  if (wait) return ['', `검토 대기 ${wait}`];
  if (!sent) return [-50, '안 함'];
  return [Math.round(sum / A.length * 50), `${done}/${A.length} 완료`];
}
function gradeRows() {
  const c = $('#gCls').value, l = +$('#gLes').value || 1; const doc = S.grades[gKey(c, l)] || {}; const score = scoreMode(), cells = (score ? doc.pts : doc.cells) || {};
  const ST = S.students.filter(s => s.cls === c).sort((a, b) => String(a.name).localeCompare(String(b.name), 'ko'));
  return { c, l, doc, ST: ST.map(s => ({ s, g: groupsOf(c).map(([row, acts]) => { const [ag, why] = (score ? autoScore : autoGrade)(s.id, l, acts, gBook(c)); const v = cells[s.id]?.[row], set = v !== undefined && v !== ''; return { row, ag, why, g: set ? v : ag, set } }) })) };
}
const HOW = {
  grade: $('#gHow').textContent,
  score: '자동 기준: 그 줄 활동들의 평균을 50점 만점으로 계산해요. 퀴즈는 처음 푼 정답률, 녹음은 승인하면 만점, 쓰기는 승인한 글의 점수만큼(점수 없이 승인하면 만점, 다시 해 오기는 0점) · 일부만 하면 안 한 활동은 0점으로 평균에 들어가요 · 한 번도 안 낸 줄은 -50 · 검토가 남아 있으면 보내지 않아요',
};
$('#gMode').value = Date.now() >= SCORE_FROM ? 'score' : 'grade';
$('#gMode').addEventListener('change', renderGrades);
function renderGrades() {
  const el = $('#gTable'); if (el.contains(document.activeElement)) return;
  const { c, l, doc, ST } = gradeRows();
  if (!c) { el.innerHTML = '<p class="muted">학생 계정 탭에서 반과 학생을 먼저 넣어 주세요.</p>'; return }
  const score = scoreMode(), st = x => x.set ? ' style="border-color:var(--acc);border-width:2px"' : '';
  const box = (s, x) => score ? `<input type="number" min="-50" max="50" step="1" data-p="${esc(s.id)}" data-row="${esc(x.row)}" value="${x.set ? esc(x.g) : ''}" placeholder="${x.ag === '' ? '대기' : esc(x.ag)}" aria-label="${esc(s.name)} ${esc(x.row)} 점수"${x.set ? ' style="width:84px;border-color:var(--acc);border-width:2px"' : ' style="width:84px"'}>` : `<select data-g="${esc(s.id)}" data-row="${esc(x.row)}" aria-label="${esc(s.name)} ${esc(x.row)}"${st(x)}><option value="">${x.ag ? '자동 ' + esc(x.ag) : '검토 대기'}</option>${GRADES.map(v => `<option${x.set && x.g === v ? ' selected' : ''}>${v}</option>`).join('')}</select>`;
  const tot = g => { const n = g.map(x => x.g).filter(v => typeof v === 'number'); return n.length ? n.reduce((a, b) => a + b, 0) : '' };
  el.innerHTML = `<table><thead><tr><th>학생</th>${groupsOf(c).map(([r, a]) => `<th title="${esc(a.map(x => ACT[x]).join(', '))}">${esc(r.replace('[Online] ', ''))}<div class="small" style="font-weight:400">${esc(a.join('·'))}</div></th>`).join('')}${score ? '<th>합계</th>' : ''}</tr></thead><tbody>${ST.map(({ s, g }) => `<tr><td><b>${esc(s.name)}</b> <span class="muted small">${esc(s.eng || '')}</span></td>${g.map(x => `<td>${box(s, x)}<div class="muted small">${esc(x.why)}</div></td>`).join('')}${score ? `<td><b>${tot(g)}</b></td>` : ''}</tr>`).join('') || `<tr><td colspan="${GROUPS.length + 2}" class="muted">이 반에 학생이 없어요</td></tr>`}</tbody></table>`;
  $('#gInfo').textContent = (doc.sentAt ? `마지막으로 코드 복사 ${when(doc.sentAt)} · ` : '') + (score ? '한 줄 50점 만점. 점수가 그대로 포인트가 돼요. 칸을 비우면 자동 점수(흐린 숫자)를 써요.' : `괄호 안 점수는 에이프릴 i-L 기준 (A+ 50 · A 30 · B -20 · C -40 · F -50). 실제 점수는 운영시스템 기준으로 바뀌어요.`);
  $('#gHow').textContent = score ? HOW.score : HOW.grade;
}
document.addEventListener('change', async e => {
  const t = e.target; if (!t.dataset?.g) return;
  const c = $('#gCls').value, l = +$('#gLes').value || 1, k = gKey(c, l);
  const path = `cells.${t.dataset.g}`; const cur = { ...(S.grades[k]?.cells?.[t.dataset.g] || {}) };
  if (t.value) cur[t.dataset.row] = t.value; else delete cur[t.dataset.row];
  try { await QL.fs.doc('grades/' + k).set({ cls: c, lesson: l, cells: { [t.dataset.g]: cur }, at: Date.now(), by: S.staff.email }, { mergeFields: [path, 'cls', 'lesson', 'at', 'by'] }); t.style.borderColor = t.value ? 'var(--acc)' : ''; } catch (er) { toast('저장하지 못했어요: ' + er.code) }
});
document.addEventListener('change', async e => {
  const t = e.target; if (!t.dataset?.p || !t.dataset.row) return;
  const c = $('#gCls').value, l = +$('#gLes').value || 1, k = gKey(c, l), raw = t.value.trim(), v = Math.round(+raw);
  if (raw && !(v >= -50 && v <= 50)) { toast('-50부터 50까지 넣을 수 있어요'); t.value = S.grades[k]?.pts?.[t.dataset.p]?.[t.dataset.row] ?? ''; return }
  const cur = { ...(S.grades[k]?.pts?.[t.dataset.p] || {}) }; if (raw) cur[t.dataset.row] = v; else delete cur[t.dataset.row];
  try { await QL.fs.doc('grades/' + k).set({ cls: c, lesson: l, pts: { [t.dataset.p]: cur }, at: Date.now(), by: S.staff.email }, { mergeFields: [`pts.${t.dataset.p}`, 'cls', 'lesson', 'at', 'by'] }); } catch (er) { toast('저장하지 못했어요: ' + er.code) }
});
$('#gCopy').addEventListener('click', async () => {
  const score = scoreMode(); if (score && Date.now() < SCORE_FROM) { toast('점수로 보내기는 3월 1일부터 할 수 있어요. 지금은 등급으로 보내 주세요'); return }
  const { c, l, ST } = gradeRows(); if (!c || !ST.length) { toast('반을 먼저 골라 주세요'); return }
  const pend = ST.flatMap(x => x.g.filter(y => y.g === '')).length;
  const code = JSON.stringify({ t: 'questlab-pb', v: score ? 2 : 1, ...(score ? { mode: 'score' } : {}), book: gBook(c), cls: c, lesson: l, at: Date.now(), rows: ST.map(({ s, g }) => ({ sid: s.id, name: s.name, eng: s.eng || '', cells: Object.fromEntries(g.filter(x => x.g !== '').map(x => [x.row, x.g])) })) });
  const ta = $('#gCode'); ta.value = code; ta.hidden = false;
  try { await navigator.clipboard.writeText(code); toast(pend ? `복사했어요 · 검토 대기 ${pend}칸은 빠졌어요` : '복사했어요. 운영시스템 → 온라인 학습 탭에 붙여 넣어요') } catch (e) { ta.select(); toast('아래 칸의 코드를 직접 복사해 주세요') }
  try { await QL.fs.doc('grades/' + gKey(c, l)).set({ cls: c, lesson: l, sentAt: Date.now() }, { merge: true }) } catch (e) { }
});

/* ---------- 학생 계정 ---------- */
function renderStudents() {
  const el = $('#sBody'); if (el.contains(document.activeElement) && document.activeElement.tagName !== 'BUTTON' && document.activeElement.type !== 'checkbox') return;
  const c = $('#sCls').value, q = $('#sQ').value.trim().toLowerCase();
  const L = S.students.filter(s => (!c || s.cls === c) && (!q || [s.id, s.name, s.eng].join(' ').toLowerCase().includes(q))).sort((a, b) => !!a.blocked - !!b.blocked || String(a.cls).localeCompare(String(b.cls)) || String(a.name).localeCompare(String(b.name), 'ko'));
  el.innerHTML = L.map(s => `<tr><td><input type="checkbox" data-consent="${esc(s.id)}"${s.consent ? ' checked' : ''} aria-label="${esc(s.name)} 보호자 동의"></td><td><input type="checkbox" data-aiok="${esc(s.id)}"${s.ai ? ' checked' : ''} aria-label="${esc(s.name)} 쓰기 AI 채점 동의"></td><td>${esc(s.id)}</td><td>${esc(s.name)}</td><td>${esc(s.eng || '')}</td><td><input data-cls="${esc(s.id)}" value="${esc(s.cls || '')}" style="width:150px" aria-label="${esc(s.name)} 반"></td><td>${s.uid && !s.blocked ? `<code>${esc(s.pin || '')}</code>` : ''}</td><td>${s.blocked ? '<span class="chip">로그인 막음</span>' : s.uid ? '<span class="chip c-ok">있음</span>' : '<span class="chip">없음</span>'}</td><td>${s.uid && !s.blocked ? `<button class="sm" data-msg="${esc(s.id)}">한마디</button> ` : ''}${s.blocked ? `<button class="sm" data-unblock="${esc(s.id)}">로그인 다시 열기</button>` : s.uid ? `<button class="sm" data-reset="${esc(s.id)}">비밀번호 새로 만들기</button> <button class="sm" data-block="${esc(s.id)}">로그인 막기</button>` : `<button class="sm" data-del="${esc(s.id)}">명단에서 빼기</button>`}</td></tr>`).join('') || '<tr><td colspan="9" class="muted">학생이 없어요. 아래 \'학생 추가\'로 넣어 주세요.</td></tr>';
}
function parseLines(txt) { return txt.split(/\r?\n/).map(l => l.split(/\t|,/).map(x => x.trim())).filter(a => a[0] && a[1]).map(([id, name, eng, cls]) => ({ id: QL.cleanSid(id), name, eng: eng || '', cls: cls || '' })) }
$('#sAdd').addEventListener('click', async () => {
  const L = parseLines($('#sPaste').value); if (!L.length) { $('#sAddMsg').textContent = '형식을 확인해 주세요: 원생ID, 이름, 영어이름, 반'; return }
  let n = 0; for (const s of L) { if (/[\/]/.test(s.id)) continue; const old = S.students.find(x => x.id === s.id); try { await QL.fs.doc('students/' + s.id).set({ name: s.name, eng: s.eng, cls: s.cls || old?.cls || '', at: Date.now() }, { merge: true }); if (old?.uid && !old.blocked) await QL.fs.doc('members/' + old.uid).set({ sid: s.id, name: s.name, eng: s.eng, cls: s.cls || old.cls || '' }, { merge: true }); n++ } catch (e) { console.warn(e) } }
  $('#sAddMsg').textContent = `${n}명 넣었어요`; $('#sPaste').value = '';
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset?.consent) { try { await QL.fs.doc('students/' + t.dataset.consent).set({ consent: t.checked, consentAt: t.checked ? Date.now() : null }, { merge: true }) } catch (er) { toast('저장하지 못했어요') } }
  if (t.dataset?.aiok) { const s = S.students.find(x => x.id === t.dataset.aiok), ai = t.checked; try { const b = QL.fs.batch(); b.set(QL.fs.doc('students/' + s.id), { ai, aiAt: ai ? Date.now() : null }, { merge: true }); if (s.uid && !s.blocked) b.set(QL.fs.doc('members/' + s.uid), { ai }, { merge: true }); await b.commit();
    /* 동의를 거두면 아직 채점하지 않은 글도 클로드에게 보내지 않아요 */
    if (!ai) for (const x of S.subs.filter(x => x.sid === s.id && x.status === 'new' && x.ai?.status === 'wait')) await QL.fs.doc('subs/' + x.id).update({ ai: { status: 'off' } }) } catch (er) { t.checked = !ai; toast('저장하지 못했어요') } }
  if (t.dataset?.cls) { const s = S.students.find(x => x.id === t.dataset.cls); const v = t.value.trim(); try { await QL.fs.doc('students/' + s.id).set({ cls: v }, { merge: true }); if (s.uid && !s.blocked) await QL.fs.doc('members/' + s.uid).set({ cls: v }, { merge: true }); toast('반을 바꿨어요') } catch (er) { toast('저장하지 못했어요') } }
});
/* 퇴원생 로그인 막기: members 문서가 없으면 보안 규칙이 레슨 내용과 제출을 모두 막아요. 제출물·성적은 그대로 남아요 */
async function setBlocked(s, on) {
  const b = QL.fs.batch(), m = QL.fs.doc('members/' + s.uid);
  if (on) b.delete(m); else b.set(m, { sid: s.id, name: s.name, eng: s.eng || '', cls: s.cls || '', msgs: s.msgs || [], ai: !!s.ai });
  b.set(QL.fs.doc('students/' + s.id), { blocked: on, blockedAt: on ? Date.now() : null }, { merge: true });
  b.set(QL.fs.doc('logins/' + s.id), { off: on }, { merge: true });
  await b.commit();
}
async function makeAccount(s, v) {
  const pin = QL.newPin(); const uid = await QL.createStudentAccount(s.id, pin, v);
  const b = QL.fs.batch(), first = s.accFrom || s.accAt || Date.now(); // 비밀번호를 새로 만들어도 처음 계정을 만든 때는 그대로
  b.set(QL.fs.doc('members/' + uid), { sid: s.id, name: s.name, eng: s.eng || '', cls: s.cls || '', msgs: s.msgs || [], ai: !!s.ai });
  b.set(QL.fs.doc('logins/' + s.id), { v, at: first, off: false }, { merge: true });
  b.set(QL.fs.doc('students/' + s.id), { uid, pin, v, accAt: Date.now(), accFrom: first }, { merge: true });
  if (s.uid && s.uid !== uid) b.delete(QL.fs.doc('members/' + s.uid));
  await b.commit();
}
$('#sMake').addEventListener('click', async e => {
  const c = $('#sCls').value; const L = S.students.filter(s => s.consent && !s.uid && (!c || s.cls === c));
  if (!L.length) { toast('동의 체크가 된, 계정 없는 학생이 없어요'); return }
  e.target.disabled = true; let n = 0, bad = [];
  for (const s of L) { try { await makeAccount(s, +s.v || 1); n++ } catch (er) { console.warn(er); bad.push(s.name + (er.code === 'auth/email-already-in-use' ? '(이미 있음)' : '')) } }
  e.target.disabled = false; toast(`${n}명 계정을 만들었어요${bad.length ? ' · 못 만든 학생: ' + bad.join(', ') : ''}`);
});
document.addEventListener('click', async e => {
  const t = e.target;
  if (t.dataset?.reset) { const s = S.students.find(x => x.id === t.dataset.reset); if (!s) return; if (t.dataset.sure !== '1') { t.dataset.sure = '1'; t.textContent = '한 번 더 누르면 바꿔요'; return } t.disabled = true; try { await makeAccount(s, (+s.v || 1) + 1); toast(`${s.name} 새 비밀번호를 만들었어요`) } catch (er) { toast('바꾸지 못했어요: ' + er.code) } }
  const bid = t.dataset?.block || t.dataset?.unblock;
  if (bid) { const s = S.students.find(x => x.id === bid), on = !!t.dataset.block; if (!s?.uid) return; if (on && t.dataset.sure !== '1') { t.dataset.sure = '1'; t.textContent = '한 번 더 누르면 막아요'; return } t.disabled = true; try { await setBlocked(s, on); toast(on ? `${s.name} 로그인을 막았어요. 제출 기록은 남아 있어요` : `${s.name} 로그인을 다시 열었어요. 쓰던 비밀번호 그대로예요`) } catch (er) { t.disabled = false; toast('바꾸지 못했어요: ' + er.code) } }
  if (t.dataset?.del) { if (t.dataset.sure !== '1') { t.dataset.sure = '1'; t.textContent = '한 번 더 누르면 빼요'; return } try { await QL.fs.doc('students/' + t.dataset.del).delete() } catch (er) { toast('빼지 못했어요') } }
});
$('#sSlip').addEventListener('click', async () => {
  const c = $('#sCls').value; const L = S.students.filter(s => s.uid && !s.blocked && (!c || s.cls === c));
  const url = location.href.replace(/teacher\.html.*$/, '');
  const txt = L.map(s => `${s.name} (${s.cls})\n주소: ${url}\n학생 ID: ${s.id}\n비밀번호: ${s.pin}`).join('\n\n');
  try { await navigator.clipboard.writeText(txt); toast(`${L.length}명 로그인 안내를 복사했어요`) } catch (e) { toast('복사하지 못했어요') }
});

/* ---------- 학생에게 한마디 ----------
   students/{sid}.msgs가 원본이고, 학생이 읽는 members/{uid}.msgs에도 같이 넣어요. 학생은 자기 members 문서만 읽을 수 있어요 */
let msgTo = null; // { sid } 또는 { cls }
const msgTargets = () => !msgTo ? [] : S.students.filter(s => s.uid && !s.blocked && (msgTo.sid ? s.id === msgTo.sid : s.cls === msgTo.cls));
function renderMsg() {
  const box = $('#mBox'); box.hidden = !msgTo; if (!msgTo) return;
  const L = msgTargets(), s = msgTo.sid && S.students.find(x => x.id === msgTo.sid);
  $('#mTitle').textContent = s ? `${s.name} (${s.cls || '반 없음'})에게 한마디` : `${msgTo.cls} 반 전체에게 한마디 · ${L.length}명`;
  const M = new Map(); for (const x of L) for (const m of x.msgs || []) if (s || m.g) M.set(m.id, m);
  $('#mList').innerHTML = [...M.values()].sort((a, b) => b.at - a.at).slice(0, 10).map(m => `<div class="row" style="margin:6px 0;align-items:flex-start"><div style="flex:1 1 200px"><div style="white-space:pre-line">${esc(m.t)}</div><span class="muted small">${esc(when(m.at))} · ${esc(m.by || '')}${m.g ? ' · 반 전체' : ''}</span></div><button class="sm" data-mdel="${esc(m.id)}">${s && m.g ? '이 학생에게서 지우기' : '지우기'}</button></div>`).join('') || '<p class="muted small" style="margin:6px 0">아직 보낸 말이 없어요.</p>';
}
async function writeMsgs(pairs, fn) {
  for (let i = 0; i < pairs.length; i += 200) {
    const b = QL.fs.batch();
    for (const [s, m] of pairs.slice(i, i + 200)) { const d = { msgs: firebase.firestore.FieldValue[fn](m) }; b.set(QL.fs.doc('students/' + s.id), d, { merge: true }); b.set(QL.fs.doc('members/' + s.uid), d, { merge: true }) }
    await b.commit();
  }
}
function openMsg(to) { if (JSON.stringify(to) !== JSON.stringify(msgTo)) $('#mText').value = ''; msgTo = to; renderMsg(); $('#mBox').scrollIntoView({ block: 'nearest' }); $('#mText').focus() }
$('#mAll').addEventListener('click', () => { const c = $('#sCls').value; if (!c) { toast('왼쪽에서 반을 먼저 골라 주세요'); return } openMsg({ cls: c }) });
$('#sCls').addEventListener('change', () => { if (msgTo?.cls) { msgTo = null; $('#mText').value = ''; renderMsg() } });
$('#mClose').addEventListener('click', () => { msgTo = null; $('#mText').value = ''; renderMsg() });
$('#mSend').addEventListener('click', async e => {
  const t = $('#mText').value.trim().slice(0, 300), L = msgTargets(); if (!t) { toast('보낼 말을 적어 주세요'); return } if (!L.length) { toast('로그인 계정이 있는 학생이 없어요'); return }
  const m = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t, at: Date.now(), by: S.staff.name || '선생님', ...(msgTo.cls ? { g: msgTo.cls } : {}) };
  e.target.disabled = true; try { await writeMsgs(L.map(s => [s, m]), 'arrayUnion'); $('#mText').value = ''; toast(`${L.length}명에게 보냈어요`) } catch (er) { toast('보내지 못했어요: ' + er.code) } e.target.disabled = false;
});
document.addEventListener('click', async e => {
  const t = e.target; if (t.dataset?.msg) { openMsg({ sid: t.dataset.msg }); return }
  const id = t.dataset?.mdel; if (!id) return; if (t.dataset.sure !== '1') { t.dataset.sure = '1'; t.textContent = '한 번 더 누르면 지워요'; return }
  const P = msgTargets().flatMap(s => (s.msgs || []).filter(m => m.id === id).map(m => [s, m]));
  t.disabled = true; try { await writeMsgs(P, 'arrayRemove'); toast('지웠어요. 학생 화면에서도 사라져요') } catch (er) { t.disabled = false; toast('지우지 못했어요: ' + er.code) }
});

/* ---------- 선생님 목록 (관리자) ---------- */
function renderStaff() {
  $('#tBody').innerHTML = S.staffList.map(t => `<tr><td>${esc(t.id)}</td><td>${esc(t.name || '')}</td><td>${t.admin ? '예' : ''}</td><td>${t.id === S.staff.email ? '<span class="muted small">나</span>' : `<button class="sm" data-tdel="${esc(t.id)}">빼기</button>`}</td></tr>`).join('');
}
$('#tAdd').addEventListener('click', async () => {
  const m = $('#tMail').value.trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { toast('구글 계정 주소를 확인해 주세요'); return }
  try { await QL.fs.doc('staff/' + m).set({ name: $('#tName').value.trim(), admin: $('#tAdmin').checked, at: Date.now() }); $('#tMail').value = $('#tName').value = ''; $('#tAdmin').checked = false; toast('추가했어요') } catch (e) { toast('추가하지 못했어요: ' + e.code) }
});
document.addEventListener('click', async e => { const id = e.target.dataset?.tdel; if (!id) return; if (e.target.dataset.sure !== '1') { e.target.dataset.sure = '1'; e.target.textContent = '한 번 더'; return } try { await QL.fs.doc('staff/' + id).delete() } catch (er) { toast('빼지 못했어요') } });

/* ---------- 클로드 채점 계정 (관리자) ----------
   새로 만들면 예전 계정은 graders 목록에서 빠져 바로 쓸 수 없게 돼요 */
async function renderGrader() {
  if (!S.staff?.admin) return; $('#aiBox').hidden = false;
  try { const q = await QL.fs.collection('graders').get(); $('#aiMake').textContent = q.size ? '새로 만들기 (예전 것은 막아요)' : '채점 계정 만들기'; $('#aiMsg').textContent = q.size ? `${when(q.docs[0].data().at)}에 만든 계정이 있어요` : '아직 없어요' } catch (e) { $('#aiMsg').textContent = 'Firestore 규칙을 새로 게시하면 만들 수 있어요' }
}
$('#aiMake').addEventListener('click', async e => {
  const b = e.target; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '한 번 더 누르면 만들어요'; return }
  b.disabled = true; b.dataset.sure = '';
  try {
    const old = await QL.fs.collection('graders').get(), id = 'claude-grader-' + Date.now().toString(36);
    const pw = [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, '0')).join('');
    const uid = await QL.createStudentAccount(id, pw, 1), w = QL.fs.batch();
    old.docs.forEach(d => w.delete(d.ref)); w.set(QL.fs.doc('graders/' + uid), { at: Date.now(), by: S.staff.email }); await w.commit();
    $('#aiVal').value = QL.sidEmail(id, 1) + ':' + pw; $('#aiKey').hidden = false; toast('채점 계정을 만들었어요');
  } catch (er) { toast('만들지 못했어요: ' + (er.code || er.message)) }
  b.disabled = false; renderGrader();
});
$('#aiCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#aiVal').value); toast('복사했어요') } catch (e) { $('#aiVal').select(); toast('직접 복사해 주세요') } });

/* ---------- 레슨 내용 올리기 (관리자) · 미리보기 ---------- */
const COURSES = [['SD1', 'Seed 1'], ['SD2', 'Seed 2'], ['SP1', 'Sprout 1'], ['SP2', 'Sprout 2'], ['SP3', 'Sprout 3']].flatMap(([k, t]) => [1, 2, 3].map(b => [`${k}-${b}`, `${t} · B트랙 ${b}권${k + b === 'SD12' ? ' (레슨 3~8)' : ''}`]));
/* 레슨 번호 줄여 쓰기: [1,2,3,5] → 1~3, 5 */
const runs = a => a.reduce((o, n) => { const l = o.at(-1); if (l && n === l[1] + 1) l[1] = n; else o.push([n, n]); return o }, []).map(([x, y]) => x === y ? x : `${x}~${y}`).join(', ');
/* 음성이 올라갔는지: 레슨 수와 올린 때. 올린 때가 10분 넘게 다르면 레슨별로 나눠 적고, 내용은 있는데 음성이 없는 레슨도 알려 줘요 */
function voiceLine(V, d, id) {
  if (!V) return '<span class="no">음성 상태를 읽지 못했어요</span>';
  let need = []; try { need = d ? [...(id === 'SD1-2' ? [1, 2] : []), ...JSON.parse(d.json).lessons.map(l => +l.n)] : [] /* SD1 2권 레슨 1·2는 앱에 들어 있어요 */ } catch (e) { }
  if (!V.length) return d ? '<span class="chip c-warn">음성 아직 없음</span>' : '';
  const G = []; for (const [n, at] of [...V].sort((a, b) => b[1] - a[1])) { const g = G.at(-1); if (g && g.last - at < 6e5) { g.ns.push(n); g.last = at } else G.push({ at, last: at, ns: [n] }) }
  const miss = need.filter(n => !V.some(v => v[0] === n)).sort((a, b) => a - b);
  return `<span class="chip c-ok">음성 ${V.length}개 레슨</span> <span class="muted small">${G.map(g => `${G.length > 1 ? `레슨 ${runs(g.ns.sort((a, b) => a - b))}: ` : ''}${esc(when(g.at))} 올림`).join(' · ')}</span>${miss.length ? ` <span class="chip c-warn">레슨 ${runs(miss)} 음성 없음</span>` : ''}`;
}
async function renderContent() {
  const el = $('#cList'); if (!el || !S.staff) return;
  const [VL, R] = await Promise.all([QL.listVoice().catch(() => null), Promise.all(COURSES.map(async ([id, t]) => { try { const d = await QL.fs.doc('content/' + id).get(); return [id, t, d.exists ? d.data() : null] } catch (e) { return [id, t, null, e.code] } }))]);
  el.innerHTML = R.map(([id, t, d, er]) => `<p style="margin:6px 0"><b>${esc(t)}</b> ${er ? `<span class="no">읽지 못했어요 (${esc(er)}). Firestore 규칙을 새로 게시했는지 확인해 주세요.</span>` : d ? `<span class="chip c-ok">${esc(d.n)}개 레슨</span> <span class="muted small">${esc(when(d.at))} 올림</span> <a href="index.html?preview=${esc(id)}" target="_blank" rel="noopener">학생 화면 미리보기</a>` : '<span class="chip c-warn">아직 없음</span>'}${er ? '' : (v => v && `<br>${v}`)(voiceLine(VL && (VL[id] || []), d, id))}</p>`).join('');
}
$('#cFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; const m = $('#cMsg');
  try {
    const c = JSON.parse(await f.text());
    if (c.kind === 'voice') {
      if (!c.id || !c.lessons || !Object.values(c.lessons).every(x => x.v && x.idx && x.b64)) throw new Error('음성 파일이 아니에요');
      m.textContent = '음성을 올리는 중… 이 화면을 닫지 마세요'; await QL.putVoice(c, (i, n) => { m.textContent = `음성을 올리는 중… ${i}/${n} 레슨` });
      m.textContent = `${c.title} 음성을 올렸어요 (레슨 ${Object.keys(c.lessons).length}개)`; renderContent(); return;
    }
    if (!COURSES.some(x => x[0] === c.id) || !Array.isArray(c.lessons) || !c.lessons.length || !c.lessons.every(l => l.n && l.words && l.passage && (c.level === 'SD' ? l.writing && l.dialog && l.wcpm && l.gram : l.studio && l.talk))) throw new Error('레슨 내용 파일이 아니에요');
    m.textContent = '올리는 중…'; await QL.putContent(c); m.textContent = `${c.title} ${c.lessons.length}개 레슨을 올렸어요`; renderContent();
  } catch (er) { renderContent(); m.textContent = '올리지 못했어요: ' + (!/permission/.test(er.code || '') ? er.code || er.message : S.staff.admin !== true ? `내 계정의 관리자 값이 올바르지 않아요. Firestore 데이터의 staff → ${S.staff.email} 문서에서 admin 필드를 유형 boolean, 값 true로 바꾼 뒤 새로고침해 주세요 (지금 유형: ${typeof S.staff.admin})` : 'Firestore 규칙이 아직 적용되지 않았어요. 게시했다면 1~2분 뒤 새로고침하고 다시 올려 주세요') }
});
addEventListener('hashchange', () => { if (view() === 'staff') { renderContent(); renderGrader() } });

route();
}
