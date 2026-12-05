#!/usr/bin/env node
/* =========================================================
   IMPORT VIDEÍ Z GOOGLE FLOW
   Použití:
     node app/tools/import-videos.mjs ~/Downloads/flow        # složka se staženými klipy
     node app/tools/import-videos.mjs --check                 # jen vypíše, co chybí

   Pojmenujte soubory podle scény (stačí začátek: j01, j04, s05…),
   např. „j01 intro final.mp4“ → assets/video/j01_intro.mp4
   Obrázky (.jpg/.png/.webp) se uloží jako plakát/plán B.
   „_mute“ v názvu (j06_mute.mp4) = zvuk se vyhodí (když Veo přidá řeč).

   Co skript dělá s každým videem:
   - ořízne černé „filmové“ okraje, když je Veo přidá
   - H.264 720p (na výšku i šířku zachová poměr), CRF 24, rychlý start (faststart)
   - zvuk AAC, jemně srovnaný (cíl −20 LUFS, max +8 dB, tiché scény zůstanou tiché)
   - plakát .jpg z 0,4 s (ukáže se hned, než se video načte)
   Potřebuje ffmpeg (brew install ffmpeg).
   ========================================================= */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, extname, basename, dirname, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.DS_OUT || join(APP, 'assets', 'video');   // DS_OUT jen pro test
mkdirSync(OUT, { recursive: true });

// názvy klipů ze scénářů
const names = new Set();
for (const f of ['js/story-junior.js', 'js/story-senior.js']) {
  for (const m of readFileSync(join(APP, f), 'utf8').matchAll(/video:\s*'([a-z0-9_]+)'/g)) names.add(m[1]);
}
const ALL = [...names].sort();

function status() {
  const rows = ALL.map(n => {
    const v = existsSync(join(OUT, n + '.mp4')), p = existsSync(join(OUT, n + '.jpg'));
    return `${v ? '🎬' : p ? '🖼️ ' : '⬜'}  ${n}${v ? '' : p ? '   (jen obrázek)' : '   chybí'}`;
  });
  const done = ALL.filter(n => existsSync(join(OUT, n + '.mp4'))).length;
  console.log(`\nVidea: ${done}/${ALL.length}\n` + rows.join('\n') + '\n');
}

const arg = process.argv[2];
if (!arg || arg === '--check') { status(); process.exit(0); }

const SRC = resolve(arg.replace(/^~/, process.env.HOME));
if (!existsSync(SRC) || !statSync(SRC).isDirectory()) { console.error('Složka neexistuje: ' + SRC); process.exit(1); }
try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); } catch { console.error('Chybí ffmpeg: brew install ffmpeg'); process.exit(1); }

const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '_');
function match(file) {
  const b = norm(basename(file, extname(file)));
  // celé jméno, nebo kód scény (j01, s05…) na začátku
  return ALL.find(n => b.startsWith(n)) || ALL.find(n => b.startsWith(n.split('_')[0] + '_') || b === n.split('_')[0]) || null;
}
const hasAudio = f => {
  try { return execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', f]).toString().trim() !== ''; }
  catch { return false; }
};


// Veo občas přidá „filmové okénko“ (černé okraje vlevo/vpravo). Najdeme ho a ořízneme.
function gate(f) {
  const W = 160, H = 90;
  let raw;
  try { raw = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-vf', `fps=4,scale=${W}:${H},format=gray`, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 28 }); }
  catch { return 0; }
  const n = Math.floor(raw.length / (W * H)); let m = 0;
  for (let k = 0; k < n; k++) {
    const o = k * W * H, col = x => { let t = 0; for (let y = 0; y < H; y++) t += raw[o + y * W + x]; return t / H; };
    const depth = edge => { let d = 0; while (d < 16 && col(edge(d)) < 14) d++; return d; };
    m = Math.max(m, depth(d => d), depth(d => W - 1 - d));
  }
  return m && m <= 14 ? (m + 1) / W : 0;     // podíl šířky, který je potřeba uříznout z každé strany
}

const lufs = f => {   // integrovaná hlasitost klipu (ffmpeg ji píše do stderr)
  const r = spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-vn', '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' });
  const m = [...String(r.stderr || '').matchAll(/^\s+I:\s+(-?[\d.]+) LUFS/gm)].pop();
  return m && isFinite(+m[1]) ? +m[1] : null;
};
let ok = 0, skip = [];
for (const f of readdirSync(SRC)) {
  const ext = extname(f).toLowerCase(), src = join(SRC, f);
  const n = match(f);
  if (!n) { if (!f.startsWith('.')) skip.push(f); continue; }
  if (['.mp4', '.mov', '.webm', '.m4v'].includes(ext)) {
    const out = join(OUT, n + '.mp4');
    process.stdout.write(`🎬 ${f}  →  ${n}.mp4 … `);
    const mute = /(^|_)mute(_|$)/.test(norm(basename(f, ext)));   // „j06_mute.mp4“ → bez zvuku
    const a = !mute && hasAudio(src);
    const g = gate(src), z = (1 - 2 * g).toFixed(4);
    const crop = g ? `crop=trunc(iw*${z}/2)*2:trunc(ih*${z}/2)*2,` : '';
    const args = ['-y', '-v', 'error', '-i', src,
      '-vf', crop + "scale='if(gt(iw,ih),-2,720)':'if(gt(iw,ih),720,-2)':flags=lanczos,format=yuv420p",
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-profile:v', 'high', '-movflags', '+faststart'];
    if (a) {
      // Hlasitost: tiché scény mají zůstat tiché (pokoj v noci), jen srovnáme extrémy.
      // Cíl −20 LUFS, ale zesílení max +8 dB (jinak by z ticha byl šum), pak limiter proti špičkám.
      const I = lufs(src), gain = I == null ? 0 : Math.max(-10, Math.min(8, -20 - I));
      args.push('-af', `volume=${gain.toFixed(1)}dB,alimiter=limit=0.84:level=false`, '-c:a', 'aac', '-b:a', '128k', '-ar', '48000');
    }
    else args.push('-an');
    execFileSync('ffmpeg', [...args, out]);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', '0.4', '-i', out, '-frames:v', '1', '-q:v', '4', join(OUT, n + '.jpg')]);
    const mb = (statSync(out).size / 1e6).toFixed(1);
    console.log(`${mb} MB${a ? '' : ' (bez zvuku)'}${g ? `  ✂️ okraje ${(g * 100).toFixed(1)} %` : ''}`); ok++;
  } else if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
    process.stdout.write(`🖼️  ${f}  →  ${n}.jpg … `);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', src, '-vf', "scale='min(1600,iw)':-2", '-q:v', '4', join(OUT, n + '.jpg')]);
    console.log('ok'); ok++;
  } else skip.push(f);
}
if (skip.length) console.log('\nNepoznáno (přejmenujte na kód scény, např. j04_…):\n  ' + skip.join('\n  '));
console.log(`\nHotovo: ${ok} souborů.`);
// nová verze offline cache, aby se nová videa nahrála i tam, kde už byla stažená stará
if (ok && !process.env.DS_OUT) {
  const sw = join(APP, 'sw.js'), src = readFileSync(sw, 'utf8');
  writeFileSync(sw, src.replace(/ds-media-v(\d+)/, (_, v) => 'ds-media-v' + (+v + 1)));
}
status();
