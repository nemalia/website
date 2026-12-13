// Cookieless audience count (GoatCounter, hosted in the EU). No cookie, no
// identifier stored in the browser: one image request per page view, and one
// per tracked click (elements with data-count="event-name"). Campaign tags
// (utm_*) on the page address are passed on, and nothing else from the query.
(function () {
  var SITE = "https://nemalia.goatcounter.com/count";
  if (location.hostname !== "nemalia.ai" && location.hostname !== "www.nemalia.ai") return;
  if (navigator.webdriver) return;
  function send(params) {
    var q = Object.keys(params).map(function (k) { return k + "=" + encodeURIComponent(params[k]); }).join("&");
    var img = new Image();
    img.src = SITE + "?" + q + "&rnd=" + Math.random().toString(36).slice(2);
  }
  function campaign() {
    var keep = [];
    location.search.replace(/^\?/, "").split("&").forEach(function (pair) {
      if (/^utm_[a-z]+=/i.test(pair)) keep.push(pair);
    });
    return keep.length ? "?" + keep.join("&") : "";
  }
  send({
    p: location.pathname,
    q: campaign(),
    t: document.title,
    r: document.referrer,
    s: [screen.width, screen.height, window.devicePixelRatio || 1].join(",")
  });
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-count]") : null;
    if (el) send({ p: el.getAttribute("data-count"), t: el.textContent.trim().slice(0, 80), e: "true" });
  }, true);
})();
