/* =========================================================
   DRUHÁ STRANA · herní engine
   film (video nebo náhradní scéna) → 2 volby → telefon → film …
   ========================================================= */
const Game = (() => {
  let S = null;
  const VFAIL = new Set();
  const PREF = new Map();
  /* přednačtení videí dalších scén, aby film navazoval bez čekání */
  function prefetch(id) {
    if (typeof id !== 'string') return;
    const n = S.story.nodes[id];
    if (!n || !n.video || VFAIL.has(n.video) || PREF.has(n.video)) return;
    const v = document.createElement('video');
    v.preload = 'auto'; v.muted = true; v.playsInline = true; v.setAttribute('playsinline', '');
    v.onerror = () => { VFAIL.add(n.video); PREF.delete(n.video); };
    v.src = `assets/video/${n.video}.mp4`;
    PREF.set(n.video, v);
  }
  function prefetchFrom(node) {
    const t = [node.next, node.tellNext];
    if (node.choice) t.push(node.choice.left.next, node.choice.right.next);
    (node.replies || []).forEach(r => t.push(r.next));
    t.forEach(prefetch);
  }

  const SCENES = {
    room:         { bg: 'radial-gradient(120% 90% at 75% 12%, #4a2e18 0%, #1c120b 46%, #0a0706 100%)', light: '#ffb35c', x: '70%', y: '4%' },
    kitchen:      { bg: 'radial-gradient(120% 90% at 30% 8%, #5a3f1c 0%, #22170d 50%, #0b0806 100%)',  light: '#ffd27a', x: '22%', y: '-6%' },
    hall:         { bg: 'linear-gradient(180deg, #2b2620 0%, #0d0b09 100%)',                             light: '#f3e2c0', x: '45%', y: '-12%' },
    park:         { bg: 'radial-gradient(130% 100% at 50% 0%, #4d5a52 0%, #1d2421 55%, #0b0e0d 100%)',  light: '#cfe3d6', x: '58%', y: '-8%' },
    school:       { bg: 'linear-gradient(180deg, #3a4652 0%, #141a20 100%)',                             light: '#e6f0ff', x: '28%', y: '-4%' },
    roomblue:     { bg: 'radial-gradient(120% 90% at 30% 22%, #1b2c4a 0%, #0d1220 50%, #05060a 100%)',  light: '#5b8cff', x: '26%', y: '22%' },
    kitchennight: { bg: 'radial-gradient(120% 90% at 60% 4%, #4a3420 0%, #1a120c 50%, #070505 100%)',  light: '#ffc078', x: '58%', y: '-8%' },
  };

  const SVG = {
    back: '<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="1em" height="1em"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="M12 19V6M6 11.5L12 5.5l6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    signal: '<svg class="sb" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
    wifi: '<svg class="wf" viewBox="0 0 16 12"><path d="M8 11.5l2.2-2.6a3.4 3.4 0 00-4.4 0zM3.4 6.6a7 7 0 019.2 0l1.5-1.8a9.4 9.4 0 00-12.2 0zM.4 3a11.6 11.6 0 0115.2 0L16 2.5"/></svg>',
    vol: '<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    mute: '<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    timer: '<svg viewBox="0 0 24 24" width="1em" height="1em"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 9v4l2.5 2M9 2.5h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>',
  };
  const buzz = p => { try { if (!SETTINGS.mute && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(p); } catch (e) {} };
  const appOf = id => (S.story.apps.find(a => a.id === id) || { id, ic: 'chat', l: id });
  const appTile = (id, cls = '') => { const a = appOf(id); return `<span class="tile t-${a.id} ${String(a.ic).startsWith('app-') ? 'baked' : ''} ${cls}">${icon(a.ic)}</span>`; };

  /* ---------------- START / STOP ---------------- */
  function start(storyId, opts = {}) {
    const story = STORIES[storyId];
    S = {
      story, voiceOn: voiceReady(story), run: ++RUNSEQ, found: new Set(), wrong: 0, falseFlags: 0, evidence: 0, reported: false, blocked: false,
      told: false, paid: false, verified: false, path: [], removed: new Set(), threads: {}, msgs: {}, msgWith: {}, flagRes: {},
      seq: 0, paused: 0, phoneOn: false, thread: null, app: null, with: null, coach: false, cdEnd: null, cdTimer: null,
      traps: [], ending: null, video: null, free: null, node: null,
      clock: story.clock, date: story.homeDate || '', dayLabel: '', threadDay: {}, threadStart: {}, today: [], moods: [], dayNo: 0, log: [],
    };
    window.S = S;
    renderShell();
    go(opts.node || story.start);
  }
  function stop() {
    if (!S) return;
    S.run = ++RUNSEQ; stopVideo(); stopVoice(); stopCountdown(); amb(null); tension(false);
  }
  let RUNSEQ = 0;
  const alive = run => S && run === S.run && document.getElementById('game');
  document.addEventListener('keydown', e => { if (S && S.keys && document.getElementById('chips')) S.keys(e); });

  function go(id) {
    if (typeof id === 'function') id = id(S);
    const run = S.run = ++RUNSEQ;
    clearChoices(); closeAllSheets(); stopVoice();
    if (S.story.endings[id]) { stop(); return Screens.ending(S, id); }
    const node = S.story.nodes[id];
    if (!node) { console.error('Chybí uzel', id); return; }
    S.nodeId = id; S.node = node;
    if (node.set) Object.assign(S, node.set);
    prefetchFrom(node);
    if (DEV_LABEL) $('#dev').textContent = id + (node.video ? '  ·  assets/video/' + node.video + '.mp4' : '');
    (node.type === 'film' ? playFilm : node.type === 'day' ? playDay : playPhone)(node, run);
  }

  /* ---------------- SHELL ---------------- */
  function renderShell() {
    const st = S.story;
    document.getElementById('app').innerHTML = `
    <div class="game" id="game">
      <div class="film" id="film">
        <div class="film-media" id="media"></div>
        <div class="vign"></div>
        <div class="lbox"></div>
        <div class="fnotif" id="fnotif"></div>
        <div class="subs" id="subs"></div>
        <button class="tapzone" id="tap" aria-label="Pokračovat"></button>
      </div>
      <div class="choices" id="choices"></div>
      <div class="phone-wrap" id="pw">
        <div class="phone" id="phone">
          <div class="p-status"><span class="p-time" id="ptime">${S.clock}</span><span class="p-island"></span><span class="p-sys">${SVG.signal}${SVG.wifi}<i class="bat"></i></span></div>
          <div class="p-screen" id="pscreen"></div>
          <div class="p-layer" id="player"></div>
          <div class="p-hi"></div>
          <div class="p-glare"></div>
        </div>
        <i class="p-btn b1"></i><i class="p-btn b2"></i><i class="p-btn b3"></i>
      </div>
      <div class="hud">
        <button class="hud-b" id="hx" aria-label="Ukončit">✕</button>
        <div class="hud-r">
          <div class="fcount" id="fc" title="Nalezené vlajky">${icon('flag')}<b>0</b><span>/${st.signals.length}</span></div>
          <button class="hud-b" id="hm" aria-label="Zvuk" aria-pressed="${!SETTINGS.mute}">${SETTINGS.mute ? SVG.mute : SVG.vol}</button>
        </div>
      </div>
      <div class="g-layer" id="glayer"></div>
      ${DEV_LABEL ? '<div class="dev" id="dev"></div>' : ''}
    </div>`;
    $('#hx').onclick = confirmExit;
    $('#hm').onclick = () => {
      SETTINGS.mute = !SETTINGS.mute; saveSettings();
      $('#hm').innerHTML = SETTINGS.mute ? SVG.mute : SVG.vol; $('#hm').setAttribute('aria-pressed', !SETTINGS.mute);
      if (SETTINGS.mute) { amb(null); tension(false); stopVoice(); } else if ($('#chat.danger')) tension(true);
      if (S.video) S.video.muted = SETTINGS.mute;
    };
    $('#pscreen').addEventListener('click', e => {
      const f = e.target.closest('[data-flag]');
      if (f) openFlag(+f.dataset.flag);
    });
  }

  /* ---------------- DEN (titulek mezi dny) ---------------- */
  function setClock(t) { if (!t) return; S.clock = t; const el = $('#ptime'); if (el) el.textContent = t; }
  async function playDay(node, run) {
    if (S.phoneOn) { closePhone(); await wait(560); if (!alive(run)) return; }
    stopVideo(); hideSub(); amb(null); clearChoices();
    $('#film').classList.remove('dim');
    if (S.today.length) { await recap(run); if (!alive(run)) return; }
    if (node.n) S.dayNo = node.n;
    setClock(node.clock); if (node.date) S.date = node.date;
    S.dayLabel = node.date || node.day;
    const days = S.story.days || 0, n = node.n || 0;
    $('#media').innerHTML = `
      <div class="dayc">
        ${days ? `<div class="dc-dots">${Array.from({ length: days }, (_, i) => `<i class="${i < n ? 'on' : ''} ${i === n - 1 ? 'now' : ''}"></i>`).join('')}</div>` : ''}
        <h2>${esc(node.day)}</h2>
        <small>${esc(node.date || '')}${node.clock ? ` · ${esc(node.clock)}` : ''}</small>
        ${node.line ? `<p>${esc(node.line)}</p>` : ''}
      </div>`;
    sfx('reveal');
    const vk = node.line && voDur(S.nodeId + '_d') ? S.nodeId + '_d' : null;
    const vt = vk && setTimeout(() => alive(run) && voice(vk), 700);
    await waitOrTap(Math.max(node.ms || (node.line ? 5200 : 3400), vk ? voDur(vk) * 1000 + 1500 : 0));
    clearTimeout(vt); stopVoice();
    if (!alive(run)) return;
    go(node.next);
  }

  /* ---------------- KONEC DNE: co dnes udělal padouch + jak se cítíš ---------------- */
  const MOODS = [
    ['😊', 'Dobře', 'Je fajn, když je někdo milý. Ale milý neznamená bezpečný.'],
    ['😐', 'Nevím', 'Když nevíš, je to taky signál. Zeptej se někoho, komu věříš.'],
    ['😟', 'Divně', 'Divný pocit v břiše je signál. Věř mu. Řekni to dospělému.'],
  ];
  function recap(run) {
    const st = S.story, v = st.contacts[st.villain], ids = S.today.splice(0);
    const sigs = [...new Set(ids.flatMap(id => S.msgs[id].sig || []))];
    const got = sigs.filter(k => S.found.has(k)).length;
    return new Promise(res => {
      $('#media').innerHTML = `
        <div class="recap">
          <small class="rc-k">Konec dne ${S.dayNo || 1}</small>
          <h2>Co dnes udělal ${esc(v.name)}?</h2>
          <div class="rc-sigs">${sigs.map((k, i) => S.found.has(k)
            ? `<span class="rc-s on" data-s="${k}" style="animation-delay:${.15 + i * .12}s">${icon(SIGNALS[k].ic)}<b>${esc(SIGNALS[k].l)}</b></span>`
            : `<button class="rc-s miss" data-k="${k}" style="animation-delay:${.15 + i * .12}s">${icon('lock')}<b>?</b></button>`).join('')}</div>
          <p class="rc-why" id="rcw">${got < sigs.length ? 'Klepni na zámek a uvidíš, co ti uteklo.' : ''}</p>
          <p class="rc-n">${got === sigs.length ? `Všechno jsi viděl${st.id === 'junior' ? 'a' : ''}. 👀` : `Odhaleno ${got} z ${sigs.length}.`}</p>
          <div class="rc-q"><span>Jak se u toho cítí ${esc(st.hero)}?</span>
            <div class="rc-mood">${MOODS.map(([e, l], i) => `<button data-i="${i}"><i>${e}</i><small>${l}</small></button>`).join('')}</div>
            <p class="rc-a" id="rca"></p>
          </div>
          <button class="btn rc-go" id="rcgo">Další den →</button>
        </div>`;
      sfx('reveal');
      $('.rc-sigs').onclick = e => {
        const b = e.target.closest('.rc-s.miss'); if (!b) return;
        const k = b.dataset.k; b.classList.remove('miss'); b.classList.add('seen'); b.dataset.s = k;
        b.innerHTML = `${icon(SIGNALS[k].ic)}<b>${esc(SIGNALS[k].l)}</b>`;
        $('#rcw').textContent = SIGNALS[k].why; sfx('reveal');
      };
      $('.rc-mood').onclick = e => {
        const b = e.target.closest('button'); if (!b || !alive(run)) return;
        const [em, l, why] = MOODS[+b.dataset.i];
        $$('.rc-mood button').forEach(x => x.classList.toggle('on', x === b));
        S.moods[(S.dayNo || 1) - 1] = em;
        $('#rca').textContent = why; $('#rca').classList.add('on');
        $('#rcgo').classList.add('on'); sfx(b.dataset.i === '2' ? 'good' : 'tap');
      };
      $('#rcgo').onclick = () => { if (!$('#rcgo').classList.contains('on')) return; sfx('tap'); res(); };
    });
  }

  /* ---------------- FILM ---------------- */
  async function playFilm(node, run) {
    if (S.phoneOn) { closePhone(); await wait(560); if (!alive(run)) return; }
    $('#film').classList.remove('dim');
    hideSub(); setClock(node.clock);
    setScene(node);
    const v = node.video ? await loadVideo(node.video) : null;
    if (!alive(run)) return;
    amb(v ? null : ({ roomblue: 'night', kitchennight: 'kitchen' }[node.scene] || node.scene || 'room'));
    if (node.prop === '📳' && !v) { sfx('buzz'); buzz([300, 200, 300]); }   // video má vlastní bzučení
    if (v) await playVideo(v, node.lines || [], run);
    else {
      await wait(350);
      const ls = node.lines || [];
      for (let i = 0; i < ls.length; i++) {
        if (!alive(run)) return;
        const vd = showLine(ls[i], `${S.nodeId}_${i}`);
        await waitOrTap(Math.max(dur(ls[i]), vd * 1000 + 450));
        stopVoice();
      }
    }
    if (!alive(run)) return;
    if (node.choice) {
      const side = await choose(node.choice, run);
      if (!alive(run)) return;
      const c = node.choice[side], o = node.choice[side === 'left' ? 'right' : 'left'];
      S.path.push({ ic: c.ic, t: c.t, safe: !!c.safe, missed: !c.safe && !!o.safe });
      if (c.set) Object.assign(S, c.set);
      hideSub(); go(c.next);
    } else { await wait(250); hideSub(); go(node.next); }
  }

  function setScene(node) {
    const sc = SCENES[node.scene] || SCENES.room;
    stopVideo();
    $('#media').innerHTML = `
      <div class="scene sc-${node.scene || 'room'}" style="background:${sc.bg};--rim:${sc.light}">
        <div class="s-light" style="background:${sc.light};left:${sc.x};top:${sc.y}"></div>
        ${SCENE_ART(node.scene || 'room')}
        <div class="s-floor"></div>
        ${node.prop ? `<div class="s-prop ${node.prop === '📳' ? 'buzzing' : ''}">${PROP_IC[node.prop] ? icon(PROP_IC[node.prop], 'sp-ic') : node.prop}</div>` : ''}
      </div>
      ${node.video ? `<img class="s-poster" alt="" src="assets/video/${node.video}.jpg" onload="this.classList.add('ok')" onerror="this.remove()">` : ''}`;
  }

  function loadVideo(name) {
    if (VFAIL.has(name)) return Promise.resolve(null);
    const pre = PREF.get(name);
    if (pre) {
      PREF.delete(name);
      pre.className = 'f-video'; pre.muted = SETTINGS.mute;
      if (pre.readyState >= 3) return Promise.resolve(pre);
      return new Promise(res => {
        let done = false;
        const fin = x => { if (done) return; done = true; res(x); };
        pre.oncanplay = () => fin(pre);
        pre.onerror = () => { VFAIL.add(name); fin(null); };
        setTimeout(() => fin(pre.readyState >= 2 ? pre : null), 3000);
      });
    }
    return new Promise(res => {
      const v = document.createElement('video');
      v.className = 'f-video'; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = SETTINGS.mute;
      let done = false;
      const fin = x => { if (done) return; done = true; clearTimeout(t); res(x); };
      v.oncanplay = () => fin(v);
      v.onerror = () => { VFAIL.add(name); fin(null); };
      const t = setTimeout(() => { if (v.readyState < 3) VFAIL.add(name); fin(v.readyState >= 3 ? v : null); }, 3000);
      v.src = `assets/video/${name}.mp4`;
    });
  }

  function playVideo(v, lines, run) {
    return new Promise(res => {
      $('#media').appendChild(v); S.video = v;
      const show = () => v.classList.add('on');
      requestAnimationFrame(show); setTimeout(show, 60);   // rAF se v pozadí zpozdí
      let shown = -1, done = false, busy = false, out = false;
      const id = S.nodeId;
      const cues = () => {
        const d = v.duration || 6;
        return lines.map((ln, i) => ln.at != null ? ln.at : d * (i + 0.1) / Math.max(lines.length, 1));
      };
      const next = () => showLine(lines[++shown], `${id}_${shown}`);
      // titulky jdou po sobě; dokud mluví hlas, další počká
      const tick = () => {
        if (done || busy || shown + 1 >= lines.length || v.currentTime < cues()[shown + 1]) return;
        if (next()) { busy = true; voiceIdle().then(() => { busy = false; tick(); }); }
      };
      v.ontimeupdate = tick;
      const finish = () => { if (out) return; out = true; $('#tap').onclick = null; res(); };
      const end = async () => {
        if (done) return; done = true; v.onended = null;
        // video skončilo: dořekne zbylé věty (obraz stojí na posledním snímku)
        await voiceIdle();
        while (!out && alive(run) && shown < lines.length - 1) {
          if (next()) await voiceIdle(); else if (shown < lines.length - 1) await wait(1400);
        }
        finish();
      };
      v.onended = end;
      const t0 = Date.now();
      $('#tap').onclick = () => {
        if (Date.now() - t0 < 1200) return;
        done = true; v.pause(); stopVoice();
        if (shown < lines.length - 1 && lines.length) showLine(lines[shown = lines.length - 1]);
        finish();
      };
      v.play().catch(() => { v.muted = true; v.play().catch(end); });
    });
  }
  function stopVideo() {
    if (S && S.video) { S.video.pause(); S.video.ontimeupdate = null; S.video.onended = null; S.video.remove(); S.video = null; }
  }

  // titulky: aby se daly v klidu přečíst (klepnutím se dá přeskočit)
  const dur = ln => Math.min(6800, Math.max(2800, 1700 + ln.t.length * 75));

  function waitOrTap(ms) {
    return new Promise(r => {
      const tap = $('#tap'); let done = false;
      const fin = () => { if (done) return; done = true; clearTimeout(t); if (tap) tap.onclick = null; document.removeEventListener('keydown', kd); r(); };
      const kd = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fin(); } };
      const t = setTimeout(fin, ms * SPEED);
      if (tap) tap.onclick = fin;
      document.addEventListener('keydown', kd);
    });
  }

  /* ---------------- DABING: assets/voice/<uzel>_<řádek>.m4a (tools/voice.mjs) ---------------- */
  let VO = null;
  // hlas jen u příběhu namluveného celého (napůl namluvená hra zní rozbitě); ?voice=1 = vynutit
  const voiceReady = st => !!window.VOICE && (/[?&]voice=1/.test(location.search) || Object.entries(st.nodes).every(([id, n]) =>
    (n.type !== 'day' || !n.line || VOICE[id + '_d']) &&
    (n.type !== 'film' || (n.lines || []).every((l, i) => l.n || l.buzz || /^[\d\s]+$/.test(l.t) || VOICE[id + '_' + i]))));
  const voDur = k => (k && S && S.voiceOn && VOICE[k] && !SETTINGS.mute && SPEED === 1) ? VOICE[k][0] : 0;
  function voice(k) {
    stopVoice();
    const d = voDur(k); if (!d) return 0;
    const a = new Audio(`assets/voice/${k}.m4a`);
    let fin; a.done = new Promise(r => { fin = r; });
    a.fin = () => { if (VO === a) { VO = null; if (S && S.video) S.video.volume = 1; } fin(); };
    a.onended = a.onerror = a.fin;
    VO = a; if (S.video) S.video.volume = 0.3;   // video ztiší, ať je hlas slyšet
    a.play().catch(a.fin);
    return d;
  }
  function stopVoice() { if (VO) { VO.pause(); VO.fin(); } }
  const voiceIdle = () => VO ? VO.done : Promise.resolve();

  // vrací délku namluvené věty v s (0 = bez hlasu)
  function showLine(ln, key) {
    const fn = $('#fnotif'), s = $('#subs');
    if (!fn || !s) return 0;
    if (ln.buzz && S.video) buzz([300, 200, 300]);   // telefon hráče zavibruje spolu s videem
    if (ln.n) {
      const c = S.story.contacts[ln.n];
      fn.innerHTML = `<div class="fn">${icon(c.ic, 'av')}<div><b>${esc(c.name)}</b><span>${esc(ln.t)}</span></div></div>`;
      fn.classList.remove('on'); void fn.offsetWidth; fn.classList.add('on');
      s.classList.remove('on'); sfx('notif');
      return 0;
    }
    fn.classList.remove('on');
    s.innerHTML = (ln.who ? `<small>${esc(ln.who)}</small>` : '') + `<span>${esc(ln.t)}</span>`;
    s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
    return ln.buzz ? 0 : voice(key);
  }
  function hideSub() { $('#subs')?.classList.remove('on'); $('#fnotif')?.classList.remove('on'); }

  /* ---------------- 2 VOLBY ---------------- */
  function choose(ch, run) {
    return new Promise(res => {
      const box = $('#choices'), film = $('#film');
      film.classList.add('dim');
      const T = (!ch.noTimer && SETTINGS.timer) ? S.story.timer : 0;
      const card = side => {
        const c = ch[side];
        return `<button class="choice ${side}" data-side="${side}"><span class="c-tile">${icon(c.ic, 'c-ic')}</span><span class="c-t">${esc(c.t)}</span><kbd>${side === 'left' ? '←' : '→'}</kbd></button>`;
      };
      box.innerHTML = card('left') + `<div class="ctimer">${T ? `<i style="animation-duration:${T}s"></i>` : ''}</div>` + card('right');
      requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('show')));
      sfx('choice');
      let done = false;
      const pick = side => {
        if (done || !alive(run)) return;
        done = true; clearTimeout(to); document.removeEventListener('keydown', kd); sfx('tap');
        box.querySelector('.' + side).classList.add('picked'); box.classList.add('decided');
        setTimeout(() => { box.classList.remove('show', 'decided'); box.innerHTML = ''; film.classList.remove('dim'); res(side); }, 560);
      };
      const kd = e => { if (e.key === 'ArrowLeft') pick('left'); if (e.key === 'ArrowRight') pick('right'); };
      document.addEventListener('keydown', kd);
      box.onclick = e => { const b = e.target.closest('.choice'); if (b) pick(b.dataset.side); };
      const to = T ? setTimeout(() => pick(ch.timeout || 'right'), T * 1000 * SPEED) : null;
    });
  }
  function clearChoices() { const b = $('#choices'); if (b) { b.classList.remove('show', 'decided'); b.innerHTML = ''; } }

  /* ---------------- TELEFON ---------------- */
  function openPhone() {
    if (S.phoneOn) return;
    S.phoneOn = true; hideSub();
    $('#pw').classList.add('on'); $('#film').classList.add('behind');
    sfx('whoosh');
  }
  function closePhone() {
    if (!S.phoneOn) return;
    S.phoneOn = false;
    $('#pw').classList.remove('on'); $('#film').classList.remove('behind');
    $$('#player .pnotif').forEach(e => e.remove());
    stopCountdown(); tension(false);
  }

  async function playPhone(node, run) {
    const wasOn = S.phoneOn;
    const thread = node.app + ':' + node.with;
    setClock(node.clock);
    const fromHome = node.open === 'home' && S.thread !== thread;
    if (fromHome) {
      renderHome(node.app, node);
      if (!wasOn) { openPhone(); await wait(750); } else await wait(250);
      if (!alive(run)) return;
      await waitApp(node.app, run);
      if (!alive(run)) return;
      renderChat(node);
    } else {
      if (S.thread !== thread) renderChat(node); else setChatMode(node);
      if (!wasOn) { openPhone(); await wait(800); }
    }
    if (!alive(run)) return;
    // nový den ve stejném chatu: oddělovač jako v opravdovém telefonu
    if (S.dayLabel && S.threadDay[thread] !== S.dayLabel) {
      if ((S.threads[thread] || []).length) addMsg({ from: 'sys', text: S.dayLabel + ' · ' + S.clock });
      S.threadDay[thread] = S.dayLabel;
    }
    if (node.countdown || S.cdEnd) startCountdown(node.countdown);

    // zprávy, které přišly, než hráč telefon otevřel (náhled v notifikaci), už v chatu jsou
    const inc = m => m && m.from !== 'me' && m.from !== 'sys';
    const pre = node.pre != null ? node.pre : (fromHome && inc(node.msgs[0]) ? 1 : 0);
    for (let i = 0; i < node.msgs.length; i++) {
      await gate(run); if (!alive(run)) return;
      const m = node.msgs[i];
      if (i < pre) {
        addMsg(m);
        if (i === pre - 1) {
          await wait(900); if (!alive(run)) return;
          if (!S.coach && node.msgs.slice(0, pre).some(x => x.from === S.story.villain)) { S.coach = true; await coach(); }
        }
        continue;
      }
      if (inc(m)) { await typing(m, run); if (!alive(run)) return; }
      else await wait(300);
      addMsg(m.shot === 'log' ? logShot(m) : m);
      if (!S.coach && m.from === S.story.villain) {
        S.coach = true; await wait(800); if (!alive(run)) return; await coach();
      }
      if (node.notify && node.notify.after === i) showPNotif(node.notify, run);
      // pauza podle délky zprávy, ať se stihne přečíst
      await wait(m.from === 'me' ? 900 : Math.min(3000, 1200 + (m.text || '').length * 30));
    }
    await gate(run); if (!alive(run)) return;
    if (node.replies) renderChips(node, run);
    else {
      // konec rozhovoru bez odpovědí: dál až na klepnutí (dřív to přeskočilo samo a nešlo dočíst)
      await wait(SPEED < 1 ? (node.hold || 900) : 500); await gate(run);
      if (SPEED >= 1) { await nextChip(run); await gate(run); }
      if (alive(run)) go(node.next);
    }
  }
  function nextChip(run) {
    return new Promise(res => {
      const box = $('#chips'); if (!box || !alive(run)) return res();
      box.innerHTML = `<button class="chip next-chip"><span class="ct">Dál ›</span></button>`;
      scrollMsgs();
      let done = false;
      const fin = () => { if (done || S.paused > 0) return; done = true; sfx('tap'); clearChips(); res(); };
      box.onclick = e => { if (e.target.closest('.chip')) fin(); };
      S.keys = e => { if (e.target.tagName !== 'INPUT' && (e.key === 'Enter' || e.key === ' ' || e.key === '1')) { e.preventDefault(); fin(); } };
    });
  }
  // „screenshoty“ hráčových vlastních zpráv padouchovi z téhle hry (vyděrač ukazuje, co všechno má)
  function logShot(m) {
    // 3 nejdelší (nejosobnější) zprávy, v pořadí, jak je psal
    const rows = (S.log || []).map((x, i) => ({ ...x, i })).filter(x => x.t.length > 6)
      .sort((a, b) => b.t.length - a.t.length).slice(0, 3).sort((a, b) => a.i - b.i).map(x => ['me', x.t]);
    return { ...m, shot: rows.length ? { title: 'Tvoje zprávy · uloženo', ic: 'camera', rows } : undefined };
  }
  async function gate(run) { while (S.paused > 0 && alive(run)) await wait(150); }

  function renderHome(target, node) {
    const st = S.story, c = node && st.contacts[node.with];
    const first = node && node.msgs.length && node.msgs[0].from !== 'me' ? node.msgs.find(m => m.from !== 'me' && m.from !== 'sys') : null;
    const preview = first ? (first.text || (first.item && '🎁 ' + first.item.title) || (first.photo && '📷 Fotka') || '') : '';
    const appBtn = (a, dock) => `
          <button class="h-app ${a.id === target ? 'target' : ''}" data-app="${a.id}">
            <span class="tile t-${a.id} ${String(a.ic).startsWith('app-') ? 'baked' : ''}">${icon(a.ic)}${a.id === target ? '<i class="badge">1</i>' : ''}</span>
            ${dock ? '' : `<span class="h-l">${esc(a.l)}</span>`}
          </button>`;
    const DECO = [{ id: 'mapy', ic: 'pin', l: 'Mapy' }, { id: 'hry', ic: 'controller', l: 'Hry' }, { id: 'hudba', ic: 'headphones', l: 'Hudba' }, { id: 'web', ic: 'globe', l: 'Web' }, { id: 'kontakty', ic: 'people', l: 'Kontakty' }];
    const grid = st.apps.filter(a => a.id !== 'zpravy' && a.id !== 'nastaveni').concat(DECO).slice(0, 8);
    const dock = [{ id: 'telefon', ic: 'call', l: 'Telefon' }, ...st.apps.filter(a => a.id === 'zpravy'), { id: 'foto', ic: 'camera', l: 'Fotoaparát' }, ...st.apps.filter(a => a.id === 'nastaveni')];
    $('#pscreen').innerHTML = `
      <div class="home wall-${st.wall}">
        <div class="h-top">
          <div class="h-date">${esc(S.date || st.homeDate || '')}</div>
          <div class="h-clock">${S.clock}</div>
        </div>
        ${c && first ? `<button class="h-notif" data-app="${target}">
          ${appTile(target, 'hn-tile')}
          <span class="hn-tx"><span class="hn-top"><b>${esc(c.name)}</b><small>teď</small></span><span class="hn-m">${esc(preview)}</span></span>
        </button>` : ''}
        <div class="h-grid">${grid.map(a => appBtn(a)).join('')}</div>
        <div class="h-dots"><i class="on"></i><i></i></div>
        <div class="h-dock">${dock.map(a => appBtn(a, true)).join('')}</div>
      </div>`;
    S.thread = null;
  }
  function waitApp(target, run) {
    return new Promise(res => {
      const h = $('#pscreen');
      const f = e => {
        const n = e.target.closest('.h-notif');
        if (n && alive(run)) { h.removeEventListener('click', f); sfx('tap'); n.classList.add('open'); setTimeout(res, 380); return; }
        const b = e.target.closest('.h-app'); if (!b || !alive(run)) return;
        if (b.dataset.app !== target) {
          // appka, kde už nějaký chat je → otevřít staré zprávy
          if (threadsOf(b.dataset.app).length) { sfx('tap'); openHistory(b.dataset.app); return; }
          b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); sfx('bad'); return;
        }
        h.removeEventListener('click', f); sfx('tap'); b.classList.add('open');
        setTimeout(res, 420);
      };
      h.addEventListener('click', f);
    });
  }

  const tool = (t, l) => `<button class="tool tl-${t}" data-t="${t}"><span class="t-tile">${icon(t, 't-ic')}</span><span class="t-l">${l}</span></button>`;
  function renderChat(node) {
    const st = S.story, c = st.contacts[node.with], thread = node.app + ':' + node.with;
    S.thread = thread; S.app = node.app; S.with = node.with;
    S.threads[thread] = S.threads[thread] || [];
    S.threadStart[thread] = S.threadStart[thread] || ((S.dayLabel ? S.dayLabel.split(' ')[0] : 'dnes') + ' ' + S.clock);
    $('#pscreen').innerHTML = `
      <div class="chat app-${node.app} ${c.group ? 'group' : ''}" id="chat">
        <div class="c-head">
          <button class="c-back" id="cback" aria-label="Všechny chaty">${SVG.back}</button>
          <button class="c-who" id="cwho"><span class="c-av">${icon(c.ic, 'av')}${c.status ? '<i class="on-dot"></i>' : ''}</span><span class="c-nm"><b>${esc(c.name)}</b><small>${esc(c.status || (c.group ? c.members : 'kontakt'))}</small></span></button>
          <span class="c-cd" id="cd"></span>
          <button class="c-info" id="cinfo" aria-label="Profil">${SVG.info}</button>
        </div>
        <div class="c-msgs" id="msgs" role="log" aria-live="polite" aria-label="Zprávy">
          <div class="c-day">${appTile(node.app, 'cd-tile')}<span>${esc(st.appNames[node.app] || appOf(node.app).l)} · ${esc(S.threadStart[thread])}</span></div>
          ${node.app === 'pst' ? `<div class="c-pst">${SVG.timer} Zprávy zmizí po přečtení</div>` : ''}
          ${S.threads[thread].map(id => msgHTML(id)).join('')}
        </div>
        <div class="c-chips" id="chips"></div>
        <form class="c-input" id="cin" autocomplete="off">
          <input id="inp" placeholder="Nebo napiš vlastní…" maxlength="120" disabled aria-label="Napiš zprávu">
          <button id="send" disabled aria-label="Odeslat">${SVG.send}</button>
        </form>
        <div class="c-tools">${tool('save', 'Uložit')}${tool('block', 'Blokovat')}${tool('report', 'Nahlásit')}${tool('tell', 'Říct')}</div>
      </div>`;
    setChatMode(node);
    $('#cback').onclick = () => { sfx('tap'); openHistory(); };
    $('#cwho').onclick = () => openProfile(node.with);
    $('#cinfo').onclick = () => openProfile(node.with);
    $('#cin').onsubmit = e => {
      e.preventDefault();
      const v = $('#inp').value.trim();
      if (!v || !S.free) return;
      $('#inp').value = '';
      S.free(v);
    };
    $$('.tool').forEach(b => b.onclick = () => toolAct(b.dataset.t));
    scrollMsgs();
  }
  function setChatMode(node) { $('#chat')?.classList.toggle('danger', !!node.danger); tension(!!node.danger); }

  function addMsg(m) {
    const id = ++S.seq; S.msgs[id] = m; S.threads[S.thread].push(id); S.msgWith[id] = S.with;
    const bad = m.from === S.story.villain || (S.story.contacts[m.from] || {}).bad;
    if (bad && m.sig) S.today.push(id);
    if (m.from === 'me' && m.text && S.thread && S.thread.endsWith(':' + S.story.villain)) S.log.push({ day: S.dayNo || 1, t: m.text });
    const box = $('#msgs');
    if (box) { box.insertAdjacentHTML('beforeend', msgHTML(id, true)); scrollMsgs(); }
    if (m.from !== 'me' && m.from !== 'sys') { sfx('msg'); buzz(18); }
    return id;
  }
  function msgHTML(id, anim) {
    const m = S.msgs[id], r = S.flagRes[id];
    if (m.from === 'sys') return `<div class="m sys ${anim ? 'in-anim' : ''}">${esc(m.text)}</div>`;
    const me = m.from === 'me';
    const okish = r && (r.k === 'ok' || r.k === 'neutral');
    let b;
    if (m.item) b = `<div class="b item">${icon(m.item.ic, 'it-ic')}<div><b>${esc(m.item.title)}</b><small>${esc(m.item.sub)}</small></div></div>`;
    else if (m.photo) b = `<div class="b photo ph-${m.photo}"><span>${m.photo === 'selfie' ? '🤳' : '🌸'}</span></div>`;
    else if (m.shot) b = `<div class="b att shot"><div class="sh-shot"><div class="ss-h">${icon(m.shot.ic || 'chat')}<b>${esc(m.shot.title)}</b></div>${m.shot.rows.map(([w, t]) => `<div class="ss-m ${w === 'me' ? 'me' : ''}">${esc(t)}</div>`).join('')}</div>${m.text ? `<span>${esc(m.text)}</span>` : ''}</div>`;
    else if (m.attach === 'followers') b = `<div class="b att"><div class="fl-grid">${'<i></i>'.repeat(10)}</div><span>${esc(m.text)}</span></div>`;
    else b = `<div class="b">${esc(m.text)}</div>`;
    if (!me) b = b.replace('<div class="b', `<div data-flag="${id}" class="b`);
    const stamp = r ? `<div class="stamp ${okish ? 'okk' : ''}">${okish ? icon('check') + ' v pohodě' : icon(SIGNALS[r.k].ic) + ' ' + esc(SIGNALS[r.k].l)}</div>` : '';
    const flag = me ? '' : `<button class="flag ${r ? 'done' : ''}" data-flag="${id}" aria-label="Označit zprávu vlajkou">${icon('flag')}</button>`;
    const c = !me && S.story.contacts[m.from];
    const av = me ? '' : `<span class="m-av">${c ? icon(c.ic) : ''}</span>`;
    const grp = !me && c && (S.story.contacts[S.msgWith[id] || S.with] || {}).group;
    const nm = grp ? `<small class="m-nm">${esc(c.name)}</small>` : '';
    return `<div class="m ${me ? 'me' : 'in'} ${r ? (okish ? 'okd' : 'flagged') : ''} ${anim ? 'in-anim' : ''}" data-id="${id}" data-from="${esc(m.from)}">${av}<div class="m-col">${nm}${b}${stamp}</div>${flag}</div>`;
  }
  function refreshMsg(id) { $$(`.m[data-id="${id}"]`).forEach(el => { el.outerHTML = msgHTML(id); }); }
  function scrollMsgs() { const b = $('#msgs'); if (b) requestAnimationFrame(() => { b.scrollTop = b.scrollHeight; }); }

  async function typing(m) {
    const box = $('#msgs'); if (!box) return;
    const el = document.createElement('div');
    el.className = 'm in typing';
    const c = S.story.contacts[m.from] || S.story.contacts[S.with];
    el.innerHTML = `<span class="m-av">${c ? icon(c.ic) : ''}</span><div class="m-col"><div class="b"><i></i><i></i><i></i></div></div>`;
    box.appendChild(el); scrollMsgs();
    await wait(Math.min(2600, 900 + (m.text || '').length * 34));
    el.remove();
  }

  /* ---------- odpovědi ---------- */
  function renderChips(node, run) {
    const box = $('#chips'); if (!box) return;
    const list = node.replies.map((r, i) => [r, i]).filter(([r]) => !S.removed.has(r));
    box.innerHTML = list.map(([r, i], k) => `<button class="chip" data-i="${i}" style="animation-delay:${k * 80}ms"><span class="k">${k + 1}</span><span class="ct">${esc(r.t)}</span></button>`).join('');
    box.onclick = e => { const b = e.target.closest('.chip'); if (b) { b.classList.add('sent'); onReply(node, node.replies[+b.dataset.i], run); } };
    S.keys = e => {
      if (e.target.tagName === 'INPUT' || S.paused > 0) return;
      const b = $$('#chips .chip')[+e.key - 1]; if (b) { e.preventDefault(); b.click(); }
    };
    const free = node.free !== false;
    $('#inp').disabled = !free; $('#send').disabled = !free;
    S.free = free ? (txt => onFree(node, txt, run)) : null;
    scrollMsgs();
  }
  function clearChips() {
    const b = $('#chips'); if (b) { b.innerHTML = ''; b.onclick = null; }
    if (S) S.keys = null;
    S.free = null;
    const i = $('#inp'); if (i) { i.disabled = true; $('#send').disabled = true; }
  }
  async function onReply(node, r, run) {
    if (!alive(run) || S.paused > 0) return;
    sfx('tap');
    if (r.trap) { clearChips(); await trap(r.trap); S.removed.add(r); if (alive(run)) renderChips(node, run); return; }
    if (r.act === 'profile') { S.removed.add(r); renderChips(node, run); openProfile(node.with); return; }
    if (r.act === 'block') { openBlock(); return; }
    clearChips();
    addMsg(r.me || { from: 'me', text: r.t }); sfx('send');
    if (r.set) Object.assign(S, r.set);
    await wait(650);
    if (alive(run)) go(r.next);
  }
  async function onFree(node, txt, run) {
    if (!alive(run)) return;
    const it = intentOf(txt);
    if (it === 'OSOBNI_UDAJ') { clearChips(); await trap('udaj'); if (alive(run)) renderChips(node, run); return; }
    clearChips();
    addMsg({ from: 'me', text: txt }); sfx('send');
    const r = node.replies.find(x => x.i === it && !S.removed.has(x) && !x.trap);
    await wait(550); if (!alive(run)) return;
    if (r) {
      if (r.act === 'profile') { S.removed.add(r); renderChips(node, run); openProfile(node.with); return; }
      if (r.act === 'block') { renderChips(node, run); openBlock(); return; }
      if (r.me && r.me.from === 'sys') addMsg(r.me);
      if (r.set) Object.assign(S, r.set);
      await wait(300); if (alive(run)) go(r.next);
      return;
    }
    if (it === 'DOSPELY') { renderChips(node, run); openTell(); return; }
    const j = S.story.jine[Math.floor(Math.random() * S.story.jine.length)];
    await typing({ text: j }); if (!alive(run)) return;
    addMsg({ from: node.with, text: j, ok: 'Sama o sobě nic. Ale sleduj, kam to vede.' });
    renderChips(node, run);
  }

  /* ---------- PAST ---------- */
  const TRAP_GENERIC = { t: 'Tohle jsou tvoje osobní údaje.', s: 'Tady se nic neodeslalo. Cizím je nikdy nepiš.' };
  function trap(key) {
    const t = S.story.traps[key] || TRAP_GENERIC;
    S.traps.push(key); S.paused++;
    sfx('trap'); buzz([70, 50, 70]);
    return new Promise(res => {
      const host = $('#player'); $('#phone').classList.add('frozen');
      const w = document.createElement('div'); w.className = 'trap';
      w.innerHTML = `<h2>STOP.</h2><p>${esc(t.t)}</p><small>${esc(t.s)}</small><button class="btn mint">Rozumím</button>`;
      host.appendChild(w);
      w.querySelector('button').onclick = () => { w.remove(); $('#phone').classList.remove('frozen'); S.paused = Math.max(0, S.paused - 1); sfx('tap'); res(); };
    });
  }

  /* ---------- SHEETY / POPUPY ---------- */
  function sheet(html, { host, cls = '', onClose } = {}) {
    host = host || (S.phoneOn ? $('#player') : $('#glayer'));
    S.paused++;
    const w = document.createElement('div'); w.className = 'sh-wrap ' + cls;
    w.innerHTML = `<div class="sh-bg"></div><div class="sheet" role="dialog"><div class="grab"></div><button class="sh-x" aria-label="Zavřít">${SVG.x}</button>${html}</div>`;
    host.appendChild(w);
    let closed = false;
    const close = () => {
      if (closed) return; closed = true;
      w.style.pointerEvents = 'none';
      w.classList.add('out'); S.paused = Math.max(0, S.paused - 1);
      setTimeout(() => w.remove(), 280); onClose && onClose();
    };
    w.querySelector('.sh-bg').onclick = close;
    w.querySelector('.sh-x').onclick = () => { sfx('tap'); close(); };
    return { el: w.querySelector('.sheet'), close };
  }
  function closeAllSheets() {
    $$('.sh-wrap, .pop-wrap, .trap, .coach').forEach(e => e.remove());
    if (S) S.paused = 0;
    $('#phone')?.classList.remove('frozen');
    $('#chat')?.classList.remove('coaching');
  }
  function pop(ic, title, text, count) {
    return new Promise(res => {
      const host = S.phoneOn ? $('#player') : $('#glayer'); S.paused++;
      const w = document.createElement('div'); w.className = 'pop-wrap';
      w.innerHTML = `<div class="pop">${icon(ic, 'pop-ic')}<h3>${esc(title)}</h3><p>${esc(text)}</p>
        ${count ? `<div class="pop-c">${icon('flag')} ${S.found.size} / ${S.story.signals.length}</div>` : ''}
        <button class="btn">Dál</button></div>`;
      host.appendChild(w);
      let done = false;
      const close = () => { if (done) return; done = true; w.classList.add('out'); setTimeout(() => w.remove(), 240); S.paused = Math.max(0, S.paused - 1); res(); };
      w.querySelector('.btn').onclick = close;
      w.onclick = e => { if (e.target === w) close(); };
    });
  }
  function toast(html) {
    const host = S.phoneOn ? $('#player') : $('#glayer');
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html;
    host.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2300); setTimeout(() => t.remove(), 2700);
  }
  function updateCount(bump) {
    const el = $('#fc'); if (!el) return;
    $('b', el).textContent = S.found.size;
    if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }

  /* ---------- VLAJKA ---------- */
  function openFlag(id) {
    const m = S.msgs[id]; if (!m || S.paused > 0 && !$('.peek-sheet')) return;
    const prev = S.flagRes[id];
    if (prev) {
      const isSig = prev.k in SIGNALS;
      return pop(isSig ? SIGNALS[prev.k].ic : 'check', isSig ? SIGNALS[prev.k].l : 'V pohodě', prev.why);
    }
    const sigs = S.story.signals; let tries = 0;
    sfx('tap');
    const c = S.story.contacts[m.from];
    const qt = m.text || (m.item && m.item.title) || (m.photo && 'Fotka') || '';
    const sh = sheet(`
      <div class="fs-q">${c ? icon(c.ic, 'av') : ''}<div><small>${esc(c ? c.name : '')}</small><span>${esc(qt)}</span></div></div>
      <h3>Co to je?</h3>
      <p class="sh-hint" id="shh"></p>
      <div class="sig-grid">
        ${sigs.map(k => `<button class="sig" data-s="${k}">${icon(SIGNALS[k].ic, 'sig-ic')}<span>${esc(SIGNALS[k].l)}</span></button>`).join('')}
        <button class="sig ok" data-s="ok">${icon('check', 'sig-ic')}<span>V pohodě</span></button>
      </div>`, { cls: 'flag-sheet' });
    sh.el.onclick = e => {
      const b = e.target.closest('.sig'); if (!b) return;
      const k = b.dataset.s, acc = m.sig || [];
      if (k === 'ok') {
        if (!acc.length) finish('ok', m.ok || 'Tahle zpráva je v pohodě.', 'good');
        else wrongPick(b, 'Pozor! Tohle je varovný signál.');
      } else if (acc.includes(k)) finish(k, m.why || SIGNALS[k].why, 'good');
      else if (acc.length) wrongPick(b, 'Je to signál. Ale jiný.');
      else finish('neutral', m.ok || (m.from === S.story.villain ? 'Sama o sobě v pohodě. Ale sleduj, kam to vede.' : 'Ne každá zpráva je nebezpečná.'), 'neutral');
    };
    function wrongPick(b, txt) {
      tries++; S.wrong++; sfx('bad');
      b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake', 'dim');
      $('#shh', sh.el).textContent = txt;
      if (tries >= 2 && (m.sig || []).length) sh.el.querySelector(`[data-s="${m.sig[0]}"]`)?.classList.add('hint');
    }
    function finish(k, why, kind) {
      S.flagRes[id] = { k, why };
      if (k in SIGNALS) { const isNew = !S.found.has(k); S.found.add(k); updateCount(isNew); }
      else if (kind === 'neutral') S.falseFlags++;
      sh.close(); refreshMsg(id);
      if (kind === 'good') { sfx('good'); pop(k in SIGNALS ? SIGNALS[k].ic : 'check', 'Správně!', why, k in SIGNALS); }
      else { sfx('tap'); pop('eye', m.from === S.story.villain ? 'Zatím nic.' : 'V pohodě', why); }
    }
  }

  /* ---------- COACH (první otevření) ---------- */
  function coach() {
    return new Promise(res => {
      S.paused++;
      const w = document.createElement('div'); w.className = 'coach';
      w.innerHTML = `<div class="coach-c">
        <div class="co-row">${icon('flag', 'co-ic')}<span>Podezřelá zpráva?<b>Klepni na ni.</b></span></div>
        <div class="co-row">${icon('tell', 'co-ic')}<span>Tahle 4 tlačítka dole<b>tě vždycky zachrání.</b></span></div>
        <button class="btn">Jasně</button></div>`;
      $('#player').appendChild(w); $('#chat')?.classList.add('coaching');
      // karta nesmí zakrýt zvýrazněnou zprávu: pod ni, a když se nevejde, nad ni
      const c = w.querySelector('.coach-c'), msg = [...$$('#chat .m.in')].pop(), tools = $('#chat .c-tools');
      if (msg) {
        const P = w.getBoundingClientRect(), M = msg.getBoundingClientRect(), H = c.offsetHeight;
        const floor = (tools ? tools.getBoundingClientRect().top : P.bottom) - 10;
        let top = M.bottom + 12;
        if (top + H > floor) top = M.top - H - 12;
        top = Math.max(P.top + 8, Math.min(top, floor - H));
        Object.assign(c.style, { position: 'absolute', left: '14px', right: '14px', width: 'auto', top: (top - P.top) + 'px' });
      }
      w.querySelector('.btn').onclick = () => { w.remove(); $('#chat')?.classList.remove('coaching'); S.paused = Math.max(0, S.paused - 1); sfx('tap'); res(); };
    });
  }

  /* ---------- NOTIFIKACE OD KAMARÁDA ---------- */
  function showPNotif(nf) {
    const c = S.story.contacts[nf.from];
    const el = document.createElement('button'); el.className = 'pnotif';
    el.innerHTML = `${appTile(nf.app || 'zpravy', 'pn-tile')}<span class="pn-tx"><span class="pn-top"><b>${esc(c.name)}</b><small>teď</small></span><span class="pn-m">${esc(nf.text)}</span></span>`;
    $('#player').appendChild(el); sfx('notif'); buzz([30, 60, 30]);
    el.onclick = () => { el.remove(); openPeek(nf); };
  }
  function openPeek(nf) {
    const c = S.story.contacts[nf.from];
    if (!nf._ids) nf._ids = nf.msgs.map(m => { const id = ++S.seq; S.msgs[id] = m; return id; });
    const sh = sheet(`
      <div class="peek-h">${icon(c.ic, 'av')}<b>${esc(c.name)}</b></div>
      <div class="c-msgs peek">${nf._ids.map(id => msgHTML(id)).join('')}</div>
      <div class="c-chips">${(nf.replies || []).map((r, i) => `<button class="chip" data-i="${i}">${esc(r.t)}</button>`).join('')}<button class="chip ghost" data-close="1">Zavřít</button></div>`,
      { cls: 'peek-sheet' });
    sh.el.onclick = e => {
      const f = e.target.closest('[data-flag]'); if (f) return openFlag(+f.dataset.flag);
      const ch = e.target.closest('.chip'); if (!ch) return;
      if (ch.dataset.close) return sh.close();
      const r = nf.replies[+ch.dataset.i]; sh.close(); sfx('good');
      setTimeout(() => go(r.next), 250);
    };
  }

  /* ---------- STARÉ CHATY (šipka zpět v chatu, appky na ploše) ---------- */
  const threadsOf = app => Object.keys(S.threads).filter(t => S.threads[t].length && (!app || t.split(':')[0] === app));
  function openHistory(app) {
    const st = S.story;
    const list = threadsOf(app).sort((a, b) => S.threads[b].at(-1) - S.threads[a].at(-1));
    const prev = m => m.text || (m.item && '🎁 ' + m.item.title) || (m.photo && '📷 Fotka') || (m.shot && '📸 Screenshot') || '';
    const listHTML = () => `<h3>${esc(app ? (st.appNames[app] || appOf(app).l) : 'Chaty')}</h3>
      <div class="hist-list">${list.map(t => {
        const [ap, w] = t.split(':'), c = st.contacts[w] || { name: w, ic: 'chat' }, last = S.msgs[S.threads[t].at(-1)];
        return `<button class="hist-row ${t === S.thread ? 'now' : ''}" data-t="${esc(t)}">
          <span class="hr-av">${icon(c.ic, 'av')}${appTile(ap, 'hr-app')}</span>
          <span class="hr-tx"><b>${esc(c.name)}</b><small>${esc((last.from === 'me' ? 'Ty: ' : '') + prev(last))}</small></span>
        </button>`;
      }).join('') || '<p class="sh-hint">Zatím tu nic není.</p>'}</div>`;
    // přepíná se jen obsah .hist-body; hlavička sheetu (křížek) zůstává
    const sh = sheet(`<div class="hist-body">${listHTML()}</div>`, { cls: 'peek-sheet hist-sheet' });
    const body = sh.el.querySelector('.hist-body');
    body.onclick = e => {
      const f = e.target.closest('[data-flag]'); if (f) return openFlag(+f.dataset.flag);
      if (e.target.closest('.hist-back')) { sfx('tap'); body.innerHTML = listHTML(); sh.el.scrollTop = 0; return; }
      const r = e.target.closest('.hist-row'); if (!r) return;
      const t = r.dataset.t, [ap, w] = t.split(':'), c = st.contacts[w] || { name: w, ic: 'chat' };
      sfx('tap');
      body.innerHTML = `
        <div class="peek-h"><button class="hist-back" aria-label="Zpět na chaty">${SVG.back}</button>${icon(c.ic, 'av')}<b>${esc(c.name)}</b><small>${esc(st.appNames[ap] || appOf(ap).l)}</small></div>
        <div class="c-msgs peek hist-msgs app-${ap}">${S.threads[t].map(id => msgHTML(id)).join('')}</div>`;
      sh.el.scrollTop = sh.el.scrollHeight;
    };
  }

  /* ---------- PROFIL / OVĚŘENÍ ---------- */
  function openProfile(who) {
    const p = S.story.profiles[who], c = S.story.contacts[who];
    if (!p) return;
    sfx('tap');
    const sh = sheet(`
      <div class="prof"><div class="prof-cover app-${S.app || ''}"></div>${icon(c.ic, 'prof-av')}<h3>${esc(c.name)}</h3><p class="prof-bio">${esc(p.bio)}</p>
        <div class="prof-stats">${p.stats.map(([a, b]) => `<div><b>${esc(a)}</b><small>${esc(b)}</small></div>`).join('')}</div>
        ${p.check ? (S.verified
          ? `<div class="prof-res on"><b>${esc(p.check.res)}</b><span>${esc(p.check.sub)}</span></div>`
          : `<button class="btn wide" id="pchk">${icon(p.check.ic)} ${esc(p.check.btn)}</button><div class="prof-res" id="pres"></div>`) : ''}
      </div>`, { cls: 'prof-sheet' });
    const b = $('#pchk', sh.el);
    if (b) b.onclick = async () => {
      b.disabled = true; b.innerHTML = '<span class="scan"></span> Hledám…'; sfx('whoosh');
      await wait(1500);
      b.remove();
      const r = $('#pres', sh.el);
      r.innerHTML = `<b>${esc(p.check.res)}</b><span>${esc(p.check.sub)}</span>`; r.classList.add('on');
      r.insertAdjacentHTML('afterend', '<button class="btn wide ghost prof-back">Zpět do chatu</button>');
      $('.prof-back', sh.el).onclick = () => { sfx('tap'); sh.close(); };
      S.verified = true;
      const k = p.check.sig;
      if (k) { const isNew = !S.found.has(k); S.found.add(k); updateCount(isNew); }
      sfx('good');
    };
  }

  /* ---------- NÁSTROJE: ULOŽ · BLOKUJ · NAHLAS · ŘEKNI ---------- */
  function toolAct(t) {
    if (!S.phoneOn || S.paused > 0) return;
    sfx('tap');
    if (t === 'save') {
      S.evidence++; sfx('shutter');
      const f = document.createElement('div'); f.className = 'flash'; $('#phone').appendChild(f); setTimeout(() => f.remove(), 520);
      toast(icon('save') + ' ' + esc(S.story.save));
      return;
    }
    if ((t === 'report' || t === 'block') && S.with !== S.story.villain && !(S.story.contacts[S.with] || {}).bad) {
      const c = S.story.contacts[S.with];
      return toast(icon('check') + ' ' + esc(c.safe || (c.name + ' je v pohodě. Tady není co řešit.')));
    }
    if (t === 'report') return openReport();
    if (t === 'block') return openBlock();
    if (t === 'tell') return openTell();
  }
  function openReport() {
    const sh = sheet(`<h3>Nahlásit</h3><p class="sh-sub">Co se děje?</p>
      <div class="rep-grid">${S.story.report.map((r, i) => `<button class="rep" data-i="${i}">${esc(r)}</button>`).join('')}</div>`);
    sh.el.onclick = e => {
      if (!e.target.closest('.rep')) return;
      S.reported = true; sh.close(); sfx('good');
      toast(icon('check') + ' Nahlášeno. Díky.');
    };
  }
  function openBlock() {
    if (!S.with) return;
    const c = S.story.contacts[S.with];
    const sh = sheet(`<h3>Zablokovat?</h3><p class="sh-sub">${icon(c.ic, 'av-s')} ${esc(c.name)}</p>
      ${S.evidence ? '' : `<div class="tip">${icon('save')}<span>Tip: nejdřív ulož důkaz.</span></div>`}
      <div class="sh-actions">
        ${S.evidence ? '' : `<button class="btn mint wide" data-a="sb">${icon('save')} Uložit a zablokovat</button>`}
        <button class="btn ${S.evidence ? 'mint' : 'ghost'} wide" data-a="b">${icon('block')} Zablokovat</button>
        <button class="btn ghost wide" data-a="x">Zpět</button>
      </div>`);
    sh.el.onclick = e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = b.dataset.a; sh.close();
      if (a === 'x') return;
      if (a === 'sb') { S.evidence++; sfx('shutter'); }
      doBlock();
    };
  }
  async function doBlock() {
    const run = S.run = ++RUNSEQ;
    S.blocked = true; clearChips();
    addMsg({ from: 'sys', text: '⛔ ' + S.story.contacts[S.with].name + ' je zablokovaný' }); sfx('bad');
    await wait(1600); if (!alive(run)) return;
    go((S.node && S.node.blockNext) || S.story.block.next);
  }
  function openTell() {
    const sh = sheet(`<h3>Komu to řekneš?</h3>
      <div class="tell-grid">${S.story.tell.map((o, i) => `<button class="tell-o" data-i="${i}">${icon(o.ic, 't-ic')}<span>${esc(o.l)}</span></button>`).join('')}</div>
      <p class="sh-foot">Říct to není prásknutí.</p>`);
    sh.el.onclick = e => {
      const b = e.target.closest('.tell-o'); if (!b) return;
      const i = +b.dataset.i, o = S.story.tell[i], st = S.story;
      S.told = true; sh.close(); sfx('good');
      // první dny: dospělý pomůže a poradí, ale příběh jde dál (Kuba/Nela zatím „nic neudělali“)
      const early = st.tellFrom && (S.dayNo || 1) < st.tellFrom && st.tellEarly;
      const next = (S.node && S.node.tellNext) || (early ? st.tellEarly[i] : o.next);
      setTimeout(() => go(next), 320);
    };
  }

  /* ---------- ODPOČET ---------- */
  function startCountdown(sec) {
    if (!S.cdEnd && sec) S.cdEnd = Date.now() + sec * 1000;
    if (!S.cdEnd || S.cdTimer) return;
    tickCd(); S.cdTimer = setInterval(tickCd, 1000);
  }
  function tickCd() {
    const el = $('#cd'); if (!el || !S.cdEnd) return;
    const r = Math.max(0, Math.round((S.cdEnd - Date.now()) / 1000));
    el.textContent = `⏳ ${String(Math.floor(r / 60)).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`;
    el.classList.add('on');
  }
  function stopCountdown() { if (S) { clearInterval(S.cdTimer); S.cdTimer = null; } }

  /* ---------- KONEC HRY ---------- */
  function confirmExit() {
    const sh = sheet(`<h3>Ukončit?</h3><div class="sh-actions"><button class="btn wide" data-a="y">Ukončit</button><button class="btn ghost wide" data-a="n">Hrát dál</button></div>`, { host: $('#glayer') });
    sh.el.onclick = e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      sh.close();
      if (b.dataset.a === 'y') { stop(); location.hash = '#/'; }
    };
  }

  return { start, stop, get state() { return S; } };
})();
