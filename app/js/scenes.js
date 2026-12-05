/* =========================================================
   FILMOVÉ SCÉNY BEZ VIDEA
   Ilustrované vrstvy (zadní / střední / přední) s paralaxou, světlem a částicemi.
   Když video existuje, překryje to. Když ne (nebo se nenačte), film pořád vypadá záměrně.
   ========================================================= */
const SCENE_ART = (() => {
  // na šířku: scéna vyplní obraz; na výšku (mobil): celá scéna dole, nahoře prostor pro rekvizitu a titulky
  const V = () => `viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax ${innerHeight > innerWidth * 1.1 ? 'meet' : 'slice'}"`;
  const L = (cls, svg) => `<svg class="sa ${cls}" ${V()} aria-hidden="true">${svg}</svg>`;
  const stars = (n, x0, y0, w, h, seed = 1) => {
    let r = seed, o = '';
    const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) o += `<circle cx="${x0 + rnd() * w}" cy="${y0 + rnd() * h}" r="${.8 + rnd() * 1.6}" fill="#fff" opacity="${.35 + rnd() * .6}" class="tw" style="animation-delay:${(rnd() * 4).toFixed(2)}s"/>`;
    return o;
  };
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const glow = (id, c) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".9"/><stop offset=".35" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;

  /* Annin pokoj: podvečer, okno, lampa na stole, postel */
  const room = () =>
    L('back', `${sky('rs', '#5a3a6e', '#e98a4f')}
      <rect x="170" y="120" width="380" height="440" rx="10" fill="url(#rs)"/>
      <circle cx="430" cy="430" r="70" fill="#ffd08a" opacity=".55"/>
      ${stars(10, 190, 140, 330, 160, 3)}
      <path d="M170 470 Q260 430 340 470 T550 455 V560 H170Z" fill="#2a1c2a" opacity=".85"/>
      <rect x="160" y="110" width="400" height="460" rx="14" fill="none" stroke="var(--sil2)" stroke-width="22"/>
      <path d="M360 110 V570 M160 330 H560" stroke="var(--sil2)" stroke-width="12"/>
      <polygon points="200,570 540,570 820,900 -40,900" fill="#ffb36b" opacity=".07"/>
      <rect x="760" y="170" width="150" height="200" rx="8" fill="var(--sil2)" opacity=".8"/><rect x="940" y="210" width="110" height="140" rx="8" fill="var(--sil2)" opacity=".6"/>`) +
    L('mid', `${glow('lg', '#ffb35c')}
      <circle cx="1270" cy="470" r="330" fill="url(#lg)" class="breathe"/>
      <rect x="1040" y="590" width="560" height="26" rx="6" fill="var(--sil)"/>
      <rect x="1080" y="616" width="22" height="300" fill="var(--sil)"/><rect x="1540" y="616" width="22" height="300" fill="var(--sil)"/>
      <path d="M1250 590 L1262 470 M1262 470 L1320 420" stroke="var(--sil)" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M1290 380 L1370 360 L1395 450 L1315 470Z" fill="var(--sil)"/>
      <rect x="1100" y="520" width="90" height="70" rx="6" fill="var(--sil)"/><rect x="1110" y="528" width="70" height="46" rx="4" fill="#6fb6ff" opacity=".35" class="screen"/>
      <rect x="1060" y="260" width="300" height="16" rx="4" fill="var(--sil)"/>
      <rect x="1080" y="200" width="22" height="60" fill="var(--sil)"/><rect x="1106" y="214" width="18" height="46" fill="var(--sil)"/><rect x="1128" y="196" width="26" height="64" fill="var(--sil)"/><circle cx="1300" cy="236" r="26" fill="var(--sil)"/>`) +
    L('front', `<path d="M-40 640 Q-40 600 0 600 H640 Q690 600 690 650 V900 H-40Z" fill="var(--sil)"/>
      <path d="M40 600 Q40 540 110 540 H300 Q350 540 350 600Z" fill="var(--sil)"/>
      <path d="M690 650 V900" stroke="var(--rim)" stroke-opacity=".18" stroke-width="3"/>`);

  /* Adamův pokoj v noci: LED pásek, okno do města, světlo mobilu */
  const night = () =>
    L('back', `${sky('ns', '#0b1030', '#24305e')}
      <rect x="900" y="110" width="520" height="430" rx="10" fill="url(#ns)"/>
      ${stars(26, 920, 130, 480, 200, 7)}
      <circle cx="1310" cy="200" r="34" fill="#e8eeff" opacity=".9"/><circle cx="1296" cy="192" r="34" fill="#24305e" opacity=".0"/>
      <path d="M900 540 V430 h40 v-60 h50 v90 h30 v-130 h60 v140 h40 v-70 h50 v110 h30 v-150 h70 v160 h40 v-90 h70 v130Z" fill="#0a0d1c"/>
      ${[[955, 400], [1045, 330], [1050, 380], [1165, 330], [1265, 400], [1300, 450], [1385, 470]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="10" fill="#ffd27a" opacity=".8" class="tw"/>`).join('')}
      <rect x="890" y="100" width="540" height="450" rx="14" fill="none" stroke="var(--sil2)" stroke-width="22"/>
      <path d="M1160 100 V550" stroke="var(--sil2)" stroke-width="12"/>
      <defs><linearGradient id="ledg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8b5cff" stop-opacity=".55"/><stop offset="1" stop-color="#8b5cff" stop-opacity="0"/></linearGradient></defs>
      <rect x="0" y="300" width="860" height="260" fill="url(#ledg)" class="ledglow"/>
      <rect x="0" y="554" width="860" height="8" rx="4" fill="#8b5cff" class="led"/>
      <rect x="180" y="200" width="200" height="270" rx="8" fill="var(--sil2)" opacity=".7"/>`) +
    L('mid', `${glow('pg', '#5b8cff')}
      <circle cx="560" cy="610" r="300" fill="url(#pg)" class="breathe"/>
      <rect x="1180" y="620" width="380" height="24" rx="6" fill="var(--sil)"/><rect x="1210" y="644" width="20" height="260" fill="var(--sil)"/><rect x="1510" y="644" width="20" height="260" fill="var(--sil)"/>
      <path d="M1300 620 V520 Q1300 500 1320 500 H1460 Q1480 500 1480 520 V620" fill="var(--sil)"/>`) +
    L('front', `<path d="M-40 660 Q-40 620 0 620 H900 Q950 620 950 670 V900 H-40Z" fill="var(--sil)"/>
      <path d="M60 620 Q60 560 130 560 H330 Q380 560 380 620Z" fill="var(--sil)"/>
      <rect x="520" y="600" width="70" height="20" rx="5" fill="#9ab8ff" opacity=".85" class="screen"/>`);

  /* Kuchyň: závěsná lampa, stůl, linka */
  const kitchen = () =>
    L('back', `${sky('ks', '#3a2a4e', '#c9784a')}
      <rect x="1080" y="170" width="300" height="300" rx="8" fill="url(#ks)"/>
      <rect x="1070" y="160" width="320" height="320" rx="12" fill="none" stroke="var(--sil2)" stroke-width="18"/>
      <path d="M1230 160 V480 M1070 320 H1390" stroke="var(--sil2)" stroke-width="10"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${80 + i * 210}" y="110" width="190" height="200" rx="8" fill="var(--sil2)"/>`).join('')}
      <rect x="60" y="470" width="900" height="30" fill="var(--sil2)"/>
      <rect x="60" y="500" width="900" height="280" fill="var(--sil2)" opacity=".75"/>
      <circle cx="300" cy="440" r="26" fill="var(--sil2)"/><rect x="420" y="400" width="40" height="70" rx="6" fill="var(--sil2)"/>`) +
    L('mid', `${glow('kg', '#ffd27a')}
      <circle cx="800" cy="330" r="380" fill="url(#kg)" class="breathe"/>
      <path d="M800 0 V230" stroke="var(--sil)" stroke-width="5"/>
      <path d="M700 300 Q800 200 900 300Z" fill="var(--sil)"/>
      <ellipse cx="800" cy="300" rx="70" ry="10" fill="#ffe2a8" opacity=".9"/>`) +
    L('front', `<rect x="320" y="660" width="960" height="34" rx="10" fill="var(--sil)"/>
      <rect x="380" y="694" width="26" height="240" fill="var(--sil)"/><rect x="1194" y="694" width="26" height="240" fill="var(--sil)"/>
      <ellipse cx="640" cy="652" rx="90" ry="14" fill="var(--sil)"/><ellipse cx="960" cy="652" rx="90" ry="14" fill="var(--sil)"/>
      <path d="M640 640 Q640 600 670 590" stroke="var(--rim)" stroke-opacity=".25" stroke-width="4" fill="none" class="steam"/>
      <path d="M180 560 V900 M180 560 H300 V900" stroke="var(--sil)" stroke-width="22" fill="none"/>
      <path d="M1420 560 V900 M1420 560 H1300 V900" stroke="var(--sil)" stroke-width="22" fill="none"/>`);

  /* Chodba: dveře, bundy, boty */
  const hall = () =>
    L('back', `<rect x="620" y="110" width="360" height="680" rx="8" fill="var(--sil2)"/>
      <rect x="650" y="140" width="300" height="290" rx="6" fill="#000" opacity=".25"/><rect x="650" y="460" width="300" height="300" rx="6" fill="#000" opacity=".25"/>
      <circle cx="920" cy="470" r="12" fill="var(--rim)" opacity=".6"/>
      <rect x="600" y="90" width="400" height="20" fill="var(--sil2)"/>
      <ellipse cx="1260" cy="380" rx="110" ry="160" fill="var(--sil2)"/><ellipse cx="1260" cy="380" rx="92" ry="142" fill="#c9b79a" opacity=".12"/>`) +
    L('mid', `${glow('hg', '#f3e2c0')}
      <circle cx="800" cy="40" r="420" fill="url(#hg)" class="breathe"/>
      <rect x="140" y="250" width="380" height="16" rx="6" fill="var(--sil)"/>
      <path d="M200 266 Q160 300 170 470 L260 470 Q270 300 230 266Z" fill="var(--sil)"/>
      <path d="M330 266 Q280 320 300 520 L410 520 Q420 320 370 266Z" fill="#3a2a22"/>
      <path d="M450 266 Q420 300 430 430 L500 430 Q505 300 480 266Z" fill="var(--sil)"/>`) +
    L('front', `<rect x="100" y="780" width="560" height="20" rx="5" fill="var(--sil)"/>
      <path d="M150 780 q0 -40 40 -40 h50 q30 0 40 25 l10 15z" fill="var(--sil)"/><path d="M310 780 q0 -40 40 -40 h50 q30 0 40 25 l10 15z" fill="#e8e2d6" opacity=".9"/>
      <path d="M470 780 q0 -40 40 -40 h50 q30 0 40 25 l10 15z" fill="var(--sil)"/>
      <rect x="-20" y="800" width="1640" height="120" fill="var(--sil)"/>`);

  /* Park: kopce, stromy, lampa, lavička */
  const park = () =>
    L('back', `<defs><linearGradient id="ps" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="900"><stop offset="0" stop-color="#5d6f8a"/><stop offset="1" stop-color="#e7b48a"/></linearGradient></defs>
      <rect x="-1600" y="-1600" width="4800" height="2500" fill="url(#ps)" opacity=".55"/>
      <circle cx="1180" cy="330" r="90" fill="#ffd9a8" opacity=".55"/>
      <path d="M0 560 Q300 470 620 540 T1200 510 T1600 540 V900 H0Z" fill="#2e3a3a" opacity=".8"/>
      <path d="M0 620 Q400 560 800 620 T1600 600 V900 H0Z" fill="#1f2928"/>`) +
    L('mid', `${[[220, 1], [470, .8], [1350, 1.1]].map(([x, k]) => `<g transform="translate(${x} 640) scale(${k})" class="sway"><rect x="-14" y="-160" width="28" height="170" fill="var(--sil)"/><circle cx="0" cy="-230" r="110" fill="var(--sil)"/><circle cx="-80" cy="-180" r="80" fill="var(--sil)"/><circle cx="80" cy="-170" r="85" fill="var(--sil)"/></g>`).join('')}
      ${glow('pk', '#ffe3a8')}
      <circle cx="1040" cy="330" r="190" fill="url(#pk)" class="breathe"/>
      <rect x="1032" y="340" width="14" height="420" fill="var(--sil)"/><path d="M1010 340 h58 l-10 -40 h-38z" fill="var(--sil)"/>`) +
    L('front', `<path d="M-40 760 Q800 700 1640 770 V920 H-40Z" fill="var(--sil)"/>
      <rect x="640" y="700" width="300" height="18" rx="5" fill="var(--sil)"/><rect x="640" y="660" width="300" height="14" rx="5" fill="var(--sil)"/>
      <rect x="660" y="718" width="14" height="60" fill="var(--sil)"/><rect x="906" y="718" width="14" height="60" fill="var(--sil)"/>`);

  /* Škola: velká okna, tabule, lavice */
  const school = () =>
    L('back', `${sky('ss', '#bcd6f0', '#e8f1fb')}
      ${[0, 1, 2].map(i => `<rect x="${80 + i * 230}" y="130" width="200" height="380" rx="6" fill="url(#ss)" opacity=".85"/><rect x="${80 + i * 230}" y="130" width="200" height="380" rx="6" fill="none" stroke="var(--sil2)" stroke-width="12"/><path d="M${180 + i * 230} 130 V510" stroke="var(--sil2)" stroke-width="8"/>`).join('')}
      <rect x="860" y="180" width="620" height="320" rx="10" fill="#1f3a30"/><rect x="860" y="180" width="620" height="320" rx="10" fill="none" stroke="#5a4636" stroke-width="16"/>
      <path d="M920 260 h220 M920 310 h300 M920 360 h160" stroke="#e8efe9" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>
      <polygon points="80,510 690,510 900,900 -200,900" fill="#fff" opacity=".05"/>`) +
    L('mid', `${glow('sg', '#e6f0ff')}<circle cx="380" cy="300" r="380" fill="url(#sg)" class="breathe"/>
      ${[0, 1, 2].map(i => `<rect x="${200 + i * 420}" y="640" width="300" height="20" rx="5" fill="var(--sil)"/><rect x="${220 + i * 420}" y="660" width="14" height="140" fill="var(--sil)"/><rect x="${466 + i * 420}" y="660" width="14" height="140" fill="var(--sil)"/>`).join('')}`) +
    L('front', `<rect x="-20" y="800" width="1640" height="120" fill="var(--sil)"/>
      <path d="M1200 800 V620 Q1200 590 1230 590 H1330 Q1360 590 1360 620 V800" fill="var(--sil)"/>`);

  const ART = { room, roomblue: night, night, kitchen, kitchennight: kitchen, hall, park, school };
  const PARTICLES = { room: 'dust', kitchen: 'dust', kitchennight: 'dust', hall: 'dust', roomblue: 'motes', night: 'motes', park: 'leaf', school: 'dust' };

  function particles(kind) {
    let o = '';
    for (let i = 0; i < 18; i++) {
      const x = (i * 53) % 100, d = 9 + (i * 7) % 11, del = -((i * 3.7) % d), s = 2 + (i % 4);
      o += `<i style="left:${x}%;--d:${d}s;animation-delay:${del}s;--s:${s}px"></i>`;
    }
    return `<div class="sp sp-${kind}" aria-hidden="true">${o}</div>`;
  }
  return (scene) => {
    const f = ART[scene] || room;
    return `<div class="s-art s-${scene}">${f()}</div>${particles(PARTICLES[scene] || 'dust')}`;
  };
})();

/* emoji rekvizity ze scénáře → 3D ikony */
const PROP_IC = {
  '🎮': 'controller', '📱': 'phone', '🛹': 'skate', '🌙': 'moon', '👧': 'sister', '🫂': 'tell', '⛔': 'block',
  '🏫': 'teacher', '📞': 'call', '👟': 'shoe', '📳': 'phone-heart', '🏃‍♀️': 'run', '🍽️': 'dad', '🍝': 'mama', '🌳': 'pin', '🎁': 'gift', '💸': 'money', '🔍': 'search', '🧢': 'avatar-cap',
};
