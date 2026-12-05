#!/usr/bin/env node
/* =========================================================
   DABING  ·  GEMINI_API_KEY=… node app/tools/voice.mjs [--force] [--only J_s2] [--qa]
   Namluví titulky filmových scén (vypravěč + postavy) a věty denních karet
   přes Gemini TTS (Google AI Studio). Výstup:
     app/assets/voice/<uzel>_<i>.m4a   (den: <uzel>_d.m4a)
     app/js/voices.js                  (délky + otisk textu; hra hraje jen to, co tu je)
   Hotové soubory se znovu negenerují, dokud se nezmění text (otisk). --force = vše znovu.
   --qa = zpětný přepis přes Gemini a porovnání s textem (kontrola, že mluví česky a správně).
   Klíč se bere jen z proměnné prostředí. NIKDY ho nedávejte do souborů v repu.
   ========================================================= */
import { readFileSync, writeFileSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(APP, 'assets/voice'), MAN = join(APP, 'js/voices.js');
const KEY = process.env.GEMINI_API_KEY;
if (!KEY) { console.error('Chybí GEMINI_API_KEY'); process.exit(1); }
const arg = process.argv.slice(2);
const FORCE = arg.includes('--force'), QA = arg.includes('--qa');
const ONLY = arg.includes('--only') ? arg[arg.indexOf('--only') + 1] : null;
const MODELS = ['gemini-3.8-flash-tts', 'gemini-2.5-pro-preview-tts', 'gemini-2.5-flash-preview-tts'];

const require = createRequire(import.meta.url);
globalThis.window = globalThis;
require(join(APP, 'js/story-junior.js'));
require(join(APP, 'js/story-senior.js'));

/* obsazení: hlas Gemini + jak má znít (anglicky, model tomu rozumí nejlíp) */
const NAR = { v: 'Charon', s: 'like a calm, low film narrator, slightly tense, unhurried' };
const CAST = {
  junior: {
    NAR,
    Anna: { v: 'Leda', s: 'like an eleven-year-old Czech girl, natural and a little shy' },
    'Klára': { v: 'Autonoe', s: 'like a cheerful eleven-year-old Czech girl, casual' },
    'Máma': { v: 'Sulafat', s: 'like a warm, caring Czech mother, calm' },
    'Učitelka': { v: 'Vindemiatrix', s: 'like a kind Czech teacher, gentle and reassuring' },
    'Linka bezpečí': { v: 'Achernar', s: 'like a friendly helpline counselor, soft and safe' },
    'Táta': { v: 'Iapetus', s: 'like a Czech father, serious but loving' },
    'Muž': { v: 'Algenib', s: 'like a man pretending to be friendly, quiet and a bit creepy' },
  },
  senior: {
    NAR,
    Adam: { v: 'Puck', s: 'like a fourteen-year-old Czech boy, casual, a bit unsure' },
    Ondra: { v: 'Fenrir', s: 'like a fourteen-year-old Czech skater boy, lively and direct' },
    'Táta': { v: 'Alnilam', s: 'like a Czech father, calm, warm and serious' },
    'Ségra': { v: 'Zephyr', s: 'like a seventeen-year-old Czech big sister, teasing but caring' },
    'Linka bezpečí': { v: 'Achernar', s: 'like a friendly helpline counselor, soft and safe' },
  },
};

// čísla a časy jako slova, jinak je TTS čte cize
const SAY = { '11': 'jedenáct', '14': 'čtrnáct', '312': 'tři sta dvanáct', '22:15': 'dvacet dva patnáct', '14:45': 'čtrnáct čtyřicet pět',
  '15:02': 'patnáct nula dva', '23:40': 'dvacet tři čtyřicet', '00:15': 'čtvrt na jednu', '01:12': 'jedna dvanáct', '8:10': 'osm deset' };
const clean = t => t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '').replace(/\d+(:\d+)?/g, m => SAY[m] || m).replace(/\s+/g, ' ').trim();
const items = [];
for (const st of Object.values(STORIES)) {
  for (const [id, n] of Object.entries(st.nodes)) {
    if (ONLY && id !== ONLY) continue;
    if (n.type === 'day' && n.line) items.push({ key: `${id}_d`, cast: CAST[st.id].NAR, t: clean(n.line) });
    if (n.type !== 'film') continue;
    (n.lines || []).forEach((l, i) => {
      if (l.n || l.buzz || /^[\d\s]+$/.test(l.t)) return;   // notifikace, bzučení a „116 111“ se nečtou
      const c = CAST[st.id][l.who || 'NAR'];
      if (!c) { console.warn('  ⚠️  bez hlasu:', st.id, l.who); return; }
      items.push({ key: `${id}_${i}`, cast: c, t: clean(l.t) });
    });
  }
}

const old = {};
if (existsSync(MAN)) { try { const w = {}; new Function('window', readFileSync(MAN, 'utf8'))(w); Object.assign(old, w.VOICE || {}); } catch {} }
const hash = it => createHash('sha1').update(it.cast.v + '|' + it.cast.s + '|' + it.t).digest('hex').slice(0, 8);
mkdirSync(OUT, { recursive: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let model = null;
async function tts(it) {
  const body = {
    // formát „audio profile / director's notes / transcript“: model čte jen text pod TRANSCRIPT
    contents: [{ parts: [{ text: `# AUDIO PROFILE\nA voice ${it.cast.s}. Language: Czech (cs-CZ).\n\n### DIRECTOR'S NOTES\nNative Czech speaker from Prague, clear Czech pronunciation (not Polish, not Slovak). Natural pace, short line from a film for kids. Speak only the transcript.\n\n#### TRANSCRIPT\n${it.t}` }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: it.cast.v } } } },
  };
  let last = '';
  for (const m of model ? [model] : MODELS) {
    for (let a = 0; a < 6; a++) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY }, body: JSON.stringify(body),
      });
      const j = await r.json().catch(() => ({}));
      if (r.status === 429 || r.status >= 500) { last = r.status + ' ' + (j.error?.message || ''); await sleep(3000 * (a + 1)); continue; }
      if (r.status === 404 || r.status === 400 && !model) break;   // model neexistuje → další
      if (!r.ok) throw new Error(`${r.status} ${j.error?.message || ''}`);
      const d = j.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData;
      if (!d) { last = 'bez zvuku: ' + (j.candidates?.[0]?.finishReason || ''); await sleep(1000); continue; }
      if (!model) { model = m; console.log('  model:', m); }
      return { buf: Buffer.from(d.data, 'base64'), wav: /wav/.test(d.mimeType) };   // někdy WAV s hlavičkou, jindy holé PCM
    }
  }
  throw new Error('TTS selhalo · ' + last.slice(0, 160));
}

function encode({ buf, wav }, file) {
  const raw = join(tmpdir(), `ds-voice-${process.pid}-${Math.random().toString(36).slice(2)}.${wav ? 'wav' : 'pcm'}`);
  writeFileSync(raw, buf);
  // ořízne ticho na začátku a konci, srovná hlasitost na −16 LUFS, mono AAC
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...(wav ? [] : ['-f', 's16le', '-ar', '24000', '-ac', '1']), '-i', raw,
    '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-16:TP=-1.5:LRA=7,aresample=24000',
    '-ac', '1', '-c:a', 'aac', '-b:a', '56k', '-movflags', '+faststart', file]);
  unlinkSync(raw);
  return +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString()).toFixed(2);
}

async function qa(it, file) {
  const b64 = readFileSync(file).toString('base64');
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY },
    body: JSON.stringify({ contents: [{ parts: [{ inlineData: { mimeType: 'audio/mp4', data: b64 } }, { text: 'Transcribe this audio verbatim in its original language. Output only the transcript.' }] }] }),
  });
  const j = await r.json().catch(() => ({}));
  const got = (j.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  const a = new Set(norm(it.t).split(' ')), b = norm(got).split(' ');
  const ok = b.length && b.filter(w => a.has(w)).length / Math.max(a.size, b.length) >= 0.6 && b.length <= a.size + 3;
  if (!ok) console.log('   ≠', it.key, '|', it.t, '→', got);
  return ok;
}

const man = { ...old };
const todo = items.filter(it => FORCE || !old[it.key] || old[it.key][1] !== hash(it) || !existsSync(join(OUT, it.key + '.m4a')));
console.log(`Dabing: ${items.length} vět, generuji ${todo.length}`);
let i = 0, fail = 0;
async function worker() {
  while (i < todo.length) {
    const it = todo[i++];
    try {
      const f = join(OUT, it.key + '.m4a');
      // s --qa: když přepis nesedí (špatná čeština, přečtené pokyny), zkusí to znovu (max 2×)
      for (let a = 0; a < (QA ? 2 : 1); a++) {
        man[it.key] = [encode(await tts(it), f), hash(it)];
        if (!QA || await qa(it, f)) break;
      }
      console.log(`  ✓ ${it.key.padEnd(18)} ${man[it.key][0].toFixed(1)}s  ${it.cast.v.padEnd(12)} ${it.t}`);
      save();
    } catch (e) { fail++; console.log(`  ❌ ${it.key}: ${e.message}`); }
  }
}
// manifest se ukládá průběžně (přerušený běh nic neztratí); jen věty, které ve hře pořád jsou
const keep = new Set(items.map(it => it.key).concat(Object.keys(old).filter(k => ONLY && !k.startsWith(ONLY + '_'))));
function save() {
  const out = Object.fromEntries(Object.entries(man).filter(([k]) => keep.has(k)).sort());
  writeFileSync(MAN, `/* Vygenerováno: node app/tools/voice.mjs · klíč = uzel_řádek, hodnota = [délka s, otisk textu] */\nwindow.VOICE = ${JSON.stringify(out)};\n`);
  return out;
}
await Promise.all([1, 2, 3, 4].map(worker));
const out = save();
console.log(fail ? `\n${fail} chyb.` : `\n✅ Hotovo, ${Object.keys(out).length} nahrávek.`);
process.exit(fail ? 1 : 0);
