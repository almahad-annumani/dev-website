(function () {
  var S = window.SITE;
  var main = document.getElementById("main");
  if (!S) { main.innerHTML = '<p style="padding:40px">The site settings did not load. Check config.js for a missing comma or quote mark.</p>'; return; }
  var page = document.body.dataset.page;
  var C = S.contact, B = S.buttons;
  var $ = function (s) { return document.querySelector(s); };
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var vars = { accent: "accent", accentText: "accent-text", text: "text", background: "bg", panel: "panel", dark: "dark" };
  Object.keys(vars).forEach(function (k) { if (S.branding.colors[k]) document.documentElement.style.setProperty("--" + vars[k], S.branding.colors[k]); });
  if (S.branding.favicon) { var l = document.createElement("link"); l.rel = "icon"; l.href = S.branding.favicon; document.head.appendChild(l); }

  var wa = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(C.whatsappMessage);
  var tel = "tel:" + C.phoneLink, mail = "mailto:" + C.email;
  var quote = "quote.html";
  function btn(label, href, cls, extra) { return '<a class="btn ' + (cls || "") + '" href="' + esc(href) + '"' + (extra || "") + ">" + esc(label) + "</a>"; }
  var ext = ' target="_blank" rel="noopener"';
  function logo(src) {
    return src ? '<img src="' + esc(src) + '" alt="' + esc(S.company.name) + '" style="height:' + S.branding.logoHeight + 'px">'
      : '<span class="logo-slot">Your logo</span><span class="logo-name">' + esc(S.company.name) + "</span>";
  }

  /* header, footer and phone action bar */
  $("#header").innerHTML = '<a class="brand" href="index.html">' + logo(S.branding.logo) + '</a><nav aria-label="Main">' +
    S.nav.map(function (n) { return '<a href="' + n.href + '"' + (n.href === page + ".html" ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>"; }).join("") +
    "</nav>" + btn(B.quote, quote, "primary head-cta");
  var socials = Object.keys(S.social).filter(function (k) { return S.social[k]; })
    .map(function (k) { return '<a href="' + esc(S.social[k]) + '"' + ext + ">" + k.charAt(0).toUpperCase() + k.slice(1) + "</a>"; }).join("");
  $("#footer").innerHTML = '<div class="wrap foot"><div><div class="brand">' + logo(S.branding.logoDarkBackground) + "</div><p>" + esc(S.footer.note) + "</p></div>" +
    '<div><h2>Pages</h2>' + S.nav.map(function (n) { return '<a href="' + n.href + '">' + esc(n.label) + "</a>"; }).join("") + "</div>" +
    '<div><h2>Contact</h2><a href="' + tel + '">' + esc(C.phoneDisplay) + '</a><a href="' + mail + '">' + esc(C.email) + "</a><p>" + esc(C.area) + "<br>" + esc(C.hours) + "</p>" + socials + "</div>" +
    "<div>" + btn(B.quote, quote, "primary") + btn(B.whatsapp, wa, "light", ext) + "</div></div>" +
    '<p class="wrap copy">&copy; ' + new Date().getFullYear() + " " + esc(S.company.name) + "</p>";
  $("#dock").innerHTML = btn(B.call, tel) + btn(B.whatsapp, wa, "", ext) + (page === "quote" ? btn(B.email, mail) : btn(B.quote, quote, "primary"));

  function band() {
    return '<section class="band"><div class="wrap"><div><h2>' + esc(S.home.band.heading) + "</h2><p>" + esc(S.home.band.text) + '</p></div><div class="actions">' +
      btn(B.quote, quote, "ink") + btn(B.whatsapp, wa, "outline", ext) + "</div></div></section>";
  }
  var list = S.templates.filter(function (t) { return !t.hidden; });
  function shot(t, lazy) { return '<img src="images/thumbs/' + t.id + '.jpg" alt="' + esc(t.name) + ' sample design" width="800" height="600"' + (lazy ? ' loading="lazy"' : "") + ">"; }

  function byId(id) { return list.filter(function (t) { return t.id === id; })[0]; }
  function quoteFor(t) { return "quote.html?template=" + t.id; }
  function projectCard(p) {
    var W = S.workPage, a = S.quoteForm.audiences.filter(function (x) { return x.id === p.group; })[0];
    return '<article data-group="' + esc(p.group) + '"><div class="frame">' + (p.placeholder ? '<span class="tag">Placeholder</span>' : "") +
      '<img src="' + esc(p.image) + '" alt="' + (p.placeholder ? "Space for a project screenshot" : "Screenshot of " + esc(p.name)) + '" width="1200" height="800" loading="lazy"></div><h3>' + esc(p.name) + '</h3><p class="kind">' + esc(p.type) + "</p><p>" + esc(p.summary) + '</p><ul class="did">' +
      p.services.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><div class="actions">' + btn(W.similar, "quote.html" + (a ? "?for=" + a.id : ""), "primary") + (p.url ? btn(W.visit, p.url, "outline", ext) : "") + "</div></article>";
  }
  function head(title, intro) {
    return '<section class="wrap page-head"><div><h1>' + esc(title) + "</h1><p>" + esc(intro) + '</p></div><div class="actions">' + btn(B.quote, quote, "primary") + btn(B.enquire, "contact.html", "outline") + "</div></section>";
  }
  /* filter buttons: returns markup, then call wireTabs() */
  function tabs(items) { return '<div class="tabs" role="group" aria-label="Filter">' + items.map(function (i, n) { return '<button type="button" data-filter="' + i[0] + '" aria-pressed="' + (n === 0) + '">' + esc(i[1]) + "</button>"; }).join("") + "</div>"; }
  function wireTabs(apply) {
    var all = document.querySelectorAll("[data-filter]");
    all.forEach(function (b) { b.addEventListener("click", function () { all.forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); apply(b.dataset.filter); }); });
  }

  if (page === "index") {
    var H = S.home, SP = S.servicesPage;
    var secondary = S.templateGroups.filter(function (g) { return !g.primary; });
    main.innerHTML =
      '<section class="hero wrap"><h1>' + esc(H.heading) + '</h1><div class="hero-side"><p>' + esc(H.intro) + '</p><div class="actions">' +
      btn(B.quote, quote, "primary") + btn(B.templates, "templates.html", "outline") + "</div></div></section>" +
      '<section class="audiences"><div class="wrap"><h2>' + esc(H.audiencesHeading) + "</h2>" + H.audiences.map(function (a) {
        var t = byId(a.template);
        return '<article class="aud">' + (t ? '<a class="frame" href="templates/' + t.id + '.html">' + shot(t) + "</a>" : "") + "<div><h3>" + esc(a.name) + "</h3><p>" + esc(a.text) + "</p><ul>" + a.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") +
          '</ul><div class="actions">' + btn(B.startQuote, "quote.html?for=" + a.for, "primary") + btn(B.templates, "templates.html#cat-" + a.for, "outline") + "</div></div></article>"; }).join("") + "</div></section>" +
      '<section class="wrap sec"><div class="row-head"><h2>' + esc(H.servicesHeading) + "</h2>" + btn("All services", "services.html", "outline") + '</div><div class="svc-cols">' + SP.groups.map(function (g) {
        return "<div><h3>" + esc(g.name) + "</h3><ul>" + g.items.map(function (i) { return "<li>" + esc(i.name) + "</li>"; }).join("") + "</ul></div>"; }).join("") + '</div><div class="actions">' + btn(B.enquire, "contact.html", "primary") + "</div></section>" +
      '<section class="showcase"><div class="wrap"><div class="row-head"><h2>' + esc(H.workHeading) + "</h2>" + btn("See our work", "work.html", "outline") + "</div>" +
      (S.workPage.projects.length ? '<div class="cards three">' + S.workPage.projects.slice(0, 3).map(projectCard).join("") + "</div>" : "<p>" + esc(S.workPage.emptyText) + "</p>") + "</div></section>" +
      '<section class="process"><div class="wrap sec"><h2>' + esc(H.processHeading) + "</h2><ol>" + H.process.map(function (p) { return "<li><h3>" + esc(p.name) + "</h3><p>" + esc(p.text) + "</p></li>"; }).join("") +
      '</ol><div class="actions">' + btn(B.startQuote, quote, "primary") + "</div></div></section>" +
      '<section class="wrap sec split"><div><h2>' + esc(H.faqHeading) + "</h2>" + btn(B.enquire, "contact.html", "outline") + "</div><div>" +
      H.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("") + "</div></section>" +
      '<section class="wrap secondary"><h2>' + esc(H.secondaryHeading) + '</h2><ul class="index">' +
      list.filter(function (t) { return secondary.some(function (g) { return g.id === t.group; }); }).map(function (t) { return '<li><a href="templates.html#' + t.id + '">' + esc(t.name) + "</a></li>"; }).join("") + "</ul></section>" + band();
  }

  if (page === "services") {
    var P0 = S.servicesPage;
    main.innerHTML = head(P0.heading, P0.intro) +
      '<section class="process"><div class="wrap sec"><h2>' + esc(P0.stackHeading) + '</h2><div class="stack">' + P0.stack.map(function (x) { return "<div><h3>" + esc(x.name) + "</h3><p>" + esc(x.text) + "</p></div>"; }).join("") + "</div><p>" + esc(P0.stackNote) + "</p>" +
      (P0.technologies.length ? "<p>Tools we use: " + P0.technologies.map(esc).join(", ") + "</p>" : "") + "</div></section>" +
      '<div class="wrap">' + P0.groups.map(function (g) {
        return '<section class="split svc-group"><h2>' + esc(g.name) + "</h2><div>" + g.items.map(function (i) {
          return '<div class="service"><div><h3>' + esc(i.name) + "</h3><p>" + esc(i.text) + '</p><ul class="did">' + i.includes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" + btn(B.enquire, "contact.html?about=" + encodeURIComponent(i.name), "outline") + "</div>"; }).join("") + "</div></section>"; }).join("") + "</div>" + band();
  }

  if (page === "work") {
    var W = S.workPage, ps = W.projects;
    var used = S.templateGroups.filter(function (g) { return ps.some(function (p) { return p.group === g.id; }); });
    main.innerHTML = head(W.heading, W.intro) + '<section class="wrap catalogue">' +
      (ps.length ? (used.length > 1 ? tabs([["all", "All projects"]].concat(used.map(function (g) { return [g.id, g.name]; }))) : "") + '<div class="cards three">' + ps.map(projectCard).join("") + "</div>"
        : '<p class="empty">' + esc(W.emptyText) + '</p><div class="actions">' + btn(B.templates, "templates.html", "outline") + "</div>") + "</section>" + band();
    wireTabs(function (f) { document.querySelectorAll(".catalogue article").forEach(function (a) { a.hidden = f !== "all" && a.dataset.group !== f; }); });
  }

  if (page === "templates") {
    var T = S.templatesPage;
    var groups = S.templateGroups.map(function (g) { return { id: g.id, name: g.name, primary: g.primary, items: list.filter(function (t) { return t.group === g.id; }) }; }).filter(function (g) { return g.items.length; });
    var prim = groups.filter(function (g) { return g.primary; }), sec = groups.filter(function (g) { return !g.primary; });
    function card(t) {
      return '<article id="' + t.id + '"><a class="frame" href="templates/' + t.id + '.html">' + shot(t, true) + "</a><h3>" + esc(t.name) + "</h3><p>" + esc(t.text) + "</p>" +
        (T.showReferences && t.reference ? '<p class="ref">Layout reference: <a href="' + esc(t.reference.url) + '"' + ext + ">" + esc(t.reference.name) + "</a> (no affiliation)</p>" : "") +
        '<div class="actions">' + btn(B.useDesign, quoteFor(t), "primary") + btn(B.viewDemo, "templates/" + t.id + ".html", "outline") + "</div></article>";
    }
    function block(g) { return '<section id="cat-' + g.id + '" data-group="' + g.id + '" data-primary="' + g.primary + '"><h2>' + esc(g.name) + '</h2><div class="cards' + (g.primary ? "" : " three") + '">' + g.items.map(card).join("") + "</div></section>"; }
    main.innerHTML = head(T.heading, T.intro) + '<div class="wrap catalogue">' +
      tabs([["all", T.allLabel]].concat(prim.map(function (g) { return [g.id, g.name]; })).concat(sec.length ? [["more", T.secondaryHeading]] : [])) +
      prim.map(block).join("") + (sec.length ? '<div class="more"><p class="more-title">' + esc(T.secondaryHeading) + "</p>" + sec.map(block).join("") + "</div>" : "") + "</div>" + band();
    function filter(f) {
      document.querySelectorAll(".catalogue section").forEach(function (s) { s.hidden = !(f === "all" || s.dataset.group === f || (f === "more" && s.dataset.primary === "false")); });
      var more = $(".more"); if (more) { more.hidden = !more.querySelector("section:not([hidden])"); }
    }
    wireTabs(filter);
    var hash = location.hash.slice(1);
    if (hash) setTimeout(function () {
      var tab = $('[data-filter="' + hash.replace("cat-", "") + '"]');
      if (hash.indexOf("cat-") === 0 && tab) tab.click();
      var el = document.getElementById(hash); if (el) el.scrollIntoView();
    }, 60);
  }

  if (page === "contact") {
    var P = S.contactPage, q = new URLSearchParams(location.search), about = q.get("about");
    function way(title, value, label, href, e) { return '<div class="way"><div><h3>' + title + "</h3><p>" + esc(value) + "</p></div>" + btn(label, href, "outline", e) + "</div>"; }
    main.innerHTML = '<section class="wrap page-head"><div><h1>' + esc(P.heading) + "</h1><p>" + esc(P.intro) + '</p></div></section><div class="wrap contact"><div>' +
      '<div class="quote-box"><h2>' + esc(P.quoteHeading) + "</h2><p>" + esc(P.quoteText) + "</p>" + btn(B.startQuote, quote, "ink") + "</div>" +
      way("WhatsApp", C.phoneDisplay, B.whatsapp, wa, ext) + way("Phone", C.phoneDisplay, B.call, tel) + way("Email", C.email, B.email, mail) +
      '<p class="hours">' + esc(C.area) + "<br>" + esc(C.hours) + "</p></div>" +
      '<form id="form" novalidate><h2>' + esc(P.formHeading) + "</h2>" +
      field("name", "Your name", "text", 'autocomplete="name"') + field("organisation", "Business or organisation (optional)", "text", 'autocomplete="organization"') +
      '<div class="pair"><div>' + field("email", "Email", "email", 'autocomplete="email"') + "</div><div>" + field("phone", "Phone number", "tel", 'autocomplete="tel"') + "</div></div>" +
      '<label for="f-message">Your message</label><textarea id="f-message" name="message" rows="6">' + (about ? "I would like to ask about: " + esc(about) + "\n" : "") + "</textarea>" +
      '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">' +
      '<p id="status" role="status"></p>' + sendButtons() + "</form></div>";

    $("#form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = ev.target, d = new FormData(f), v = function (k) { return (d.get(k) || "").trim(); };
      var problem = checkPerson(v) || (!v("message") ? ["message", "Add a short message."] : null);
      if (problem) { fail(problem); return; }
      var text = [["Name", "name"], ["Organisation", "organisation"], ["Email", "email"], ["Phone", "phone"], ["Message", "message"]]
        .filter(function (r) { return v(r[1]); }).map(function (r) { return r[0] + ": " + v(r[1]); }).join("\n");
      send(ev.submitter, "General enquiry from " + v("name"), text, d, function () { f.reset(); });
    });
  }

  /* shared by the contact form and the quote form */
  function field(name, label, kind, extra, value) { return '<label for="f-' + name + '">' + label + '</label><input id="f-' + name + '" name="' + name + '" type="' + kind + '" value="' + esc(value || "") + '" ' + (extra || "") + ">"; }
  function sendButtons() {
    return '<div class="actions">' + (S.form.endpoint ? '<button class="btn primary" value="post">Send now</button>'
      : '<button class="btn primary" value="wa">Send on WhatsApp</button><button class="btn outline" value="mail">Send by email</button>') + "</div>" +
      (S.form.endpoint ? "" : '<p class="small">Your message opens in WhatsApp or your email app. Press send there to finish.</p>');
  }
  function checkPerson(v) {
    return !v("name") ? ["name", "Enter your name."] : (!v("email") && !v("phone")) ? ["email", "Enter an email address or a phone number so we can reply."] :
      (v("email") && !/^\S+@\S+\.\S+$/.test(v("email"))) ? ["email", "Check the email address. It should look like name@example.com."] : null;
  }
  function fail(problem) { var s = $("#status"); s.className = "error"; s.textContent = problem[1]; var el = $("#f-" + problem[0]); if (el) el.focus(); }
  function send(button, subject, text, data, done) {
    var status = $("#status"), how = button && button.value ? button.value : (S.form.endpoint ? "post" : "wa");
    status.className = "";
    if (how === "post") {
      if (data.get("_gotcha")) return;
      status.textContent = "Sending.";
      if (button) button.disabled = true;
      fetch(S.form.endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw 0; done(); var s = $("#status"); if (s) s.textContent = S.form.successMessage; })
        .catch(function () { if (button) button.disabled = false; status.className = "error"; status.textContent = "It was not sent. Try again, or email " + C.email + "."; });
    } else if (how === "mail") {
      status.textContent = "Opening your email app. Press send there to finish.";
      location.href = mail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    } else {
      status.textContent = "Opening WhatsApp. Press send there to finish.";
      window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    }
  }

  if (page === "quote" && window.startQuote) window.startQuote({ S: S, main: main, esc: esc, list: list, field: field, sendButtons: sendButtons, checkPerson: checkPerson, fail: fail, send: send });
})();
