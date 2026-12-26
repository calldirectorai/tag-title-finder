/* Tag & Title Finder sitewide helpers: Open now badges, agency claim box, chat assistant loader. */
(function () {
  "use strict";
  var d = document, page = (d.body && d.body.getAttribute("data-page")) || "";
  function ev(name, p) { try { if (window.gtag) gtag("event", name, p || {}); } catch (e) {} }

  /* ---------- Posted hours (minutes after midnight, Eastern). [] = closed, null = unknown ----------
     Days: 0 Sun ... 6 Sat. Only agencies whose posted hours are specific enough are listed. */
  var WK = function (o, c) { return [o, c]; };
  function week(sun, mon, tue, wed, thu, fri, sat) { return [sun, mon, tue, wed, thu, fri, sat]; }
  function mf(o, c, sat, sun) { var w = WK(o, c); return week(sun, w, w, w, w, w, sat); }
  var X = [], U = null;
  var HOURS = {
    "all-wheels-tag-title-services": mf(570, 1080, WK(600, 900), X),
    "america-tag-and-title-service": mf(570, 1110, WK(600, 900), X),
    "casa-escobar-tag-title-services": mf(540, 1020, X, X),
    "columbia-tag-and-title": mf(540, 1020, U, X),
    "downtown-tag-title": mf(480, 1080, WK(480, 960), X),
    "golden-tag-title-services": mf(540, 1200, WK(540, 1200), WK(540, 1200)),
    "inpalm-solutions-tag-title": mf(600, 1140, WK(600, 1080), X),
    "koph-tag-title": mf(540, 1080, X, X),
    "majic-tag-and-title": mf(510, 1050, WK(510, 750), X),
    "maryland-express-speedy-tag-title-woodlawn": mf(600, 1080, WK(600, 960), X),
    "maryland-express-tag-title-halethorpe": mf(540, 1020, WK(600, 1020), X),
    "maryland-premier-tag-title-n-e-baltimore": mf(600, 1080, WK(600, 900), X),
    "maryland-premier-tag-title-s-w-baltimore": mf(600, 1200, WK(600, 1020), WK(600, 1080)),
    "mpr-business-solutions": mf(600, 1110, X, X),
    "mr-auto-tag-title-service-llc": mf(570, 1080, WK(600, 960), X),
    "pikesville-tag-and-title": mf(600, 1140, WK(600, 1020), X),
    "portillo-agency": mf(540, 1020, U, U),
    "rockville-auto-tag-title": mf(540, 1080, WK(540, 780), X),
    "sun-tag-and-title": mf(540, 1170, WK(540, 1170), WK(540, 1170)),
    "tag-and-title-now-ellicott-city": week(U, WK(480, 1200), WK(480, 1110), WK(480, 1200), WK(480, 1200), WK(480, 1200), WK(480, 1050)),
    "tag-title-agent-service": week(X, X, X, X, WK(540, 1080), WK(540, 1080), WK(720, 1020))
  };

  function nowET() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[o.weekday], min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { return null; }
  }
  function fmt(m) {
    var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? "PM" : "AM", h12 = h % 12 || 12;
    return h12 + (mm ? ":" + (mm < 10 ? "0" : "") + mm : "") + " " + ap;
  }
  var DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  /* Returns {open:bool,text:string} or null when we can't say. */
  function status(slug) {
    var h = HOURS[slug], n = nowET();
    if (!h || !n) return null;
    var today = h[n.day];
    if (today === null) return null;
    if (today.length && n.min >= today[0] && n.min < today[1]) {
      return { open: true, text: "Open now, until " + fmt(today[1]) };
    }
    if (today.length && n.min < today[0]) return { open: false, text: "Closed now, opens at " + fmt(today[0]) };
    for (var i = 1; i <= 7; i++) {
      var dd = (n.day + i) % 7, x = h[dd];
      if (x === null) return { open: false, text: "Closed now" };
      if (x.length) return { open: false, text: "Closed now, opens " + (i === 1 ? "tomorrow" : DN[dd]) + " at " + fmt(x[0]) };
    }
    return { open: false, text: "Closed now" };
  }

  var css = d.createElement("style");
  css.textContent =
    ".ttf-open{display:inline-block;margin:6px 0 4px;padding:3px 10px;border-radius:999px;font:600 13px/1.4 'Source Sans 3',system-ui,sans-serif;border:1.5px solid}" +
    ".ttf-open.y{color:#14532d;background:#dcfce7;border-color:#86efac}.ttf-open.n{color:#7f1d1d;background:#fee2e2;border-color:#fca5a5}" +
    ".ttf-open small{font-weight:400;opacity:.8;margin-left:4px}" +
    ".ttf-claim{margin:32px 0 8px;padding:18px 20px;border:1.5px dashed #172233;border-radius:12px;background:#fff;max-width:820px}" +
    ".ttf-claim h2{margin:0 0 6px;font-size:24px}.ttf-claim p{margin:0 0 12px}" +
    ".ttf-claim a.b{display:inline-block;padding:10px 16px;border-radius:8px;background:#172233;color:#fff;text-decoration:none;font-weight:600;margin:0 8px 6px 0}" +
    ".ttf-claim a.l{display:inline-block;padding:10px 4px;font-weight:600}" +
    "a.btn:not(.primary){color:#172233!important}";
  d.head.appendChild(css);

  function badge(slug, small) {
    var s = status(slug);
    if (!s) return null;
    var b = d.createElement("span");
    b.className = "ttf-open " + (s.open ? "y" : "n");
    b.textContent = s.text;
    if (!small) { var sm = d.createElement("small"); sm.textContent = "(posted hours; call ahead on holidays)"; b.appendChild(sm); }
    return b;
  }

  /* Business menu links, December 31 notice and the "work vehicle" box. Added here so account syncs of single pages can't drop them. */
  (function () {
    var path = location.pathname, isEs = d.documentElement.lang === "es" || /placas|renovacion|transferencia/.test(path);
    var st = d.createElement("style");
    st.textContent =
      "header.site nav{display:flex;flex-wrap:wrap;row-gap:4px;align-items:center}header.site nav a.biz-l{color:#172233;font-weight:600}header.site nav a.ag-l{background:#E0A800;border-radius:999px;padding:3px 12px}header.site nav a.ag-l:hover{background:#FFD24A}" +
      ".ttf-dl{background:#172233;color:#fff;font:600 15px/1.4 'Source Sans 3',system-ui,sans-serif}.ttf-dl a{display:block;max-width:1040px;margin:0 auto;padding:10px 20px;color:#fff;text-decoration:none}.ttf-dl u{color:#FFD24A;text-underline-offset:3px}" +
      ".ttf-biz{margin:1.6em 0;padding:18px 20px;border:1px solid #D5DAE1;border-left:5px solid #E0A800;border-radius:12px;background:#fff;max-width:820px}.ttf-biz h2{margin:0 0 6px}.ttf-biz p{margin:0}.ttf-biz a{font-weight:600}";
    d.head.appendChild(st);
    var nav = d.querySelector("header.site nav");
    if (nav) {
      [["/maryland/business-vehicles/", isEs ? "Para negocios" : "For business"], ["/maryland/list-your-agency/", isEs ? "Para agencias" : "For agencies"]].forEach(function (l) {
        var a = nav.querySelector('a[href="' + l[0] + '"]');
        if (!a) { a = d.createElement("a"); a.href = l[0]; a.textContent = l[1]; nav.appendChild(a); }
        a.className = "biz-l" + (l[0].indexOf("list-your-agency") > 0 ? " ag-l" : "");
        a.addEventListener("click", function () { ev("menu_biz_click", { to: l[0] }); });
      });
    }
    /* Notice ends by itself at midnight Eastern when December 31, 2026 is over */
    var hd = d.querySelector("header.site");
    if (hd && Date.now() < Date.UTC(2027, 0, 1, 5) && path.indexOf("/out-of-state-plates") < 0) {
      var n = d.createElement("div"); n.className = "ttf-dl";
      n.innerHTML = '<a href="/maryland/out-of-state-plates/">' + (isEs
        ? "¿Placas de otro estado en Maryland? La exención de impuestos termina el 31 de diciembre. <u>Vea sus fechas (en inglés)</u>"
        : "Out-of-state plates in Maryland? A tax break ends December 31. <u>Check your dates</u>") + "</a>";
      n.firstChild.addEventListener("click", function () { ev("deadline_notice_click", { page_type: page }); });
      hd.parentNode.insertBefore(n, hd);
    }
    var bar = d.querySelector(".ttf-dl");
    if (bar && path.indexOf("/list-your-agency") < 0) {
      var a3 = d.createElement("a"); a3.className = "own"; a3.href = "/maryland/list-your-agency/#services";
      a3.innerHTML = isEs ? "¿Tiene una agencia? <u>Vea los servicios</u>" : "Own an agency? <u>See our services</u>";
      a3.addEventListener("click", function () { ev("agency_services_click", { place: "top", topic: path }); });
      bar.appendChild(a3);
      st.textContent += ".ttf-dl a.own{display:none}@media (min-width:900px){.ttf-dl{display:flex;justify-content:space-between;padding:0 max(20px,calc((100% - 1000px)/2))}.ttf-dl a,.ttf-dl a.own{display:block;margin:0;padding:10px 0}}";
    }
    /* Services for agency owners: on every page except the agency page itself */
    var AG = "/maryland/list-your-agency/";
    if (path.indexOf(AG) < 0) {
      if (hd && !d.querySelector(".ttf-dl")) {
        var n2 = d.createElement("div"); n2.className = "ttf-dl";
        n2.innerHTML = '<a href="' + AG + '#services">' + (isEs ? "¿Tiene una agencia de títulos y placas? <u>Vea los servicios (en inglés)</u>" : "Own a tag and title agency? <u>See services built for you</u>") + "</a>";
        n2.firstChild.addEventListener("click", function () { ev("agency_services_click", { place: "top", topic: path }); });
        hd.parentNode.insertBefore(n2, hd);
      }
      var st2 = d.createElement("style");
      st2.textContent = ".ttf-ag{background:#172233;color:#fff;margin-top:48px;padding:30px 0 32px}.ttf-ag + footer{margin-top:0}.ttf-ag .in{max-width:1040px;margin:0 auto;padding:0 20px}.ttf-ag h2{color:#fff;margin:0 0 6px;font-size:32px}.ttf-ag .ld{margin:0 0 18px;color:#D5DAE1}" +
        ".ttf-ag ul{list-style:none;margin:0 0 20px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px}.ttf-ag li{border:1px solid #48566B;border-radius:12px;padding:14px 16px;font-size:16px;line-height:1.45}.ttf-ag li b{display:block;font:600 21px/1.15 'Saira Condensed','Arial Narrow',sans-serif;color:#FFD24A;margin-bottom:4px}" +
        ".ttf-ag .go{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center}.ttf-ag .go a.m{background:#E0A800;color:#172233;font-weight:600;text-decoration:none;border-radius:8px;padding:12px 20px}.ttf-ag .go a.m:hover{background:#FFD24A}.ttf-ag .go a.t{color:#fff;font-weight:600}.ttf-ag .by{margin:16px 0 0;font-size:14px;color:#D5DAE1}@media (max-width:600px){.ttf-ag li{padding:10px 14px}.ttf-ag .by{padding-right:70px}.ttf-ag .go a.m{flex:1 1 100%;text-align:center}}";
      d.head.appendChild(st2);
      var C = isEs ? { h: "¿Tiene una agencia de títulos y placas?", l: "Servicios hechos para el trabajo de su mostrador.", i: [["Recepcionista con IA", "Contesta de día y de noche en español, inglés o francés, y les dice qué llevar."], ["Sitio web, Google y ChatGPT", "Para que los conductores de su zona lo encuentren."], ["Revisión de teléfonos gratis", "Sus líneas, su equipo y su factura."], ["Lugar destacado en su ciudad", "Gratis hasta el 30 de junio de 2027."]], a: "Ver los servicios (en inglés)", b: "Pedir la revisión gratis", y: "Servicios de CallDirector AI, la empresa que opera este sitio. No forman parte de la MVA." }
        : { h: "Own a tag and title agency?", l: "Services built for the way your counter works.", i: [["AI receptionist", "Answers day and night in English, Spanish or French, and tells callers what to bring."], ["Website, Google and ChatGPT", "So drivers near you can find your agency."], ["Free phone system check", "Your lines, your equipment and your bill."], ["Featured spot in your town", "Free through June 30, 2027."]], a: "See services for agencies", b: "Get a free audit", y: "From CallDirector AI, the company that runs this site. Not part of the MVA." };
      var ag = d.createElement("section"); ag.className = "ttf-ag"; ag.setAttribute("aria-label", C.h);
      ag.innerHTML = '<div class="in"><h2>' + C.h + '</h2><p class="ld">' + C.l + "</p><ul>" + C.i.map(function (x) { return "<li><b>" + x[0] + "</b>" + x[1] + "</li>"; }).join("") + '</ul><div class="go"><a class="m" href="' + AG + '#services">' + C.a + '</a><a class="t" href="' + AG + '#request">' + C.b + '</a></div><p class="by">' + C.y + "</p></div>";
      Array.prototype.forEach.call(ag.querySelectorAll("a"), function (a) { a.addEventListener("click", function () { ev("agency_services_click", { place: a.className === "m" ? "band" : "band_audit", topic: path }); }); });
      var ft = d.querySelector("body > footer, footer");
      if (ft) ft.parentNode.insertBefore(ag, ft);
    } else {
      Array.prototype.forEach.call(d.querySelectorAll("a[data-svc]"), function (a) { a.addEventListener("click", function () { ev("agency_service_ask", { service: a.getAttribute("data-svc") }); }); });
    }
    var rq = d.getElementById("request");
    if (rq && !isEs && (page === "guide" || page === "home") && !d.querySelector(".biz") && path.indexOf("/business-vehicles") < 0) {
      var bx = d.createElement("section"); bx.className = "ttf-biz";
      bx.innerHTML = '<h2>Titling a work vehicle?</h2><p>A company has to prove it exists before it can title a truck, van or car. <a href="/maryland/business-vehicles/">See what a business has to bring</a></p>';
      bx.querySelector("a").addEventListener("click", function () { ev("work_vehicle_click", { topic: path }); });
      rq.parentNode.insertBefore(bx, rq);
    }
  })();

  /* Agency page: badge under the h1, claim box at the end of main */
  if (page === "agency") {
    var slug = d.body.getAttribute("data-listing") || "";
    var h1 = d.querySelector("main h1");
    var b = badge(slug, false);
    if (h1 && b) { var wrap = d.createElement("div"); wrap.appendChild(b); h1.insertAdjacentElement("afterend", wrap); }
    var main = d.querySelector("main");
    if (main && slug) {
      var name = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : "this agency";
      var box = d.createElement("section");
      box.className = "ttf-claim";
      box.innerHTML = '<h2>Is this your agency?</h2><p>Confirm or update your hours, services, languages and service fee. Listings are free, and we never charge to change your details.</p>';
      var a1 = d.createElement("a");
      a1.className = "b";
      a1.href = "mailto:listings@tagtitlefinder.com?subject=" + encodeURIComponent("Update my listing: " + name) +
        "&body=" + encodeURIComponent("Listing: https://tagtitlefinder.com/maryland/agency/" + slug + "/\n\nWhat should we update (hours, services, phone, service fee)?\n\n");
      a1.textContent = "Update this listing";
      a1.addEventListener("click", function () { ev("claim_click", { listing: slug }); });
      var a2 = d.createElement("a");
      a2.className = "l"; a2.href = "/maryland/list-your-agency/"; a2.textContent = "How listings work";
      box.appendChild(a1); box.appendChild(a2);
      var foot = main.querySelector(".ttf-claim-anchor");
      main.appendChild(box);
    }
  }

  /* Town, county and weekend lists: small badge in each row that has a known listing */
  var rows = d.querySelectorAll("li.row");
  for (var i = 0; i < rows.length; i++) {
    var call = rows[i].querySelector("a[data-listing]");
    var h3 = rows[i].querySelector("h3");
    if (!call || !h3) continue;
    var bb = badge(call.getAttribute("data-listing"), true);
    if (bb) { var w2 = d.createElement("div"); w2.appendChild(bb); h3.insertAdjacentElement("afterend", w2); }
  }

  /* Chat assistant: answers driver questions. Loads after the page settles. */
  var WIDGET_ID = "51888067";
  if (WIDGET_ID) {
    setTimeout(function () {
      var s = d.createElement("script");
      s.src = "https://app.calldirector.ai/widget.js";
      s.async = true;
      s.setAttribute("data-widget", WIDGET_ID);
      d.body.appendChild(s);
    }, 1500);

    /* Greeting bubble above the chat button */
    var es = d.documentElement.lang === "es" || location.pathname.indexOf("placas") > -1 || location.pathname.indexOf("-es") > -1;
    var bc = d.createElement("style");
    bc.textContent =
      "#ttf-bubble{position:fixed;right:24px;bottom:96px;z-index:999998;max-width:240px;background:#fff;color:#172233;border:1.5px solid #172233;border-radius:12px;box-shadow:0 8px 24px rgba(23,34,51,.18);padding:12px 30px 12px 14px;font:15px/1.4 'Source Sans 3',system-ui,sans-serif;cursor:pointer;opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s;pointer-events:none}" +
      "#ttf-bubble.on{opacity:1;transform:none;pointer-events:auto}#ttf-bubble b{display:block;margin-bottom:2px}" +
      "#ttf-bubble button{position:absolute;top:4px;right:6px;border:0;background:none;font-size:18px;line-height:1;color:#48566B;cursor:pointer;padding:4px}" +
      "@media (prefers-reduced-motion:reduce){#ttf-bubble{transition:none;transform:none}}" +
      "#ttf-bubble .s{display:none}@media (max-width:600px){#ttf-bubble{right:88px;bottom:30px;max-width:200px;padding:9px 28px 9px 12px;font-size:14px}#ttf-bubble .l{display:none}#ttf-bubble .s{display:inline}}";
    d.head.appendChild(bc);
    var bub = d.createElement("div");
    bub.id = "ttf-bubble"; bub.setAttribute("role", "status");
    bub.innerHTML = es
      ? "<b>¿Necesita una respuesta rápida?</b><span class=\"l\">Pregúnteme qué llevar, cuánto cuesta o qué agencia está cerca.</span><span class=\"s\">Pregúnteme aquí.</span>"
      : "<b>Need a quick answer?</b><span class=\"l\">Ask me what to bring, what it costs, or which agency is near you.</span><span class=\"s\">Ask me here.</span>";
    var x = d.createElement("button"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.textContent = "×";
    bub.appendChild(x);
    var hideT = null;
    function hide() { bub.classList.remove("on"); clearTimeout(hideT); }
    x.addEventListener("click", function (e) { e.stopPropagation(); hide(); try { sessionStorage.setItem("ttfBub", "1"); } catch (er) {} });
    bub.addEventListener("click", function () {
      hide();
      var l = d.getElementById("ultra-fast-widget-bubble-" + WIDGET_ID) || d.querySelector('[id^="ultra-fast-widget-bubble"]');
      if (l) l.click();
      ev("chat_bubble_click", { page_type: page });
    });
    var seen = false; try { seen = sessionStorage.getItem("ttfBub") === "1"; } catch (er) {}
    if (!seen) {
      d.body.appendChild(bub);
      var showB = function () { bub.classList.add("on"); hideT = setTimeout(hide, 15000); };
      if (window.matchMedia && window.matchMedia("(max-width:600px)").matches) {
        /* Phones: wait until the visitor scrolls past the first screen, so the bubble never covers the search box or call buttons up top */
        var onS = function () { if (window.scrollY > 500) { window.removeEventListener("scroll", onS); setTimeout(showB, 600); } };
        window.addEventListener("scroll", onS, { passive: true });
      } else {
        setTimeout(showB, 2500);
      }
    }
  }
})();
