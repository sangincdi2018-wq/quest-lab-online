/* 반 요일별 수업일. 한 주기 = 책 한 권 = 레슨 8개.
   월수목은 한 주에 세 번 수업하고 Day1, Day2에 레슨 하나씩, Day3는 새 레슨이 없어요.
   겨울: '겨울학기 학습일정표'(화금 반은 2권부터, 2/24 수요일 수업 추가), 봄: 운영시스템 27봄 회차표.
   새 학기는 TERMS 맨 아래에 추가해요. from이 되면 그 학기로 바뀌어요 */
(() => {
  const REVIEW_DAYS = 6; // 복습 권장 기간: 레슨 수업일부터 6일 뒤까지
  const TERMS = [
  { id: 'w26', en: 'Winter', ko: '겨울학기', from: [2026, 11, 30], to: [2027, 2, 28], sess: {
  월수목: ['11-30 12-02 12-03 12-07 12-09 12-10 12-14 12-16 12-17 12-21 12-23 12-28', '12-30 12-31 01-04 01-06 01-07 01-11 01-13 01-14 01-18 01-20 01-21 01-25', '01-27 01-28 02-01 02-03 02-04 02-11 02-15 02-17 02-18 02-22 02-24 02-25'],
  화금: ['', '01-05 01-08 01-12 01-15 01-19 01-22 01-26 01-29', '02-02 02-05 02-12 02-16 02-19 02-23 02-24 02-26']
  } },
  { id: 's27', en: 'Spring', ko: '봄학기', from: [2027, 3, 1], to: [2027, 5, 31], sess: {
  월목: ['03-04 03-08 03-11 03-15 03-18 03-22 03-25 03-29', '04-01 04-05 04-08 04-12 04-15 04-19 04-22 04-26', '04-29 05-06 05-10 05-17 05-20 05-24 05-27 05-28'],
  화금: ['03-02 03-05 03-09 03-12 03-16 03-19 03-23 03-26', '03-30 04-02 04-06 04-09 04-13 04-16 04-20 04-23', '04-27 04-30 05-07 05-11 05-14 05-18 05-21 05-25'],
  월수목: ['03-03 03-04 03-08 03-10 03-11 03-15 03-17 03-18 03-22 03-24 03-25 03-29', '03-31 04-01 04-05 04-07 04-08 04-12 04-14 04-15 04-19 04-21 04-22 04-26', '04-28 04-29 05-06 05-10 05-12 05-17 05-19 05-20 05-24 05-26 05-27 05-28']
  } }
  ];
  /* 반 이름의 요일을 모두 모아서 판단: 'SP1 월목225/수315'는 월수목, 'SD1 315 TF'는 화금 */
  const group = cls => {
    const s = String(cls || ''), D = new Set();
    for (const r of s.match(/(?<![가-힣])[월화수목금](?:[\s/·,]*[월화수목금])*(?![가-힣])/g) || []) for (const c of r) D.add(c);
    for (const r of s.toUpperCase().split(/[^A-Z]+/)) if (/^(M|W|TH|T|F)+$/.test(r)) for (const c of r.match(/TH|[MWTF]/g)) D.add({ M: '월', W: '수', TH: '목', T: '화', F: '금' }[c]);
    return D.has('화') || D.has('금') ? '화금' : D.has('수') ? '월수목' : D.has('월') || D.has('목') ? '월목' : '';
  };
  const day = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const at = a => new Date(a[0], a[1] - 1, a[2]);
  /* 그날의 학기: 시작한 학기 중 가장 최근. 아직 아무것도 시작 안 했으면 첫 학기 */
  const termOf = (now = new Date()) => TERMS.filter(x => day(at(x.from)) <= day(now)).pop() || TERMS[0];
  const groups = (term = termOf()) => Object.keys(term.sess).filter(g => g !== '월목'); // 월목은 청담 반이라 고르기에는 안 보여요
  /* 레슨 수업일. cls = 반 이름 또는 요일('화금'), book = 'SD1-2'처럼 끝이 권 번호 */
  function lessonDate(cls, book, n, term = termOf()) {
    const g = group(cls), b = +String(book).split('-').pop(), L = (term.sess[g]?.[b - 1] || '').split(' ');
    const i = g === '월수목' ? Math.floor((n - 1) / 2) * 3 + (n - 1) % 2 : n - 1, m = L[i];
    return m ? new Date(term.from[0] + (+m.slice(0, 2) < term.from[1] ? 1 : 0), +m.slice(0, 2) - 1, +m.slice(3)) : null;
  }
  /* 남은 날짜: 아직 수업 전이면 before, 기간 안이면 left(0이면 오늘까지), 지나면 음수. 학기 기간이 아니면 null */
  function review(cls, book, n, now = new Date()) {
    const term = termOf(now), d = lessonDate(cls, book, n, term), t = day(now);
    const prev = TERMS[TERMS.indexOf(term) - 1], p = prev && lessonDate(cls, book, n, prev);
    if (p && t >= day(at(term.from)) && t <= day(p) + REVIEW_DAYS) return { date: p, before: false, left: day(p) + REVIEW_DAYS - t }; // 학기가 바뀌어도 남은 복습 기간
    if (!d || t < day(at(term.from)) || t > day(at(term.to)) + REVIEW_DAYS) return null;
    return { date: d, before: t < day(d), left: day(d) + REVIEW_DAYS - t };
  }
  /* 오늘 배우는 권. 새 권은 첫 수업 3일 전부터 먼저 보여 주고(now), 앞 권의 마지막 수업 다음 날부터 골라서 볼 수 있어요(open).
     수업일을 모르는 반은 null */
  const LEAD = 3;
  function books(cls, now = new Date()) {
    const term = termOf(now), t = day(now), R = [], prev = TERMS[TERMS.indexOf(term) - 1];
    for (let b = 1; b <= 3; b++) { const D = [1, 2, 3, 4, 5, 6, 7, 8].map(n => lessonDate(cls, 'x-' + b, n, term)).filter(Boolean).map(day); if (D.length) R.push({ b, a: D[0], z: D[D.length - 1] }) }
    if (!R.length) return null;
    const on = R.filter(x => t >= x.a - LEAD), cur = on[on.length - 1] || R[0];
    const open = R.filter((x, i) => x.b <= cur.b || (i && t > R[i - 1].z)).map(x => x.b), last = prev && lessonDate(cls, 'x-3', 8, prev);
    if (last && t <= day(last) + REVIEW_DAYS && !open.includes(3)) open.push(3); // 지난 학기 마지막 권은 복습 기간이 끝날 때까지
    return { now: cur.b, open };
  }
  window.DSSched = { TERMS, termOf, groups, group, lessonDate, review, books, REVIEW_DAYS };
})();
