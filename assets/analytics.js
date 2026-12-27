/* CAG GROUP private visit counter (GoatCounter).
   Numbers are visible only in the owner's private GoatCounter dashboard
   after login. Nothing is shown on the page itself. */
(function () {
  var GOATCOUNTER_CODE = "caggroup";
  if (!GOATCOUNTER_CODE) return;

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter",
    "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
  document.head.appendChild(s);

  function classify(href) {
    if (/wa\.me|whatsapp/i.test(href)) return "whatsapp";
    if (/^tel:/i.test(href)) return "call";
    if (/^mailto:/i.test(href)) return "email";
    if (/instagram\.com/i.test(href)) return "instagram";
    if (/facebook\.com/i.test(href)) return "facebook";
    if (/tiktok\.com/i.test(href)) return "tiktok";
    if (/behance\.net/i.test(href)) return "behance";
    if (/linkedin\.com/i.test(href)) return "linkedin";
    if (/proj\/p\d+\.html/i.test(href)) return "project";
    if (/^https?:\/\//i.test(href)) return "external";
    return null;
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var kind = classify(a.getAttribute("href") || "");
    if (!kind) return;
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (window.goatcounter && window.goatcounter.count) {
        clearInterval(t);
        window.goatcounter.count({
          path: "click-" + kind,
          title: location.pathname,
          event: true,
          no_session: true
        });
      } else if (tries > 20) {
        clearInterval(t);
      }
    }, 100);
  }, true);
})();
