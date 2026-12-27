/* 네이버 검색광고 전환 추적 (프리미엄 로그분석). 2026-12-27 추가 */
(function () {
  var WA = "s_199b7bda7ae0";
  function ready(fn) {
    if (window.wcs) { fn(); return; }
    var t = setInterval(function () { if (window.wcs) { clearInterval(t); fn(); } }, 200);
    setTimeout(function () { clearInterval(t); }, 10000);
  }
  window.wcs_add = window.wcs_add || {};
  window.wcs_add["wa"] = WA;
  window._nasa = window._nasa || {};
  ready(function () {
    wcs.inflow("xn--vj1b521ahjcg6b85o.com");
    wcs_do(window._nasa);
  });
  // 전환 보내기: type 4 = 신청/예약(문의), 5 = 기타
  function conv(type) {
    ready(function () {
      var n = {}; n["cnv"] = wcs.cnv(type, "1");
      wcs_do(n);
    });
  }
  // 전화·카톡 상담 버튼 클릭 = 기타 전환(5)
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a || !a.href) return;
    if (a.href.indexOf("tel:") === 0 || a.href.indexOf("pf.kakao.com") !== -1) conv("5");
  }, true);
  // 견적문의 양식(Tally) 제출 = 신청 전환(4)
  window.addEventListener("message", function (e) {
    if (typeof e.data !== "string" || e.data.indexOf("Tally.FormSubmitted") === -1) return;
    conv("4");
  });
})();
