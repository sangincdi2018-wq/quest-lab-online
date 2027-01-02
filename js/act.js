/* 활동 화면을 우주 디자인으로. 모든 과정과 레슨에 켜요. 일부만 켤 때는 ON만 고치면 돼요 */
(() => {
  const ON = (book, n) => true;
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';');
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.3l2.95 6.2 6.8.85-5 4.7 1.3 6.75L12 17.5l-6.05 3.3 1.3-6.75-5-4.7 6.8-.85z" fill="#f0b429" stroke="#a86f08" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  /* 안내 문장: 영어를 크게, 우리말을 작게 */
  const KIND = {
    '이 단어의 뜻은?': 'What does this word mean?', '문장에 알맞은 단어를 골라요': 'Choose the word that fits the sentence', '뜻을 보고, 듣고, 영어 단어를 써요': 'Look, listen, and spell the word',
    '듣고 받아쓰기 · 단어': 'Listen and write the word', '듣고 받아쓰기 · 청크': 'Listen and write the chunk', '듣고 받아쓰기 · 문장': 'Listen and write the sentence', '우리말에 맞는 표현을 골라요': 'Choose the matching phrase',
    '먼저 듣고, 따라 읽어요': 'Listen first, then read along', '단어를 하나씩 듣고 따라 말해요. 연습한 뒤 처음부터 끝까지 녹음해요': 'Listen and repeat each word, then record them all',
    '한 줄씩 듣고 바로 따라 말해요. 연습한 뒤 전체를 녹음해요': 'Listen and repeat each line, then record it all', '시범을 듣고, 시작을 누른 뒤 소리 내어 읽어요. 녹음해서 선생님께도 보내요': 'Listen, read aloud, and send your recording',
    '패턴을 보고 문장을 만들어요': 'Build a sentence with the pattern', '패턴으로 빈칸을 완성해요': 'Fill in the blanks with the pattern', '이 패턴으로 내 문장을 써요': 'Write your own sentence with the pattern', '문법 · 알맞은 것을 골라요': 'Choose the correct one',
    '문법 · 빈칸을 완성해요': 'Fill in the blank', '문법 · 틀린 곳을 고쳐 써요': 'Find the mistake and fix it', '문법 · 물어보는 문장으로 바꿔 써요': 'Change it into a question', '틀린 곳을 고쳐 바르게 써요': 'Find the mistake and fix it', '블록을 눌러 문장을 만들어요': 'Tap the blocks to build a sentence',
    '단어 블록을 눌러 문장을 만들어요': 'Tap the blocks to build a sentence', '영어 표현과 우리말 뜻을 짝지어요': 'Match the English with its meaning', '이 청크를 넣어 내 문장을 써요': 'Write your own sentence with this chunk', '선생님이 확인하는 문장 쓰기': 'Write two sentences for your teacher',
    '두 문장을 이어 줄 연결어를 골라요': 'Choose the linking word', '빈칸에 알맞은 말을 골라요': 'Choose the right word for the blank', '우리말에 맞게 빈칸을 영어로 써요': 'Write the missing words in English', '연결어를 보고 문단을 순서대로 이어요': 'Put the paragraph in order'
  };
  const REV = { '단어': 'What does this word mean?', '청크': 'Choose the matching phrase', '문장': 'Tap the blocks to build a sentence', '문법': 'Choose the correct one' };
  const BTN = {
    '확인': 'Check', '다음': 'Next', '결과 보기': 'See my result', '▶ 듣기': '▶ Listen', '▶ 본문 전체 듣기': '▶ Play the whole story', '🐢 천천히': '🐢 Slow', '다 읽었어요, 문제 풀기': 'Start the questions', '이해했어요, 문제 풀기': 'Start the questions',
    '제출하기': 'Send', '선생님께 보내기': 'Send to my teacher', '보내는 중…': 'Sending…', '글쓰기 시작': 'Start writing', '계획 고치기': 'Change my plan', '녹음하러 가기': 'Go to recording', '문장 틀 넣기': 'Add a sentence starter', '말할 내용 고치기': 'Change my notes',
    '도전! 핵심 단어만 보고 말하기': 'Challenge: key words only', '내 문장 다시 보기': 'Show my sentences', '■ 녹음 멈추기': '■ Stop recording', '🎙 녹음하기': '🎙 Record', '🎙 다시 녹음하기': '🎙 Record again', '▶ 시범 듣기': '▶ Listen to the model',
    '■ 다 읽었어요': '■ I finished reading', '▶ 시작': '▶ Start', '▶ 다시 재기': '▶ Time me again', '우주로 돌아가기': 'Back to space', '다시 풀기': 'Practice again', '틀린 문제 다시 풀기': 'Try my mistakes again'
  };
  const STEP = { '1 계획하기': '1 Plan', '2 글쓰기': '2 Write', '1 말할 내용 정리': '1 Get ready', '2 이야기 녹음': '2 Tell the story', '2 발표 녹음': '2 Give the talk', '읽기 속도 재기': 'Time your reading' };
  const two = (en, ko) => `${esc(en)} <small lang="ko">${esc(ko)}</small>`;
  const plain = s => s.replace(/^[^가-힣A-Za-z0-9]+/, '');
  let on = false;
  /* 그릴 때마다 index.html의 render()가 불러요 */
  function paint(A) {
    const S = A.S, l = A.L && A.L();
    on = !!(l && S.screen !== 'home' && ON(A.BOOK, l.n));
    document.body.classList.toggle('sp', on);
    $('#back').innerHTML = on ? '‹<span> Back</span>' : '‹';
    if (!on) { $('#pts').removeAttribute('aria-label'); return }
    const sp = window.DSSpace.act(), main = $('#main'), a = A.ACTS.find(x => x.id === S.act);
    $('#lv').innerHTML = `<i>Lesson ${l.n}</i><span>${esc(l.title)}</span>`;
    $('#pts').innerHTML = `${STAR} ${sp.stars}`;
    $('#pts').setAttribute('aria-label', `${sp.stars} stars`);
    main.querySelectorAll('.kind').forEach(e => { const k = e.textContent.trim(), m = /^지문 (?:문제 · (.+)|내용 문제)$/.exec(k), v = /^L(\d+) (단어|청크|문장|문법) · /.exec(k), en = KIND[k]; if (en) e.innerHTML = two(en, k); else if (m) e.innerHTML = two('Answer the question', m[1] || k); else if (v) e.innerHTML = two(`Lesson ${v[1]} review: ${REV[v[2]]}`, k) });
    main.querySelectorAll('button').forEach(e => { if (e.children.length) return; const k = e.textContent.trim(), en = BTN[k]; if (en) e.innerHTML = two(en, plain(k)) });
    main.querySelectorAll('.steps span,.timer b.jua').forEach(e => { const en = STEP[e.textContent.trim()]; if (en) e.textContent = en });
    const up = main.querySelector('label.main'); if (up) { const k = up.firstChild.textContent.trim(); up.firstChild.replaceWith(Object.assign(document.createElement('span'), { innerHTML: two('Upload my recording', k) })) }
    const pb = main.querySelector('.patt>b'); if (pb) pb.textContent = pb.textContent.replace('청크 패턴', 'Chunk Pattern');
    if (S.screen === 'result') {
      main.querySelector('.cele>.crew')?.insertAdjacentHTML('afterend', sp.ship(innerWidth < 600 ? 104 : 124)); main.querySelector('.cele>.crew')?.remove();
      const n = main.querySelector('.newstk'), st = A.secStat(a.sec), nm = a.sec === 'pre' ? 'Before Class' : 'After Class', left = st.all - st.done;
      if (n && !S.zig) n.innerHTML = STAR + (!S.first ? '<span class="t">Practice mode<small lang="ko">성적에는 처음 푼 결과가 남아요</small></span>' : left ? `<span class="t">${nm} ${st.done} of ${st.all} done<small lang="ko">${left}개를 더 하면 별을 받아요</small></span>` : `<span class="t">${nm} complete! You earned a star<small lang="ko">별을 받았어요! 첫 화면에서 쓸 수 있어요</small></span>`);
      n && n.querySelectorAll('.t').forEach(e => e.style.fontSize = '17px');
      return;
    }
    /* 제목, 우주선, 문제마다 한 칸씩인 진행 막대 */
    const t = main.querySelector('.atitle'), u = main.querySelector('.asub'), q = main.querySelector('.qhead'), h = document.createElement('div'), N = S.items.length;
    h.className = 'ahead';
    h.innerHTML = sp.ship(innerWidth < 600 ? 66 : 88) + `<div class="tx"><h1 class="atitle">${esc(a.en)}</h1><p class="asub" lang="ko">${esc(a.name)} · 약 ${a.min}분</p>${q ? `<div class="segs" role="img" aria-label="Question ${Math.min(S.i + 1, N)} of ${N}">${S.items.map((_, k) => `<i class="${S.res[k] === undefined ? (k === S.i ? 'on' : '') : S.res[k] ? 'ok' : 'no'}"></i>`).join('')}<b>${Math.min(S.i + 1, N)} / ${N}</b></div>` : ''}</div>`;
    t.replaceWith(h); u && u.remove(); q && q.remove();
  }
  window.DSAct = { paint, get on() { return on } };
})();
