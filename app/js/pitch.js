/* =========================================================
   PREZENTACE pro porotu: #/pitch   (5 minut, z toho 1:29 video)
   ←/→ nebo mezerník = další snímek · N = poznámky řečníka · F = celá obrazovka
   L = světlý motiv (když projektor špatně ukazuje tmavou) · Esc = domů
   Snímky jsou ze skutečné hry (assets/pitch/*.jpg), video = assets/video/promo.mp4.
   ========================================================= */
ICONS['app-icon'] = ICONS['app-icon'] || '🚩'; ICONS.film = ICONS.film || '🎬'; ICONS.robot = ICONS.robot || '🤖';
ICONS.mic = ICONS.mic || '🎙️'; ICONS.group = ICONS.group || '👥';
const Pitch = (() => {
  const TEAM = [
    { name: 'Ivan Alipov', role: 'Data · Coding', school: 'INFIS' },
    { name: 'Yana Kutyshenko', role: 'UI & UX Design', school: 'SOUE' },
    { name: 'Bohdan Slyusarchuk', role: 'Coding · Story', school: 'INFIS' },
    { name: 'Yaroslava Ohorodnia', role: 'Story', school: 'G+SOŠ Rokycany' },
    { name: 'Oleksii Logosha', role: 'Coding', school: 'INFIS' },
  ];
  const SCHOOLS = '3 školy · INFIS · SOUE · G+SOŠ Rokycany';
  const url = publicUrl;
  const P = n => `assets/pitch/${n}.jpg`;
  const r = (d, cls = '') => `class="r ${cls}" style="--d:${d}"`;          // náběh s pořadím
  const phone = (img, ic, t, d) => `<figure ${r(d, 'pv-phf')}><div class="pv-ph"><img src="${P(img)}" alt=""></div>
    <figcaption>${icon(ic)}<span>${t}</span></figcaption></figure>`;
  const chip = k => { const s = SIGNALS[k]; return s ? `<span data-k="${k}">${icon(s.ic)}${esc(s.l)}</span>` : ''; };

  const SLIDES = [
    /* 1 · HÁČEK */
    { cls: 'black', notes: '[0:00–0:08] 3 vteřiny ticho. Pak: „Tohle dnes dostávají děti. Vypadá to nevinně. Je to začátek.“',
      html: () => `
        <div class="pv-lock">
          <p ${r(0, 'pv-time')}>21:47</p>
          <p ${r(1, 'pv-date')}>úterý 4. března</p>
          <div ${r(4, 'pv-notif')}>${icon('avatar-nela', 'pv-av')}<div><b>nela.zz</b><span>Líbí se mi tvoje videa 😍</span></div><small>teď</small></div>
        </div>` },

    /* 2 · DATA */
    { notes: '[0:08–0:25] „Kde jsou děti online? Skoro všechny sledují videa, skoro všechny si píšou s kamarády, čtyři z pěti hrají hry. Data Ofcom 2025, děti 10 až 15 let.“',
      html: () => `
        <p ${r(0, 'pv-kick')}>Kde jsou děti 10–15 let online</p>
        <div class="pv-stats">
          ${[['film', 99, 'sleduje videa a seriály'], ['chat', 97, 'si píše s kamarády'], ['controller', 81, 'hraje online hry']]
            .map(([ic, n, t], k) => `<div ${r(1 + k)}>${icon(ic)}<b><i data-n="${n}">0</i><small>%</small></b><span>${t}</span></div>`).join('')}
        </div>
        <p ${r(5, 'pv-src')}>Ofcom 2025 · podíl dětí, které to dělají</p>` },

    /* 3 · INSIGHT */
    { notes: '[0:25–0:35] „Tak jsme to spojili. Film, hra a chat. Přesně tam, kde děti jsou.“',
      html: () => `
        <div class="pv-venn">
          <div class="c c1"><span>${icon('film')}Film</span></div>
          <div class="c c2"><span>${icon('controller')}Hra</span></div>
          <div class="c c3"><span>${icon('chat')}Chat</span></div>
          <div class="core">${icon('app-icon')}</div>
        </div>
        <p ${r(7, 'pv-h2')}>Spojili jsme všechny tři.</p>` },

    /* 4 · LOGO */
    { notes: '[0:35–0:45] „Druhá strana. Interaktivní film, ve kterém dítě drží telefon postavy a samo rozhoduje. Podívejte se.“ → hned další snímek (video).',
      html: () => `
        <div ${r(0, 'pv-appic')}>${icon('app-icon')}</div>
        <h1 ${r(1, 'logo pv-logo')}><span class="l1">DRUHÁ</span><span class="l2">STRANA</span></h1>
        <p ${r(2, 'pv-tag')}>Interaktivní film, ve kterém držíš telefon postavy.</p>
        <p ${r(3, 'pv-for')}><span>10–12 let</span><span>13–15 let</span><span>pro školy</span></p>` },

    /* 5 · VIDEO */
    { cls: 'black video', notes: '[0:45–2:15] VIDEO 1:29, mluví samo. Nic neříkat. Klik na video = pauza. Po konci šipka dál.',
      html: () => `<video class="pv-video" src="assets/video/promo.mp4" poster="assets/video/promo.jpg" playsinline preload="auto"></video>` },

    /* 6 · VOLBA */
    { notes: '[2:15–2:30] „Tohle je hlavní mechanika. Dítě se nedívá, rozhoduje. Kuba pošle dárek: otevřít, nebo hrát dál? Pár vteřin. Každá volba vede jinam. Dítě píše příběh samo, jako by to bylo jeho.“',
      html: () => `
        <p ${r(0, 'pv-h2')}>Příběh píše dítě.</p>
        <div ${r(1, 'pv-shot')}><img src="${P('volba')}" alt=""></div>
        <div class="pv-facts">${[[18, 'voleb ve filmu'], [129, 'odpovědí v chatu'], ['10–15 s', 'na každou volbu']]
          .map(([n, t], k) => `<div ${r(2 + k)}><b ${typeof n === 'number' ? `data-n="${n}"` : ''}>${typeof n === 'number' ? 0 : n}</b><span>${t}</span></div>`).join('')}</div>` },

    /* 7 · SVOBODA */
    { tone: 'mi', notes: '[2:30–2:45] „A v telefonu může cokoli: označit zprávu vlajkou, ověřit profil, napsat vlastní odpověď. Když udělá chybu, hra ho zastaví a ukáže, co by se stalo. A kdykoli to může říct někomu blízkému.“',
      html: () => `
        <p ${r(0, 'pv-h2')}>Rozhoduje dítě. Ne scénář.</p>
        <div class="pv-phones">
          ${phone('vlajka', 'flag', 'Označí signál', 1)}
          ${phone('profil', 'search', 'Ověří profil', 2)}
          ${phone('stop', 'siren', 'Uvidí, co by se stalo', 3)}
          ${phone('rict', 'tell', 'Řekne to', 4)}
        </div>
        <p ${r(6, 'pv-plus')}>+ vlastní slova · zablokovat · nahlásit · uložit důkazy</p>` },

    /* 8 · MAPA */
    { cls: 'map', notes: '[2:45–2:55] „Není to jedna linka. 156 scén, pět konců. Na mapě příběhu dítě vidí svou cestu i tu, kterou nešlo.“',
      html: () => `
        <div class="pv-mapbg"><img src="${P('mapa')}" alt=""></div>
        <div class="pv-mapin">
          <p ${r(0, 'pv-h2 left')}>Každé dítě dojde jinam.</p>
          <div class="pv-nums">${[[156, 'scén'], [5, 'konců'], [2, 'příběhy']].map(([n, t], k) => `<div ${r(1 + k)}><b data-n="${n}">0</b><span>${t}</span></div>`).join('')}</div>
        </div>` },

    /* 9 · DVA PŘÍBĚHY */
    { notes: '[2:55–3:10] „Dva příběhy podle věku. Kamarád ze hry: dárek, tajemství, schůzka. Holka z netu: falešný profil, nátlak na fotku, vydírání. Pořád stejná zpráva: nejsi vinen. Neplať. Řekni to.“',
      html: () => `
        <div class="pv-cases">
          ${[['junior', 'j06_park', '10–12 let', ['darek', 'tajemstvi', 'schuzka']], ['senior', 's01_intro', '13–15 let', ['fotka', 'natlak', 'vydirani']]]
            .map(([id, img, age, sg], k) => `<div ${r(k * 2)}><img src="assets/video/${img}.jpg" alt=""><div class="pv-cin">
              <small>${age}</small><b>${nbsp(STORIES[id].label)}</b><div class="pv-sigs">${sg.map(chip).join('<i>→</i>')}</div></div></div>`).join('')}
        </div>` },

    /* 10 · PO HŘE */
    { tone: 'co', notes: '[3:10–3:25] „Hra končí, učení začíná. Dítě uvidí druhou stranu: jeden skript pro 46 kluků. Pak úplně novou situaci, signál, nebo v pohodě. A misi domů pro celou rodinu.“',
      html: () => `
        <p ${r(0, 'pv-h2')}>Hra končí. Učení začíná.</p>
        <div class="pv-phones">
          ${phone('odhaleni', 'eye', 'Druhá strana', 1)}
          ${phone('test', 'check', 'Nová situace', 2)}
          ${phone('mise', 'home', 'Mise domů', 3)}
        </div>` },

    /* 11 · UČITEL */
    { notes: '[3:25–3:45] „Učitel nás nepotřebuje. Celá hodina na jedné obrazovce: QR pro třídu, časovač, rozbor s otázkami, proč byla Nela podezřelá. Pracovní listy, metodika, dopis rodičům.“',
      html: () => `
        <div class="pv-teach">
          <div class="pv-fan">
            <img ${r(3, 'f3')} src="${P('list')}" alt="">
            <img ${r(2, 'f2')} src="${P('metodika')}" alt="">
            <img ${r(1, 'f1')} src="${P('rozbor')}" alt="">
          </div>
          <div class="pv-tlist">
            <p ${r(0, 'pv-h2 left')}>Hodinu odučí každý učitel.</p>
            <ul>${[['phone', 'QR kód pro třídu'], ['hourglass', 'Časovač, 45 minut'], ['search', 'Rozbor s otázkami'], ['print', 'Pracovní listy'], ['teacher', 'Metodika'], ['heart-chat', 'Dopis rodičům']]
              .map(([ic, t], k) => `<li ${r(2 + k)}>${icon(ic)}<span>${t}</span></li>`).join('')}</ul>
          </div>
        </div>` },

    /* 12 · BEZPEČNOST */
    { notes: '[3:45–4:00] „Bezpečné od základu. Žádná AI s dětmi nepíše, všechno je předem napsané. Nic se neodesílá. Žádné tváře dětí. Postup STOP, ULOŽ, ŘEKNI jsme prošli s mentorem Policie ČR.“',
      html: () => `
        <div class="pv-safe">${[['robot', 'Žádná AI', 'nepíše s dětmi'], ['lock', 'Nic se', 'neodesílá'], ['mask', 'Žádné tváře', 'dětí'], ['shield', 'Prošel mentor', 'Policie ČR']]
          .map(([ic, a, b], k) => `<div ${r(k)}>${icon(ic)}<b>${a}</b><span>${b}</span></div>`).join('')}</div>
        <p ${r(5, 'pv-sur')}><span class="co">STOP</span><i>·</i><span>ULOŽ</span><i>·</i><span class="mi">ŘEKNI</span></p>` },

    /* 13 · CO FUNGUJE */
    { notes: '[4:00–4:15] „Poctivě. Funguje: oba příběhy do konce, 33 videí, offline, bez instalace, zdarma. Lighthouse přístupnost 100. Zatím ne: pilot s celou třídou a oficiální schválení Policií ČR, to je další krok.“',
      html: () => `
        <div class="pv-lh">${[[90, 'Výkon'], [100, 'Přístupnost'], [100, 'Správné postupy'], [100, 'SEO']]
          .map(([n, t], k) => `<div ${r(k)}><svg viewBox="0 0 36 36" style="--v:${n}"><circle cx="18" cy="18" r="16"/><circle class="v" cx="18" cy="18" r="16" pathLength="100"/></svg><b data-n="${n}">0</b><span>${t}</span></div>`).join('')}</div>
        <div class="pv-two">
          <div ${r(4, 'ok')}><b>${icon('check')}Funguje</b><span>Oba příběhy do konce · 33 videí · offline · zdarma, bez účtu</span></div>
          <div ${r(5, 'no')}><b>${icon('hourglass')}Zatím ne</b><span>Pilot s celou třídou · schválení Policií ČR</span></div>
        </div>` },

    /* 14 · BUDOUCNOST */
    { notes: '[4:15–4:25] „Engine je univerzální. Nový příběh je jeden textový soubor. Další: falešný hlas z AI, fake profil, skin za fotku, skupinový chat.“',
      html: () => `
        <div class="pv-shelf">${[['controller', 'Kamarád ze hry', 1], ['phone-heart', 'Holka z netu', 1], ['mic', 'Falešný hlas'], ['mask', 'Fake profil'], ['money', 'Skin za fotku'], ['group', 'Skupinový chat']]
          .map(([ic, t, on], k) => `<div ${r(k, on ? 'on' : '')}>${icon(ic)}<span>${t}</span></div>`).join('')}</div>
        <p ${r(7, 'pv-h2')}>Nový příběh = <span class="co">1 soubor</span>.</p>` },

    /* 15 · TÝM */
    { notes: '[4:25–4:40] Celý tým vpředu. Každý řekne jen jméno a roli.',
      html: () => `
        <p ${r(0, 'pv-kick')}>Tým Malý princ</p>
        <div class="pv-team">${TEAM.map((m, k) => `<div ${r(1 + k)}><b>${esc(m.name)}</b><span>${esc(m.role)}</span><small>${esc(m.school)}</small></div>`).join('')}</div>
        <p ${r(7, 'pv-src')}>${esc(SCHOOLS)}</p>` },

    /* 16 · KONEC */
    { cls: 'end', notes: '[4:40–5:00] „Druhá strana. Aby to děti poznaly dřív, než se to stane doopravdy. QR necháme na obrazovce, zahrajte si.“',
      html: () => `
        <div class="pv-end">
          <div>
            <h1 ${r(0, 'logo pv-logo sm')}><span class="l1">DRUHÁ</span><span class="l2">STRANA</span></h1>
            <p ${r(1, 'pv-tag left')}>Aby to děti poznaly dřív,<br>než se to stane doopravdy.</p>
            <p ${r(2, 'pv-sos')}>${icon('call')} Linka bezpečí <b>116 111</b></p>
          </div>
          <div ${r(3, 'pv-qr')}>${QR.svg(url(), { dark: '#121116', light: '#ffffff', quiet: 2 })}<small>Zahrajte si</small></div>
        </div>` },
  ];

  let i = 0, notes = false, light = false, keyH = null, raf = 0;

  // čísla naběhnou od nuly
  function count(root) {
    cancelAnimationFrame(raf);
    const els = [...root.querySelectorAll('[data-n]')]; if (!els.length) return;
    const t0 = performance.now() + 300, D = 1200;
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - t0) / D)), e = 1 - Math.pow(1 - k, 3);
      els.forEach(el => { el.textContent = Math.round(+el.dataset.n * e); });
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  function render() {
    const s = SLIDES[i];
    const old = document.querySelector('.pv-video'); if (old) old.pause();
    document.getElementById('app').innerHTML = `
      <div class="pv ${s.cls || ''} ${light ? 'light' : ''}" data-tone="${s.tone || ''}">
        <div class="pv-glow"></div>
        <div class="pv-stage"><div class="pv-slide">${s.html()}</div></div>
        <div class="pv-bar"><i style="width:${(i + 1) / SLIDES.length * 100}%"></i></div>
        <div class="pv-notes ${notes ? 'on' : ''}"><b>${i + 1} / ${SLIDES.length}</b> ${esc(s.notes || '')}</div>
      </div>`;
    const p = document.querySelector('.pv');
    count(p);
    const v = p.querySelector('.pv-video');
    if (v) v.play().catch(() => {});
    p.onclick = e => {
      if (e.target.closest('a,button')) return;
      if (v && e.target === v) { v.paused ? v.play() : v.pause(); return; }
      go(e.clientX > innerWidth / 3 ? 1 : -1);
    };
  }
  function go(d) {
    const n = Math.max(0, Math.min(SLIDES.length - 1, i + d));
    if (n === i) return;
    i = n; history.replaceState(null, '', `#/pitch/${i + 1}`); render();
  }

  // vše pro prezentaci stáhnout předem do offline cache (sw.js), aby video jelo i bez Wi-Fi v sále
  let pre = false;
  function prefetch() {
    if (pre) return; pre = true;
    ['volba', 'vlajka', 'profil', 'stop', 'rict', 'odhaleni', 'test', 'mise', 'mapa', 'rozbor', 'metodika', 'list'].map(P)
      .concat(['assets/video/promo.mp4', 'assets/video/promo.jpg', 'assets/video/j06_park.jpg', 'assets/video/s01_intro.jpg'])
      .forEach(u => fetch(u).then(r => r.blob()).catch(() => {}));
  }

  function start(n) {
    prefetch();
    i = Math.max(0, Math.min(SLIDES.length - 1, (parseInt(n, 10) || 1) - 1));
    render();
    if (keyH) return;
    keyH = e => {
      if (!document.querySelector('.pv')) return;
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); go(1); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(-1); }
      else if (e.key === 'n' || e.key === 'N') { notes = !notes; document.querySelector('.pv-notes').classList.toggle('on', notes); }
      else if (e.key === 'l' || e.key === 'L') { light = !light; document.querySelector('.pv').classList.toggle('light', light); }
      else if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
      else if (e.key === 'Home') { i = 1; go(-1); }
      else if (e.key === 'Escape' && !document.fullscreenElement) location.hash = '#/';
    };
    addEventListener('keydown', keyH);
  }
  function leave() {
    cancelAnimationFrame(raf);
    const v = document.querySelector('.pv-video'); if (v) v.pause();
    if (keyH) { removeEventListener('keydown', keyH); keyH = null; }
  }

  return { start, leave };
})();
