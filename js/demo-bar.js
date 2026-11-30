(function () {
  var S = window.SITE; if (!S) return;
  var id = document.body.dataset.template;
  var quote = "../quote.html?template=" + id;
  document.documentElement.style.setProperty("--brand-accent", S.branding.colors.accent);
  var bar = document.createElement("div"); bar.className = "sample";
  function add(tag, text, href, cls) {
    var e = document.createElement(tag); e.textContent = text;
    if (href) e.href = href; if (cls) e.className = cls; bar.appendChild(e);
  }
  add("span", S.demoBar.note);
  add("a", S.demoBar.back, "../templates.html#" + id);
  add("a", S.demoBar.whatsapp, "https://wa.me/" + S.contact.whatsapp + "?text=" + encodeURIComponent(S.contact.whatsappMessage));
  add("a", S.demoBar.quote, quote, "go");
  document.body.appendChild(bar);
  /* buttons inside the sample layout also lead to the quote form */
  document.querySelectorAll("[data-quote]").forEach(function (a) { a.href = quote; });
})();
