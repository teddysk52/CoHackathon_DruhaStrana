# DRUHÁ STRANA — питч на 5 минут (неделя, 13:00)

Структура точно как на слайде организаторов: **CO – PRO KOHO – PROČ · Výsledek · Cílová skupina · Proč toto téma · Prototyp · Největší výzva**.
**Слайды уже в приложении: `#/pitch`** (←/→ или клик, `N` = подсказки спикеру на чешском, `F` = полный экран). Кнопки «Junior / Senior / Ukázat druhou stranu» открывают живое демо в новой вкладке. Имена команды и школы впишите в `app/js/pitch.js` (`TEAM`, `SCHOOLS`).

Говорим по-чешски. Двое спикеров: **A** (история и смысл), **B** (демо). Остальные стоят рядом: на слайде оценивают «Role, komunikace, energie».

| время | кто | что на экране | текст |
|---|---|---|---|
| 0:00–0:25 | A | чёрный экран → уведомление «Kuba_14: Ahoj! Tvůj ostrov je nejlepší 😍» | „Tohle je zpráva, kterou dnes dostane tisíce dětí. Vypadá nevinně. My jsme vytvořili hru, která dětem ukáže, co je na **druhé straně**.“ |
| 0:25–0:50 | A | слайд: CO · PRO KOHO · PROČ | „**Co:** interaktivní film, ve kterém dítě samo rozhoduje a v klíčových chvílích drží v ruce telefon postavy. **Pro koho:** děti 10–12 a 13–15 a jejich učitelé. **Proč:** grooming začíná hrou, dárkem a tajemstvím. Děti to nepoznají, protože to vypadá jako kamarád.“ |
| 0:50–2:40 | B | **живое демо** (Junior, заранее открыто на `?dev=1#/hra/junior/J_s2`) | Показать: выбор слева/справа → телефон выезжает из кадра → флажок 🚩 на «Bude to naše tajemství» → «Správně!» → ловушка: написать школу → **STOP**. → в парке «Napsat Kubovi» → у мужчины вибрирует карман. |
| 2:40–3:20 | B | **Druhá strana** (`#/druha-strana/junior`) | Молчать 5 секунд, дать залу посмотреть. Потом: „17 dětí. Stejný plán. Signály, které dítě našlo, svítí zeleně. Teď ten plán zná i ono.“ |
| 3:20–3:55 | A | слайд: hodina 45 min + режим учителя (скрин «Jaký konec jste měli?») | „Učitel nepotřebuje nás. Má režim pro projektor: časovač, konce podle barev, otázky k rozboru, novou situaci na ověření a tlačítko **Dítě se svěřilo**. Když nejde internet, má tištěnou verzi.“ |
| 3:55–4:25 | A | слайд: Senior + безопасность | „Pro 13–15: falešný profil, mizející zprávy, vydírání, i fotomontáž z AI. Učíme, že platit nepomůže a že **vina není na dítěti**. Žádná AI s dětmi nepíše, nic se neukládá, žádné tváře dětí, žádný explicitní obsah.“ |
| 4:25–4:50 | B | слайд: největší výzva | „Největší výzva: jak mluvit o groomingu s desetiletými a **nevystrašit je**. Řešení: konce nejsou trest, ale mapa, kde šlo odejít. A pak druhá strana: dítě se nebojí, ale **rozumí**.“ |
| 4:50–5:05 | A | слайд: co funguje · co je zatím návrh (задание требует «přiznání omezení») | „Poctivě: obě hry jdou dohrát do konce. Senior má zatím 10 ze 17 videí. A ještě jsme to nezkoušeli s celou třídou, odborné údaje musí ověřit policie.“ |
| 5:05–5:15 | A+B | логотип + `116 111` | „Druhá strana. Protože to, co vidíš v chatu, je jen půlka příběhu.“ |

## Что сказать по каждому критерию жюри (если спросят)
| Критерий (слайд) | Наш ответ |
|---|---|
| **Uživatelská hodnota a dopad** | 3 ověřitelné cíle, test na nové situaci, domácí mise s rodinnou dohodou. Signály odpovídají fázím groomingu (O'Connell). |
| **Odborná správnost a bezpečnost** | Repliky předem napsané a konzultované s mentorem Policie ČR (dodat jméno/termín!). Žádná AI s dětmi. Nic se neodesílá. |
| **Originalita a kreativita** | Interaktivní film + skutečně ovladatelný telefon + odhalení „druhé strany“. Ne kvíz. |
| **Spolupráce a prezentace** | Jasné role (viz níže). **BONUS:** pokud je tým ze 2 škol, řekněte to nahlas! |
| **Potenciál do budoucna** | Univerzální engine: nový případ = nový textový soubor. Navržené: kyberšikana, podvody, digitální stopa, deepfake hlas, senioři, bezpečnost u školy. Offline, zdarma, bez účtu. |

## Q&A — заготовки
- **„Proč ne AI chatbot jako groomer?“** — Bezpečnost: nechceme, aby AI psala dětem manipulativní zprávy, které nelze předem zkontrolovat. Volný text vyhodnocujeme jen lokálně podle klíčových slov.
- **„Nebude to děti strašit?“** — Konec TMA nic neukazuje. Každý konec vede k mapě, kde šlo odejít, a ke kontaktům. Testovali jsme s dětmi (doplnit: kolik, jaké reakce).
- **„Co když dítě během hodiny řekne, že se mu to stalo?“** — Tlačítko „Dítě se svěřilo“: krok za krokem podle doporučení (klid, soukromí, nevyptávat, nic nemazat, metodik prevence, 158).
- **„Funguje to bez internetu?“** — Ano, po prvním otevření. A je tištěná verze.
- **„Co je hotové a co ne?“** — Upřímně: hra, konce, test, učitel, tisk fungují. Část videí je zatím náhradní scéna. UA verze je návrh.

## Роли команды (на слайде «Spolupráce»)
- **Dev:** приложение, деплой, офлайн.
- **Content:** сценарии Junior/Senior, сигналы, проверка с ментором.
- **Video+Design:** Flow-клипы, 3D-иконки, слайды.
- **Metodika+Speaker:** урок на 45 минут, тест, протокол, питч.

## Чек-лист перед сценой
- [ ] Приложение на публичной ссылке (Netlify / GitHub Pages). QR на последнем слайде `#/pitch` и в режиме учителя генерируется сам из текущего адреса: открывайте презентацию **с публичной ссылки**, не с localhost
- [ ] Вписать имена и школы в `app/js/pitch.js`
- [ ] Ноутбук: открыты 2 вкладки (`?dev=1#/hra/junior/J_s2` и `#/druha-strana/junior`), звук включён
- [ ] Нажать «Offline» в режиме учителя (если Wi-Fi в зале упадёт)
- [ ] Видео-запись демо на случай полного отказа (запишите экран заранее)
- [ ] Цифра из теста с детьми («testovali jsme s X dětmi»)
- [ ] Имя полицейского ментора, который смотрел сценарий
