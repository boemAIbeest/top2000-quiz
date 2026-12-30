// De mixtape bij de klok van 3 minuten in ronde 1.
// Elk stuk loopt tot na de drop of tot het einde van de zin. Take On Me vult de rest van de klok.
// `in` = eerste tel van het refrein, `uit` = tel waarop het volgende liedje invalt (seconden in het fragment).
// De liedjes worden live van Apple en Deezer gehaald en in de browser gemixt. Er wordt geen muziek opgeslagen.
const APPLE = "https://audio-ssl.itunes.apple.com/itunes-assets/";
const MIXTAPE = [
  {t:"I Want It That Way", a:"Backstreet Boys", bpm:99.08, in:5.72, uit:20.26, url:"AudioPreview211/v4/12/cd/f8/12cdf81c-f174-cd45-9a56-9b2388df9e63/mzaf_2642298639219088626"},
  {t:"Wannabe", a:"Spice Girls", bpm:110, in:8.645, uit:17.372, url:"AudioPreview211/v4/76/15/ef/7615ef0c-0db4-93ec-992b-05fa55745c4a/mzaf_2018813520783989466"},
  {t:"Never Gonna Give You Up", a:"Rick Astley", bpm:113.45, in:0.725, uit:15.534, url:"AudioPreview221/v4/f4/df/d0/f4dfd0bf-357f-558c-07b3-7b59400fff62/mzaf_11202855818963280395"},
  {t:"I Wanna Dance with Somebody", a:"Whitney Houston", bpm:118.88, in:7.28, uit:23.434, url:"AudioPreview221/v4/c7/46/94/c746949b-a6c4-de36-8676-50a7342d11a5/mzaf_1221210970546510195"},
  {t:"One More Time", a:"Daft Punk", bpm:122.81, in:14.968, uit:28.647, deezer:3157685},
  {t:"Y.M.C.A.", a:"Village People", bpm:127.09, in:14.8, uit:22.354, url:"AudioPreview221/v4/ba/d4/f8/bad4f867-7741-8f3f-720a-a41835e0bf72/mzaf_7671034670120278334"},
  {t:"Sweet Caroline", a:"Neil Diamond", bpm:128.89, in:14.82, uit:29.7, deezer:529949731},
  {t:"Don't You Worry Child", a:"Swedish House Mafia", bpm:128.98, in:9.617, uit:24.503, url:"AudioPreview211/v4/42/a2/38/42a238aa-09e3-f9d8-27fd-4812ddfd20a1/mzaf_13908743069461169858"},
  {t:"Freed from Desire", a:"Gala", bpm:128.98, in:6.666, uit:21.552, url:"AudioPreview221/v4/8a/a6/ed/8aa6edd7-c6b8-a99a-d5ee-d092e1460e9d/mzaf_12498017299340318780"},
  {t:"I'm Gonna Be (500 Miles)", a:"The Proclaimers", bpm:131.89, in:6.74, uit:21.298, url:"AudioPreview211/v4/f6/25/b5/f625b5c9-57ff-6118-1bc1-e7f0eec6d961/mzaf_5942608984113692800"},
  {t:"Boom, Boom, Boom, Boom!!", a:"Vengaboys", bpm:138.5, in:0.187, uit:7.119, url:"AudioPreview221/v4/88/af/43/88af4376-34c7-f897-0b77-914257ed1e5d/mzaf_1271337608534507316"},
  {t:"Links Rechts", a:"Snollebollekes", bpm:150, in:16.75, uit:29.55, url:"AudioPreview211/v4/8f/96/fa/8f96fa12-2ce3-e746-fbb5-439f18a71a85/mzaf_12072479598652240739"},
  {t:"Take On Me", a:"a-ha", bpm:169.13, in:0.07, uit:28.45, url:"AudioPreview221/v4/c4/ed/28/c4ed2806-14ff-8a6c-b22f-fde872f8a5d8/mzaf_7191743939498691729"},
];
const HZ = 44100;
(() => {
  const DUUR = 180;
  async function haal(l, off, deezerLink) {
    for (let poging = 0; ; poging++) {
      try {
        const url = l.deezer ? await Promise.race([deezerLink(l.deezer), new Promise((_, fout) => setTimeout(() => fout(new Error("te traag")), 8000))]) : APPLE + l.url + ".plus.aac.p.m4a";
        const r = await fetch(url, {signal: AbortSignal.timeout(15000)});
        if (!r.ok) throw new Error(r.status);
        return {...l, buf: await off.decodeAudioData(await r.arrayBuffer())};
      } catch (e) { if (poging) { console.warn("Mix mist", l.t, e.message); return null; } }
    }
  }
  // Even luid maken: gemiddelde sterkte van het stuk dat je hoort
  function sterkte(l) {
    const d = l.buf.getChannelData(0), a = Math.max(0, l.in * l.buf.sampleRate | 0), b = Math.min(d.length, l.uit * l.buf.sampleRate | 0);
    let s = 0, n = 0; for (let i = a; i < b; i += 7) { s += d[i] * d[i]; n++; }
    return Math.min(2.5, .17 / Math.sqrt(s / n + 1e-9));
  }
  // Legt de liedjes op de tijdlijn. In de laatste maat schuift het tempo naar dat van het volgende liedje.
  function plan(lijst) {
    const p = []; let t = .05;
    for (let i = 0; t < DUUR && i < 40; i++) {
      const l = lijst[i % lijst.length], v = lijst[(i + 1) % lijst.length], maat = 240 / l.bpm, r = v.bpm / l.bpm;
      const glij = Math.abs(r - 1) <= .05 ? r : 1; // te groot verschil: geen tempo trekken maar een harde wissel
      const wissel = t + (l.uit - maat - l.in) + maat / glij;
      p.push({l, t, maat, glij, los: glij === 1 && Math.abs(r - 1) > .002, buig: t + l.uit - maat - l.in, wissel});
      t = wissel;
    }
    return p;
  }
  function render(off, lijst) {
    const p = plan(lijst), knijp = off.createDynamicsCompressor(), eind = off.createGain();
    knijp.threshold.value = -9; knijp.ratio.value = 8; knijp.attack.value = .004; knijp.release.value = .18;
    knijp.connect(eind).connect(off.destination);
    eind.gain.setValueAtTime(.8, 0); eind.gain.setValueAtTime(.8, DUUR - 2.4); eind.gain.linearRampToValueAtTime(0, DUUR - .1);
    p.forEach(({l, t, maat, buig, glij, wissel, los}, i) => {
      const tel = maat / 4, s = off.createBufferSource(), hp = off.createBiquadFilter(), g = off.createGain(), vol = sterkte(l), vorige = p[i - 1];
      // De opmaat (twee tellen voor het refrein) loopt zacht en zonder bas onder het vorige liedje door
      const voor = Math.max(0, Math.min(vorige && !vorige.los ? 2 * tel : tel, l.in)), start = t - voor;
      s.buffer = l.buf; hp.type = "highpass"; hp.Q.value = .5;
      s.connect(hp).connect(g).connect(knijp);
      const nul = Math.max(0, start + Math.max(0, -l.in));
      hp.frequency.setValueAtTime(i ? 450 : 20, 0); hp.frequency.setValueAtTime(i ? 450 : 20, Math.max(0, t - .02)); hp.frequency.exponentialRampToValueAtTime(20, t + .02);
      g.gain.setValueAtTime(0, 0); g.gain.setValueAtTime(i ? .0001 : vol, nul);
      if (i && voor) g.gain.linearRampToValueAtTime(vol * .6, t - .02);
      g.gain.setValueAtTime(i && voor ? vol * .6 : vol * .8, Math.max(nul, t - .019)); g.gain.linearRampToValueAtTime(vol, t + .01);
      s.playbackRate.setValueAtTime(1, 0); s.playbackRate.setValueAtTime(glij, buig);
      // Uitgaan: bas eruit in de laatste twee tellen, weg op de tel, echo klinkt na
      const w = Math.min(wissel, DUUR), stukje = tel / glij;
      if (wissel < DUUR) {
        hp.frequency.setValueAtTime(20, w - 2 * stukje); hp.frequency.exponentialRampToValueAtTime(los ? 900 : 380, w - .01);
        g.gain.setValueAtTime(vol, w - .03); g.gain.linearRampToValueAtTime(0, w + .03);
        const stuur = off.createGain(), dl = off.createDelay(1), terug = off.createGain(), nat = off.createGain();
        stuur.gain.setValueAtTime(0, 0); stuur.gain.setValueAtTime(0, w - stukje); stuur.gain.linearRampToValueAtTime(1, w - stukje + .02);
        stuur.gain.setValueAtTime(1, w - .02); stuur.gain.linearRampToValueAtTime(0, w);
        dl.delayTime.value = Math.min(1, stukje); terug.gain.value = .4; nat.gain.value = los ? .34 : .2;
        g.connect(stuur).connect(dl).connect(nat).connect(knijp); dl.connect(terug).connect(dl);
        if (los) { // tempo verspringt: een aanzwellende ruis van een maat verbergt de naad
          const n = off.createBuffer(1, HZ * 3, HZ), d = n.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
          const r = off.createBufferSource(), f = off.createBiquadFilter(), rg = off.createGain();
          r.buffer = n; f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(500, w - maat); f.frequency.exponentialRampToValueAtTime(7000, w);
          rg.gain.setValueAtTime(.0001, w - maat); rg.gain.exponentialRampToValueAtTime(.16, w - .02); rg.gain.linearRampToValueAtTime(0, w + .04);
          r.connect(f).connect(rg).connect(knijp); r.start(w - maat); r.stop(w + .05);
        }
      }
      s.start(nul, Math.max(0, l.in - voor)); s.stop(Math.min(DUUR, wissel + .05));
    });
    return off.startRendering();
  }
  // Liedjesmixer: de liedjes komen strak na elkaar, zonder overlap. `lang` geeft een liedje een eigen lengte.
  function rij(off, lijst, alles, duur) {
    const vast = alles.reduce((n, l) => n + (l.lang || 0), 0), rest = (duur - vast) / alles.filter(l => !l.lang).length;
    const knijp = off.createDynamicsCompressor(), eind = off.createGain();
    knijp.threshold.value = -9; knijp.ratio.value = 8; knijp.attack.value = .004; knijp.release.value = .18;
    eind.gain.value = .75; knijp.connect(eind).connect(off.destination);
    let t = 0;
    lijst.forEach((l, i) => {
      const lang = alles[i].lang || rest, van = t; t += lang;
      if (!l) return; // laadde niet: stilte op deze plek
      const s = off.createBufferSource(), g = off.createGain(), vol = sterkte({...l, uit: l.in + lang});
      s.buffer = l.buf; s.connect(g).connect(knijp);
      g.gain.setValueAtTime(0, 0); g.gain.setValueAtTime(0, van); g.gain.linearRampToValueAtTime(vol, van + .03);
      g.gain.setValueAtTime(vol, van + lang - .1); g.gain.linearRampToValueAtTime(0, van + lang);
      s.start(van, l.in); s.stop(van + lang);
    });
    return off.startRendering();
  }
  // Eén speler per mix. `maak` krijgt de geladen liedjes, met null op de plek van een liedje dat niet laadde.
  function speler(lijst, DUUR, minimaal, maak) {
  let klaar = null, speelt = null, ctx, wens = null;
  function laad(deezerLink) {
    if (klaar) return klaar;
    const off = new OfflineAudioContext(2, DUUR * HZ, HZ);
    klaar = Promise.all(lijst.map(l => haal(l, off, deezerLink))).then(r => {
      const goed = r.filter(Boolean);
      if (goed.length < minimaal) throw new Error("te weinig liedjes geladen");
      zelf.geladen = goed.length; zelf.mist = lijst.filter((_, i) => !r[i]).map(l => l.t);
      return maak(off, r);
    }).then(buf => { zelf.gereed = true; return buf; });
    klaar.catch(() => klaar = null); // volgende keer opnieuw proberen
    return klaar;
  }
  function stop() {
    wens = null; if (!speelt) return;
    const {s, g} = speelt; speelt = null;
    g.gain.setTargetAtTime(0, ctx.currentTime, .04); s.stop(ctx.currentTime + .25);
  }
  // `over` geeft op elk moment de resterende seconden van de klok, zodat de mix altijd gelijk loopt
  function start(audio, over, deezerLink) {
    stop(); ctx = audio; const dit = wens = {};
    return laad(deezerLink).then(buf => {
      if (wens !== dit) return;
      const s = ctx.createBufferSource(), g = ctx.createGain(), van = Math.max(0, DUUR - over());
      s.buffer = buf; s.connect(g).connect(ctx.destination);
      g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(.9, ctx.currentTime + .05);
      s.start(0, van); speelt = {s, g, van, sinds: ctx.currentTime};
    }, e => { if (wens === dit) { wens = null; throw e; } });
  }
  const stand = () => { const t = speelt && speelt.van + ctx.currentTime - speelt.sinds; return t !== null && t < DUUR ? t : null; };
  const zelf = {laad, start, stop, stand, bezig: () => !!wens && (!speelt || stand() !== null), geladen: 0, mist: [], gereed: false};
  return zelf;
  }
  window.MIX = speler(MIXTAPE, DUUR, 6, (off, r) => render(off, r.filter(Boolean)));
  MIX.plan = () => plan(MIXTAPE);
  const ronde = RONDES.find(r => r.type === "mixer");
  if (ronde) window.MIXER = speler(ronde.items, ronde.tijd, 12, (off, r) => rij(off, r, ronde.items, ronde.tijd));
})();
