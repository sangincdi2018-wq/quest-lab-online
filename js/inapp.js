/* 카카오톡 등 앱 안 브라우저에서는 소리·마이크가 막히는 경우가 많아요.
   카카오톡이면 기본 브라우저(크롬·사파리)로 자동으로 다시 열고, 다른 앱이면 안내 띠를 보여요. */
(function () {
  var ua = navigator.userAgent || '';
  var kakao = /KAKAOTALK/i.test(ua);
  var other = /Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|DaumApps|everytimeApp|BAND\//i.test(ua);
  if (!kakao && !other) return;
  var url = location.href;
  if (kakao) {
    var tried = false;
    try { tried = sessionStorage.getItem('ql-ext') === '1'; sessionStorage.setItem('ql-ext', '1'); } catch (e) { }
    if (!tried) { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(url); }
  }
  if (/Line\//i.test(ua) && !/openExternalBrowser=1/.test(url)) {
    location.href = url + (url.indexOf('?') < 0 ? '?' : '&') + 'openExternalBrowser=1'; return;
  }
  function bar() {
    var d = document.createElement('div');
    d.setAttribute('role', 'alert');
    d.style.cssText = 'position:sticky;top:0;z-index:50;background:#ffe14d;color:#222;padding:12px 14px;font:700 15px/1.45 system-ui,sans-serif;text-align:center';
    d.innerHTML = '이 화면에서는 소리와 녹음이 안 될 수 있어요.<br><span style="font-weight:500">오른쪽 위 ⋮ 또는 공유 버튼 → <b>다른 브라우저로 열기</b>(크롬·사파리)를 눌러 주세요.</span>'
      + (kakao ? '<br><button type="button" style="margin-top:8px;font:inherit;padding:8px 16px;border-radius:99px;border:0;background:#222;color:#fff">기본 브라우저로 열기</button>' : '');
    document.body.insertBefore(d, document.body.firstChild);
    var b = d.querySelector('button');
    if (b) b.onclick = function () { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(url); };
  }
  if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);
})();
