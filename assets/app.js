/* ============================================================
   Dragonfly site · shared script
   EDIT HERE: put your real contact details in CONFIG.
   ============================================================ */
const CONFIG = {
  emails: {
    parents:  "your.email@example.com",   // Parents and schools
    partners: "your.email@example.com",   // Partners and mentors
    general:  "your.email@example.com",   // General enquiries
    support:  "your.email@example.com",   // Customer care
  },
  phone: "(000) 000-0000",                // Customer care phone (placeholder)
  schools: [                              // Demo schools shown in the booking form
    "Maple Grove Elementary (demo)",
    "Riverside Elementary (demo)",
    "Oakwood Elementary (demo)",
    "Lakeview Middle School (demo)",
  ],
};

/* ---------------- storage helpers (demo only: data stays in this browser) ---------------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
const currentUser = () => store.get("df_user", null);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------------- shared header and footer ---------------- */
function renderChrome() {
  const page = document.body.dataset.page || "";
  const u = currentUser();
  const link = (href, label, key) => `<li><a href="${href}" class="${page === key ? "active" : ""}">${label}</a></li>`;
  const nav = document.getElementById("nav");
  if (nav) nav.outerHTML = `
    <div class="demo">Demo website: Dragonfly is a concept in development. Bookings and logins are for demonstration only.</div>
    <nav class="top"><div class="wrap">
      <a class="brand" href="index.html"><img src="assets/logo.svg" alt="">Dragonfly</a>
      <ul id="menu">
        ${link("index.html#how", "How it works", "")}
        ${link("index.html#safety", "Safety", "")}
        ${link("book.html", "Book a ride", "book")}
        ${link("trips.html", "My rides", "trips")}
        ${link("support.html", "Customer care", "support")}
      </ul>
      <div class="cta">
        ${u ? `<span class="user hide-sm">Hi, ${esc(u.name.split(" ")[0])}</span><button class="btn btn-ghost" id="logout">Log out</button>`
            : `<a class="btn btn-ghost hide-sm" href="login.html">Log in</a>`}
        <a class="btn btn-maize" href="book.html">Book</a>
        <button class="burger" aria-label="Menu" id="burger">☰</button>
      </div>
    </div></nav>`;
  const foot = document.getElementById("foot");
  if (foot) foot.outerHTML = `
    <footer><div class="wrap">
      <div class="fgrid">
        <div><a class="brand" href="index.html" style="display:flex"><img src="assets/logo.svg" alt="">Dragonfly</a>
          <p style="margin-top:8px">Safe, reliable, and affordable for your little ones.</p></div>
        <div><h4>Ride</h4><a href="book.html">Book a ride</a><a href="trips.html">My rides</a><a href="login.html">Log in / Sign up</a></div>
        <div><h4>Help</h4><a href="support.html">Customer care</a><a href="support.html#manage">Manage a booking</a><a href="support.html#faq">FAQ</a></div>
        <div><h4>Company</h4><a href="index.html#safety">Safety</a><a href="index.html#roadmap">Roadmap</a><a href="index.html#contact">Contact us</a></div>
      </div>
      <div class="legal">© 2026 Dragonfly · A student concept project, University of Michigan–Dearborn.
        Sources: <sup>1</sup> America After 3PM (2020) · <sup>2</sup> NHTSA school-transportation crash data, 2014–2023 · <sup>3</sup> HopSkipDrive State of School Transportation 2026.</div>
    </div></footer>`;
  $("#burger")?.addEventListener("click", () => $("#menu").classList.toggle("open"));
  $("#logout")?.addEventListener("click", () => { store.del("df_user"); location.href = "index.html"; });
  // contact placeholders
  $$("[data-mail]").forEach((a) => { const m = CONFIG.emails[a.dataset.mail]; a.href = "mailto:" + m; a.textContent = m; });
  $$("[data-phone]").forEach((a) => { a.textContent = CONFIG.phone; a.href = "tel:" + CONFIG.phone.replace(/[^0-9+]/g, ""); });
}

/* ---------------- scroll reveal ---------------- */
function reveal() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("shown");
    e.target.querySelectorAll(".fill").forEach((f) => (f.style.width = f.dataset.w + "%"));
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------------- customer-care chat (demo bot) ---------------- */
function chat() {
  if (!document.body.dataset.chat) return;
  document.body.insertAdjacentHTML("beforeend", `
    <button class="chatbtn" id="chatbtn">💬 Chat with us</button>
    <div class="chat hidden" id="chat" role="dialog" aria-label="Customer care chat">
      <header>Dragonfly customer care <button id="chatx" aria-label="Close">×</button></header>
      <div class="msgs" id="msgs"><div class="msg bot">Hi! I'm the Dragonfly help assistant (demo). Ask about booking, cancelling, safety or billing.</div></div>
      <form id="chatf"><input id="chati" placeholder="Type your question…" autocomplete="off"><button>Send</button></form>
    </div>`);
  const box = $("#chat"), msgs = $("#msgs");
  $("#chatbtn").onclick = () => { box.classList.toggle("hidden"); $("#chati").focus(); };
  $("#chatx").onclick = () => box.classList.add("hidden");
  const reply = (q) => {
    q = q.toLowerCase();
    if (/emerg|accident|hurt|911|danger/.test(q)) return "If anyone is in danger, call 911 now. Then call our 24/7 safety line at " + CONFIG.phone + ".";
    if (/cancel|change|modify/.test(q)) return "You can cancel any upcoming ride from My rides, or use Manage a booking with your reference (DF-XXXXXX).";
    if (/book|ride|schedule/.test(q)) return "Go to Book a ride, choose School → Home, Home → School or a round trip, then pick a time, just like booking a flight.";
    if (/price|cost|pay|bill|refund/.test(q)) return "A single trip is about $13; the monthly plan is about $465 for every school day. Cancellations more than 2 hours before pickup are free.";
    if (/safe|verify|pin|caregiver|handover/.test(q)) return "Doors open only after the waiting caregiver enters their PIN or scans their QR code. A remote operator watches every ride.";
    if (/weather|snow|ice/.test(q)) return "If conditions aren't safe, rides are paused and families are notified as early as possible.";
    return "Thanks! A customer-care agent will follow up by email at " + CONFIG.emails.support + ". For anything urgent, call " + CONFIG.phone + ".";
  };
  $("#chatf").onsubmit = (e) => {
    e.preventDefault();
    const v = $("#chati").value.trim(); if (!v) return;
    msgs.insertAdjacentHTML("beforeend", `<div class="msg me">${esc(v)}</div>`);
    $("#chati").value = "";
    setTimeout(() => { msgs.insertAdjacentHTML("beforeend", `<div class="msg bot">${esc(reply(v))}</div>`); msgs.scrollTop = msgs.scrollHeight; }, 500);
    msgs.scrollTop = msgs.scrollHeight;
  };
}

document.addEventListener("DOMContentLoaded", () => { renderChrome(); reveal(); chat(); });
