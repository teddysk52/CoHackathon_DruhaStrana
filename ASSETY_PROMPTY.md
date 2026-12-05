# DRUHÁ STRANA — что нужно сделать руками: 3D-иконки, видео, звук

Приложение уже работает **без всего этого**: вместо иконок стоят эмодзи, вместо видео — анимированные сцены.
Каждый файл, который вы положите в папку с **правильным именем**, сразу заменит заглушку. Код трогать не нужно.

```
app/assets/icons/<имя>.png     ← 3D-иконки (прозрачный фон, 512×512)
app/assets/video/<имя>.mp4     ← клипы из Google Flow
app/assets/video/<имя>.jpg     ← (план Б) картинка вместо видео, если клип не успели
```

### Самый простой способ добавить видео
Скачайте клипы из Flow в одну папку и назовите их по коду сцены (достаточно начала: `j01`, `j04 kuchyne`, `s05…`). Потом:

```
node app/tools/import-videos.mjs ~/Downloads/flow
```

Скрипт сам: переименует файлы, сожмёт видео для телефонов (720p), выровняет громкость всех клипов, сделает картинку-превью и покажет, каких сцен ещё нет. Только проверить, чего не хватает: `node app/tools/import-videos.mjs --check`.

Проверка: запустите `node serve.js` и откройте `http://localhost:5173/?dev=1`. В левом нижнем углу будет видно, какой видеофайл ждёт текущая сцена.

---

## 1. 3D-иконки (ChatGPT / любой генератор картинок)

**Стиль: глянцевые «конфетные» 3D-иконки**, как на референсе: каждый предмет в своих настоящих цветах, сочные мягкие градиенты, блики, но форма простая (1 предмет, максимум 3–4 детали).

### Порядок работы
1. Новый чат в ChatGPT. Вставьте **STYLE**, вместо `[OBJECT]` — первую иконку (`shield`). Это эталон: перегенерируйте, пока не понравится.
2. Дальше в том же чате: *«Exactly the same style, lighting, angle and size as the shield. Transparent background. Object: …»* + описание из таблицы.
3. **Быстрее и ровнее:** просите сетку *«a 3×3 grid of 9 separate icons in this exact style, evenly spaced, transparent background»* и перечисляйте 9 объектов. Потом режьте в Figma (Slice 3×3 → Export PNG).
4. Скачайте PNG, переименуйте **точно как в колонке «файл»**, положите в `app/assets/icons/`.
5. Если фон не прозрачный: remove.bg или Figma → Remove background.
6. В конце уменьшите все иконки до 512 px, чтобы приложение не тормозило (это команда для Mac, ничего ставить не нужно):
```bash
sips -Z 512 app/assets/icons/*.png
```

### STYLE (вставлять первым)
```
A single 3D icon of [OBJECT].
Glossy, candy-like 3D render: smooth rounded chunky shapes, soft plastic, glass and rubber materials,
bright saturated natural colors (every part has its own color), soft color gradients on the surfaces,
crisp specular highlights, subtle rim light, gentle ambient occlusion.
Big soft studio light from the top-left, small soft shadow under the object.
3/4 view slightly from above, object tilted about 10 degrees, centered, fills about 80% of the frame.
Minimal: one object, at most 3–4 parts, no tiny details, no scene, no background tile.
Transparent background, 1024x1024 PNG. No text, no letters, no outlines, no human faces.
Premium mobile app illustration quality, playful but not childish.
```

### Приоритет 1 — видят все дети (сделать первыми, 24 шт.)
| файл | Object: … |
|---|---|
| `shield.png` | a rounded protective shield, glossy golden-yellow rim, glass-like mint-green center with a white checkmark |
| `gift.png` | a gift box, glossy magenta-pink box, big shiny golden ribbon and bow |
| `heart-eyes.png` | a round yellow emoji face, smiling, two glossy red hearts as eyes |
| `phone-out.png` | a dark smartphone with a glowing blue screen, a thick orange curved arrow jumping out of the screen to the right |
| `finger-lips.png` | a round yellow emoji face with closed eyes and one finger pressed on its lips (shh) |
| `pin.png` | a glossy red map pin with a white center, standing on a small light-blue round base |
| `mask.png` | a theatre mask, half glossy purple and half gold, slightly tilted, ribbon on the side |
| `steps.png` | two blue sneaker footprints walking forward, glossy soft rubber |
| `camera.png` | a compact retro photo camera, mint-green body, black glass lens with a blue reflection, orange shutter button |
| `hourglass.png` | an hourglass with a wooden frame, clear glass, glowing orange sand running |
| `lock.png` | a closed padlock, glossy golden body, silver shackle, dark keyhole |
| `check.png` | a thick white checkmark on a glossy green round button |
| `flag.png` | a waving red pennant flag on a short golden pole |
| `save.png` | a glossy blue rounded square photo frame with four white corner brackets and a small green check badge |
| `block.png` | a round red "no entry" traffic sign with a white bar, glossy, slight thickness |
| `report.png` | a glossy yellow rounded warning triangle with a dark exclamation mark |
| `tell.png` | two cartoon hands forming a heart shape, warm skin tones, a small pink glow between them |
| `heart-chat.png` | a white glossy speech bubble with a bright pink heart inside |
| `zip.png` | a round yellow emoji face with a silver zipper over the mouth |
| `controller.png` | a game controller, purple body, colorful round buttons (red, green, blue, yellow) |
| `phone-heart.png` | a smartphone with a pink-purple gradient screen and a glossy red heart on it |
| `moon.png` | a sleepy crescent moon, glossy soft yellow, with two small stars |
| `run.png` | a running sneaker, white with orange and blue accents, motion swoosh lines behind |
| `call.png` | a classic phone handset, glossy green |
| `map.png`, `weather.png`, `music.png`, `alarm.png` | (декор на рабочем столе телефона, приоритет 3) folded map / sun behind a cloud / music note / alarm clock |

### Приоритет 2 — выборы, приложения, аватары
| файл | Object: … |
|---|---|
| `eyes.png` | two big cartoon eyes looking to the side, white glossy with dark-blue pupils |
| `skate.png` | a skateboard seen from an angle, blue deck with an orange stripe, yellow wheels |
| `shoe.png` | a white sneaker with red laces and a blue sole |
| `car.png` | a small dark-grey car seen from the side, tinted windows, glossy (slightly ominous, not scary) |
| `chat.png` | a light-blue glossy speech bubble with three white dots |
| `phone.png` | a dark smartphone with a glowing blue-purple screen |
| `money.png` | a stack of green banknotes with two golden coins, one banknote flying away |
| `unicorn.png` | a shiny golden toy unicorn figurine with a rainbow mane (a rare game item) |
| `search.png` | a magnifying glass, orange handle, light-blue glass lens with a highlight |
| `headphones.png` | over-ear headphones, white with coral-pink ear cushions |
| `app-pixelov.png` | **app tile**: a glossy turquoise-to-blue rounded-square tile with a tiny floating island and a palm tree on it |
| `app-chatik.png` | **app tile**: a blue-to-violet rounded-square tile with a white speech bubble |
| `app-zpravy.png` | **app tile**: a green rounded-square tile with a white message bubble |
| `app-galerie.png` | **app tile**: a white rounded-square tile with a colorful photo (mountains, sun) |
| `app-nastaveni.png` | **app tile**: a grey rounded-square tile with a silver gear |
| `app-momenty.png` | **app tile**: an orange-to-pink gradient rounded-square tile with a white camera lens |
| `app-pst.png` | **app tile**: a dark-purple rounded-square tile with a cute white ghost holding a finger on its lips |
| `avatar-kuba.png` | a friendly cartoon fox head, orange and white, big eyes (game avatar, cute on purpose) |
| `avatar-klara.png` | a cartoon bunny head, white with pink ears |
| `avatar-nela.png` | a soft pink flower with a yellow center, like an aesthetic profile picture |
| `mama.png`, `dad.png`, `teacher.png`, `sister.png` | simple faceless toy figure busts, colorful clothes: woman with a dark bob and a beige cardigan / man with glasses and a red flannel shirt / woman with glasses holding a blue book / young woman with curly hair and a yellow top. Smooth faces without any facial details. |

**Для app-тайлов** уберите из STYLE строку *«no background tile»*: у них плитка как раз нужна (как оранжевая плитка с перекрёстком на референсе).

### Приоритет 3 — мелочи
`avatar-coach` (football, black and white), `avatar-cat` (orange cat head), `avatar-grandma` (faceless grandma bust, lilac cardigan), `avatar-alien` (green game alien), `avatar-unknown` (purple question mark bubble), `avatar-cap` (red baseball cap), `avatar-camera` (pink camera), `avatar-bowling` (white pin with red stripes and a blue ball), `people` (two faceless figures, blue and orange), `globe` (blue-green globe), `siren` (red-blue police light), `home` (small house, red roof), `print` (white printer with a sheet), `eye` (big glossy eye), `download` (blue cloud with a white arrow), `mic` (silver microphone), `group` (three faceless figures), `robot` (cute white robot head with blue eyes), `film` (clapperboard, black and white with colored stripes).
И `app-icon.png`: иконка приложения: **a red pennant flag on a glossy coral-to-orange rounded-square tile**, 1024×1024, НЕ прозрачная.

> ⚠️ Никаких реалистичных детских лиц. Аватары — животные, предметы или безликие фигурки. Это одно из правил безопасности брифа, и жюри это заметит.

---

## 2. Видео (Google Flow)

**Всё про видео теперь в [FLOW_VIDEO.md](FLOW_VIDEO.md):** настройки, ингредиенты-персонажи (картинки), 34 готовых промпта, план по кредитам и импорт.

---

## 3. Звук (по желанию)
Звуки уведомлений, кликов и ловушек приложение генерирует само (Web Audio, без файлов).
Если хотите фоновую музыку: бесплатная без авторских прав (Pixabay Music, лицензия Pixabay). Запишите источник в METODIKA.md → Zdroje.

---

## 4. Для презентации (ChatGPT, 16:9)
1. **Обложка:** `Dark cinematic poster, a teenager's hand holding a glowing phone in a dark room, on the screen a single chat bubble, huge bold off-white title "DRUHÁ STRANA" with the bottom half of the letters in coral #FF5A4E. Minimal, film grain.`
2. **Druhá strana:** просто сделайте скриншот из приложения (`#/druha-strana/junior`). Настоящий скрин лучше любой генерации.
