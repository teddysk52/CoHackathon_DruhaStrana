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
      tip: 'Nikoho nenuťte sdílet vlastní zážitky. Stačí příběh Anny / Adama.' },
    { id: 'hra', min: 20, t: 'Hra',
      say: ['Nasaďte sluchátka. Kdo dohraje, zahraje si jinou cestu.', 'Neradíme si. Každý má svůj konec.'],
      tip: 'Choďte po třídě. Když se dítě zarazí nebo je smutné, nabídněte mu klidné místo nebo pauzu.' },
    { id: 'konce', min: 5, t: 'Konce',
      say: ['Zvedněte ruku podle barvy konce.', 'Kdo měl zelený? Co jste udělali jinak?'],
      tip: 'Netrapte děti se špatným koncem. Konec není známka. Cílem je pochopit, kde šlo odejít.' },
    { id: 'rozbor', min: 8, t: 'Rozbor',
      say: ['Čtěte otázky jednu po druhé. Odpověď ukažte až po diskusi.'],
      tip: 'Zdůrazněte: vina je vždy na straně toho, kdo manipuluje. Ne na dítěti.' },
    { id: 'overeni', min: 5, t: 'Ověření',
      say: ['Nová situace. Ukažte rukou: palec dolů = signál, palec nahoru = v pohodě.', 'U signálu: co uděláte?'],
      tip: 'Každé dítě má v aplikaci i vlastní test (Nová situace). Tohle je společná kontrola.' },
    { id: 'domu', min: 2, t: 'Domácí mise',
      say: ['Doma ukažte jednu zprávu. Ať rodiče hádají: signál, nebo v pohodě?', 'Domluvte se doma, komu to řeknete, když se stane něco divného.'],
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
      { q: 'Pomůže zaplatit?', a: 'Ne. Kdo zaplatí, dostane další požadavek. Neplatit, uložit chat, nahlásit, říct dospělému.' },
      { q: 'Adam poslal fotku. Je to jeho vina?', a: 'Ne. Vydírání je trestný čin. Odpovědnost má vždy pachatel. Adam má právo na pomoc.' },
      { q: 'Co dělat s fotkou, kterou ti někdo pošle?', a: 'Neukládat, nekopírovat, nepřeposílat. Ulož jen chat a profil. Řekni to dospělému.' },
    ],
  };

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
            <button class="${T.level === 'junior' ? 'on' : ''}" data-l="junior">Junior 10–12</button>
            <button class="${T.level === 'senior' ? 'on' : ''}" data-l="senior">Senior 13–15</button>
          </div>
          <div class="t-act">
            <a class="tbtn2" href="#/tisk">${icon('print')}<span>Tisk</span></a>
            <button class="tbtn2" id="offline">${icon('download')}<span>Offline</span></button>
            <button class="tbtn2 alert" id="proto">${icon('heart-chat')}<span>Dítě se svěřilo</span></button>
          </div>
        </header>
        <nav class="t-steps">${STEPS.map((s, i) => `<button class="${i === T.step ? 'on' : ''}" data-i="${i}"><b>${s.t}</b><small>${s.min} min</small></button>`).join('')}</nav>
        <main class="t-stage" id="tstage"></main>
        <footer class="t-prompt" id="tprompt"></footer>
      </div>`;
    $('#lvl').onclick = e => { const b = e.target.closest('button'); if (!b) return; T.level = b.dataset.l; q = 0; card = 0; reveal = false; save(); render(); };
    $('.t-steps').onclick = e => { const b = e.target.closest('button'); if (!b) return; T.step = +b.dataset.i; save(); render(); };
    $('#proto').onclick = protocol;
    $('#offline').onclick = offline;
    stage(st);
  }

  function stage(st) {
    const s = STEPS[T.step], el = $('#tstage');
    $('#tprompt').innerHTML = `<div><small>Řekněte</small>${s.say.map(x => `<p>${esc(x)}</p>`).join('')}</div><div class="t-tip"><small>Tip</small><p>${esc(s.tip)}</p></div>`;
    const url = location.origin + location.pathname;
    if (s.id === 'uvod') {
      const mine = T.level === 'junior' ? ['controller', 'JUNIOR', '10–12 · Anna', 'm-junior'] : ['phone-heart', 'SENIOR', '13–15 · Adam', 'm-senior'];
      el.innerHTML = `<div class="t-hero">
        <div class="t-hero-l">
          <h1 class="t-logo-xl">DRUHÁ<br><span>STRANA</span></h1>
          <div class="t-pick ${mine[3]}">${icon(mine[0])}<div><b>${mine[1]}</b><small>${mine[2]}</small></div></div>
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
      .concat(Object.keys(ICONS).map(k => `assets/icons/${k}.png`), Object.keys(window.VOICE || {}).map(k => `assets/voice/${k}.m4a`));
    // stahuje se přes service worker, ten soubory uloží do své mediální cache (sw.js · MEDIA)
    await navigator.serviceWorker.ready;
    let ok = 0;
    await Promise.all(urls.map(async u => { try { const r = await fetch(u); if (r.ok) { await r.blob(); ok++; } } catch (e) {} }));
    btn.innerHTML = `${icon('check')} Připraveno (${ok})`;
  }

  /* ---------------- TISK / PAPÍROVÁ VARIANTA ---------------- */
  function print() {
    document.body.classList.add('light');
    const lvls = ['junior', 'senior'];
    document.getElementById('app').innerHTML = `
      <div class="prn">
        <div class="prn-bar no-print"><a href="#/ucitel">← Zpět</a><button class="btn" onclick="window.print()">${icon('print')} Vytisknout</button></div>
        ${lvls.map(sheetFor).join('')}
      </div>`;
  }
  function sheetFor(id) {
    const st = STORIES[id];
    const msgs = st.print.flatMap(n => st.nodes[n].msgs.filter(m => m.from === st.villain && m.text));
    const choices = Object.entries(st.nodes).filter(([, n]) => n.choice);
    return `
      <section class="prn-page">
        <h1>DRUHÁ STRANA · ${esc(st.label)} ${esc(st.ages)} · Pracovní list</h1>
        <p>Přečti si zprávy od <b>${esc(st.contacts[st.villain].name)}</b>. Ke každé napiš, jaký varovný signál vidíš. Některé mohou mít víc signálů.</p>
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

  return { render, print, leave() { document.body.classList.remove('light'); pauseT(); } };
})();
