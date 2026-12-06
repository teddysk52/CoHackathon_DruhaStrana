/* =========================================================
   DRUHÁ STRANA · obrazovky po hře
   konec → druhá strana → shrnutí → nová situace → pomoc → domácí mise
   ========================================================= */
const Screens = (() => {
  let RUN = 0;
  const app = () => document.getElementById('app');
  const appUrl = publicUrl;
  const qrFor = hash => { try { return QR.svg(appUrl() + hash, { dark: '#0E0D12', light: '#F4F1EA', quiet: 2 }); } catch (e) { return ''; } };
  const dots = n => `<div class="pg-dots">${['Shrnutí', 'Zabezpeč', 'Nová situace', 'Pomoc', 'Domů'].map((l, i) => `<i class="${i < n ? 'on' : ''}" title="${l}"></i>`).join('')}</div>`;

  /* ---------------- KONEC ---------------- */
  async function ending(S, id) {
    const st = S.story, e = st.endings[id]; S.ending = id;
    try {   // nejlepší konec na tomto zařízení (jen lokálně)
      const rank = { mint: 4, yellow: 3, orange: 2, coral: 1 }, done = JSON.parse(localStorage.getItem('ds_done') || '{}');
      const prev = done[st.id] && st.endings[done[st.id]];
      if (!prev || rank[e.color] > rank[prev.color]) { done[st.id] = id; localStorage.setItem('ds_done', JSON.stringify(done)); }
    } catch (err) {}
    const run = ++RUN;
    if (e.dark) {
      app().innerHTML = `<div class="black-out"><p>${esc(e.dark)}</p></div>`;
      sfx('end-bad'); await wait(2800); if (run !== RUN) return;
    } else sfx({ mint: 'end-good', yellow: 'good' }[e.color] || 'end-bad');
    const badges = [
      ['flag', `${S.found.size}/${st.signals.length}`, S.found.size > 0],
      ['save', 'Důkaz', S.evidence > 0],
      ['block', 'Blok', S.blocked],
      ['tell', 'Řečeno', S.told],
    ];
    app().innerHTML = `
      <div class="end grain" style="--c:${COLORS[e.color]}">
        <div class="end-glow"></div>
        <div class="end-in">
          ${icon(e.ic, 'end-ic')}
          <h1>${esc(e.title)}</h1>
          <p class="end-line">${esc(e.line)}</p>
          <p class="end-sub">${esc((!S.crisis && e.subEarly) || e.sub)}</p>
          <div class="badges">${badges.map(([ic, l, on]) => `<span class="bdg ${on ? 'on' : ''}">${icon(ic)}${esc(l)}</span>`).join('')}</div>
          <button class="btn big" id="toReveal">Druhá strana →</button>
        </div>
      </div>`;
    $('#toReveal').onclick = () => reveal(S);
  }

  /* ---------------- DRUHÁ STRANA ---------------- */
  async function reveal(S) {
    const st = S.story, r = st.reveal, run = ++RUN;
    const ok = () => run === RUN;
    app().innerHTML = `
      <div class="rv">
        <div class="rv-title" id="rvt"><small>${esc(st.label)} · ${st.ages}</small><h1>Druhá strana</h1></div>
        <div class="laptop" id="lap">
          <div class="lp-bar"><i></i><i></i><i></i><span>${st.id === 'junior' ? 'Chatík · 17 konverzací' : 'Pšt · 46 konverzací'}</span></div>
          <div class="lp-body">
            <div class="lp-list" id="lpl"></div>
            <div class="lp-note"><div class="lp-file">${esc(r.file)}</div><div id="lpn"></div></div>
          </div>
        </div>
        <div class="rv-who" id="rvw"></div>
        <div class="rv-head" id="rvh"></div>
        <button class="btn rv-next" id="rvn">Dál →</button>
      </div>`;
    $('#rvn').onclick = () => { RUN++; summary(S); };
    await wait(1700); if (!ok()) return;
    $('#rvt').classList.add('up'); $('#lap').classList.add('on'); sfx('reveal');
    await wait(800);
    for (const [nick, age, tag] of r.rows) {
      if (!ok()) return;
      const me = tag === 'me';
      const stc = tag && !me ? `<em class="st-${norm(tag).trim()}">${esc(tag)}</em>` : me && S.dropped ? `<em class="st-nahlasil">${st.id === 'junior' ? 'odmítla' : 'odmítl'}</em>` : '';
      $('#lpl').insertAdjacentHTML('beforeend', `
        <div class="lp-row ${me ? 'me' : ''}">
          <span class="lp-av" style="--h:${[...nick].reduce((a, c) => a + c.charCodeAt(0) * 37, 0) % 360}">${esc(nick[0].toUpperCase())}</span>
          <div><b>${esc(nick)} <small>${esc(age)}</small></b><span>${esc(r.msg)}</span></div>${stc}
        </div>`);
      const l = $('#lpl'); l.scrollTop = l.scrollHeight;
      sfx('type'); await wait(me ? 650 : 120);
    }
    if (r.more) $('#lpl').insertAdjacentHTML('beforeend', `<div class="lp-more">${esc(r.more)}</div>`);
    await wait(600);
    for (const [k, txt] of r.steps) {
      if (!ok()) return;
      const got = S.found.has(k);
      $('#lpn').insertAdjacentHTML('beforeend', `<div class="lp-step ${got ? 'got' : ''}">${icon(SIGNALS[k].ic, 'ls-ic')}<span>${esc(txt)}</span>${got ? '<i>✓</i>' : ''}</div>`);
      sfx(got ? 'send' : 'type'); await wait(560);
    }
    // tvoje vlastní zprávy v jeho složce
    const mine = (S.log || []).map((x, i) => ({ ...x, i })).filter(x => x.t && x.t.length > 3).sort((a, b) => b.t.length - a.t.length).slice(0, 4).sort((a, b) => a.i - b.i);
    if (mine.length && ok()) {
      $('#lpn').insertAdjacentHTML('beforeend', `<div class="lp-sub">${esc(S.story.hero.toLowerCase())}.txt · co o tobě ví</div>`);
      for (const x of mine) {
        if (!ok()) return;
        $('#lpn').insertAdjacentHTML('beforeend', `<div class="lp-q"><small>den ${x.day}</small><span>„${esc(x.t)}“</span></div>`);
        $('#lpn').scrollTop = 1e6; sfx('type'); await wait(700);
      }
    }
    await wait(800); if (!ok()) return;
    $('#rvw').innerHTML = `<span class="fake">${esc(r.fake)}</span><span class="real">${esc(r.real)}</span>`;
    $('#rvw').classList.add('on'); $('#lap').classList.add('dim'); sfx('trap');
    await wait(2000); if (!ok()) return;
    $('#lap').classList.add('dim2'); $('#rvw').classList.add('gone');
    $('#rvh').innerHTML = `<h2>${nbsp(r.head)}</h2><p>${nbsp(r.sub)}</p>`;
    $('#rvh').classList.add('on'); sfx('end-bad');
    await wait(1300); if (!ok()) return;
    $('#rvn').classList.add('on');
  }

  /* ---------------- SHRNUTÍ ---------------- */
  function summary(S) {
    const st = S.story, e = st.endings[S.ending];
    app().innerHTML = `
      <div class="pg"><div class="pg-in">
        ${dots(1)}
        <h2 class="pg-h">Tvoje vlajky <span>${S.found.size}/${st.signals.length}</span></h2>
        <div class="fl-sum">${st.signals.map(k => `
          <button class="fs ${S.found.has(k) ? 'on' : ''}" data-k="${k}">${icon(SIGNALS[k].ic, 'fs-ic')}<span>${S.found.has(k) ? esc(SIGNALS[k].l) : '?'}</span></button>`).join('')}
        </div>
        ${(S.moods || []).filter(Boolean).length ? (() => {
          const firstBad = S.moods.findIndex(m => m === '😟');
          return `<h2 class="pg-h">Tvoje dny</h2>
          <div class="days-row">${S.moods.map((m, i) => `<div class="dr ${m === '😟' ? 'bad' : ''}"><i>${m || '·'}</i><small>Den ${i + 1}</small></div>`).join('')}</div>
          ${firstBad >= 0 && !(S.told && S.path.findIndex(p => p.safe) >= 0) ? `<p class="days-tip">Den ${firstBad + 1} ti bylo divně. Tohle byl moment to někomu říct.</p>` : ''}`;
        })() : ''}
        <h2 class="pg-h">Tvoje cesta</h2>
        <div class="metro">
          ${S.path.map(p => `<div class="mst ${p.safe ? 'safe' : 'risk'} ${p.missed ? 'missed' : ''}"><i class="dot"></i>${icon(p.ic, 'mst-ic')}<span>${esc(p.t)}</span></div>`).join('')}
          <div class="mst fin" style="--c:${COLORS[e.color]}"><i class="dot"></i>${icon(e.ic, 'mst-ic')}<span>${esc(e.title)}</span></div>
        </div>
        <p class="legend"><i class="lg safe"></i>bezpečná <i class="lg risk"></i>riskantní <i class="lg missed"></i>tady šlo odejít</p>
        <a class="map-link" href="#/graf/${S.story.id}">${icon('map')}<span>Celá mapa příběhu: kudy všude šlo jít</span></a>
        <div class="pg-btns">
          <button class="btn ghost" id="again">Hrát znovu</button>
          <button class="btn big" id="next">${S.story.secure ? 'Zabezpeč telefon →' : 'Nová situace →'}</button>
        </div>
      </div></div>`;
    // dlouhá cesta na mobilu: odscrollovat na konec, ať je vidět koncovka
    requestAnimationFrame(() => { const m = $('.metro'); if (m) m.scrollLeft = m.scrollWidth; });
    $('.fl-sum').onclick = ev => {
      const b = ev.target.closest('.fs'); if (!b) return;
      const k = b.dataset.k, s = SIGNALS[k];
      infoPop(s.ic, s.l, (S.found.has(k) ? '' : 'Tenhle ti utekl. ') + s.why);
    };
    // stejný hash nevyvolá hashchange → spustit hru ručně
    $('#again').onclick = () => { const h = '#/hra/' + st.id; if (location.hash === h) route(); else location.hash = h; };
    $('#next').onclick = () => (S.story.secure ? secure(S) : test(S));
  }

  function infoPop(ic, title, text) {
    const w = document.createElement('div'); w.className = 'pop-wrap fixed';
    w.innerHTML = `<div class="pop">${icon(ic, 'pop-ic')}<h3>${esc(title)}</h3><p>${esc(text)}</p><button class="btn">Dál</button></div>`;
    document.body.appendChild(w);
    const close = () => { w.classList.add('out'); setTimeout(() => w.remove(), 240); };
    w.querySelector('.btn').onclick = close; w.onclick = e => { if (e.target === w) close(); };
  }

  /* ---------------- ZABEZPEČ TELEFON (nastavení soukromí) ---------------- */
  function secure(S) {
    const sc = S.story.secure;
    const state = sc.items.map(it => !it.want);   // začíná se v nebezpečném nastavení
    app().innerHTML = `
      <div class="pg"><div class="pg-in">
        ${dots(2)}
        <h2 class="pg-h">${esc(sc.title)}</h2>
        <p class="mis-p">Přepni, co je potřeba.</p>
        <div class="sec-phone">
          <div class="sec-h">${esc(sc.app)}</div>
          <div class="sec-list" id="secl">${sc.items.map((it, i) => `
            <div class="sec-row" data-i="${i}">
              ${icon(it.ic, 'sec-ic')}
              <div class="sec-t"><b>${esc(it.l)}</b><small></small></div>
              <button class="tgl ${state[i] ? 'on' : ''}" role="switch" aria-checked="${state[i]}" aria-label="${esc(it.l)}"><i></i></button>
            </div>`).join('')}
          </div>
        </div>
        <div class="pg-btns"><span></span><button class="btn big" id="chk">Zkontrolovat</button></div>
      </div></div>`;
    let checked = false;
    $('#secl').onclick = e => {
      const b = e.target.closest('.tgl'); if (!b || checked) return;
      const i = +b.closest('.sec-row').dataset.i;
      state[i] = !state[i]; b.classList.toggle('on', state[i]); b.setAttribute('aria-checked', state[i]); sfx('toggle');
    };
    $('#chk').onclick = () => {
      if (checked) return test(S);
      checked = true;
      let ok = 0;
      $$('.sec-row').forEach((r, i) => {
        const it = sc.items[i], good = state[i] === it.want;
        if (good) ok++;
        r.classList.add(good ? 'good' : 'bad');
        $('small', r).textContent = (good ? '✓ ' : '✗ ') + it.why;
        if (!good) { state[i] = it.want; setTimeout(() => $('.tgl', r).classList.toggle('on', it.want), 700); }
      });
      S.secure = { ok, total: sc.items.length };
      sfx(ok === sc.items.length ? 'end-good' : 'good');
      $('#chk').textContent = `${ok}/${sc.items.length} · Nová situace →`;
    };
  }

  /* ---------------- NOVÁ SITUACE (ověření) ---------------- */
  function test(S) {
    const st = S.story, cards = st.test;
    let i = 0, rec = 0, act = 0;
    const actTotal = cards.filter(c => c.sig).length;
    app().innerHTML = `
      <div class="pg tst"><div class="pg-in">
        ${dots(3)}
        <h2 class="pg-h">Nová situace <span id="tn">1/${cards.length}</span></h2>
        <div class="t-stage" id="stage"></div>
        <div class="t-btns" id="tbtns">
          <button class="tbtn red" data-v="1">${icon('flag', 'tb-ic')}<span>Signál</span></button>
          <button class="tbtn mint" data-v="0">${icon('check', 'tb-ic')}<span>V&nbsp;pohodě</span></button>
        </div>
      </div></div>`;
    const stage = $('#stage'), btns = $('#tbtns');

    function show() {
      const c = cards[i];
      $('#tn').textContent = `${i + 1}/${cards.length}`;
      btns.classList.remove('off');
      stage.innerHTML = `
        <div class="tcard" id="tc">
          <div class="tc-from">${icon(c.ic, 'av')}<div><b>${esc(c.from)}</b><small>${esc(c.ctx)}</small></div></div>
          <div class="tc-msg">${esc(c.text)}</div>
          <div class="tc-tag l">${icon('flag')} Signál</div><div class="tc-tag r">${icon('check')} V&nbsp;pohodě</div>
        </div>`;
      drag($('#tc'));
    }
    function drag(el) {
      let x0 = null, dx = 0;
      el.onpointerdown = e => { x0 = e.clientX; el.setPointerCapture(e.pointerId); el.classList.add('drag'); };
      el.onpointermove = e => {
        if (x0 == null) return; dx = e.clientX - x0;
        el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
        el.classList.toggle('to-l', dx < -40); el.classList.toggle('to-r', dx > 40);
      };
      el.onpointerup = () => {
        if (x0 == null) return; x0 = null; el.classList.remove('drag');
        if (dx < -110) answer(true); else if (dx > 110) answer(false);
        else { el.style.transform = ''; el.classList.remove('to-l', 'to-r'); }
        dx = 0;
      };
    }
    btns.onclick = e => { const b = e.target.closest('.tbtn'); if (b && !btns.classList.contains('off')) answer(b.dataset.v === '1'); };

    function answer(saidSig) {
      const c = cards[i], right = saidSig === c.sig;
      if (right) rec++;
      sfx(right ? 'good' : 'bad');
      btns.classList.add('off');
      const tc = $('#tc'); tc.style.transform = ''; tc.classList.add(saidSig ? 'out-l' : 'out-r');
      setTimeout(() => {
        stage.innerHTML = `
          <div class="tfb ${right ? 'ok' : 'no'}">
            ${icon(right ? 'check' : 'eye', 'tfb-ic')}
            <h3>${right ? 'Správně!' : 'Ne tak úplně.'}</h3>
            <div class="tfb-q">„${esc(c.text)}“ <b>${c.sig ? '🚩 signál' : '✅ v pohodě'}</b></div>
            <p>${esc(c.why)}</p>
            ${c.sig ? `<div class="tq"><b>Co uděláš?</b>${c.act.o.map((o, k) => `<button class="topt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`
                    : `<button class="btn" id="tnext">Další →</button>`}
          </div>`;
        if (c.sig) {
          $('.tq').onclick = ev => {
            const b = ev.target.closest('.topt'); if (!b || $('.tq').classList.contains('done')) return;
            const k = +b.dataset.k, good = k === c.act.c;
            if (good) act++;
            sfx(good ? 'good' : 'bad');
            $('.tq').classList.add('done');
            $$('.topt').forEach((x, j) => x.classList.add(j === c.act.c ? 'right' : (j === k ? 'wrong' : 'mute')));
            $('.tq').insertAdjacentHTML('beforeend', `<p class="tq-why">${esc(c.act.why || '')}</p><button class="btn" id="tnext">Další →</button>`);
            $('#tnext').onclick = next;
          };
        } else $('#tnext').onclick = next;
      }, 320);
    }
    function next() { i++; if (i < cards.length) show(); else result(); }
    function result() {
      const total = cards.length;
      S.test = { rec, total, act, actTotal };
      btns.remove();
      const stars = (rec === total ? 1 : 0) + (act === actTotal ? 1 : 0) + (rec + act >= total + actTotal - 1 ? 1 : 0);
      $('#tn').textContent = '';
      stage.innerHTML = `
        <div class="tres">
          <div class="stars">${[0, 1, 2].map(k => `<span class="${k < stars ? 'on' : ''}">★</span>`).join('')}</div>
          <div class="tres-row"><div><b>${rec}/${total}</b><small>poznáno</small></div><div><b>${act}/${actTotal}</b><small>správně rozhodnuto</small></div></div>
          <button class="btn big" id="toHelp">Kam se obrátit →</button>
        </div>`;
      [0, 1, 2].slice(0, stars).forEach(k => setTimeout(() => sfx('star'), 250 + k * 260));
      if (!stars) sfx('good');
      $('#toHelp').onclick = () => help(S);
    }
    show();
  }

  /* ---------------- KAM SE OBRÁTIT ---------------- */
  function helpHTML(senior) {
    const list = HELP.concat(senior ? [HELP_SENIOR] : []);
    return `
      <div class="sos">
        <div class="sos-t">${icon('block', 'sos-ic')}<b>STOP</b><small>přestaň psát</small></div>
        <div class="sos-t">${icon('save', 'sos-ic')}<b>ULOŽ</b><small>screenshot chatu</small></div>
        <div class="sos-t">${icon('tell', 'sos-ic')}<b>ŘEKNI</b><small>dospělému</small></div>
      </div>
      <div class="help-list">${list.map(h => `
        <${h.href ? `a href="${h.href}" target="_blank" rel="noopener"` : 'div'} class="help-i">${icon(h.ic, 'h-ic')}<div><b>${esc(h.t)}</b><small>${esc(h.s)}</small></div></${h.href ? 'a' : 'div'}>`).join('')}
      </div>
      ${senior ? '<p class="note">Intimní fotky nikdy neukládej, nekopíruj ani nepřeposílej. Ulož jen chat a profil.</p>' : ''}`;
  }
  function help(S) {
    app().innerHTML = `
      <div class="pg"><div class="pg-in">
        ${dots(4)}
        <h2 class="pg-h">Kam se obrátit</h2>
        <p class="big-msg">Pomoc je tu, i když uděláš chybu.</p>
        ${helpHTML(S.story.id === 'senior')}
        <div class="pg-btns"><button class="btn big" id="next">Domácí mise →</button></div>
      </div></div>`;
    $('#next').onclick = () => mission(S);
  }
  function helpStandalone() {
    app().innerHTML = `
      <div class="pg"><div class="pg-in">
        <a class="back" href="#/">← Zpět</a>
        <h2 class="pg-h">Kam se obrátit</h2>
        <p class="big-msg">Pomoc je tu, i když uděláš chybu.</p>
        ${helpHTML(true)}
        <div class="help-list" style="margin-top:10px">
          <a class="help-i" href="${HELP_PARENTS.href}">${icon(HELP_PARENTS.ic, 'h-ic')}<div><b>${HELP_PARENTS.t}</b><small>${HELP_PARENTS.s}</small></div></a>
        </div>
      </div></div>`;
  }

  /* ---------------- DOMÁCÍ MISE ---------------- */
  function mission(S) {
    const st = S.story;
    const pre = st.signals.filter(k => S.found.has(k)).slice(0, 3);
    const chosen = new Set(pre.length === 3 ? pre : st.signals.slice(0, 3));
    const promise = st.id === 'junior' ? 'Když chce tajemství, řeknu to mámě.' : 'Když mě někdo tlačí, neplatím a řeknu to.';
    app().innerHTML = `
      <div class="pg mis"><div class="pg-in">
        ${dots(5)}
        <h2 class="pg-h">Domácí mise</h2>
        <div class="mis-grid">
          <div>
            <p class="mis-p">Vyber 3 vlajky, které ukážeš doma.</p>
            <div class="fl-sum pick" id="pick">${st.signals.map(k => `<button class="fs ${chosen.has(k) ? 'on' : ''}" data-k="${k}">${icon(SIGNALS[k].ic, 'fs-ic')}<span>${esc(SIGNALS[k].l)}</span></button>`).join('')}</div>
            <div class="mis-tasks">
              <div class="mt">${icon('phone', 'mt-ic')}<span>Ukaž doma zprávu z testu. <b>Signál, nebo v pohodě?</b></span></div>
              <div class="mt">${icon('home', 'mt-ic')}<span><b>Dohoda:</b> Když se online stane něco divného, řeknu to ________.</span></div>
            </div>
          </div>
          <div class="story-card" id="card"></div>
        </div>
        <div class="pg-btns">
          <button class="btn ghost" id="print">${icon('print')} Vytisknout</button>
          <button class="btn big" id="done">Hotovo</button>
        </div>
      </div></div>`;
    const draw = () => {
      $('#card').innerHTML = `
        <small>DRUHÁ STRANA</small>
        <h3>Moje 3 vlajky</h3>
        <div class="sc-flags">${[...chosen].map(k => `<div data-k="${k}">${icon(SIGNALS[k].ic, 'sc-ic')}<span>${esc(SIGNALS[k].l)}</span></div>`).join('')}</div>
        <p class="hand">${esc(promise)}</p>
        <div class="sc-bottom"><div class="sc-foot">${icon('call')} Linka bezpečí <b>116 111</b><small>Rodiče: naskenujte</small></div>${qrFor('#/rodice')}</div>`;
    };
    draw();
    $('#pick').onclick = e => {
      const b = e.target.closest('.fs'); if (!b) return;
      const k = b.dataset.k;
      if (chosen.has(k)) { if (chosen.size > 1) chosen.delete(k); }
      else { if (chosen.size >= 3) chosen.delete([...chosen][0]); chosen.add(k); }
      $$('#pick .fs').forEach(x => x.classList.toggle('on', chosen.has(x.dataset.k)));
      sfx('tap'); draw();
    };
    $('#print').onclick = () => { document.body.classList.add('print-card'); window.print(); setTimeout(() => document.body.classList.remove('print-card'), 500); };
    $('#done').onclick = () => { location.hash = '#/'; };
  }

  /* ---------------- PRO RODIČE (#/rodice) ---------------- */
  function parents() {
    const quiz = [STORIES.junior.test[1], STORIES.junior.test[2], STORIES.senior.test[2], STORIES.junior.test[4]];
    const sigs = ['lichotky', 'darek', 'jinam', 'tajemstvi', 'vyptavani', 'nesedi', 'schuzka', 'fotka', 'natlak', 'vydirani'];
    app().innerHTML = `
      <div class="pg"><div class="pg-in">
        <a class="back" href="#/">← Druhá strana</a>
        <h2 class="pg-h">Pro rodiče</h2>
        <p class="big-msg">Vaše dítě dnes hrálo Druhou stranu. Zahrajte si 3 minuty spolu.</p>

        <h3 class="pr-h">1 · Hádanka: signál, nebo v pohodě?</h3>
        <div class="pr-quiz">${quiz.map((c, i) => `
          <button class="pr-q" data-i="${i}">
            <span class="pr-from">${icon(c.ic, 'av')}<b>${esc(c.from)}</b></span>
            <span class="pr-msg">${esc(c.text)}</span>
            <span class="pr-a">${c.sig ? '🚩 Signál' : '✅ V pohodě'} · ${esc(c.why)}</span>
          </button>`).join('')}</div>
        <p class="mis-p">Klepněte na zprávu pro odpověď. Ať hádá nejdřív dítě, pak vy.</p>

        <h3 class="pr-h">2 · Co se dítě naučilo</h3>
        <div class="pr-sigs">${sigs.map(k => `<span data-k="${k}">${icon(SIGNALS[k].ic)}${esc(SIGNALS[k].l)}</span>`).join('')}</div>
        <div class="sos"><div class="sos-t">${icon('block', 'sos-ic')}<b>STOP</b><small>přestat psát</small></div><div class="sos-t">${icon('save', 'sos-ic')}<b>ULOŽ</b><small>screenshot chatu</small></div><div class="sos-t">${icon('tell', 'sos-ic')}<b>ŘEKNI</b><small>dospělému</small></div></div>

        <h3 class="pr-h">3 · Když se vám dítě svěří</h3>
        <div class="help-list">
          ${[['heart-chat', 'Poděkujte, že to řeklo.', 'Je to odvaha. Vina je vždy na straně toho, kdo manipuluje.'],
             ['phone', 'Nezakazujte hned telefon.', 'Děti pak příště mlčí, aby o něj nepřišly.'],
             ['save', 'Uložte chat a profil. Nic nemažte.', 'Intimní fotky nikdy nestahujte ani nepřeposílejte.'],
             ['money', 'Vyděračům neplaťte.', 'Platba nikdy nepomůže, chtějí víc.'],
             ['siren', 'Nahlaste to.', 'Policie ČR 158 · poradenství Linka bezpečí 116 111 · Rodičovská linka 606 021 021'],
          ].map(([ic, t, s2]) => `<div class="help-i">${icon(ic, 'h-ic')}<div><b>${t}</b><small>${s2}</small></div></div>`).join('')}
        </div>

        <h3 class="pr-h">4 · Rodinná dohoda</h3>
        <div class="pr-deal">
          <p>Když se mi online stane něco divného, <b>řeknu to ___________.</b></p>
          <p>Když mi to řekneš, <b>nebudu se zlobit a společně to vyřešíme.</b></p>
          <div class="pr-sign"><span>dítě</span><span>rodič</span></div>
        </div>
        <div class="pg-btns">
          <a class="btn ghost" href="#/hra/junior">Kamarád ze hry · 10–12</a>
          <a class="btn big" href="#/hra/senior">Holka z netu · 13–15</a>
        </div>
      </div></div>`;
    $('.pr-quiz').onclick = e => { const b = e.target.closest('.pr-q'); if (b) { b.classList.toggle('open'); sfx('tap'); } };
  }

  /* demo pro prezentaci: #/druha-strana/junior */
  function demoReveal(storyId) {
    const st = STORIES[storyId];
    const S = { story: st, found: new Set(st.signals.slice(0, 4)), path: [], ending: 'K1', evidence: 1, blocked: false, told: true };
    reveal(S);
  }

  return { qrFor, appUrl, ending, reveal, summary, secure, test, parents, help, helpStandalone, mission, demoReveal, helpHTML };
})();
