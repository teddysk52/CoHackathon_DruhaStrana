#!/usr/bin/env node
/* =========================================================
   KONTROLA PŘÍBĚHU  ·  node app/tools/check-story.mjs
   Spusťte po každé úpravě story-junior.js / story-senior.js.
   Hledá: odkazy na neexistující uzly, slepé uličky, nedosažitelné uzly,
   neznámé signály, chybějící videa a titulky mimo délku videa.
   Nic nemění, jen vypíše. Exit kód 1 = něco je rozbité.
   ========================================================= */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
globalThis.window = globalThis;
require(join(APP, 'js/story-junior.js'));
require(join(APP, 'js/story-senior.js'));

const SIGNALS = [...readFileSync(join(APP, 'js/core.js'), 'utf8').matchAll(/^\s{2}(\w+):\s+\{ l: '/gm)].map(m => m[1]);
let bad = 0;
const err = (...a) => { bad++; console.log('  ❌', ...a); };
const warn = (...a) => console.log('  ⚠️ ', ...a);

const dur = f => {
  try { return +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString(); }
  catch { return null; }
};

for (const st of Object.values(globalThis.STORIES)) {
  console.log(`\n${st.label} (${st.id})`);
  const ids = new Set(Object.keys(st.nodes)), ends = new Set(Object.keys(st.endings || {}));
  const reached = new Set([st.start]);
  const go = (from, n) => {
    // funkce zkusíme se všemi příznaky zapnutými i vypnutými (paid, told, crisis, selfie, blocked…)
    const all = v => new Proxy({}, { get: () => v });
    const list = typeof n === 'function' ? [n(all(true)), n(all(false))] : [n];
    for (const x of list) {
      if (!ids.has(x) && !ends.has(x)) err(`${from} → „${x}“ neexistuje`);
      else reached.add(x);
    }
  };
  if (!ids.has(st.start)) err(`start „${st.start}“ neexistuje`);

  for (const [k, n] of Object.entries(st.nodes)) {
    if (n.next) go(k, n.next);
    if (n.choice) { go(k, n.choice.left.next); go(k, n.choice.right.next); }
    (n.replies || []).forEach(r => { if (r.next) go(k, r.next); else if (!r.trap && !r.act) err(`${k}: odpověď „${r.t}“ nikam nevede`); });
    if (n.notify) (n.notify.replies || []).forEach(r => r.next && go(k, r.next));
    if (n.tellNext) go(k, n.tellNext);
    if (n.blockNext) go(k, n.blockNext);
    if (n.with && !st.contacts[n.with]) err(`${k}: kontakt „${n.with}“ není v contacts`);
    const msgs = (n.msgs || []).concat(n.notify ? n.notify.msgs || [n.notify] : []);
    for (const m of msgs) {
      if (m.from && m.from !== 'me' && m.from !== 'sys' && !st.contacts[m.from]) err(`${k}: odesílatel „${m.from}“ není v contacts`);
      for (const s of m.sig || []) if (!st.signals.includes(s)) err(`${k}: signál „${s}“ není v signals příběhu`);
    }
    if (n.type === 'phone' && !n.next && !(n.replies || []).length) err(`${k}: telefon bez next i replies = slepá ulička`);
    if (n.type === 'film' && !n.next && !n.choice) err(`${k}: film bez next i choice`);
    if (n.video) {
      const f = join(APP, 'assets/video', n.video + '.mp4');
      if (!existsSync(f)) { if (!existsSync(f.replace(/\.mp4$/, '.jpg'))) warn(`${k}: video ${n.video} chybí (hraje kreslená scéna)`); }
      else {
        const d = dur(f);
        (n.lines || []).forEach(l => { if (d && l.at != null && l.at >= d) err(`${k}: titulek at ${l.at}s je za koncem videa (${d.toFixed(1)}s)`); });
      }
    }
  }
  (st.tell || []).forEach(t => go('tell', t.next));
  (st.tellEarly || []).forEach(t => go('tellEarly', t));
  if (st.block) go('block', st.block.next);
  for (const s of st.signals) if (!SIGNALS.includes(s)) err(`signál „${s}“ není v SIGNALS (core.js)`);

  const unreached = [...ids].filter(i => !reached.has(i));
  if (unreached.length) err('nedosažitelné uzly:', unreached.join(', '));
  const sigs = new Set();
  Object.values(st.nodes).forEach(n => (n.msgs || []).concat(n.notify?.msgs || []).forEach(m => (m.sig || []).forEach(s => sigs.add(s))));
  Object.values(st.profiles || {}).forEach(p => p.check && sigs.add(p.check.sig));
  const miss = st.signals.filter(s => !sigs.has(s));
  console.log(`  uzlů ${ids.size} · signály ve hře ${st.signals.length - miss.length}/${st.signals.length}${miss.length ? ' · chybí: ' + miss.join(', ') : ''}`);
  if (miss.length) warn('některý signál se ve hře nikde neobjeví');
}
console.log(bad ? `\n${bad} chyb.` : '\n✅ Vše v pořádku.');
process.exit(bad ? 1 : 0);
