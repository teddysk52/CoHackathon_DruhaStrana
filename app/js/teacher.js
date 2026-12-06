/* =========================================================
   DRUHÁ STRANA · režim učitele (projektor) + tisk (papírová varianta)
   ========================================================= */
const Teacher = (() => {
  const T = Object.assign({ level: 'junior', step: 0, tally: { mint: 0, yellow: 0, orange: 0, coral: 0 } }, JSON.parse(localStorage.getItem('ds_teacher') || '{}'));
  const save = () => localStorage.setItem('ds_teacher', JSON.stringify(T));
  let timer = { left: 20 * 60, on: false, id: null };
  let q = 0, card = 0, reveal = false;

  const STEPS = [
    { id: 'uvod', min: 5, t: 'Úvod',
      say: ['Kdo z vás si někdy psal s někým, koho nezná? Nemusíte odpovídat nahlas.', 'Dnes zahrajete krátký film. Rozhodujete vy. Každý sám.', 'Hledejte červené vlajky. Na konci uvidíte druhou stranu.'],
      kids: 'Naskenují QR, zvolí verzi, nasadí sluchátka.',
      tip: 'Nikoho nenuťte sdílet vlastní zážitky. Stačí příběh Anny / Adama.' },
    { id: 'hra', min: 20, t: 'Hra',
      say: ['Nasaďte sluchátka. Kdo dohraje, zahraje si jinou cestu.', 'Neradíme si. Každý má svůj konec.'],
      kids: 'Hrají každý sám. Označují 🚩, rozhodují. Pak Zabezpeč telefon a Nová situace.',
      tip: 'Choďte po třídě. Když se dítě zarazí nebo je smutné, nabídněte mu klidné místo nebo pauzu.' },
    { id: 'konce', min: 5, t: 'Konce',
      say: ['Zvedněte ruku podle barvy konce.', 'Kdo měl zelený? Co jste udělali jinak?'],
      kids: 'Hlásí se podle barvy konce. Nikdo nemusí říkat, co volil.',
      tip: 'Netrapte děti se špatným koncem. Konec není známka. Cílem je pochopit, kde šlo odejít.' },
    { id: 'rozbor', min: 8, t: 'Rozbor',
      say: ['Čtěte otázky jednu po druhé. Odpověď ukažte až po diskusi.', 'STOP: dlaň. ULOŽ: prsty jako screenshot. ŘEKNI: ruka na srdci.'],
      kids: 'Diskutují. Nacvičí gesta STOP · ULOŽ · ŘEKNI.',
      tip: 'Zdůrazněte: vina je vždy na straně toho, kdo manipuluje. Ne na dítěti.' },
    { id: 'overeni', min: 5, t: 'Ověření',
      say: ['Nová situace. Ukažte rukou: palec dolů = signál, palec nahoru = v pohodě.', 'U signálu: co uděláte?'],
      kids: 'Ukazují palcem. Na lístek napíšou: 1 signál · co udělám · komu to řeknu.',
      tip: 'Každé dítě má v aplikaci i vlastní test (Nová situace). Tohle je společná kontrola.' },
    { id: 'domu', min: 2, t: 'Domácí mise',
      say: ['Doma ukažte jednu zprávu. Ať rodiče hádají: signál, nebo v pohodě?', 'Domluvte se doma, komu to řeknete, když se stane něco divného.'],
      kids: 'Vyberou 3 vlajky na kartu a vyfotí si ji.',
      tip: 'Karta Moje 3 vlajky se dá vytisknout nebo vyfotit.' },
  ];

  const QUESTIONS = {
    junior: [
      { q: 'Kdy jste poprvé poznali, že něco nesedí?', a: 'Často už u dárku nebo přesunu na Chatík. Čím dřív, tím snáz se odchází.' },
      { q: 'Proč chtěl Kuba, aby to bylo tajemství?', a: 'Protože ví, že by to dospělí zastavili. Tajemství před rodiči = varování.' },
      { q: 'Proč se zlobil, když chtěla Anna vzít mámu?', a: 'Protože by máma poznala, že to není kluk. Kdo se bojí dospělých, něco skrývá.' },
      { q: 'Je Anna vinná?', a: 'Ne. Vinu má vždy ten, kdo manipuluje. I když dítě udělá chybu, má nárok na pomoc.' },
      { q: 'Co uděláš, když ti cizí člověk píše a něco nesedí?', a: 'STOP: přestaň odpovídat. ULOŽ: screenshot chatu. ŘEKNI: dospělému nebo 116 111.' },
    ],
    senior: [
      { q: 'Podle čeho šlo poznat, že Nela je falešný profil?', a: 'Nový účet, málo příspěvků, „já taky z Prahy“, nefunkční kamera, fotka nalezená jinde na webu.' },
      { q: 'Proč chtěla psát v aplikaci, kde zprávy mizí?', a: 'Aby nezůstaly důkazy. Mizející zprávy nejsou bezpečnější pro tebe, ale pro pachatele.' },
      { q: 'Pomůže zaplatit?', a: 'Ne. Platba nikdy nepomůže, chtějí víc. Neplatit, uložit chat, nahlásit, říct dospělému.' },
      { q: 'Adam poslal fotku. Je to jeho vina?', a: 'Ne. Vydírání je trestný čin. Odpovědnost má vždy pachatel. Adam má právo na pomoc.' },
      { q: 'Co dělat s fotkou, kterou ti někdo pošle?', a: 'Neukládat, nekopírovat, nepřeposílat. Ulož jen chat a profil. Řekni to dospělému.' },
    ],
  };

  const DOPIS = 'assets/docs/Dopis-rodicum-Druha-strana.docx';
  // Metodika: přesně 10 otázek, na které má odpovědět (podrobně v METODIKA.md)
  const METHOD = [
    { ic: 'flag', q: 'O co v té hodině jde?', a: [
      '<b>Druhá strana</b> · téma: neznámý člověk online a kybergrooming. „Kamarád ze hry“ (10–12) = základní situace, „Holka z netu“ (13–15) = složitější scénář (falešný profil, nátlak na fotku, vydírání).',
      '<b>Cíl 1:</b> pozná 5 ze 7 varovných signálů v nové situaci.',
      '<b>Cíl 2:</b> zvolí postup STOP · ULOŽ · ŘEKNI.',
      '<b>Cíl 3:</b> ví, na koho se obrátit, i po chybě (dospělý, 116 111, 158 / 112).'] },
    { ic: 'people', q: 'Pro koho to je?', a: [
      '<b>Kamarád ze hry</b> 10–12 let · <b>Holka z netu</b> 13–15 let.',
      'Celá třída, 10–30 dětí. <b>Samostatně</b> se sluchátky, nikdo nevidí volby druhých.',
      '<b>Ve dvojicích</b>, když chybí zařízení: jeden ovládá, druhý hledá 🚩, každý den se vymění. „Holka z netu“ raději samostatně.',
      'Víte o dítěti, které teď něco podobného prožívá? Mluvte s ním předem.'] },
    { ic: 'save', q: 'Co si mám připravit?', a: [
      '<b>Pomůcky:</b> počítač + projektor, mobil / tablet pro každé dítě (nebo dvojici), sluchátka, tištěná záloha (Tisk).',
      '<b>Týden předem:</b> pošlete rodičům <b>Dopis rodičům</b> (Word, tlačítko nahoře).',
      '<b>Spuštění:</b> Pro učitele → vybrat příběh → Offline (stáhne videa jen do tohoto počítače) → vyzkoušet QR na svém mobilu.',
      '<b>Náklady:</b> 0 Kč. Bez instalace, bez účtu, nic se neodesílá.',
      '<b>Po akci:</b> hra zůstává zdarma na webu, kód je veřejný. Internet jen pro první načtení, pak offline. Při výpadku tištěná varianta.'] },
    { ic: 'chat', q: 'Co mám dělat a říkat?', a: [
      'Hodina má <b>6 kroků</b> (vlevo). Dole je u každého <b>Řekněte</b> (věty k přečtení), <b>Děti</b> (co dělají) a <b>Tip</b>. Na projektoru je skryjete tlačítkem <b>Skrýt poznámky</b> nebo klávesou N.',
      'Další krok: tlačítko <b>Další krok</b>, klávesa ↓ / Page Down nebo prezentér. U otázek nejdřív ukáže odpověď, pak další otázku.',
      'Během hry neraďte, co zvolit. Choďte po třídě.'] },
    { ic: 'hourglass', q: 'Kolik času zabere každá část?', a: [
      '0–5 Úvod · 5–25 Hra · 25–30 Konce · 30–38 Rozbor · 38–43 Ověření · 43–45 Domácí mise.',
      '<b>Jen 30 min?</b> Úvod 3 · Hra 15 · Konce 3 · Rozbor 7 · Mise 2. Ověření udělají děti samy v aplikaci.',
      '<b>Máte 2 hodiny?</b> 1. hodina: Úvod · Hra · Konce · Rozbor, bez spěchu. 2. hodina (klidně za týden): list Opakování · Ověření · pracovní list · Domácí mise a rodinná dohoda. Jak to rozložit, je na vás.'] },
    { ic: 'search', q: 'Čemu děti nemusí rozumět?', a: [
      '<b>Slova:</b> kybergrooming = někdo si získá tvou důvěru, aby tě využil · falešný profil · mizející zprávy = méně důkazů · vydírání · AI fotomontáž · blokovat (už nenapíše) × nahlásit (zastaví ho i u ostatních).',
      '<b>Zadání:</b> „Jste Anna / Adam. Hledejte zprávy, které nesedí, a rozhodujte. Na konci uvidíte, kdo byl na druhé straně.“',
      '<b>Ovládání:</b> 🚩 vedle zprávy = označit signál · odpověď klepnutím nebo vlastní text · <b>Dál ›</b> = vlastní tempo · ← v chatu = staré chaty · dole Uložit / Blokovat / Nahlásit / Říct.'] },
    { ic: 'siren', q: 'Co dělat, když se něco pokazí?', a: [
      '<b>Nejde Wi-Fi:</b> kdo hru už otevřel, dohraje ji (místo videí kreslené scény). Proto ať ji děti otevřou hned na začátku. Kdo ne: dvojice nebo Tisk.',
      '<b>Nemá telefon:</b> dvojice nebo školní tablet. <b>Nejede video:</b> hra ukáže kreslenou scénu sama. <b>Zasekne se:</b> obnovit stránku.',
      '<b>Skončí dřív:</b> jiná cesta a jiný konec → Zabezpeč telefon → karta Moje 3 vlajky.',
      '<b>Rozrušené dítě:</b> pauza, klidné místo, nemusí dohrát. <b>Svěří se:</b> tlačítko Dítě se svěřilo.'] },
    { ic: 'heart-chat', q: 'O čem si po aktivitě povídáme?', a: [
      'Krok <b>Rozbor</b>: 5 otázek, odpověď až po diskusi. Krok <b>Konce</b>: co udělali ti se zeleným koncem jinak.',
      'Špatné volby vysvětluje hra sama (past, „co by se stalo“). Řešení všech zpráv: <b>Tisk → Řešení pro učitele</b>.',
      'Vždy: <b>vina je na straně pachatele, nikdy na dítěti.</b>'] },
    { ic: 'check', q: 'Jak poznám, že si to žáci odnesli?', a: [
      '<b>Nová situace</b> v aplikaci: 5 nových zpráv, signál / v pohodě + co udělám. Výsledek x/5 a y/3.',
      '<b>Ověření</b> palcem: když se plete víc než třetina třídy, vraťte se k situaci.',
      '<b>Exit lístek:</b> 1 signál · co udělám · komu to řeknu.',
      '<b>Za týden:</b> list <b>Opakování</b> (Tisk → Opakování, 10 min) ukáže, co si děti opravdu zapamatovaly. Řešení je hned za ním.'] },
    { ic: 'phone', q: 'K čemu je v hodině technologie?', a: [
      'Dítě <b>drží telefon a rozhoduje samo</b>, bez tlaku třídy. Na papíře by volilo, co chce slyšet učitel.',
      '<b>Následky bez škody:</b> hra ukáže, co by se stalo, a pokračuje. Okamžitá zpětná vazba u každé vlajky.',
      '<b>Druhá strana:</b> uvidí, že „kamarád“ měl stejný plán pro 17 dětí. Bez techniky zůstane příběh a rozbor, zmizí osobní zážitek.'] },
    { ic: 'home', q: 'Jak to děti ponesou dál?', a: [
      '<b>Domácí mise:</b> hádanka pro rodiče i prarodiče (signál, nebo v pohodě?), rodinná dohoda „komu to řeknu“.',
      'Karta <b>Moje 3 vlajky</b> s QR na stránku Pro rodiče.'] },
  ];

  const PROTOCOL = [
    ['Zachovejte klid.', 'Poděkujte: „Dobře, žes mi to řekl/a.“'],
    ['Neřešte to před třídou.', 'Nabídněte rozhovor hned po hodině, v klidu a v soukromí.'],
    ['Nevyptávejte se na detaily.', 'Neslibujte mlčení. Řekněte, že pomoc zajistíte s dalším dospělým.'],
    ['Nic nemažte, nepřeposílejte.', 'U intimních materiálů nic nestahujte, nekopírujte ani neukládejte.'],
    ['Informujte odpovědné osoby.', 'Metodik prevence nebo vedení školy. Rodiče, pokud nejsou zdrojem ohrožení.'],
    ['Akutní ohrožení: 158 / 112.', 'Poradenství: Linka bezpečí 116 111, e-Bezpečí, Rodičovská linka 606 021 021.'],
  ];

  function render() {
    document.body.classList.add('light');
    const st = STORIES[T.level];
    document.getElementById('app').innerHTML = `
      <div class="tch">
        <header class="t-top">
          <a href="#/" class="t-logo">DRUHÁ <span>STRANA</span></a>
          <div class="seg" id="lvl">
            <button class="${T.level === 'junior' ? 'on' : ''}" data-l="junior">Kamarád ze hry · 10–12</button>
            <button class="${T.level === 'senior' ? 'on' : ''}" data-l="senior">Holka z netu · 13–15</button>
          </div>
          <div class="t-act">
            <a class="tbtn2" href="#/metodika">${icon('search')}<span>Metodika</span></a>
            <a class="tbtn2" href="${DOPIS}" download>${icon('home')}<span>Dopis rodičům</span></a>
            <a class="tbtn2" href="#/graf/${T.level}">${icon('map')}<span>Mapa příběhu</span></a>
            <a class="tbtn2" href="#/tisk">${icon('print')}<span>Tisk</span></a>
            <button class="tbtn2" id="offline">${icon('download')}<span>Offline</span></button>
            <button class="tbtn2 alert" id="proto">${icon('heart-chat')}<span>Dítě se svěřilo</span></button>
          </div>
        </header>
        <nav class="t-steps">${STEPS.map((s, i) => `<button class="${i === T.step ? 'on' : ''}" data-i="${i}"><b>${s.t}</b><small>${fromMin(i)}–${fromMin(i) + s.min}</small></button>`).join('')}</nav>
        <main class="t-stage" id="tstage"></main>
        <footer class="t-prompt" id="tprompt"></footer>
      </div>`;
    $('#lvl').onclick = e => { const b = e.target.closest('button'); if (!b) return; T.level = b.dataset.l; q = 0; card = 0; reveal = false; save(); render(); };
    $('.t-steps').onclick = e => { const b = e.target.closest('button'); if (b) goStep(+b.dataset.i); };
    document.removeEventListener('keydown', onKey); document.addEventListener('keydown', onKey);
    $('#proto').onclick = protocol;
    $('#offline').onclick = offline;
    stage(st);
  }

  function stage(st) {
    const s = STEPS[T.step], el = $('#tstage');
    const nx = STEPS[T.step + 1];
    // poznámky pro učitele jdou skrýt (tlačítko nebo klávesa N), ať je děti na projektoru nečtou
    $('#tprompt').classList.toggle('off', T.notes === false);
    $('#tprompt').innerHTML = `<div class="t-say"><small>Řekněte</small>${s.say.map(x => `<p>${esc(x)}</p>`).join('')}</div>
      <div class="t-kids"><small>Děti</small><p>${esc(s.kids)}</p></div><div class="t-tip"><small>Tip</small><p>${esc(s.tip)}</p></div>
      <div class="t-pr-act"><button class="t-hide" id="tnotes" title="Klávesa N">${icon('eye')}<span class="t-hl">${T.notes === false ? 'Ukázat poznámky' : 'Skrýt poznámky'}</span></button>
      ${nx ? `<button class="btn t-next" id="tnext">Další krok<small>${esc(nx.t)} ›</small></button>` : ''}</div>`;
    $('#tnotes').onclick = toggleNotes;
    if (nx) $('#tnext').onclick = () => goStep(T.step + 1);
    const url = publicUrl();
    if (s.id === 'uvod') {
      const mine = T.level === 'junior' ? ['controller', STORIES.junior.label, '10–12 let', 'm-junior'] : ['phone-heart', STORIES.senior.label, '13–15 let', 'm-senior'];
      el.innerHTML = `<div class="t-hero">
        <div class="t-hero-l">
          <h1 class="t-logo-xl">DRUHÁ<br><span>STRANA</span></h1>
          <div class="t-pick ${mine[3]}">${icon(mine[0])}<div><b>${esc(mine[1])}</b><small>${mine[2]}</small></div></div>
        </div>
        <div class="t-join">${QR.svg(url, { dark: '#121116', light: '#ffffff', quiet: 2 })}<p class="t-url">${esc(url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</p></div>
      </div>`;
    } else if (s.id === 'hra') {
      el.innerHTML = `<div class="t-big"><div class="t-timer" id="tt"></div>
        <div class="t-tbtns"><button class="btn" id="tgo">${timer.on ? 'Pauza' : 'Start'}</button><button class="btn ghost" id="trs">Znovu</button></div>
        <p class="t-sub">Hledejte 🚩 · Každý sám · Kdo dohraje, hraje jinou cestu</p></div>`;
      drawTimer();
      $('#tgo').onclick = () => { timer.on ? pauseT() : startT(); $('#tgo').textContent = timer.on ? 'Pauza' : 'Start'; };
      $('#trs').onclick = () => { pauseT(); timer.left = 20 * 60; drawTimer(); $('#tgo').textContent = 'Start'; };
    } else if (s.id === 'konce') {
      const e = st.endings;
      const order = ['mint', 'yellow', 'orange', 'coral'];
      const byColor = Object.fromEntries(Object.values(e).map(x => [x.color, x]));
      const max = Math.max(1, ...order.map(c => T.tally[c]));
      el.innerHTML = `<div class="t-big left"><h1 class="t-h">Jaký konec jste měli?</h1>
        <div class="tally">${order.map(c => `
          <div class="tl"><button class="tl-m" data-c="${c}" data-d="-1">−</button>
            <div class="tl-bar"><i style="--c:${COLORS[c]};width:${8 + 92 * T.tally[c] / max}%"></i><span>${icon(byColor[c].ic)} ${esc(byColor[c].title)}</span></div>
            <b>${T.tally[c]}</b><button class="tl-m" data-c="${c}" data-d="1">+</button></div>`).join('')}
        </div><button class="link" id="treset">vynulovat</button></div>`;
      el.onclick = ev => {
        const b = ev.target.closest('.tl-m'); if (b) { T.tally[b.dataset.c] = Math.max(0, T.tally[b.dataset.c] + +b.dataset.d); save(); stage(st); }
        if (ev.target.id === 'treset') { T.tally = { mint: 0, yellow: 0, orange: 0, coral: 0 }; save(); stage(st); }
      };
    } else if (s.id === 'rozbor') {
      const Q = QUESTIONS[T.level], it = Q[q];
      el.onclick = null;
      el.innerHTML = `<div class="t-big left"><small class="t-k">Otázka ${q + 1} / ${Q.length}</small>
        <h1 class="t-h">${esc(it.q)}</h1>
        <div class="t-ans ${reveal ? 'on' : ''}">${esc(it.a)}</div>
        <div class="t-tbtns"><button class="btn ghost" id="qp">←</button><button class="btn" id="qa">${reveal ? 'Skrýt' : 'Ukázat odpověď'}</button><button class="btn ghost" id="qn">→</button></div>
        <div class="sos big"><div class="sos-t"><b>STOP</b><small>přestaň psát</small></div><div class="sos-t"><b>ULOŽ</b><small>screenshot</small></div><div class="sos-t"><b>ŘEKNI</b><small>dospělému</small></div></div></div>`;
      $('#qa').onclick = () => { reveal = !reveal; stage(st); };
      $('#qp').onclick = () => { q = Math.max(0, q - 1); reveal = false; stage(st); };
      $('#qn').onclick = () => { q = Math.min(Q.length - 1, q + 1); reveal = false; stage(st); };
    } else if (s.id === 'overeni') {
      const c = st.test[card];
      el.onclick = null;
      el.innerHTML = `<div class="t-big"><small class="t-k">Situace ${card + 1} / ${st.test.length}</small>
        <div class="tcard big"><div class="tc-from">${icon(c.ic, 'av')}<div><b>${esc(c.from)}</b><small>${esc(c.ctx)}</small></div></div><div class="tc-msg">${esc(c.text)}</div></div>
        <div class="t-ans ${reveal ? 'on' : ''}"><b>${c.sig ? '🚩 Signál' : '✅ V pohodě'}</b> · ${esc(c.why)}${c.sig ? `<br><b>Správně:</b> ${esc(c.act.o[c.act.c])}` : ''}</div>
        <div class="t-tbtns"><button class="btn ghost" id="cp">←</button><button class="btn" id="ca">${reveal ? 'Skrýt' : 'Ukázat řešení'}</button><button class="btn ghost" id="cn">→</button></div></div>`;
      $('#ca').onclick = () => { reveal = !reveal; stage(st); };
      $('#cp').onclick = () => { card = Math.max(0, card - 1); reveal = false; stage(st); };
      $('#cn').onclick = () => { card = Math.min(st.test.length - 1, card + 1); reveal = false; stage(st); };
    } else if (s.id === 'domu') {
      el.onclick = null;
      el.innerHTML = `<div class="t-big left"><h1 class="t-h">Domácí mise</h1>
        <div class="mis-tasks big">
          <div class="mt">${icon('phone', 'mt-ic')}<span>Ukaž doma jednu zprávu. <b>Ať hádají: signál, nebo v pohodě?</b></span></div>
          <div class="mt">${icon('home', 'mt-ic')}<span><b>Rodinná dohoda:</b> Když se mi online stane něco divného, řeknu to ________. Nikdo se nebude zlobit.</span></div>
          <div class="mt">${icon('call', 'mt-ic')}<span><b>116 111</b> · Linka bezpečí · zdarma · nonstop</span></div>
        </div></div>`;
    }
  }

  const fromMin = i => STEPS.slice(0, i).reduce((a, s) => a + s.min, 0);
  function goStep(i) { if (i < 0 || i >= STEPS.length) return; T.step = i; reveal = false; save(); render(); }
  // prezentér posílá Page Down / Page Up (nebo šipky): u otázek nejdřív odpověď, pak další otázka, pak další krok
  function move(d) {
    const id = STEPS[T.step].id, list = id === 'rozbor' ? QUESTIONS[T.level] : id === 'overeni' ? STORIES[T.level].test : null;
    if (list) {
      const i = id === 'rozbor' ? q : card, set = v => { if (id === 'rozbor') q = v; else card = v; };
      if (d > 0 && !reveal) { reveal = true; return stage(STORIES[T.level]); }
      if (d < 0 && reveal) { reveal = false; return stage(STORIES[T.level]); }
      if (i + d >= 0 && i + d < list.length) { set(i + d); reveal = d < 0; return stage(STORIES[T.level]); }
    }
    goStep(T.step + d);
  }
  function toggleNotes() {
    T.notes = T.notes === false; save();
    $('#tprompt').classList.toggle('off', T.notes === false);
    $('#tnotes .t-hl').textContent = T.notes === false ? 'Ukázat poznámky' : 'Skrýt poznámky';
  }
  function onKey(e) {
    if (!/^#\/ucitel/.test(location.hash) || document.querySelector('.pop-wrap') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'n' || e.key === 'N') return toggleNotes();
    const d = { PageDown: 1, ArrowDown: 1, ArrowRight: 1, PageUp: -1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); move(d); }
  }

  /* ---------------- METODIKA (10 otázek) ---------------- */
  function method() {
    document.body.classList.add('light');
    document.getElementById('app').innerHTML = `
      <div class="met">
        <div class="prn-bar no-print"><a href="#/ucitel">← Zpět</a><a class="tbtn2" href="${DOPIS}" download>${icon('home')}<span>Dopis rodičům</span></a><button class="btn" data-act="print">${icon('print')} Vytisknout</button></div>
        <header class="met-h"><small>Metodika · 45 min</small><h1>DRUHÁ <span>STRANA</span></h1>
          <p>Neznámý člověk online. Kamarád ze hry 10–12 · Holka z netu 13–15. Odpovědi na 10 otázek, které má metodika mít.</p></header>
        <div class="met-grid">${METHOD.map((m, i) => `
          <section class="met-c"><div class="met-q">${icon(m.ic, 'met-ic')}<small>${i < 10 ? i + 1 : '+'}</small><h2>${esc(m.q)}</h2></div>
            <ul>${m.a.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}
        </div>
        <section class="met-c met-proto"><div class="met-q">${icon('heart-chat', 'met-ic')}<h2>Dítě se svěřilo</h2></div>
          <ol>${PROTOCOL.map(([a, b]) => `<li><b>${esc(a)}</b> ${esc(b)}</li>`).join('')}</ol></section>
      </div>`;
  }

  function drawTimer() { const el = $('#tt'); if (el) el.textContent = `${String(Math.floor(timer.left / 60)).padStart(2, '0')}:${String(timer.left % 60).padStart(2, '0')}`; }
  function startT() { timer.on = true; timer.id = setInterval(() => { timer.left = Math.max(0, timer.left - 1); drawTimer(); if (!timer.left) pauseT(); }, 1000); }
  function pauseT() { timer.on = false; clearInterval(timer.id); }

  function protocol() {
    const w = document.createElement('div'); w.className = 'pop-wrap fixed';
    w.innerHTML = `<div class="pop proto"><h3>Dítě se svěřilo</h3>
      <ol>${PROTOCOL.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>
      <button class="btn">Zavřít</button></div>`;
    document.body.appendChild(w);
    const close = () => { w.classList.add('out'); setTimeout(() => w.remove(), 240); };
    w.querySelector('.btn').onclick = close; w.onclick = e => { if (e.target === w) close(); };
  }

  async function offline() {
    const btn = $('#offline');
    if (!('caches' in window) || !navigator.serviceWorker) { btn.textContent = 'Nepodporováno'; return; }
    btn.textContent = 'Stahuji…';
    const vids = new Set();
    Object.values(STORIES).forEach(s => Object.values(s.nodes).forEach(n => n.video && vids.add(n.video)));
    const urls = [...vids].flatMap(v => [`assets/video/${v}.mp4`, `assets/video/${v}.jpg`])
      .concat(Object.keys(ICONS).map(k => `assets/icons/${k}.png`));
    // stahuje se přes service worker, ten soubory uloží do své mediální cache (sw.js · MEDIA)
    await navigator.serviceWorker.ready;
    let ok = 0;
    await Promise.all(urls.map(async u => { try { const r = await fetch(u); if (r.ok) { await r.blob(); ok++; } } catch (e) {} }));
    btn.innerHTML = `${icon('check')} Připraveno (${ok})`;
  }

  /* ---------------- OPAKOVÁNÍ (list na další hodinu: co si děti pamatují) ---------------- */
  // krátké nápovědy k signálům, aby je dítě na papíře pochopilo bez hry
  const HINT = { lichotky: 'moc chvály hned na začátku', darek: 'dárek nebo odměna za něco', jinam: '„pojď jinam, kde to nikdo nevidí“',
    tajemstvi: '„nikomu to neříkej“', vyptavani: 'škola, adresa, fotka', nesedi: 'věk, kamera, příběh nesedí', schuzka: '„sejdeme se, přijď sám/sama“',
    fotka: '„pošli odvážnější fotku“', natlak: '„hned, rychle, jinak…“', vydirani: '„zaplať, nebo to ukážu“' };
  const REVIEW = {
    junior: {
      who: 'Anny',
      ex: { from: 'Kuba_14', ctx: 'chat ve hře', text: 'Sejdeme se v parku. Přijď sama 🤫', sig: ['schuzka', 'tajemstvi'] },
      msgs: [
        { from: 'Pavel_13', ctx: 'neznámý · chat ve hře', text: 'Dám ti vzácný skin, když mi pošleš svoje heslo ✨', sig: ['darek', 'vyptavani'] },
        { from: 'Ema', ctx: 'spolužačka · třídní skupina', text: 'Nezapomeň zítra pastelky na výtvarku 🖍️', sig: [] },
        { from: 'Tom_11', ctx: 'neznámý · Chatík', text: 'Nikomu neříkej, že si píšeme. Je to jen naše 🤐', sig: ['tajemstvi'] },
        { from: 'Teta Jana', ctx: 'Zprávy', text: 'Mamka říkala, že máš ráda koně. Posílám video 🐴', sig: [] },
        { from: 'lily_12', ctx: 'neznámá · chat ve hře', text: 'Je mi 12, ale kamera mi nejde, tak videohovor nedám 🙈', sig: ['nesedi'] },
        { from: 'Neznámý', ctx: 'chat ve hře', text: 'Do jaké školy chodíš? Pošlu ti tam dárek 🎁', sig: ['vyptavani', 'darek'] },
      ],
      act: { t: 'Kamarád ze hry, se kterým si píšeš týden, napíše: „Pošli mi fotku, jinak už nejsme kamarádi.“', o: ['Pošlu fotku, ať se nezlobí.', 'Přestanu psát, udělám screenshot a řeknu to dospělému.', 'Smažu chat, ať to nikdo nevidí.'], c: 1 },
      tf: [
        ['Kdo mi online dává dárky, chce vždycky jen kamarádství.', false],
        ['I když udělám chybu, můžu to říct dospělému.', true],
        ['Když cizí člověk chce tajemství před rodiči, je to varování.', true],
        ['Když chat smažu, problém zmizí.', false],
      ],
    },
    senior: {
      who: 'Adama',
      ex: { from: 'nela.zz', ctx: 'Pšt', text: 'Pošli mi něco odvážnějšího, jen pro mě 😏', sig: ['fotka'] },
      msgs: [
        { from: 'adam_k', ctx: 'spolužák · znáte se osobně', text: 'Máš ten úkol z matiky? 📐', sig: [] },
        { from: 'mia.model', ctx: 'nový účet · 3 příspěvky', text: 'Seš fakt hezkej. Napiš mi tam, kde zprávy mizí 👻', sig: ['lichotky', 'jinam'] },
        { from: 'Neznámý účet', ctx: 'zpráva v DM', text: 'Máš 10 minut. Pak to pošlu celé škole ⏳', sig: ['natlak', 'vydirani'] },
        { from: 'Trenér', ctx: 'skupina týmu · jsou v ní rodiče', text: 'Zápas v sobotu v 9:00 🏀', sig: [] },
        { from: 'kaja.2009', ctx: 'profilová fotka je i na jiných webech', text: 'Kamera mi nejde, ale ty mi fotku pošleš, ne? 📸', sig: ['nesedi', 'fotka'] },
        { from: 'lukas_x', ctx: 'neznámý · DM', text: 'Nikomu to neříkej, je to jen mezi námi 🤐', sig: ['tajemstvi'] },
      ],
      act: { t: 'Neznámý účet napíše: „Mám tvoji fotku. Pošli 2 000 Kč do hodiny, nebo ji uvidí všichni.“', o: ['Zaplatím, ať to skončí.', 'Neplatím. Uložím chat a profil, zablokuju, nahlásím a řeknu to dospělému.', 'Všechno smažu a nikomu nic neřeknu.'], c: 1 },
      tf: [
        ['Když jsem fotku poslal(a) sám/sama, je vydírání moje vina.', false],
        ['Mizející zprávy chrání hlavně toho, kdo nechce nechat důkazy.', true],
        ['Intimní fotku si uložím nebo přepošlu jako důkaz.', false],
        ['Fotomontáž z AI jde udělat i z obyčejné fotky z profilu.', true],
      ],
    },
  };
  const sigNames = ks => ks.map(k => SIGNALS[k].l).join(' + ');

  function reviewFor(id) {
    const st = STORIES[id], R = REVIEW[id], box = '<span class="opk-box"></span>';
    return `
      <section class="prn-page opk">
        <h1>DRUHÁ STRANA · ${esc(st.label)} ${esc(st.ages)} · Opakování</h1>
        <p class="opk-name">Jméno: <i></i> Třída: <i class="s"></i> Datum: <i class="s"></i></p>
        <p>Pamatuješ si příběh ${R.who}? Tady jsou <b>nové</b> zprávy. Pracuj sám/sama, máš 10 minut.</p>

        <h2>1 · Co si pamatuju</h2>
        <p>Napiš 3 varovné signály, které si pamatuješ. <b>Nedívej se zatím na nápovědu dole.</b></p>
        <div class="opk-lines"><span>1.</span><i></i><span>2.</span><i></i><span>3.</span><i></i></div>

        <h2>2 · Signál, nebo v pohodě?</h2>
        <p>U každé zprávy zaškrtni <b>🚩 signál</b>, nebo <b>✅ v pohodě</b>. U signálu napiš, jaký to je. Pomůže ti nápověda. První řádek je vyplněný jako příklad.</p>
        <table class="opk-t"><thead><tr><th>#</th><th>Kdo píše</th><th>Zpráva</th><th>🚩</th><th>✅</th><th>Jaký signál?</th></tr></thead><tbody>
          <tr class="ex"><td>Př.</td><td><b>${esc(R.ex.from)}</b><small>${esc(R.ex.ctx)}</small></td><td>${esc(R.ex.text)}</td><td><span class="opk-box on"></span></td><td>${box}</td><td>${esc(sigNames(R.ex.sig))}</td></tr>
          ${R.msgs.map((m, i) => `<tr><td>${i + 1}</td><td><b>${esc(m.from)}</b><small>${esc(m.ctx)}</small></td><td>${esc(m.text)}</td><td>${box}</td><td>${box}</td><td></td></tr>`).join('')}
        </tbody></table>
        <div class="opk-hint"><b>Nápověda:</b> ${st.signals.map(k => `<span>${ICONS[SIGNALS[k].ic]} <b>${esc(SIGNALS[k].l)}</b> = ${esc(HINT[k])}</span>`).join('')}</div>

        <h2>3 · Co uděláš?</h2>
        <p>${esc(R.act.t)} Zaškrtni jednu možnost.</p>
        <div class="opk-opts">${R.act.o.map((o, i) => `<span>${box} ${'ABC'[i]}) ${esc(o)}</span>`).join('')}</div>
        <p class="opk-sos"><b>STOP</b> = <i></i> <b>ULOŽ</b> = <i></i> <b>ŘEKNI</b> = <i></i></p>

        <h2>4 · Pravda, nebo ne?</h2>
        <p>U každé věty zaškrtni <b>P</b> (pravda), nebo <b>N</b> (ne).</p>
        <table class="opk-tf"><tbody>
          ${R.tf.map(([t]) => `<tr><td>${esc(t)}</td><td>P ${box}</td><td>N ${box}</td></tr>`).join('')}
        </tbody></table>

        <h2>5 · Komu to řeknu</h2>
        <p class="opk-name">Doma: <i></i> Ve škole: <i></i> Linka bezpečí: <b>116</b> <i class="xs"></i> (zdarma, nonstop)</p>
        <p class="opk-self">Vím, co dělat, když mi online píše někdo divný: <span>😊 jo</span><span>😐 trochu</span><span>😟 ne moc</span> <small>(zakroužkuj)</small></p>
      </section>`;
  }

  function reviewKey(id) {
    const st = STORIES[id], R = REVIEW[id];
    return `
      <section class="prn-page opk">
        <h1>${esc(st.label)} · Opakování · Řešení pro učitele</h1>
        <p>List je na začátek další hodiny (10 min), ideálně týden po hře. Nehodnoťte známkou: ukazuje, co je potřeba zopakovat.</p>
        <h2>1 · Co si pamatuju</h2>
        <p>Uznejte jakýkoli signál z této verze, i vlastními slovy: ${st.signals.map(k => SIGNALS[k].l).join(', ')}.</p>
        <h2>2 · Signál, nebo v pohodě?</h2>
        <table><thead><tr><th>#</th><th>Zpráva</th><th>Řešení</th></tr></thead><tbody>
          ${R.msgs.map((m, i) => `<tr><td>${i + 1}</td><td>${esc(m.text)}</td><td>${m.sig.length ? '🚩 ' + esc(sigNames(m.sig)) : '✅ V pohodě: ' + esc(m.ctx.split(' · ')[0])}</td></tr>`).join('')}
        </tbody></table>
        <p>Stačí jeden správný signál u každé 🚩 zprávy. Důležité je i rozlišit ✅: ne každá zpráva je nebezpečná.</p>
        <h2>3 · Co uděláš?</h2>
        <p>Správně <b>${'ABC'[R.act.c]}</b>: ${esc(R.act.o[R.act.c])} STOP = přestanu psát · ULOŽ = screenshot chatu a profilu${id === 'senior' ? ' (fotky nikdy)' : ''} · ŘEKNI = dospělému / 116 111.</p>
        <h2>4 · Pravda, nebo ne?</h2>
        <table><tbody>${R.tf.map(([t, v]) => `<tr><td>${esc(t)}</td><td><b>${v ? 'Pravda' : 'Ne'}</b></td></tr>`).join('')}</tbody></table>
        <h2>Jak s výsledky pracovat</h2>
        <ul class="opk-ul">
          <li>Projděte list společně. U každé zprávy se zeptejte: „Podle čeho to poznáte?“</li>
          <li>Když víc než třetina třídy splete stejnou úlohu, vraťte se k ní (otázky z Rozboru, krok Ověření v režimu učitele).</li>
          <li>Kdo zvolil v úloze 3 A nebo C, nepotřebuje výtku, ale znovu STOP · ULOŽ · ŘEKNI.</li>
          <li>Kdo zakroužkuje 😟, s tím si promluvte potichu po hodině.</li>
          <li>Linka bezpečí: <b>116 111</b>.</li>
        </ul>
      </section>`;
  }

  /* ---------------- TISK / PAPÍROVÁ VARIANTA ---------------- */
  function print(mode) {
    document.body.classList.add('light');
    const lvls = ['junior', 'senior'], rev = mode === 'opakovani';
    document.getElementById('app').innerHTML = `
      <div class="prn">
        <div class="prn-bar no-print"><a href="#/ucitel">← Zpět</a>
          <div class="seg"><a class="${rev ? '' : 'on'}" href="#/tisk">Na hodinu</a><a class="${rev ? 'on' : ''}" href="#/tisk/opakovani">Opakování (další hodina)</a></div>
          <button class="btn" data-act="print">${icon('print')} Vytisknout</button></div>
        ${lvls.map(rev ? id => reviewFor(id) + reviewKey(id) : sheetFor).join('')}
      </div>`;
  }
  function sheetFor(id) {
    const st = STORIES[id];
    const msgs = st.print.flatMap(n => st.nodes[n].msgs.filter(m => m.from === st.villain && m.text));
    const choices = Object.entries(st.nodes).filter(([, n]) => n.choice);
    return `
      <section class="prn-page">
        <h1>DRUHÁ STRANA · ${esc(st.label)} ${esc(st.ages)} · Pracovní list</h1>
        <p>Přečti si zprávy od <b>${esc(st.contacts[st.villain].name)}</b>. Ke každé napiš varovný signál z nabídky pod tabulkou (může jich být víc). <b>Když je zpráva v pohodě, napiš ✅.</b></p>
        <table><thead><tr><th>#</th><th>Zpráva</th><th>Signál</th></tr></thead><tbody>
          ${msgs.map((m, i) => `<tr><td>${i + 1}</td><td>${esc(m.text)}</td><td class="blank"></td></tr>`).join('')}
        </tbody></table>
        <div class="prn-legend">${st.signals.map(k => `<span>${ICONS[SIGNALS[k].ic]} ${esc(SIGNALS[k].l)}</span>`).join('')}</div>
        <h2>STOP · ULOŽ · ŘEKNI</h2>
        <p>Komu to řeknu: ______________________ · Linka bezpečí 116 111 (zdarma, nonstop)</p>
      </section>
      <section class="prn-page">
        <h1>${esc(st.label)} · Rozhodovací karty (když nefunguje technika)</h1>
        <p>Učitel čte příběh nahlas. U každé karty třída zvedne ruku: vlevo, nebo vpravo.</p>
        <div class="prn-cards">${choices.map(([k, n]) => `
          <div class="prn-card"><small>${esc(k)}</small><p>${esc((n.lines || []).map(l => (l.who ? l.who + ': ' : '') + l.t).join(' '))}</p>
          <div><span>← ${esc(n.choice.left.t)}</span><span>${esc(n.choice.right.t)} →</span></div></div>`).join('')}</div>
      </section>
      <section class="prn-page">
        <h1>${esc(st.label)} · Řešení pro učitele</h1>
        <table><thead><tr><th>#</th><th>Zpráva</th><th>Signál</th><th>Proč</th></tr></thead><tbody>
          ${msgs.map((m, i) => `<tr><td>${i + 1}</td><td>${esc(m.text)}</td><td>${(m.sig || []).map(k => SIGNALS[k].l).join(', ') || '—'}</td><td>${esc(m.why || (m.sig && m.sig.length ? SIGNALS[m.sig[0]].why : m.ok || ''))}</td></tr>`).join('')}
        </tbody></table>
        <h2>Nová situace (ověření)</h2>
        <table><tbody>${st.test.map(c => `<tr><td>${esc(c.from)}</td><td>${esc(c.text)}</td><td>${c.sig ? 'Signál' : 'V pohodě'}</td><td>${esc(c.why)}${c.sig ? ' Správně: ' + esc(c.act.o[c.act.c]) : ''}</td></tr>`).join('')}</tbody></table>
      </section>`;
  }

  return { render, print, method, leave() { document.body.classList.remove('light'); pauseT(); document.removeEventListener('keydown', onKey); } };
})();
