/* =========================================================
   PREZENTACE pro porotu: #/pitch
   ←/→ nebo mezerník = další snímek · N = poznámky řečníka · F = celá obrazovka · Esc = domů
   Světlý motiv kvůli projektoru. Štítek nahoře = kritérium poroty, které slajd dokládá.
   Živé demo není: porota si hru zahraje sama přes QR (slajd 4 a 14).
   Jména týmu doplňte do TEAM (prázdné jméno = zobrazí se jen role).
   ========================================================= */
ICONS['app-icon'] = ICONS['app-icon'] || '🚩'; ICONS.film = ICONS.film || '🎬'; ICONS.robot = ICONS.robot || '🤖';
const Pitch = (() => {
  const TEAM = [
    { name: 'Bohdan Slyusarchuk', role: 'Vývoj · video a design', school: 'INFIS' },
    { name: 'Ivan Alipov', role: 'Vývoj · video a design', school: 'INFIS' },
    { name: 'Yaroslava Ohorodnia', role: 'Příběh', school: 'G+SOŠ Rokycany' },
    { name: 'Oleksii Logosha', role: 'Příběh', school: 'INFIS' },
    { name: 'Yana Kutyshenko', role: '', school: 'SOUE' },
  ];
  const SCHOOLS = '3 školy: INFIS · SOUE · G+SOŠ Rokycany';   // bonus za tým z více škol

  const url = publicUrl;

  // crit = kritérium poroty, které slajd dokládá (štítek nahoře vlevo)
  const SLIDES = [
    { notes: '[A · 0:00–0:10] Ticho. Nechte notifikaci 3 vteřiny působit. „Tohle je zpráva, kterou dnes dostávají děti. Vypadá nevinně.“',
      html: () => `
        <div class="p-notif">${icon('avatar-kuba', 'p-av')}<div><b>Kuba_14</b><span>Ahoj! Tvůj ostrov je nejlepší 😍</span></div><small>teď</small></div>` },

    { notes: '[A · 0:10–0:20] „My jsme vytvořili hru, která dětem ukáže, co je na druhé straně.“',
      html: () => `
        ${icon('app-icon', 'p-appic')}
        <h1 class="logo p-logo"><span class="l1">DRUHÁ</span><span class="l2">STRANA</span></h1>
        <p class="p-tag">To, co vidíš v chatu, je jen půlka příběhu.</p>
        <p class="p-team">Malý princ${SCHOOLS ? ` · ${esc(SCHOOLS)}` : ''}</p>` },

    { crit: 'Uživatelská hodnota', notes: '[A · 0:20–0:50] „Co: interaktivní film, ve kterém dítě samo rozhoduje a drží v ruce telefon postavy. Pro koho: děti 10–12 a 13–15 a učitel, který hodinu vede sám. Proč: grooming nezačíná výhrůžkou, ale kamarádem. Dárek, tajemství, nikomu to neříkej.“',
      html: () => `
        <div class="p-three">
          <div><small>CO</small><b>Interaktivní film</b><span>+ telefon, který držíš v ruce</span></div>
          <div><small>PRO KOHO</small><b>10–15 let</b><span>a jejich učitelé</span></div>
          <div><small>PROČ</small><b>Grooming vypadá jako kamarád</b><span>dárek · tajemství · „nikomu to neříkej“</span></div>
        </div>` },

    { crit: 'Originalita a kreativita', notes: '[B · 0:50–1:30] „Naskenujte si to a hrajte s námi, bez účtu, na mobilu. Jak se hraje: dítě sleduje film a rozhoduje za Annu nebo Adama. Drží v ruce jejich telefon a píše mu cizí člověk. Varovné signály označí vlajkou. Když udělá chybu, hra ho zastaví a vysvětlí proč. A na konci uvidí druhou stranu.“ Nechat QR aspoň 10 vteřin.',
      html: () => `
        <div class="p-try">
          <div class="p-qr">${QR.svg(url(), { dark: '#121116', light: '#ffffff', quiet: 2 })}<small>Zahrajte si sami</small></div>
          <div class="p-how">
            <small class="p-kick">Jak se hraje</small>
            <ol>
              <li>${icon('film')}<span><b>Sleduješ film</b> a rozhoduješ za Annu (11) nebo Adama (14)</span></li>
              <li>${icon('phone-heart')}<span><b>Držíš jejich telefon.</b> Píše ti cizí člověk.</span></li>
              <li>${icon('flag')}<span><b>Označíš varovné signály.</b> Chyba = hra zastaví a vysvětlí.</span></li>
              <li>${icon('eye')}<span><b>Uvidíš druhou stranu.</b> Kdo psal a proč.</span></li>
            </ol>
            <p class="p-note">Mobil i počítač · bez účtu · nic se neodesílá · 10–15&nbsp;min</p>
          </div>
        </div>` },

    { crit: 'Originalita a kreativita', notes: '[B · 1:30–2:00] Chvíli mlčet. „Na konci se dítě podívá na druhou stranu. Kubovi je 34. Stejný plán poslal 17 dětem. Signály, které dítě našlo, svítí zeleně. Teď ten plán zná i ono.“',
      html: () => `
        <p class="p-huge">Kubovi je <span class="co">34</span>.</p>
        <p class="p-a">Stejný plán psal <b>17 dětem</b>. Na konci hry ho dítě uvidí celý<br>a zeleně svítí signály, které samo našlo.</p>` },

    { crit: 'Odborná správnost', notes: '[A · 2:00–2:25] „Dva příběhy podle věku. Kamarád ze hry je prevence: dárek, tajemství, schůzka. Holka z netu jde dál: falešný profil, nátlak na fotku, vydírání, i fotkou z AI. A pořád stejně: vina není na tobě. Neplať. Řekni to.“',
      html: () => `
        <div class="p-cases">
          <div><small>10–12 let · prevence</small><b>${nbsp(STORIES.junior.label)}</b><div class="p-sigs">${['darek', 'tajemstvi', 'vyptavani', 'schuzka'].map(sigChip).join('')}</div></div>
          <div><small>13–15 let · + co po incidentu</small><b>${nbsp(STORIES.senior.label)}</b><div class="p-sigs">${['lichotky', 'fotka', 'natlak', 'vydirani'].map(sigChip).join('')}</div></div>
        </div>` },

    { crit: 'Uživatelská hodnota', notes: '[A · 2:25–2:50] „Hra končí, učení začíná. Shrnutí signálů, zabezpečení telefonu, test na úplně nové situaci a kam se obrátit. A mise domů: dítě ukáže zprávu rodičům nebo babičce a hádají spolu: signál, nebo v pohodě?“',
      html: () => `
        <div class="p-path">
          ${[['flag', 'Vlajky'], ['eye', 'Druhá strana'], ['lock', 'Zabezpeč'], ['check', 'Nová situace'], ['call', 'Pomoc'], ['heart-chat', 'Mise domů']]
            .map(([ic, t], i) => `<div style="--i:${i}">${icon(ic)}<span>${t}</span></div>`).join('')}
        </div>
        <p class="p-big">Hra končí. Učení začíná.</p>` },

    { crit: 'Uživatelská hodnota', notes: '[A · 2:50–3:20] „Učitel nás nepotřebuje. Metodika na 45 minut, režim pro projektor s větami, co říct, otázky k rozboru a tlačítko Dítě se svěřilo. K tomu dopis rodičům a list na opakování za týden. Bez internetu tištěná verze.“',
      html: () => `
        <small class="p-kick">Hodina · 45 min · učitel ji vede sám</small>
        <div class="p-lesson">
          ${[['Úvod', 5], ['Hra', 20], ['Konce', 5], ['Rozbor', 8], ['Ověření', 5], ['Mise', 2]]
            .map(([t, m]) => `<div style="flex:${m}"><b>${t}</b><span>${m}′</span></div>`).join('')}
        </div>
        <div class="p-pills">
          <span>${icon('search')}Metodika</span>
          <span>${icon('teacher')}Režim učitele</span>
          <span>${icon('print')}Pracovní list + karty</span>
          <span>${icon('check')}Opakování za týden</span>
          <span>${icon('heart-chat')}Dopis rodičům</span>
          <span class="co">${icon('call')}Dítě se svěřilo</span>
        </div>` },

    { crit: 'Odborná správnost a bezpečnost', notes: '[A · 3:20–3:45] „Bezpečnost: žádná AI s dětmi nepíše, nic se neodesílá, žádné tváře dětí. Postup STOP, ULOŽ, ŘEKNI a všechny odborné věty jsme prošli s mentorem Policie ČR. Dvě věty jsme podle něj opravili.“',
      html: () => `
        <div class="p-safe">
          ${[['robot', 'Žádná AI s dětmi nepíše'], ['lock', 'Nic se neodesílá'], ['mask', 'Žádné skutečné tváře'], ['heart-chat', 'Vina není na dítěti']]
            .map(([ic, t]) => `<div>${icon(ic)}<b>${t}</b></div>`).join('')}
        </div>
        <p class="p-a"><b>STOP · ULOŽ · ŘEKNI</b></p>` },

    { crit: 'Originalita a kreativita', notes: '[B · 3:45–4:00] „Největší výzva: jak mluvit o groomingu s desetiletými a nevystrašit je. Řešení: konec není trest, ale mapa, kde šlo odejít.“',
      html: () => `
        <small class="p-kick">Největší výzva</small>
        <p class="p-q">Jak o tom mluvit s desetiletými<br>a <span class="co">nevystrašit</span> je?</p>
        <p class="p-a">Konec není trest. Je to <span class="mi">mapa, kde šlo odejít.</span></p>` },

    { notes: '[B · 4:00–4:20] „Poctivě: oba příběhy jdou dohrát do konce a každá scéna má video. S celou třídou jsme to ještě nezkoušeli a konzultace s mentorem není schválení Policií ČR. Pilot ve škole je další krok.“',
      html: () => `
        <small class="p-kick">Co funguje · co je zatím návrh</small>
        <div class="p-limits">
          <div class="ok"><b>${icon('check')} Funguje</b><ul>
            <li>Oba příběhy od začátku do konce</li><li>Zpětná vazba u každé volby, 5 konců</li>
            <li>Režim učitele, tisk, offline, dopis rodičům</li><li>Video v každé scéně (33 klipů)</li></ul></div>
          <div class="no"><b>${icon('hourglass')} Zatím ne</b><ul>
            <li>Ukrajinská verze, další případy</li><li>Nevyzkoušeno s celou třídou</li>
            <li>Konzultováno s mentorem, ne schváleno Policií ČR</li><li>Výsledky třídy se nesdílí online</li></ul></div>
        </div>` },

    { crit: 'Potenciál do budoucna', notes: '[A · 4:20–4:35] (když nestíháte, přeskočit a říct v Q&A) „Engine je univerzální: nový případ je jeden textový soubor. Další: falešný hlas z AI, fake profil, skin za fotku, skupinový chat. Zdarma, offline, bez účtu.“',
      html: () => `
        <div class="p-future">
          <div class="p-shelf">${[['controller', 'Anna', 1], ['phone-heart', 'Adam', 1], ['mic', 'Falešný hlas'], ['mask', 'Fake profil'], ['money', 'Skin za fotku'], ['group', 'Skupinový chat']]
            .map(([ic, t, on]) => `<div class="${on ? 'on' : ''}">${icon(ic)}<span>${t}</span></div>`).join('')}</div>
          <p class="p-big">Nový případ = 1 soubor.</p>
          <p class="p-sub">Zdarma · offline · bez účtu · mobil i projektor</p>
        </div>` },

    { crit: 'Spolupráce a prezentace', notes: '[všichni · 4:35–4:45] Celý tým vpředu. Jen jména a role, bez dalších vět.',
      html: () => `
        <small class="p-kick">Tým Malý princ</small>
        <div class="p-teamgrid" style="grid-template-columns:repeat(${TEAM.length},minmax(0,1fr))">${TEAM.map(m => `<div><b>${esc(m.name || m.role)}</b>${m.name && m.role ? `<span>${esc(m.role)}</span>` : ''}${m.school ? `<span class="p-school">${esc(m.school)}</span>` : ''}</div>`).join('')}</div>
        <p class="p-sub">Metodiku jsme dělali všichni${SCHOOLS ? ` · ${esc(SCHOOLS)}` : ''}</p>` },

    { cls: 'p-end', notes: '[A+B · 4:45–5:00] „Druhá strana. Protože to, co vidíš v chatu, je jen půlka příběhu. QR necháme na obrazovce, zahrajte si.“',
      html: () => `
        <div class="p-endgrid">
          <div>
            <h1 class="logo p-logo sm"><span class="l1">DRUHÁ</span><span class="l2">STRANA</span></h1>
            <p class="p-sos">${icon('call')} Linka bezpečí <b>116 111</b></p>
          </div>
          <div class="p-qr">${QR.svg(url(), { dark: '#121116', light: '#ffffff', quiet: 2 })}<small>Zahrajte si</small></div>
        </div>` },
  ];

  function sigChip(k) { const s = SIGNALS[k]; return s ? `<span data-k="${k}">${icon(s.ic)}${esc(s.l)}</span>` : ''; }

  let i = 0, notes = false, keyH = null;

  function render() {
    const s = SLIDES[i];
    document.getElementById('app').innerHTML = `
      <div class="pitch ${s.cls || ''}">
        <div class="p-stage">${s.crit ? `<small class="p-crit">${icon('check')}${esc(s.crit)}</small>` : ''}<div class="p-slide">${s.html()}</div></div>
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
