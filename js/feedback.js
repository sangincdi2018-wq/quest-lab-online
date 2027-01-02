/* 평가 보기: 학생이 낸 글·녹음과 점수, 한마디를 한 화면에. 첫 화면(space.js)과 활동 화면(index.html)이 함께 써요 */
(() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  const TAG = { '글 형식': 'My writing', '글 계획': 'My plan', '말할 내용': 'My notes', '읽을 글': 'What I read', '패턴': 'Pattern' }, FOLD = ['글 계획', '말할 내용', '읽을 글'];
  const urls = {};
  /* 평가: 확인됨/다시 해 오기, 점수, 읽기 속도, 한마디 */
  const verdict = x => {
    const r = x.review, no = r.ok === false;
    return `<div class="fbv${no ? ' no' : ''}"><p class="st"><b>${no ? 'Try again' : 'Checked'}</b>${r.score != null ? `<span><strong>${esc(r.score)}</strong> / 100</span>` : ''}${r.wcpm ? `<span><strong>${esc(r.wcpm)}</strong> words per minute</span>` : ''}</p>${r.fb ? `<p class="fbms">${esc(r.fb)}</p>` : ''}<small>${esc(r.by || 'Teacher')}</small></div>`;
  };
  /* 내가 낸 것 */
  const work = x => {
    const T = (x.texts || []).filter(t => t && t.a), A = x.kind === 'audio';
    return `<div class="fbw"><p class="h">My work</p>${A ? `<audio controls preload="none" data-fbp="${esc(x.audio && x.audio.path || '')}"></audio>` : ''}${T.map(t => {
      const n = TAG[t.tag] || t.tag || (t.free ? 'Words to use' : ''), body = `<p class="fbtx">${esc(t.a)}</p>`;
      return FOLD.includes(t.tag) ? `<details><summary>${esc(n)}</summary>${body}</details>` : `<div class="fbt">${n || t.q ? `<small>${esc([n, t.q].filter(Boolean).join(': '))}</small>` : ''}${body}</div>`;
    }).join('')}${!A && !T.length ? '<p class="fbtx">Your work is not saved here.</p>' : ''}</div>`;
  };
  /* 녹음은 본인만 들을 수 있어서, 화면에 나온 뒤에 주소를 받아 와요 */
  function audio(root, QL) {
    root.querySelectorAll('audio[data-fbp]').forEach(a => {
      const p = a.dataset.fbp, bad = t => a.replaceWith(Object.assign(document.createElement('p'), { className: 'fbtx', textContent: t }));
      if (!QL.on) return bad('Your recording plays here after you log in.');
      if (!p) return bad('The recording could not be loaded.');
      if (urls[p]) { a.src = urls[p]; return }
      QL.st.ref(p).getDownloadURL().then(u => { a.src = urls[p] = u }, () => bad('The recording could not be loaded.'));
    });
  }
  /* 활동 화면 위쪽: 이 활동에서 가장 최근에 받은 평가. 내가 낸 것은 펼쳐서 봐요 */
  const panel = (x, sent, open) => `<section class="fbk" aria-label="Feedback">${verdict(x)}${sent ? '<p class="sent">You sent new work. Your teacher will check it.</p>' : ''}<details class="mine"${open ? ' open' : ''}><summary>See my work</summary>${work(x)}</details></section>`;
  window.DSFb = { verdict, work, audio, panel };
})();
