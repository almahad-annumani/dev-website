/* Step-by-step quote form. All choices come from config.js (quoteForm). */
window.startQuote = function (k) {
  var S = k.S, Q = S.quoteForm, esc = k.esc, KEY = "shabakah-quote";
  var blank = { step: 0, reached: 0, audience: "", type: "", need: "", features: [], other: "", design: "", showAll: false, have: [], site: "", timeline: "", budget: "", notes: "",
    name: "", organisation: "", role: "", email: "", phone: "", prefer: "WhatsApp", done: false };
  var a = Object.assign({}, blank);
  try { Object.assign(a, JSON.parse(sessionStorage.getItem(KEY) || "{}")); } catch (e) {}
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function audience() { return Q.audiences.filter(function (x) { return x.id === a.audience; })[0]; }
  function setAudience(id) { if (a.audience !== id) { a.audience = id; a.type = ""; a.features = []; } }
  function template(id) { return k.list.filter(function (t) { return t.id === id; })[0]; }

  /* arriving from a button elsewhere on the site */
  var q = new URLSearchParams(location.search), wanted = template(q.get("template")), who = q.get("for");
  if (a.done && (wanted || who)) a = Object.assign({}, blank);
  if (who && Q.audiences.some(function (x) { return x.id === who; })) { setAudience(who); a.step = 0; }
  if (wanted) {
    a.design = wanted.id; a.step = 0;
    var match = Q.audiences.filter(function (x) { return x.group === wanted.group; })[0];
    if (!a.audience && match) setAudience(wanted.id === "committee" || wanted.id === "welfare" ? "committee" : match.id);
  }
  a.step = Math.min(a.step, Q.stepNames.length - 1);

  k.main.innerHTML = '<div class="wrap quote"><div class="q-side"><h1>' + esc(Q.heading) + '</h1><ol id="steps"></ol><p id="picked"></p></div><form id="form" novalidate></form></div>';
  var form = document.getElementById("form");

  function choice(kind, name, value, title, text, checked) {
    return '<label class="choice"><input type="' + kind + '" name="' + name + '" value="' + esc(value) + '"' + (checked ? " checked" : "") + "><span><b>" + esc(title) + "</b>" + (text ? "<small>" + esc(text) + "</small>" : "") + "</span></label>";
  }
  function set(legend, body, cls) { return "<fieldset><legend>" + esc(legend) + '</legend><div class="' + (cls || "choices") + '">' + body + "</div></fieldset>"; }
  function area(name, label) { return '<label class="lbl" for="f-' + name + '">' + label + '</label><textarea id="f-' + name + '" name="' + name + '" rows="3">' + esc(a[name]) + "</textarea>"; }

  var views = [
    function () {
      var cur = audience();
      return set("Who is the website for?", Q.audiences.map(function (x) { return choice("radio", "audience", x.id, x.name, x.text, a.audience === x.id); }).join("")) +
        (cur ? set("Which describes it best? (optional)", cur.types.map(function (t) { return choice("radio", "type", t, t, "", a.type === t); }).join(""), "choices small-choices") : "");
    },
    function () { return set("What do you need?", Q.needs.map(function (n) { return choice("radio", "need", n.name, n.name, n.text, a.need === n.name); }).join("")); },
    function () {
      return '<p>Tick anything you think you need. Leave it empty if you are unsure.</p>' +
        Q.featureGroups.filter(function (g) { return !g.for || g.for.indexOf(a.audience) > -1; }).map(function (g) {
          return set(g.name, g.items.map(function (i) { return choice("checkbox", "features", i, i, "", a.features.indexOf(i) > -1); }).join(""), "choices small-choices"); }).join("") +
        area("other", "Anything else? (optional)");
    },
    function () {
      var cur = audience(), group = cur ? cur.group : "";
      var fits = k.list.filter(function (t) { return t.group === group; });
      var shown = a.showAll || !fits.length ? k.list : fits;
      var chosen = template(a.design); if (chosen && shown.indexOf(chosen) < 0) shown = [chosen].concat(shown);
      return set("Choose a starting design (optional)", choice("radio", "design", "custom", "A custom design", "Something made for you", a.design === "custom") + choice("radio", "design", "", "Help me choose", "We will suggest a direction", a.design === "")) +
        '<div class="designs">' + shown.map(function (t) {
          return '<div><label><input type="radio" name="design" value="' + t.id + '"' + (a.design === t.id ? " checked" : "") + '><img src="images/thumbs/' + t.id + '.jpg" alt="" width="800" height="600" loading="lazy"><span>' + esc(t.name) + '</span></label><a href="templates/' + t.id + '.html" target="_blank" rel="noopener">View demo<span class="sr"> of ' + esc(t.name) + "</span></a></div>"; }).join("") + "</div>" +
        (fits.length && fits.length < k.list.length ? '<button type="button" class="btn outline" data-act="all">' + (a.showAll ? "Show suggested designs only" : "Show all " + k.list.length + " designs") + "</button>" : "");
    },
    function () {
      return set("What do you already have?", Q.haveOptions.map(function (h) { return choice("checkbox", "have", h, h, "", a.have.indexOf(h) > -1); }).join(""), "choices small-choices") +
        k.field("site", "Current website address (if you have one)", "text", 'inputmode="url"', a.site) +
        set("When would you like it?", Q.timelines.map(function (t) { return choice("radio", "timeline", t, t, "", a.timeline === t); }).join(""), "choices small-choices") +
        (Q.budgets.length ? set("Budget (optional)", Q.budgets.map(function (t) { return choice("radio", "budget", t, t, "", a.budget === t); }).join(""), "choices small-choices") : "") +
        area("notes", "Tell us about the project (optional)");
    },
    function () {
      return k.field("name", "Your name", "text", 'autocomplete="name"', a.name) +
        k.field("organisation", "Business, organisation or committee name (optional)", "text", 'autocomplete="organization"', a.organisation) +
        k.field("role", "Your role (optional)", "text", 'autocomplete="organization-title"', a.role) +
        '<div class="pair"><div>' + k.field("email", "Email", "email", 'autocomplete="email"', a.email) + "</div><div>" + k.field("phone", "Phone number", "tel", 'autocomplete="tel"', a.phone) + "</div></div>" +
        set("How should we reply?", ["WhatsApp", "Phone call", "Email"].map(function (p) { return choice("radio", "prefer", p, p, "", a.prefer === p); }).join(""), "choices small-choices");
    },
    function () {
      return '<dl class="review">' + rows().map(function (r) {
        return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1] || "Not given") + '</dd><button type="button" data-go="' + r[2] + '">Change<span class="sr"> ' + esc(r[0]) + "</span></button></div>"; }).join("") + "</dl>";
    }
  ];
  function rows() {
    var cur = audience(), t = template(a.design);
    var list = [["Website for", cur ? cur.name : "", 0], ["Type", a.type, 0], ["Need", a.need, 1], ["Features", a.features.join(", "), 2], ["Other features", a.other, 2],
      ["Design", t ? t.name + " template" : a.design === "custom" ? "Custom design" : "Help me choose", 3], ["Already have", a.have.join(", "), 4], ["Current website", a.site, 4], ["Timing", a.timeline, 4]];
    if (Q.budgets.length) list.push(["Budget", a.budget, 4]);
    return list.concat([["Project notes", a.notes, 4], ["Name", a.name, 5], ["Organisation", a.organisation, 5], ["Role", a.role, 5], ["Email", a.email, 5], ["Phone", a.phone, 5], ["Reply by", a.prefer, 5]]);
  }
  function summary() { return "Quote request\n" + rows().filter(function (r) { return r[1]; }).map(function (r) { return r[0] + ": " + r[1]; }).join("\n"); }

  /* a step must be valid before moving past it */
  function problemAt(step) {
    if (step === 0 && !audience()) return ["", "Choose who the website is for."];
    if (step === 1 && !a.need) return ["", "Choose what you need. Pick “I am not sure yet” if you would like advice."];
    if (step === 5) return k.checkPerson(function (key) { return String(a[key] || "").trim(); });
    return null;
  }

  function side() {
    document.getElementById("steps").innerHTML = Q.stepNames.map(function (n, i) {
      return "<li" + (i === a.step ? ' aria-current="step"' : "") + ">" + (i <= a.reached && !a.done ? '<button type="button" data-go="' + i + '">' + esc(n) + "</button>" : "<span>" + esc(n) + "</span>") + "</li>"; }).join("");
    var t = template(a.design);
    document.getElementById("picked").textContent = t ? "Chosen design: " + t.name : "";
  }
  function draw(focus) {
    side();
    var last = a.step === Q.stepNames.length - 1;
    form.innerHTML = '<p class="count">Step ' + (a.step + 1) + " of " + Q.stepNames.length + '</p><progress max="' + Q.stepNames.length + '" value="' + (a.step + 1) + '" aria-label="Progress"></progress><h2 tabindex="-1" id="step-title">' + esc(Q.stepNames[a.step]) + "</h2>" + views[a.step]() +
      '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true"><p id="status" role="status"></p>' +
      (last ? k.sendButtons() + '<div class="actions after"><button type="button" class="btn outline" data-act="back">Back</button><button type="button" class="btn outline" data-act="copy">Copy summary</button><button type="button" class="btn outline" data-act="reset">Start again</button></div><textarea id="copybox" rows="8" readonly hidden aria-label="Your quote summary"></textarea>'
        : '<div class="q-nav">' + (a.step ? '<button type="button" class="btn outline" data-act="back">Back</button>' : "<span></span>") + '<button class="btn primary" value="next">Continue</button></div>');
    if (focus) { var h = document.getElementById("step-title"); h.focus({ preventScroll: true }); form.scrollIntoView({ block: "start" }); }
  }
  function go(step) { a.step = step; a.reached = Math.max(a.reached, step); save(); draw(true); }
  function tryGo(step) {
    for (var i = 0; i < step; i++) {
      var p = problemAt(i);
      if (p) { if (i !== a.step) go(i); k.fail(p); return; }
    }
    go(step);
  }

  function read(el) {
    if (!el.name || el.name === "_gotcha") return;
    if (el.type === "checkbox") {
      var arr = a[el.name].filter(function (x) { return x !== el.value; }); if (el.checked) arr.push(el.value); a[el.name] = arr;
    } else if (el.name === "audience") {
      setAudience(el.value); a.reached = 0; draw(false); var again = form.querySelector('input[name="audience"]:checked'); if (again) again.focus();
    } else a[el.name] = el.value;
    save(); if (el.name === "design") side();
  }
  form.addEventListener("input", function (e) { if (e.target.type !== "radio" && e.target.type !== "checkbox") read(e.target); });
  form.addEventListener("change", function (e) { if (e.target.type === "radio" || e.target.type === "checkbox") read(e.target); });

  k.main.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.go !== undefined) tryGo(Number(b.dataset.go));
    else if (b.dataset.act === "back") go(a.step - 1);
    else if (b.dataset.act === "all") { a.showAll = !a.showAll; save(); draw(false); }
    else if (b.dataset.act === "reset") { a = Object.assign({}, blank); go(0); }
    else if (b.dataset.act === "copy") {
      var box = document.getElementById("copybox"), status = document.getElementById("status");
      var manual = function () { box.value = summary(); box.hidden = false; box.select(); status.textContent = "Select the text below and copy it."; };
      try { navigator.clipboard.writeText(summary()).then(function () { status.textContent = "Summary copied."; }, manual); } catch (err) { manual(); }
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (a.step < Q.stepNames.length - 1) { tryGo(a.step + 1); return; }
    for (var i = 0; i < a.step; i++) if (problemAt(i)) { tryGo(a.step); return; }
    var data = new FormData(), trap = form.querySelector("[name=_gotcha]").value;
    rows().forEach(function (r) { data.append(r[0] === "Email" ? "email" : r[0], r[1]); });
    data.append("_subject", "Quote request from " + a.name); if (trap) data.append("_gotcha", trap);
    k.send(e.submitter, "Quote request from " + a.name, summary(), data, function () {
      a = Object.assign({}, blank, { done: true }); save();
      document.getElementById("steps").innerHTML = ""; document.getElementById("picked").textContent = "";
      form.innerHTML = '<h2>Quote request sent</h2><p id="status" role="status"></p><a class="btn outline" href="index.html">Back to the home page</a>';
    });
  });
  draw(false);
};
