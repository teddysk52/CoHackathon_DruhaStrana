# DRUHÁ STRANA

Interaktivní film a telefon o kybergroomingu. Hráč několik dní píše s „kamarádem“ z internetu a pozná, kdo je na druhé straně.

- **Kamarád ze hry (10–12):** Anna a Kuba z Pixelova
- **Holka z netu (13–15):** Adam a nela.zz

Tým **Malý princ** · Co-hackathon Plzeň 2026

## Spuštění
```bash
node serve.js
```
→ http://localhost:5173. Čistý HTML/CSS/JS, bez závislostí, po prvním načtení funguje i offline.

## Kontroly (běží i v GitHub Actions)
```bash
node app/tools/check-story.mjs    # graf příběhů: odkazy, slepé uličky, signály, titulky vs. délka videa
node app/tools/test-intents.mjs   # 70 vět: rozpoznání volného textu bez AI
```
Automatický hráč v prohlížeči: `http://localhost:5173/?fast=1&auto=safe#/hra/senior` (`safe` → K1, `pay` → K3, `silent` → K4).

## Co je kde
| | |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | **předávka pro vývoj** (jak to funguje, pravidla, co dělat dál) |
| [`app/`](app) | aplikace (podrobnosti v [app/README.md](app/README.md)) |
| [`METODIKA.md`](METODIKA.md) | metodika pro učitele |
| [`PITCH.md`](PITCH.md) | prezentace pro porotu (živě v aplikaci na `#/pitch`) |
| [`KONCEPT_DRUHA_STRANA.md`](KONCEPT_DRUHA_STRANA.md) | koncept |
| [`FLOW_VIDEO.md`](FLOW_VIDEO.md) | prompty a postup pro videa z Google Flow |
| [`flow_ingredients/`](flow_ingredients) | referenční obrázky postav a míst pro Flow |

Pomoc: **Linka bezpečí 116 111** (zdarma, nonstop).
