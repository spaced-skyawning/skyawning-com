/* 무엇을 검색해서 홈페이지에 들어왔는지 시각과 검색어만 적는다. 2026-12-28 추가
   이름·전화번호·IP·쿠키 번호는 보내지 않는다. */
(function () {
  var URL_ = "https://ezsytgrbpyfvlovntrpw.supabase.co", KEY = "sb_publishable_7VUMH7z9T0t_0G_uwxwfig_UDwRfbld";
  try {
    if (URL_.indexOf("https://") !== 0 || navigator.webdriver) return;
    if (/bot|crawl|spider|slurp|yeti|lighthouse|preview/i.test(navigator.userAgent)) return;
    // 휴대폰 화면으로 넘어올 때 앞 화면이 적어 둔 '온 곳'을 먼저 쓴다
    var ref = document.referrer, saved = sessionStorage.getItem("sd_ref");
    if (saved !== null) { sessionStorage.removeItem("sd_ref"); ref = saved; }
    var q = new URLSearchParams(location.search), src = "", word = "", key = "", host = "", rq = null;
    try { var u = new URL(ref); host = u.hostname; rq = u.searchParams; } catch (e) {}
    if (q.get("n_query") || q.get("n_keyword")) {
      src = "ad"; key = q.get("n_keyword") || ""; word = q.get("n_query") || key;
    } else if (/(^|\.)search\.naver\.com$/.test(host)) {
      src = "naver"; word = rq.get("query") || "";
    } else if (/(^|\.)google\.(com|co\.kr)$/.test(host)) {
      src = "google"; word = rq.get("q") || "";
    } else if (/(^|\.)search\.daum\.net$/.test(host)) {
      src = "daum"; word = rq.get("q") || "";
    } else return;
    // 새로고침하거나 뒤로 가기 해도 같은 방문은 한 번만 적는다
    var mark = src + "|" + word + "|" + (q.get("n_ad") || "");
    if (sessionStorage.getItem("sd_word") === mark) return;
    sessionStorage.setItem("sd_word", mark);
    fetch(URL_ + "/rest/v1/rpc/visit_word", {
      method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer",
      headers: { "Content-Type": "application/json", apikey: KEY },
      body: JSON.stringify({ src: src, word: word.slice(0, 60), kw: key.slice(0, 60) })
    }).catch(function () {});
  } catch (e) {}
})();
