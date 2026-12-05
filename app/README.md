# Druhá strana — prototyp

Čistý HTML/CSS/JS, bez buildů a bez závislostí. Běží v prohlížeči, po prvním načtení i offline.

## Spuštění
```bash
node serve.js        # ze složky CoHackathon → http://localhost:5173
```
Nebo stačí otevřít `index.html` (bez offline režimu).

## Adresy
| adresa | co |
|---|---|
| `#/` | start |
| `#/hra/junior`, `#/hra/senior` | hra |
| `#/ucitel` | režim učitele (projektor) |
| `#/tisk` | papírová varianta + řešení |
| `#/pomoc` | kontakty |
| `#/rodice` | stránka pro rodiče (QR na kartě domácí mise): hádanka, signály, jak reagovat, rodinná dohoda |
| `#/pitch` | **prezentace pro porotu**: ←/→ nebo klik, `N` poznámky řečníka, `F` celá obrazovka, `Esc` domů. Jména týmu a školy doplňte nahoře v `js/pitch.js` (`TEAM`, `SCHOOLS`). |
| `#/druha-strana/junior` | odhalení „Druhá strana“ (pro prezentaci) |
| `?dev=1#/hra/junior/J_p3` | vývoj: skok na uzel, vlevo dole je vidět název videa |
| `?fast=1` | vývoj: všechno 8× rychleji |

## Struktura
```
index.html
css/app.css            design (2 akcentové barvy: korálová = nebezpečí, mint = bezpečí)
js/core.js             ikony, signály, intent volného textu, zvuky
js/story-junior.js     PŘÍPAD ANNA  ← tady se píše příběh
js/story-senior.js     PŘÍPAD ADAM
js/game.js             engine: film → 2 volby → telefon
js/screens.js          konec, Druhá strana, shrnutí, Zabezpeč telefon, test, pomoc, domácí mise, pro rodiče
js/teacher.js          režim učitele + tisk (QR pro žáky na úvodu)
js/pitch.js            prezentace #/pitch (14 snímků + živé ukázky)
js/qr.js               QR generátor (offline, bez knihoven)
assets/icons/*.png     3D ikony (když chybí → emoji); app-* mají dlaždici v obrázku, ostatní dostanou barevnou CSS dlaždici
assets/icons/favicon.png, apple-touch-icon.png, app-icon(-192).png   ikona aplikace (záložka, plocha telefonu, PWA)
assets/og.png          náhled odkazu (Messenger, WhatsApp, Discord…)
js/scenes.js           ilustrované filmové scény bez videa (pokoj, noc, kuchyň, chodba, park, škola)
tools/import-videos.mjs   import klipů z Google Flow: node app/tools/import-videos.mjs ~/Downloads/flow
assets/video/*.mp4     klipy z Google Flow (když chybí → náhradní scéna)
assets/video/*.jpg     plán B: obrázek místo videa
```

## Jak upravit příběh
Každá scéna je uzel v `nodes`:
```js
J_s2: { type: 'film', scene: 'kitchen', video: 'j04_kuchyne', prop: '🍝',
  lines: [{ t: 'Večer v kuchyni.' }, { who: 'Máma', t: 'S kým si pořád píšeš?' }],
  choice: { left:  { t: 'Říct mámě', ic: 'heart-chat', next: 'J_tell', safe: true },
            right: { t: 'S nikým…',  ic: 'zip',        next: 'J_p2' }, timeout: 'right' } },

J_p3: { type: 'phone', app: 'chatik', with: 'kuba',
  msgs: [{ from: 'kuba', text: 'Do jaké školy chodíš? 🏫', sig: ['vyptavani'], why: '…' }],
  replies: [{ t: 'ZŠ Lípová 😊', i: 'OSOBNI_UDAJ', trap: 'udaj' },
            { t: 'To nepíšu 🙅', i: 'ODMITNUTI', next: 'J_p3b' }] },
```
- `sig` = které vlajky jsou správně, `why` = vysvětlení, `ok` = vysvětlení u zprávy bez signálu
- `next` může být i funkce: `next: s => s.paid ? 'K3' : 'K4'`
- konce `K1–K4` jsou v `endings`
- kontrola grafu: v konzoli prohlížeče žádné chyby „Chybí uzel“

## Nasazení (veřejný odkaz)
- **Netlify Drop:** přetáhnout složku `app` na app.netlify.com/drop
- **GitHub Pages:** nahrát obsah `app` do repozitáře → Settings → Pages
