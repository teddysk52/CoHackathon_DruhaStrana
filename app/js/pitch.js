/* =========================================================
   PREZENTACE pro porotu: #/pitch
   ←/→ nebo mezerník = další snímek · N = poznámky řečníka · F = celá obrazovka · Esc = domů
   Jména týmu doplňte do TEAM (prázdné jméno = zobrazí se jen role).
   ========================================================= */
ICONS['app-icon'] = ICONS['app-icon'] || '🚩'; ICONS.film = ICONS.film || '🎬'; ICONS.robot = ICONS.robot || '🤖';
const Pitch = (() => {
  const TEAM = [
    { role: 'Vývoj', name: '' },
    { role: 'Příběh', name: '' },
    { role: 'Video a design', name: '' },
    { role: 'Metodika', name: '' },
  ];
  const SCHOOLS = '';   // např. 'Gymnázium X + SPŠ Y' (bonus za tým ze 2 škol)

  const url = publicUrl;
  const open = hash => `${url()}${hash}`;

  const SLIDES = [
    { cls: 'p-black', notes: 'Ticho. Nechte notifikaci 3 vteřiny působit. „Tohle je zpráva, kterou dnes dostávají tisíce dětí. Vypadá nevinně.“',
      html: () => `
        <div class="p-notif">${icon('avatar-kuba', 'p-av')}<div><b>Kuba_14</b><span>Ahoj! Tvůj ostrov je nejlepší 😍</span></div><small>teď</small></div>` },

    { notes: '„My jsme vytvořili hru, která dětem ukáže, co je na druhé straně.“',
      html: () => `
        ${icon('app-icon', 'p-appic')}
        <h1 class="logo p-logo"><span class="l1">DRUHÁ</span><span class="l2">STRANA</span></h1>
        <p class="p-tag">To, co vidíš v chatu, je jen půlka příběhu.</p>
        <p class="p-team">Malý princ${SCHOOLS ? ` · ${esc(SCHOOLS)}` : ''}</p>` },

    { notes: '„Co: interaktivní film, ve kterém dítě rozhoduje a v klíčových chvílích drží telefon postavy. Pro koho: děti 10–15 a jejich učitelé. Proč: grooming začíná hrou, dárkem a tajemstvím. Děti to nepoznají, protože to vypadá jako kamarád.“',
      html: () => `
        <div class="p-three">
          <div><small>CO</small><b>Interaktivní film</b><span>+ telefon, který držíš v ruce</span></div>
          <div><small>PRO KOHO</small><b>10–15 let</b><span>a jejich učitelé</span></div>
          <div><small>PROČ</small><b>Grooming vypadá jako kamarád</b><span>dárek · tajemství · „nikomu to neříkej“</span></div>
        </div>` },

    { notes: '„Žádný kvíz. Film, pak telefon postavy, pak zase film. Vždy dvě volby, na rozhodnutí je pár vteřin, jako v reálu.“',
      html: () => `
        <div class="p-flow">
          <div>${icon('film')}<b>Film</b></div><i>→</i>
          <div class="hot">${icon('phone')}<b>Telefon</b></div><i>→</i>
          <div>${icon('controller')}<b>Volba</b></div><i>→</i>
          <div>${icon('flag')}<b>Konec</b></div>
        </div>
        <p class="p-big">2 volby. 8 vteřin. Žádný kvíz.</p>` },

    { cls: 'p-demo', notes: 'DEMO (B). Junior: volba vlevo/vpravo → telefon → vlajka na „Bude to naše tajemství“ → past: napsat školu → STOP. Pak v parku „Napsat Kubovi“: muži zavibruje kapsa.',
      html: () => `
        <small class="p-kick">Živá ukázka</small>
        <div class="p-demo-btns">
          <a class="p-play" href="${open('?dev=1#/hra/junior/J_s2')}" target="_blank" rel="noopener">${icon('controller')}<b>Junior</b><span>Anna, 11</span></a>
          <a class="p-play" href="${open('?dev=1#/hra/senior')}" target="_blank" rel="noopener">${icon('phone-heart')}<b>Senior</b><span>Adam, 14</span></a>
        </div>` },

    { cls: 'p-black', notes: 'Pustit „Druhou stranu“. 5 vteřin mlčet. „17 dětí. Stejný plán. Signály, které dítě našlo, svítí zeleně. Teď ten plán zná i ono.“',
      html: () => `
        <p class="p-huge">Kubovi je <span class="co">34</span>.</p>
        <a class="p-play solo" href="${open('#/druha-strana/junior')}" target="_blank" rel="noopener">${icon('eye')}<b>Ukázat druhou stranu</b></a>` },

    { notes: '„Dva případy podle věku. Junior: hra, dárek, tajemství, schůzka. Senior: falešný profil, mizející zprávy, vydírání, i fotomontáž z AI.“',
      html: () => `
        <div class="p-cases">
          <div><small>JUNIOR · 10–12</small><b>Anna</b><div class="p-sigs">${['darek', 'tajemstvi', 'vyptavani', 'schuzka'].map(sigChip).join('')}</div></div>
          <div><small>SENIOR · 13–15</small><b>Adam</b><div class="p-sigs">${['lichotky', 'fotka', 'natlak', 'vydirani'].map(sigChip).join('')}</div></div>
        </div>` },

    { notes: '„Na konci každé hry: co jsi našel, zabezpeč telefon postavy, nová situace na ověření a kam se obrátit. A mise domů: rodinná dohoda s rodiči přes QR kód.“',
      html: () => `
        <div class="p-path">
          ${[['flag', 'Vlajky'], ['eye', 'Druhá strana'], ['lock', 'Zabezpeč'], ['check', 'Ověř'], ['call', 'Pomoc'], ['heart-chat', 'Mise domů']]
            .map(([ic, t], i) => `<div style="--i:${i}">${icon(ic)}<span>${t}</span></div>`).join('')}
        </div>
        <p class="p-big">Hra končí. Učení začíná.</p>` },

    { notes: '„Učitel nepotřebuje nás. Má režim pro projektor: hodina 45 minut, časovač, konce podle barev, otázky k rozboru a tlačítko Dítě se svěřilo. Bez internetu má tištěnou verzi.“',
      html: () => `
        <small class="p-kick">Hodina · 45 min</small>
        <div class="p-lesson">
          ${[['Úvod', 5], ['Hra', 20], ['Konce', 5], ['Rozbor', 8], ['Ověření', 5], ['Mise', 2]]
            .map(([t, m]) => `<div style="flex:${m}"><b>${t}</b><span>${m}′</span></div>`).join('')}
        </div>
        <div class="p-pills">
          <a href="${open('#/ucitel')}" target="_blank" rel="noopener">${icon('teacher')}Režim učitele</a>
          <a href="${open('#/tisk')}" target="_blank" rel="noopener">${icon('print')}Tisk</a>
          <span>${icon('download')}Offline</span>
          <span class="co">${icon('heart-chat')}Dítě se svěřilo</span>
        </div>` },

    { notes: '„Bezpečnost: žádná AI s dětmi nepíše, repliky jsou předem napsané. Nic se neukládá ani neodesílá. Žádné tváře skutečných dětí. A hlavně: vina není nikdy na dítěti.“',
      html: () => `
        <div class="p-safe">
          ${[['robot', 'Žádná AI s dětmi nepíše'], ['lock', 'Nic se neodesílá'], ['mask', 'Žádné skutečné tváře'], ['heart-chat', 'Vina není na dítěti']]
            .map(([ic, t]) => `<div>${icon(ic)}<b>${t}</b></div>`).join('')}
        </div>` },

    { notes: '„Největší výzva: jak mluvit o groomingu s desetiletými a nevystrašit je. Řešení: konec není trest, ale mapa, kde šlo odejít.“',
      html: () => `
        <small class="p-kick">Největší výzva</small>
        <p class="p-q">Jak o tom mluvit s desetiletými<br>a <span class="co">nevystrašit</span> je?</p>
        <p class="p-a">Konec není trest. Je to <span class="mi">mapa, kde šlo odejít.</span></p>` },

    { notes: '„Poctivě: co funguje a co ne. Obě hry jdou dohrát od začátku do konce, se zpětnou vazbou u každé volby. Senior má zatím 10 ze 17 videí, zbytek hraje s kreslenými scénami. A hlavně: ještě jsme to nezkoušeli s celou třídou a odborné údaje musí ověřit policie. To je další krok.“',
      html: () => `
        <small class="p-kick">Co funguje · co je zatím návrh</small>
        <div class="p-limits">
          <div class="ok"><b>${icon('check')} Funguje</b><ul>
            <li>Junior i Senior od začátku do konce</li><li>Zpětná vazba u každé volby, 5 konců</li>
            <li>Režim učitele, tisk, offline, dopis rodičům</li><li>Videa: Junior 17 / 17, Senior 10 / 17</li></ul></div>
          <div class="no"><b>${icon('hourglass')} Zatím ne</b><ul>
            <li>Senior: 7 videí chybí (kreslené scény)</li><li>Nevyzkoušeno s celou třídou</li>
            <li>Odborné údaje ověřit s Policií ČR</li><li>Výsledky třídy se nesdílí online</li></ul></div>
        </div>` },

    { notes: '„Engine je univerzální: nový případ je jeden textový soubor. Další: falešný hlas z AI, fake profil, skin za fotku, skupinový chat. Zdarma, offline, bez účtu.“',
      html: () => `
        <div class="p-future">
          <div class="p-shelf">${[['controller', 'Anna', 1], ['phone-heart', 'Adam', 1], ['mic', 'Falešný hlas'], ['mask', 'Fake profil'], ['money', 'Skin za fotku'], ['group', 'Skupinový chat']]
            .map(([ic, t, on]) => `<div class="${on ? 'on' : ''}">${icon(ic)}<span>${t}</span></div>`).join('')}</div>
          <p class="p-big">Nový případ = 1 soubor.</p>
          <p class="p-sub">Zdarma · offline · bez účtu · mobil i projektor</p>
        </div>` },

    { notes: 'Celý tým vpředu. Každý řekne jednu větu o své roli.',
      html: () => `
        <small class="p-kick">Tým Malý princ</small>
        <div class="p-teamgrid">${TEAM.map(m => `<div><b>${esc(m.name || m.role)}</b>${m.name ? `<span>${esc(m.role)}</span>` : ''}</div>`).join('')}</div>
        ${SCHOOLS ? `<p class="p-sub">${esc(SCHOOLS)}</p>` : ''}` },

    { cls: 'p-end', notes: '„Druhá strana. Protože to, co vidíš v chatu, je jen půlka příběhu.“ Nechat QR na obrazovce během otázek.',
      html: () => `
        <div class="p-endgrid">
          <div>
            <h1 class="logo p-logo sm"><span class="l1">DRUHÁ</span><span class="l2">STRANA</span></h1>
            <p class="p-sos">${icon('call')} Linka bezpečí <b>116 111</b></p>
          </div>
          <div class="p-qr">${QR.svg(url(), { dark: '#0E0D12', light: '#F4F1EA', quiet: 2 })}<small>Zahrajte si</small></div>
        </div>` },
  ];

  function sigChip(k) { const s = SIGNALS[k]; return s ? `<span data-k="${k}">${icon(s.ic)}${esc(s.l)}</span>` : ''; }

  let i = 0, notes = false, keyH = null;

  function render() {
    const s = SLIDES[i];
    document.getElementById('app').innerHTML = `
      <div class="pitch ${s.cls || ''}">
        <div class="p-stage"><div class="p-slide">${s.html()}</div></div>
        <div class="p-bar"><i style="width:${(i + 1) / SLIDES.length * 100}%"></i></div>
        <div class="p-n">${i + 1} / ${SLIDES.length}</div>
        <div class="p-notes ${notes ? 'on' : ''}">${esc(s.notes || '')}</div>
      </div>`;
    const p = document.querySelector('.pitch');
    p.onclick = e => {
      if (e.target.closest('a,button')) return;
      go(e.clientX > innerWidth / 3 ? 1 : -1);
    };
  }
  function go(d) {
    const n = Math.max(0, Math.min(SLIDES.length - 1, i + d));
    if (n === i) return;
    i = n; history.replaceState(null, '', `#/pitch/${i + 1}`); render();
  }

  function start(n) {
    i = Math.max(0, Math.min(SLIDES.length - 1, (parseInt(n, 10) || 1) - 1));
    render();
    if (keyH) return;
    keyH = e => {
      if (!document.querySelector('.pitch')) return;
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); go(1); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(-1); }
      else if (e.key === 'n' || e.key === 'N') { notes = !notes; document.querySelector('.p-notes').classList.toggle('on', notes); }
      else if (e.key === 'f' || e.key === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
      else if (e.key === 'Home') { i = 1; go(-1); }
      else if (e.key === 'Escape' && !document.fullscreenElement) location.hash = '#/';
    };
    addEventListener('keydown', keyH);
  }
  function leave() { if (keyH) { removeEventListener('keydown', keyH); keyH = null; } }

  return { start, leave };
})();
