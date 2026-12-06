/* =========================================================
   DRUHÁ STRANA · mapa příběhu  #/graf/junior  #/graf/senior
   Celý příběh je orientovaný graf (uzly = scény, hrany = volby).
   Tady ho vykreslíme: sloupce = vzdálenost od začátku (BFS),
   barvy = typ scény a konce, zeleně bezpečné volby.
   Když hráč právě dohrál, jeho cesta svítí (jen v tomto prohlížeči,
   sessionStorage, nic se neodesílá).
   ========================================================= */
ICONS.map = '🗺️'; ICON_FAIL.add('map');   // bez 3D verze
const Graph = (() => {
  const W = 120, H = 34, GX = 46, GY = 12, PAD = 28;
  const COL = { mint: 'var(--mi)', yellow: 'var(--ye)', orange: 'var(--or)', coral: 'var(--co)' };

  /* ---- hrany: stejná pravidla jako app/tools/check-story.mjs ---- */
  function targets(n) {
    if (typeof n !== 'function') return n ? [n] : [];
    const out = new Set();
    for (const v of [true, false, 0, 5]) { try { out.add(n(new Proxy({}, { get: () => v }))); } catch (e) {} }
    return [...out].filter(Boolean);
  }
  function build(st) {
    const nodes = st.nodes, ends = st.endings, E = [];
    const add = (a, b, kind) => targets(b).forEach(t => (nodes[t] || ends[t]) && E.push({ a, b: t, kind }));
    for (const [id, n] of Object.entries(nodes)) {
      if (n.next) add(id, n.next, 'next');
      if (n.choice) { add(id, n.choice.left.next, n.choice.left.safe ? 'safe' : 'pick'); add(id, n.choice.right.next, n.choice.right.safe ? 'safe' : 'pick'); }
      (n.replies || []).forEach(r => r.next && add(id, r.next, r.i === 'DOSPELY' ? 'safe' : 'reply'));
      ((n.notify && n.notify.replies) || []).forEach(r => r.next && add(id, r.next, 'reply'));
      if (n.tellNext) add(id, n.tellNext, 'safe');
      if (n.blockNext) add(id, n.blockNext, 'safe');
    }
    // „Říct to“ a „Blokovat“ jdou z kteréhokoli chatu: jeden společný vstup
    const glob = [...(st.tell || []).map(t => t.next), ...(st.tellEarly || []), st.block && st.block.next].filter(Boolean);
    return { E, glob: [...new Set(glob.flatMap(targets))] };
  }

  /* ---- rozložení: řádek = den příběhu, sloupec = krok uvnitř dne (BFS) ---- */
  function layout(st, E, glob) {
    const out = {}; E.forEach(e => (out[e.a] = out[e.a] || []).push(e.b));
    const band = {}, x = {}, order = [];
    const bfs = (starts, b0) => {
      const q = starts.filter(s => band[s] == null).map(s => (band[s] = b0, x[s] = 0, s));
      while (q.length) {
        const a = q.shift(); order.push(a);
        (out[a] || []).forEach(b => {
          if (band[b] != null || st.endings[b]) return;
          const nb = st.nodes[b];
          if (nb.type === 'day' && band[a] !== 'g') { band[b] = 'd' + (nb.n || 1); x[b] = 0; }   // nový den = nový řádek
          else { band[b] = band[a]; x[b] = x[a] + 1; }
          q.push(b);
        });
      }
    };
    const startBand = st.nodes[st.start].type === 'day' ? 'd' + (st.nodes[st.start].n || 1) : 'd1';
    bfs([st.start], startBand);
    bfs(glob, 'g');
    Object.keys(st.nodes).forEach(id => band[id] == null && bfs([id], 'g'));
    // pořadí řádků: dny vzestupně, pak pruh „Říct to“
    const bands = [...new Set(Object.values(band))].sort((a, b) => (a === 'g') - (b === 'g') || parseInt(a.slice(1)) - parseInt(b.slice(1)));
    const pos = {}, labels = [];
    let y = PAD, maxX = 0;
    bands.forEach(bn => {
      const ids = order.filter(id => band[id] === bn), stack = {};
      let rows = 1;
      ids.forEach(id => { const k = x[id]; stack[k] = (stack[k] || 0) + 1; rows = Math.max(rows, stack[k]); });
      const seen = {};
      labels.push({ y, t: bn === 'g' ? 'Říct to / blokovat: jde z každého chatu' : 'Den ' + bn.slice(1) });
      ids.forEach(id => { const k = x[id], r = seen[k] = (seen[k] || 0) + 1; pos[id] = { x: PAD + k * (W + GX), y: y + 22 + (r - 1) * (H + GY) }; maxX = Math.max(maxX, k); });
      y += 22 + rows * (H + GY) + 26;
    });
    const laneY = labels.length ? labels[labels.length - 1].y + 22 : y;
    return { pos, labels, laneY, w: PAD * 2 + (maxX + 1) * (W + GX) + 30, h: y, out };
  }

  const label = (st, n) => n.type === 'day' ? (n.day || 'Den') : n.type === 'film' ? '▶ ' + ((n.lines && n.lines[0] && n.lines[0].t) || 'film')
    : '💬 ' + ((st.contacts[n.with] && st.contacts[n.with].name) || n.app || 'chat');
  const preview = (st, id) => {
    const n = st.nodes[id], e = st.endings[id];
    if (e) return `<b>${esc(e.title)}</b><p>${esc(e.line)}</p><small>${esc(e.sub || '')}</small>`;
    const kind = { day: 'Den', film: 'Film', phone: 'Telefon' }[n.type];
    const body = n.type === 'phone' ? (n.msgs || []).slice(0, 3).map(m => `<p><i>${esc(m.from === 'me' ? 'ty' : (st.contacts[m.from] && st.contacts[m.from].name) || m.from)}:</i> ${esc(m.text || (m.item && m.item.title) || '')}</p>`).join('')
      : n.type === 'film' ? (n.lines || []).map(l => `<p>${l.who ? `<i>${esc(l.who)}:</i> ` : ''}${esc(l.t)}</p>`).join('')
      : `<p>${esc(n.date || '')} · ${esc(n.line || '')}</p>`;
    const sig = (n.msgs || []).flatMap(m => m.sig || []);
    return `<small>${kind}${n.video ? ' · video ' + esc(n.video) : ''}${n.danger ? ' · nebezpečí' : ''}</small><code>${esc(id)}</code>${body}${sig.length ? `<p class="gr-sig">🚩 ${[...new Set(sig)].map(s => esc(SIGNALS[s].l)).join(', ')}</p>` : ''}`;
  };

  function render(id) {
    const st = STORIES[id] || STORIES.junior;
    const { E, glob } = build(st);
    const { pos, labels, laneY, w, h, out } = layout(st, E, glob);
    let trail = [];
    try { trail = JSON.parse(sessionStorage.getItem('ds_trail_' + st.id) || '[]'); } catch (e) {}
    const seen = new Set(trail), walked = new Set(trail.slice(1).map((b, i) => trail[i] + '>' + b));
    const nodesN = Object.keys(st.nodes).length, films = Object.values(st.nodes).filter(n => n.type === 'film').length;

    // hrany do konců nekreslíme přes celou mapu: barevný štítek K1–K5 hned u scény
    const toEnd = {}; E.filter(e => st.endings[e.b]).forEach(e => (toEnd[e.a] = toEnd[e.a] || new Set()).add(e.b));
    const pills = nid => [...(toEnd[nid] || [])].sort().map((k, i) => { const p = pos[nid], c = COL[st.endings[k].color];
      return `<g class="gk" transform="translate(${p.x + W + 5},${p.y + 1 + i * 12})"><path class="ge ${walked.has(nid + '>' + k) ? 'walk' : ''}" d="M-5,${H / 2 - 1 - i * 12} L0,5"/><rect width="26" height="11" rx="5.5" style="fill:${c}"/><text x="13" y="8.5">${k}</text></g>`; }).join('');
    const edge = e => {
      const a = pos[e.a], b = pos[e.b]; if (!a || !b) return '';
      const x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2, back = x2 <= x1;
      const d = back ? `M${x1},${y1} C${x1 + 70},${y1} ${x2 - 70},${y2} ${x2},${y2}` : `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;
      const x = (a.y > laneY - 30) !== (b.y > laneY - 30);   // mezi příběhem a pruhem „Říct to“: jen tečkovaně
      return `<path class="ge ${e.kind} ${x ? 'x' : ''} ${walked.has(e.a + '>' + e.b) ? 'walk' : ''}" d="${d}"/>`;
    };
    const node = nid => {
      const p = pos[nid]; if (!p) return '';
      const n = st.nodes[nid], e = st.endings[nid];
      const cls = e ? 'g-end' : 'g-' + n.type + (n.danger ? ' g-danger' : '') + (nid === st.start ? ' g-start' : '');
      const t = e ? e.title : label(st, n);
      return `<g class="gn ${cls} ${seen.has(nid) ? 'seen' : ''}" data-id="${esc(nid)}" transform="translate(${p.x},${p.y})" tabindex="0" role="button" aria-label="${esc(nid + ': ' + t)}">
        <rect width="${W}" height="${H}" rx="10" ${e ? `style="stroke:${COL[e.color]};fill:color-mix(in srgb, ${COL[e.color]} 22%, transparent)"` : ''}/>
        <text x="10" y="21">${esc(t.length > 16 ? t.slice(0, 15) + '…' : t)}</text></g>`;
    };

    document.getElementById('app').innerHTML = `
      <div class="gr">
        <header class="gr-top">
          <a href="#/" class="t-logo">DRUHÁ <span>STRANA</span></a>
          <div class="seg">${Object.values(STORIES).map(s => `<a class="${s.id === st.id ? 'on' : ''}" href="#/graf/${s.id}">${esc(s.label)}</a>`).join('')}</div>
          <p class="gr-stats"><b>${nodesN}</b> scén · <b>${E.length}</b> voleb · <b>${films}</b> filmů ·
            konce: ${Object.entries(st.endings).map(([k, x]) => `<span style="color:${COL[x.color]}">${k} ${esc(x.title)}</span>`).join(' · ')}</p>
          <button class="btn ghost gr-fit" id="grfit">Celá mapa</button>
        </header>
        <div class="gr-legend">${[['day', 'den'], ['film', '▶ film'], ['phone', '💬 chat'], ['danger', 'nebezpečí'], ['safe', 'bezpečná volba']].concat(trail.length ? [['walk', 'tvoje cesta']] : [])
          .map(([c, t]) => `<span><i class="lg ${c}"></i>${t}</span>`).join('')}</div>
        <div class="gr-scroll" id="grs">
          <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Mapa příběhu ${esc(st.label)}">
            ${labels.map(l => `<line class="gr-band" x1="0" x2="${w}" y1="${l.y - 6}" y2="${l.y - 6}"/><text class="gr-lane" x="${PAD}" y="${l.y + 10}">${esc(l.t)}</text>`).join('')}
            ${E.filter(e => !st.endings[e.b]).map(edge).join('')}
            ${Object.keys(pos).map(node).join('')}
            ${Object.keys(toEnd).map(pills).join('')}
          </svg>
        </div>
        <aside class="gr-info" id="gri"><small>Klepni na scénu.</small><p>Každý obdélník je jedna scéna, každá čára jedna volba. Na každé cestě šlo odejít.</p></aside>
      </div>`;

    const info = $('#gri');
    const pick = g => { $$('.gn.on').forEach(x => x.classList.remove('on')); g.classList.add('on'); info.innerHTML = preview(st, g.dataset.id); };
    $('#grs svg').addEventListener('click', e => { const g = e.target.closest('.gn'); if (g) pick(g); });
    $('#grs svg').addEventListener('keydown', e => { const g = e.target.closest('.gn'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g); } });
    // celá mapa najednou (zmenšená) ↔ detail se jmény scén
    const svg = $('#grs svg'), fit = $('#grfit');
    const setFit = on => { svg.classList.toggle('fit', on); fit.textContent = on ? 'Přiblížit' : 'Celá mapa'; };
    fit.onclick = () => setFit(!svg.classList.contains('fit'));
    $('#grs').addEventListener('click', e => {
      const g = e.target.closest('.gn'); if (!g || !svg.classList.contains('fit')) return;
      setFit(false); const p = pos[g.dataset.id], sc = $('#grs');
      sc.scrollLeft = Math.max(0, p.x - sc.clientWidth / 2); sc.scrollTop = Math.max(0, p.y - sc.clientHeight / 2);
    });
    // posunout na konec hráčovy cesty, jinak na začátek
    const last = trail.length && pos[trail[trail.length - 1]];
    if (last) requestAnimationFrame(() => { $('#grs').scrollLeft = Math.max(0, last.x - innerWidth / 2); });
  }
  return { render };
})();
