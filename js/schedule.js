/* 반 요일별 수업일 (운영시스템 27봄 회차표). 한 주기 = 책 한 권 = 레슨 8개.
   월수목은 한 주에 세 번 수업하고 Day1, Day2에 레슨 하나씩, Day3는 새 레슨이 없어요.
   학기가 바뀌면 TERM과 SESS만 바꿔요. 여기에 없는 기간은 날짜 대신 안내 문구만 보여요 */
(() => {
  const TERM = 2027, REVIEW_DAYS = 6; // 복습 권장 기간: 레슨 수업일부터 6일 뒤까지
  const SESS = {
  월목: ['03-04 03-08 03-11 03-15 03-18 03-22 03-25 03-29', '04-01 04-05 04-08 04-12 04-15 04-19 04-22 04-26', '04-29 05-06 05-10 05-17 05-20 05-24 05-27 05-28'],
  화금: ['03-02 03-05 03-09 03-12 03-16 03-19 03-23 03-26', '03-30 04-02 04-06 04-09 04-13 04-16 04-20 04-23', '04-27 04-30 05-07 05-11 05-14 05-18 05-21 05-25'],
  월수목: ['03-03 03-04 03-08 03-10 03-11 03-15 03-17 03-18 03-22 03-24 03-25 03-29', '03-31 04-01 04-05 04-07 04-08 04-12 04-14 04-15 04-19 04-21 04-22 04-26', '04-28 04-29 05-06 05-10 05-12 05-17 05-19 05-20 05-24 05-26 05-27 05-28']
  };
  const group = cls => {
    const s = String(cls || ''), T = s.toUpperCase().split(/[^A-Z]+/);
    if (/월\/?수\/?목/.test(s) || T.some(x => /^M\/?W\/?TH$/.test(x))) return '월수목';
    if (/월\/?목/.test(s) || T.some(x => /^(MTH|M|TH)$/.test(x))) return '월목';
    if (/화\/?금/.test(s) || T.some(x => /^(TF|T|F)$/.test(x))) return '화금';
    return '';
  };
  const day = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  /* 레슨 수업일. book = 'SD1-2'처럼 끝이 권 번호 */
  function lessonDate(cls, book, n) {
    const g = group(cls), b = +String(book).split('-').pop(), L = (SESS[g]?.[b - 1] || '').split(' ');
    const i = g === '월수목' ? Math.floor((n - 1) / 2) * 3 + (n - 1) % 2 : n - 1, m = L[i];
    return m ? new Date(TERM, +m.slice(0, 2) - 1, +m.slice(3)) : null;
  }
  /* 남은 날짜: 아직 수업 전이면 before, 기간 안이면 left(0이면 오늘까지), 지나면 음수. 학기 기간이 아니면 null */
  function review(cls, book, n, now = new Date()) {
    const d = lessonDate(cls, book, n), t = day(now);
    if (!d || t < day(new Date(TERM, 2, 1)) || t > day(new Date(TERM, 4, 31)) + REVIEW_DAYS) return null;
    return { date: d, before: t < day(d), left: day(d) + REVIEW_DAYS - t };
  }
  window.DSSched = { group, lessonDate, review, REVIEW_DAYS };
})();
