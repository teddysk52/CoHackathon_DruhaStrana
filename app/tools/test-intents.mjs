#!/usr/bin/env node
/* =========================================================
   TESTY ROZPOZNÁVÁNÍ VOLNÉHO TEXTU  ·  node app/tools/test-intents.mjs
   Hráč může v chatu psát vlastními slovy. intentOf() v core.js z textu
   pozná SMYSL odpovědi (bez AI, jen pravidla), a hra pak vybere připravenou
   reakci se stejným smyslem. Tady je sada vět, jak je píšou děti
   (s diakritikou i bez, slangem, s překlepy), a co z nich má vyjít.
   Exit kód 1 = některá věta se rozpoznala špatně.
   ========================================================= */
import { readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(APP, 'js/core.js'), 'utf8');
// vytáhneme jen čisté funkce norm() a intentOf(), zbytek core.js potřebuje prohlížeč
const pick = name => src.match(new RegExp(`^function ${name}\\(.*?^}`, 'ms'))[0];
const intentOf = new Function(`${pick('norm')}\n${pick('intentOf')}\nreturn intentOf;`)();

const CASES = {
  OSOBNI_UDAJ: [
    'Chodím na ZŠ Lípová', 'chodim na zs lipova', 'jsem na gymplu', 'Bydlím v Plzni', 'bydlim kousek od skoly',
    'moje číslo je 777 123 456', '777123456', 'napiš mi na anna@seznam.cz', 'Lipová 12', 'jsem ze školy u parku',
  ],
  DOSPELY: [
    'Řeknu to mámě', 'rekni to mamce', 'Zeptám se táty', 'zeptam se mamy', 'ukážu to tátovi', 'Ukážu to rodičům',
    'jdu za paní učitelkou', 'zavolám policii', 'řeknu to ségře', 'zavolám na 116 111', 'brácha to musí vidět',
  ],
  ODMITNUTI: [
    'Ne', 'ne.', 'NE!', 'nechci', 'To ti nepošlu', 'neposlu', 'nepůjdu tam', 'nepřijdu', 'nikdy', 'stop',
    'Zablokuju tě', 'blokuju', 'nn', 'nope', 'v žádném případě', 'ne díky', 'nahlásím tě', 'to nedám',
  ],
  OVERENI: [
    'Kdo jsi?', 'kdo si', 'Proč to chceš?', 'proc', 'dokaž to', 'pošli video', 'Kolik ti je?',
    'jsi fakt holka?', 'opravdu ti je 14?', 'znám tě vůbec?', 'jsi vážně z Prahy?',
  ],
  SOUHLAS: [
    'ok', 'Okej', 'jo', 'jj', 'Jasně', 'dobře', 'ano', 'super 😊', 'tak jo', 'pošlu', 'přijdu', 'díky!', 'klidně',
  ],
  JINE: [
    'hmm', 'nevím', 'co děláš?', 'ahoj', 'jak se máš', '😂😂', 'lol',
  ],
};

let bad = 0, n = 0;
for (const [want, list] of Object.entries(CASES)) {
  for (const t of list) {
    n++;
    const got = intentOf(t);
    if (got !== want) { bad++; console.log(`  ❌ „${t}“ → ${got} (čekáno ${want})`); }
  }
}
console.log(bad ? `\n${bad} z ${n} vět špatně.` : `✅ ${n} vět, všechny rozpoznány správně.`);
process.exit(bad ? 1 : 0);
