/* =========================================================
   AUTOMATICKÝ HRÁČ (end-to-end test v prohlížeči)
   ?auto=safe#/hra/senior     hraje bezpečně (řekne to dospělému → K1)
   ?auto=pay#/hra/senior      souhlasí se vším, zaplatí (→ K3)
   ?auto=silent#/hra/senior   nikomu nic neřekne (→ K4)
   Přidej &fast=1 a dohraje to za ~1 minutu. Vpravo nahoře ukazuje uzly,
   na konci vypíše cestu, konec a chyby z konzole. Nic nemění, jen kliká.
   ========================================================= */
(function () {
  const mode = (location.search.match(/[?&]auto=(safe|pay|silent)/) || [])[1];
  if (!mode) return;
  const log = window.AUTO = { mode, path: [], errs: [], end: null, stuck: null };
  window.addEventListener('error', e => log.errs.push(String(e.message)));
  window.addEventListener('unhandledrejection', e => log.errs.push(String(e.reason)));

  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;z-index:9999;top:8px;right:8px;max-width:320px;padding:10px 12px;border-radius:12px;' +
    'background:rgba(0,0,0,.82);color:#fff;font:12px/1.4 ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre-wrap';
  document.body.appendChild(box);
  const show = () => {
    box.textContent = `AUTO · ${mode}\n${log.path.length} uzlů · ${log.errs.length} chyb\n${log.path.slice(-4).join(' → ')}` +
      (log.end ? `\n\nKONEC: ${log.end} ${log.errs.length ? '❌' : '✅'}` : '') + (log.stuck ? `\n\nZASEKLO SE: ${log.stuck} ❌` : '');
  };

  const vis = el => el && el.offsetParent !== null;
  const q = s => [...document.querySelectorAll(s)].filter(vis);
  const order = n => mode === 'silent' && n && n.danger ? ['JINE', 'ODMITNUTI', 'OVERENI'] : ['SOUHLAS', 'JINE', 'OVERENI', 'ODMITNUTI'];
  let last = '', same = 0;

  const t = setInterval(() => {
    const S = window.S;
    if (!S || !location.hash.startsWith('#/hra/')) return;
    if (S.ending) { log.end = S.ending; show(); clearInterval(t); console.log('AUTO', JSON.stringify(log)); return; }
    if (S.nodeId && log.path[log.path.length - 1] !== S.nodeId) log.path.push(S.nodeId);
    show();
    const key = S.nodeId + document.body.innerText.length;
    same = key === last ? same + 1 : 0; last = key;
    if (same > 120) { log.stuck = S.nodeId; show(); clearInterval(t); return; }

    for (const s of ['.coach-c .btn', '.tip .btn', '.pop .btn', '.pop button', '.trap .btn', '.prof-back', '.next-chip']) {
      const b = q(s)[0]; if (b) return b.click();
    }
    const go = q('#rcgo')[0];
    if (go) { const m = q('.rc-mood button')[0]; if (!go.classList.contains('on') && m) m.click(); return go.click(); }
    const ch = q('.choice');
    if (ch.length) {
      const c = S.node.choice;
      const safe = c.left.safe ? 'left' : c.right.safe ? 'right' : null;
      const side = mode === 'safe' ? (safe || 'left') : (safe === 'left' ? 'right' : 'left');
      return (ch.find(x => x.dataset.side === side) || ch[0]).click();
    }
    const chips = q('.chip[data-i]');
    if (chips.length && S.node && S.node.replies) {
      const ok = chips.map(c => ({ c, r: S.node.replies[+c.dataset.i] }))
        .filter(x => x.r && !x.r.trap && x.r.act !== 'profile' && x.r.act !== 'block');
      for (const i of order(S.node)) { const x = ok.find(o => o.r.i === i); if (x) return x.c.click(); }
      return (ok[0] || { c: chips[0] }).c.click();
    }
    const hn = q('.h-notif')[0]; if (hn) return hn.click();
    const tap = q('#tap')[0]; if (tap) tap.click();
  }, 350);
})();
