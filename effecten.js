// Effecten voor de pubquiz: window.FX = {toast, confetti, tel, thema, themaNu, overgang}
(() => {
  "use strict";
  const doc = document, wortel = doc.documentElement;
  const rustig = () => !!window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const maak = (tag, klasse) => { const e = doc.createElement(tag); if (klasse) e.className = klasse; return e; };

  /* ---------- thema ---------- */
  const SLEUTEL = "top2000pubquiz-thema";
  let nuThema = "donker";
  try { if (localStorage.getItem(SLEUTEL) === "licht") nuThema = "licht"; } catch {}
  wortel.setAttribute("data-thema", nuThema);
  const themaNu = () => nuThema;
  function thema() {
    nuThema = nuThema === "donker" ? "licht" : "donker";
    wortel.setAttribute("data-thema", nuThema);
    try { localStorage.setItem(SLEUTEL, nuThema); } catch {}
    return nuThema;
  }

  /* ---------- toast ---------- */
  const stijl = maak("style");
  stijl.textContent = `
.fx-toasts{position:fixed;left:50%;top:calc(max(1.6rem,12px) + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:1000;
  width:min(92vw,max(38rem,320px));display:flex;flex-direction:column;gap:max(.6rem,6px);pointer-events:none}
.fx-toast{display:flex;align-items:center;gap:max(1rem,10px);pointer-events:auto;box-sizing:border-box;
  padding:clamp(10px,1rem,24px) clamp(14px,1.4rem,32px);border-radius:clamp(8px,.8rem,18px);
  background:var(--card,#1c1c22);color:var(--card-foreground,var(--foreground,#fafafa));
  border:1px solid var(--border,#3f3f46);border-left:max(.5rem,5px) solid var(--muted-foreground,#b4b4bd);
  box-shadow:0 .6rem 2rem rgba(0,0,0,.35);font-size:clamp(15px,1.8rem,38px);line-height:1.3;font-weight:600;text-align:left}
.fx-toast[data-soort=goed]{border-left-color:var(--accent,#ffc145)}
.fx-toast[data-soort=fout]{border-color:var(--destructive,#ef4444)}
.fx-toast span{flex:1;min-width:0;overflow-wrap:anywhere}
.fx-toast button{flex:none;width:clamp(32px,2.6rem,56px);height:clamp(32px,2.6rem,56px);min-width:0;margin:0;padding:0;border:0;border-radius:.4em;
  background:transparent;color:var(--muted-foreground,#b4b4bd);font:inherit;line-height:1;cursor:pointer;box-shadow:none}
.fx-toast button:hover{color:var(--card-foreground,var(--foreground,#fafafa))}
.fx-toast button:focus-visible{outline:2px solid var(--ring,#ffc145);outline-offset:1px}
.fx-confetti{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999}
@media (prefers-reduced-motion:no-preference){.fx-toast{animation:fx-in .2s ease-out}@keyframes fx-in{from{opacity:0;transform:translateY(-1rem)}}}`;
  (doc.head || wortel).appendChild(stijl);

  let bak = null;
  const open = [], recent = new Map();

  function toast(tekst, soort = "info") {
    tekst = String(tekst);
    const nu = Date.now();
    if (nu - recent.get(tekst) < 1000) return;
    for (const [t, tijd] of recent) if (nu - tijd >= 1000) recent.delete(t);
    recent.set(tekst, nu);
    if (soort !== "goed" && soort !== "fout") soort = "info";

    if (!bak || !bak.isConnected) { bak = maak("div", "fx-toasts"); (doc.body || wortel).appendChild(bak); }
    const el = maak("div", "fx-toast"), inhoud = maak("span"), knop = maak("button");
    el.setAttribute("role", soort === "fout" ? "alert" : "status");
    el.setAttribute("data-soort", soort);
    knop.type = "button";
    knop.textContent = "\u00d7";
    knop.setAttribute("aria-label", "Sluit melding");
    el.append(inhoud, knop);

    let rest = soort === "fout" ? 7000 : 4000, sinds = 0, timer = 0, zweeft = false, focus = false;
    const sluit = () => {
      clearTimeout(timer);
      const i = open.indexOf(sluit);
      if (i >= 0) open.splice(i, 1);
      el.remove();
    };
    const werkBij = () => {
      if (zweeft || focus) {
        if (timer) { clearTimeout(timer); timer = 0; rest -= Date.now() - sinds; }
      } else if (!timer) {
        sinds = Date.now();
        timer = setTimeout(sluit, Math.max(rest, 500));
      }
    };
    knop.addEventListener("click", sluit);
    el.addEventListener("mouseenter", () => { zweeft = true; werkBij(); });
    el.addEventListener("mouseleave", () => { zweeft = false; werkBij(); });
    el.addEventListener("focusin", () => { focus = true; werkBij(); });
    el.addEventListener("focusout", () => { focus = false; werkBij(); });

    bak.appendChild(el);
    inhoud.textContent = tekst; // pas na het plaatsen, dan leest een schermlezer het voor
    open.push(sluit);
    while (open.length > 3) open[0]();
    werkBij();
  }

  /* ---------- confetti ---------- */
  let stopConfetti = null;
  function confetti() {
    if (stopConfetti) stopConfetti();
    if (rustig() || doc.hidden) return;
    const doek = maak("canvas", "fx-confetti"), c = doek.getContext && doek.getContext("2d");
    if (!c) return;
    doek.setAttribute("aria-hidden", "true");
    (doc.body || wortel).appendChild(doek);
    const b = window.innerWidth, h = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    doek.width = b * dpr; doek.height = h * dpr;
    c.scale(dpr, dpr);
    const css = getComputedStyle(wortel);
    const kleuren = [["--accent", "#ffc145"], ["--ring", "#ff7a59"], ["--foreground", "#fbeedb"], ["--destructive", "#ef4444"]]
      .map(([naam, terugval]) => css.getPropertyValue(naam).trim() || terugval);
    const maat = Math.max(7, b / 140);
    const snippers = Array.from({length: 180}, (_, i) => ({
      x: Math.random() * b, y: -Math.random() * h * .6 - maat,
      vx: (Math.random() - .5) * b * .12, vy: h * (.3 + Math.random() * .3),
      hoek: Math.random() * 6.3, draai: (Math.random() - .5) * 10, kleur: kleuren[i % kleuren.length]
    }));
    const DUUR = 3500;
    let start = null, vorig = 0, frame = 0;
    const stop = stopConfetti = () => {
      cancelAnimationFrame(frame); clearTimeout(vangnet); doek.remove();
      if (stopConfetti === stop) stopConfetti = null;
    };
    const vangnet = setTimeout(stop, DUUR + 300); // ook opruimen als het tabblad verborgen raakt
    const teken = t => {
      if (start === null) start = vorig = t;
      const dt = Math.min((t - vorig) / 1000, .05), oud = t - start;
      vorig = t;
      if (oud >= DUUR) return stop();
      c.clearRect(0, 0, b, h);
      c.globalAlpha = Math.min(1, (DUUR - oud) / 700);
      for (const s of snippers) {
        s.x += (s.vx + Math.sin(s.hoek) * maat * 4) * dt;
        s.y += s.vy * dt;
        s.hoek += s.draai * dt;
        c.save();
        c.translate(s.x, s.y);
        c.rotate(s.hoek);
        c.fillStyle = s.kleur;
        c.fillRect(-maat / 2, -maat / 4, maat, maat / 2 * (.3 + Math.abs(Math.cos(s.hoek * 1.7))));
        c.restore();
      }
      frame = requestAnimationFrame(teken);
    };
    frame = requestAnimationFrame(teken);
  }

  /* ---------- optellen ---------- */
  const tellers = new WeakMap();
  function tel(element, van, naar, ms = 700) {
    if (!element) return;
    tellers.get(element)?.();
    tellers.delete(element);
    if (rustig() || doc.hidden || !(ms > 0) || van === naar) { element.textContent = String(naar); return; }
    let start = null, frame = 0;
    const stop = () => { cancelAnimationFrame(frame); clearTimeout(vangnet); };
    const klaar = () => {
      stop();
      tellers.delete(element);
      if (element.isConnected !== false) element.textContent = String(naar);
    };
    const vangnet = setTimeout(klaar, ms + 100); // rAF staat stil in een verborgen tabblad
    const stap = t => {
      if (element.isConnected === false) return klaar();
      if (start === null) start = t;
      const p = (t - start) / ms;
      if (p >= 1) return klaar();
      element.textContent = String(Math.round(van + (naar - van) * (1 - (1 - p) ** 3)));
      frame = requestAnimationFrame(stap);
    };
    tellers.set(element, stop);
    element.textContent = String(van);
    frame = requestAnimationFrame(stap);
  }

  /* ---------- schermwissel ---------- */
  // Bewust geen startViewTransition: die voert fn pas later uit, en de app zoekt
  // direct na de aanroep elementen op. Alleen opacity, zodat vaste balken niet verschuiven.
  let fade = null;
  function overgang(fn) {
    fn();
    const app = doc.getElementById("app");
    fade?.cancel();
    fade = app && app.animate && !rustig() && !doc.hidden
      ? app.animate([{opacity: 0}, {opacity: 1}], {duration: 180, easing: "ease-out"})
      : null;
  }

  window.FX = {toast, confetti, tel, thema, themaNu, overgang};
})();
