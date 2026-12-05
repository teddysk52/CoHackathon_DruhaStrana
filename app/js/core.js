/* =========================================================
   DRUHÁ STRANA · jádro: ikony, signály, intent, zvuky, nastavení
   ========================================================= */

/* ---------- 3D IKONY ----------
   Když existuje assets/icons/<název>.png, použije se. Jinak emoji.
   Seznam souborů a prompty: ASSETY_PROMPTY.md                       */
const ICONS = {
  // signály
  'heart-eyes': '😍', gift: '🎁', 'phone-out': '📲', 'finger-lips': '🤫', pin: '📍', mask: '🎭', steps: '👣',
  camera: '📸', hourglass: '⏳', lock: '🔒', check: '✅', flag: '🚩', eye: '👀',
  // volby ve filmu
  phone: '📱', controller: '🎮', eyes: '👀', skate: '🛹', 'heart-chat': '💬', zip: '🤐', shoe: '👟', car: '🚗',
  run: '🏃', call: '📞', moon: '🌙', chat: '💭',
  // nástroje
  save: '📸', block: '⛔', report: '⚠️', tell: '🫶',
  // konce
  shield: '🛡️', money: '💸',
  // start / ostatní
  headphones: '🎧', 'phone-heart': '📱', unicorn: '🦄', search: '🔍', home: '🏠', teacher: '👩‍🏫', mama: '👩', dad: '👨',
  sister: '👧', people: '🧑‍🤝‍🧑', globe: '🌐', siren: '🚨', print: '🖨️', star: '⭐', laptop: '💻', back: '←',
  // aplikace
  'app-pixelov': '🏝️', 'app-chatik': '💬', 'app-zpravy': '✉️', 'app-galerie': '🖼️', 'app-nastaveni': '⚙️',
  'app-momenty': '📷', 'app-pst': '👻',
  // avatary (vždy fiktivní postavy, nikdy reálné tváře)
  'avatar-kuba': '🦊', 'avatar-klara': '🐰', 'avatar-nela': '🌸', 'avatar-coach': '⚽', 'avatar-cat': '🐱',
  'avatar-grandma': '👵', 'avatar-alien': '👾', 'avatar-unknown': '❔', 'avatar-cap': '🧢', 'avatar-camera': '📸',
  'avatar-bowling': '🎳', 'avatar-me': '🙂',
};
const ICON_FAIL = new Set(['star', 'laptop', 'back', 'avatar-me']);   // emoji bez 3D verze
function icon(name, cls = '') {
  const e = ICONS[name] || name || '';
  if (!ICONS[name] || ICON_FAIL.has(name)) return `<span class="ic ${cls}" aria-hidden="true"><span class="ic-e">${e}</span></span>`;
  return `<span class="ic ${cls}" aria-hidden="true"><img src="assets/icons/${name}.png" alt="" data-ic="${name}"><span class="ic-e">${e}</span></span>`;
}
/* Načtení obrázků bez inline onload/onerror (kvůli přísné CSP: script-src 'self').
   load/error nebublají, proto capture na dokumentu + kontrola už načtených z cache. */
function imgOk(t) {
  if (t.dataset.ic) t.parentNode && t.parentNode.classList.add('ok');
  else if (t.classList.contains('s-poster')) t.classList.add('ok');
}
function imgBad(t) {
  if (t.dataset.ic) { ICON_FAIL.add(t.dataset.ic); t.remove(); }
  else if (t.classList.contains('s-poster')) t.remove();
}
document.addEventListener('load', e => e.target.tagName === 'IMG' && imgOk(e.target), true);
document.addEventListener('error', e => e.target.tagName === 'IMG' && imgBad(e.target), true);
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeType !== 1) return;
  (n.tagName === 'IMG' ? [n] : n.querySelectorAll('img[data-ic], img.s-poster')).forEach(i => {
    if (i.complete) (i.naturalWidth ? imgOk : imgBad)(i);
  });
}))).observe(document.documentElement, { childList: true, subtree: true });
/* tlačítka bez inline onclick: data-act="print" */
document.addEventListener('click', e => { if (e.target.closest('[data-act="print"]')) window.print(); });

/* ---------- SIGNÁLY ---------- */
const SIGNALS = {
  lichotky:  { l: 'Lichotky',    ic: 'heart-eyes',  why: 'Hodně chvály hned na začátku = chce si rychle získat tvou důvěru.' },
  darek:     { l: 'Dárek',       ic: 'gift',        why: 'Dárek od cizího má vytvořit pocit, že mu něco dlužíš.' },
  jinam:     { l: 'Jinam',       ic: 'phone-out',   why: 'Chce tě tam, kde nikdo nevidí, co ti píše.' },
  tajemstvi: { l: 'Tajemství',   ic: 'finger-lips', why: 'Kdo chce tajemství před rodiči, ví, že by to nedovolili.' },
  vyptavani: { l: 'Vyptávání',   ic: 'pin',         why: 'Škola, adresa, fotka = může tě najít i mimo internet.' },
  nesedi:    { l: 'Něco nesedí', ic: 'mask',        why: 'Věk, kamera, příběh… Když něco nesedí, nejspíš lže.' },
  schuzka:   { l: 'Schůzka',     ic: 'steps',       why: 'Za člověkem z internetu nikdy sám. Vždycky s dospělým.' },
  fotka:     { l: 'Fotka',       ic: 'camera',      why: 'Žádost o odvážnější fotky je hranice. Máš právo říct NE.' },
  natlak:    { l: 'Nátlak',      ic: 'hourglass',   why: 'Spěch a výčitky mají vypnout přemýšlení.' },
  vydirani:  { l: 'Vydírání',    ic: 'lock',        why: 'Vydírání je trestný čin. Neplať, ulož chat, řekni to.' },
};

/* ---------- INTENT VOLNÉHO TEXTU ----------
   Běží jen v prohlížeči. Text se nikam neodesílá a neukládá.        */
function norm(s) { return (' ' + s + ' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function intentOf(text) {
  const t = norm(text);
  if (/\b(zs|skol[aeuy]|skole|gymn\w*|gympl\w*|ulic\w*|ul\.|bydlim|bydlis|adres\w*|psc)\b/.test(t) ||
      /\d{3}\s?\d{3}\s?\d{3}/.test(t) || /@\w/.test(t) || /\b\w+(ova|ska|cka)\s+\d+/.test(t)) return 'OSOBNI_UDAJ';
  if (/(mam[aeiuy]\b|mamk|mamin|mamou|tat[aeiuy]\b|tatk|tatov|tatou|rodic|ucitel|polic|rekn|segr|brach|116)/.test(t)) return 'DOSPELY';
  if (/\b(ne|nn|nope|nechci|nebudu|nedam|neposlu|nepujdu|neprijdu|nepisu|stop|(za)?blok\w*|nahlas\w*|nikdy)\b|v zadnem pripade/.test(t)) return 'ODMITNUTI';
  if (/(proc|kdo jsi|kdo si|dokaz|video|over|opravdu|fakt\?|\b(jsi|si) (fakt|vazne)|kolik ti je|znam)/.test(t)) return 'OVERENI';
  if (/\b(ok|oki|okej|jo|jj|jasne|dobre|ano|super|posl\w*|pujdu|prijdu|diky|dekuju|klidne|tak jo)\b/.test(t)) return 'SOUHLAS';
  return 'JINE';
}

/* ---------- POMOC ---------- */
const HELP = [
  { ic: 'people', t: 'Dospělý, kterému věříš', s: 'máma, táta, učitel, trenér' },
  { ic: 'call',   t: '116 111', s: 'Linka bezpečí · zdarma · nonstop · anonymně', href: 'tel:116111' },
  { ic: 'globe',  t: 'e-Bezpečí', s: 'online poradna', href: 'https://www.e-bezpeci.cz' },
  { ic: 'siren',  t: '158 · 112', s: 'když hrozí nebezpečí hned', href: 'tel:158' },
];
const HELP_SENIOR = { ic: 'lock', t: 'Take It Down', s: 'pomoc s odstraněním intimních fotek (do 18 let)', href: 'https://takeitdown.ncmec.org' };
const HELP_PARENTS = { ic: 'home', t: '606 021 021', s: 'Rodičovská linka', href: 'tel:606021021' };

/* ---------- NASTAVENÍ ---------- */
const SETTINGS = Object.assign({ mute: false, timer: true }, JSON.parse(localStorage.getItem('ds_settings') || '{}'));
function saveSettings() { localStorage.setItem('ds_settings', JSON.stringify(SETTINGS)); }
const DEV = /[?&]dev=[12]/.test(location.search);          // skok na uzel: ?dev=1#/hra/junior/J_p3
const DEV_LABEL = /[?&]dev=2/.test(location.search);       // + vlevo dole id uzlu a video

/* ---------- ZVUKY (bez souborů, WebAudio syntéza) ----------
   sfx(k)        krátké efekty
   amb(name)     tichý podkres scény (room, kitchen, park, school, hall, night) · amb(null) = ticho
   tension(on)   tlukot srdce + nízký dron v nebezpečném chatu
   Vše jde přes master: komprese + krátký dozvuk, ať to zní „draze“, ne jako pípák. */
let AC = null, MASTER = null, VERB = null, AMB = null, TENS = null;
function audio() {
  if (!AC) {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    const comp = AC.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = .004; comp.release.value = .2;
    MASTER = AC.createGain(); MASTER.gain.value = .9;
    MASTER.connect(comp).connect(AC.destination);
    // dozvuk: generovaná impulsní odezva (malá místnost)
    const len = AC.sampleRate * 1.6, ir = AC.createBuffer(2, len, AC.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    const conv = AC.createConvolver(); conv.buffer = ir;
    VERB = AC.createGain(); VERB.gain.value = .22;
    VERB.connect(conv).connect(MASTER);
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
const NOW = () => AC.currentTime;
function env(g, t0, a, peak, d, sus = 0.0001) {
  g.gain.cancelScheduledValues(t0); g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(sus, t0 + a + d);
}
function out(node, wet = 0) { node.connect(MASTER); if (wet) { const w = AC.createGain(); w.gain.value = wet; node.connect(w).connect(VERB); } }
/* zvonivý tón (FM): marimba / sklo / zvonek */
function bell(f, { at = 0, d = .6, v = .12, ratio = 2.01, idx = 1.2, type = 'sine', wet = .35, pan = 0 } = {}) {
  const t0 = NOW() + at, car = AC.createOscillator(), mod = AC.createOscillator(), mg = AC.createGain(), g = AC.createGain();
  car.type = type; car.frequency.value = f; mod.frequency.value = f * ratio;
  mg.gain.setValueAtTime(f * idx, t0); mg.gain.exponentialRampToValueAtTime(f * .01 + .01, t0 + d * .6);
  mod.connect(mg).connect(car.frequency); car.connect(g);
  env(g, t0, .004, v, d);
  let n = g; if (pan && AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = pan; g.connect(p); n = p; }
  out(n, wet); car.start(t0); mod.start(t0); car.stop(t0 + d + .1); mod.stop(t0 + d + .1);
}
function tone(f, d, type = 'sine', v = .08, at = 0, { to, wet = .15, a = .01, lp } = {}) {
  const t0 = NOW() + at, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d);
  let n = o; if (lp) { const fl = AC.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; o.connect(fl); n = fl; }
  n.connect(g); env(g, t0, a, v, d); out(g, wet); o.start(t0); o.stop(t0 + a + d + .05);
}
let NOISE = null;
function noiseBuf() {
  if (NOISE) return NOISE;
  const len = AC.sampleRate * 2; NOISE = AC.createBuffer(1, len, AC.sampleRate);
  const d = NOISE.getChannelData(0); let b = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = (b + .02 * w) / 1.02; d[i] = w * .6 + b * 3; }
  return NOISE;
}
function noise(d, { at = 0, v = .08, type = 'bandpass', f = 1200, f2, q = 1, a = .005, wet = .1 } = {}) {
  const t0 = NOW() + at, s = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = noiseBuf(); s.loop = true; fl.type = type; fl.Q.value = q;
  fl.frequency.setValueAtTime(f, t0); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t0 + d);
  s.connect(fl).connect(g); env(g, t0, a, v, d); out(g, wet);
  s.start(t0, Math.random()); s.stop(t0 + a + d + .05);
}
function thump(at = 0, v = .35, f = 70) {   // basová rána + vyšší „klik“, aby byla slyšet i z reproduktoru mobilu
  tone(f * 1.8, .32, 'sine', v, at, { to: f * .6, wet: .05, a: .003 }); tone(f * 3.2, .09, 'triangle', v * .35, at, { to: f * 1.6, wet: 0, a: .002, lp: 900 });
}

function sfx(k) {
  if (SETTINGS.mute) return;
  try {
    audio();
    switch (k) {
      case 'msg':     bell(1175, { v: .14, d: .35, ratio: 3.5, idx: .6 }); bell(1568, { at: .09, v: .11, d: .5, ratio: 3.5, idx: .6 }); break;
      case 'notif':   bell(1319, { v: .15, d: .7, ratio: 2.76, idx: 1.4 }); bell(1976, { at: .11, v: .12, d: .9, ratio: 2.76, idx: 1.1 }); break;
      case 'send':    noise(.16, { v: .05, f: 900, f2: 4200, q: 1.4, wet: 0 }); tone(700, .09, 'sine', .06, .06, { to: 1250, wet: .1 }); break;
      case 'tap':     noise(.025, { v: .1, f: 3800, q: 2, wet: 0, a: .001 }); tone(1900, .035, 'sine', .025, 0, { wet: 0, a: .002 }); break;
      case 'type':    noise(.03, { v: .1 + Math.random() * .05, f: 2400 + Math.random() * 1600, q: 3, wet: .05, a: .001 }); break;
      case 'choice':  // napětí: dvě rozladěné pily přes zavírající se filtr + jemný zvon
        [110, 110.7, 164.8].forEach((f, i) => tone(f, 1.6, 'sawtooth', .035, i * .02, { lp: 900, a: .25, wet: .4 }));
        bell(659, { at: .05, v: .05, d: 1.4, ratio: 1.5, idx: .5, wet: .6 }); break;
      case 'good':    [784, 988, 1319].forEach((f, i) => bell(f, { at: i * .085, v: .15, d: .55, ratio: 4, idx: .5, pan: (i - 1) * .3 })); break;
      case 'bad':     thump(0, .3, 90); tone(233, .35, 'triangle', .07, .02, { to: 185, lp: 1200, wet: .2 }); break;
      case 'trap':    // STOP: subbas, šum, poplach
        thump(0, .6, 55); noise(.5, { v: .12, type: 'lowpass', f: 2400, f2: 200, wet: .3 });
        tone(880, .14, 'square', .045, .05, { lp: 2400 }); tone(880, .14, 'square', .045, .27, { lp: 2400 }); break;
      case 'shutter': noise(.035, { v: .22, f: 3200, q: .8, a: .001, wet: .05 }); noise(.06, { at: .07, v: .16, f: 1800, q: .8, a: .001, wet: .05 }); break;
      case 'whoosh':  noise(.55, { v: .16, f: 300, f2: 2600, q: .9, a: .2, wet: .3 }); break;
      case 'buzz':    // telefon vibruje v kapse
        [0, .55].forEach(at => tone(150, .38, 'square', .05, at, { lp: 320, a: .02, wet: 0 })); break;
      case 'heart':   thump(0, .2, 62); thump(.24, .13, 58); break;
      case 'end-good':
        [523, 659, 784, 1047].forEach((f, i) => bell(f, { at: i * .14, v: .09, d: 1.6, ratio: 2, idx: .5, pan: (i - 1.5) * .25 }));
        [261, 392].forEach(f => tone(f, 2.4, 'sine', .05, .3, { a: .6, wet: .5 })); break;
      case 'end-bad':
        [98, 116.5, 146.8].forEach((f, i) => tone(f, 2.8, 'sawtooth', .03, i * .05, { lp: 500, a: .5, wet: .5 })); thump(0, .4, 50); break;
      case 'reveal':  // „druhá strana“: hluboký zásah + rozladěný zvon
        thump(0, .55, 45); noise(1.4, { v: .06, type: 'lowpass', f: 600, f2: 120, a: .02, wet: .5 });
        bell(185, { at: .1, v: .1, d: 3, ratio: 1.414, idx: 2, wet: .7 }); bell(277, { at: .12, v: .06, d: 3, ratio: 1.414, idx: 2, wet: .7 }); break;
      case 'toggle':  tone(1200, .05, 'sine', .05, 0, { to: 1600, wet: 0 }); noise(.02, { v: .06, f: 4000, q: 2, wet: 0 }); break;
      case 'star':    bell(1568, { v: .15, d: .8, ratio: 3, idx: .8, wet: .5 }); bell(2093, { at: .06, v: .07, d: 1, ratio: 3, idx: .6, wet: .5 }); break;
    }
  } catch (e) { /* zvuk není nutný */ }
}

/* ---------- PODKRES SCÉNY ---------- */
const AMB_DEF = {
  room:    { hum: 60, nf: 380, nv: .022 },
  night:   { hum: 50, nf: 240, nv: .02, pad: [110, 164.8] },
  kitchen: { hum: 100, nf: 700, nv: .02, clink: true },
  hall:    { hum: 55, nf: 300, nv: .018 },
  park:    { nf: 900, nv: .03, birds: true, wind: true },
  school:  { hum: 120, nf: 650, nv: .018 },
};
function amb(name) {
  const def = name && AMB_DEF[name];
  if (AMB && AMB.name === name) return;
  if (AMB) { const a = AMB; AMB = null; try { a.g.gain.setTargetAtTime(0.0001, NOW(), .5); setTimeout(() => { a.nodes.forEach(n => { try { n.stop(); } catch (e) {} }); clearInterval(a.iv); }, 1800); } catch (e) {} }
  if (!def || SETTINGS.mute) return;
  try {
    audio();
    const g = AC.createGain(); g.gain.value = .0001; g.connect(MASTER); g.gain.setTargetAtTime(1, NOW(), 1.2);
    const nodes = [];
    const s = AC.createBufferSource(), fl = AC.createBiquadFilter(), ng = AC.createGain();
    s.buffer = noiseBuf(); s.loop = true; fl.type = 'lowpass'; fl.frequency.value = def.nf; ng.gain.value = def.nv;
    s.connect(fl).connect(ng).connect(g); s.start(); nodes.push(s);
    if (def.wind) { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = .08; lg.gain.value = 500; l.connect(lg).connect(fl.frequency); l.start(); nodes.push(l); }
    if (def.hum) { const o = AC.createOscillator(), og = AC.createGain(); o.frequency.value = def.hum; og.gain.value = .012; o.connect(og).connect(g); o.start(); nodes.push(o); }
    (def.pad || []).forEach(f => { const o = AC.createOscillator(), og = AC.createGain(), pf = AC.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; pf.type = 'lowpass'; pf.frequency.value = 260; og.gain.value = .012; o.connect(pf).connect(og).connect(g); o.start(); nodes.push(o); });
    const iv = setInterval(() => {
      if (!AMB || SETTINGS.mute || document.hidden) return;
      if (def.birds && Math.random() < .35) { const f = 2600 + Math.random() * 1800; for (let i = 0; i < 2 + (Math.random() * 3 | 0); i++) tone(f, .07, 'sine', .018, i * .1, { to: f * 1.25, wet: .4, a: .005 }); }
      if (def.clink && Math.random() < .12) bell(2400 + Math.random() * 900, { v: .02, d: .4, ratio: 2.7, idx: .9, wet: .5, pan: Math.random() - .5 });
    }, 1400);
    AMB = { name, g, nodes, iv };
  } catch (e) {}
}
function tension(on) {
  if (on && TENS) return;
  if (!on) { if (TENS) { clearInterval(TENS.iv); try { TENS.g.gain.setTargetAtTime(0.0001, NOW(), .4); const n = TENS.o; setTimeout(() => n.forEach(x => { try { x.stop(); } catch (e) {} }), 1500); } catch (e) {} TENS = null; } return; }
  if (SETTINGS.mute) return;
  try {
    audio();
    const g = AC.createGain(); g.gain.value = .0001; g.connect(MASTER); g.gain.setTargetAtTime(1, NOW(), .8);
    const o = [55, 55.4].map(f => { const x = AC.createOscillator(), xf = AC.createBiquadFilter(), xg = AC.createGain(); x.type = 'sawtooth'; x.frequency.value = f; xf.type = 'lowpass'; xf.frequency.value = 180; xg.gain.value = .03; x.connect(xf).connect(xg).connect(g); x.start(); return x; });
    const iv = setInterval(() => { if (!SETTINGS.mute && !document.hidden) sfx('heart'); }, 1050);
    TENS = { g, o, iv };
  } catch (e) {}
}

/* ---------- POMOCNÉ ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
// veřejná adresa (GitHub Pages): QR kódy vedou sem, i když hra běží na localhostu
const PUBLIC_URL = 'https://teddysk52.github.io/CoHackathon_DruhaStrana/app/';
const publicUrl = () => (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:')
  ? PUBLIC_URL : location.origin + location.pathname;
const SPEED = /[?&]fast=1/.test(location.search) ? 0.12 : 1; // jen pro testování
const wait = ms => new Promise(r => setTimeout(r, ms * SPEED));
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// česká typografie: krátká předložka (z, ze, v…) nezůstane na konci řádku
const nbsp = t => { const r = /(^| |;)(\S{1,2}) /g; return esc(t).replace(r, '$1$2&nbsp;').replace(r, '$1$2&nbsp;').replace(/(\d) (?=\S)/g, '$1&nbsp;'); };
const COLORS = { mint: '#3EE6A0', yellow: '#FFC94D', orange: '#FF8A3D', coral: '#FF5A4E' };
