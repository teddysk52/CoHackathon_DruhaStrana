# DRUHÁ STRANA · Видео в Google Flow

34 клипа, одни и те же персонажи в каждом, «кино», а не AI-слоп.
Каждый промпт ниже — **готовый блок**: скопировал → вставил → прикрепил 1–3 ингредиента → Generate.

---

## 0. Настройки (один раз)

| | ставим | почему |
|---|---|---|
| Режим | **Video → Ingredients** | персонажи и комнаты одинаковые во всех клипах |
| Формат | **16:9** (не 9:16!) | Питч идёт на проекторе. На телефоне приложение само обрежет центр 16:9 в вертикаль. Поэтому в каждом промпте главный объект **в центре кадра** |
| Модель | Omni 1.1 Flash | 15 кредитов |
| Качество | 720p | Приложение всё равно жмёт в 720p |
| Длина | **10 s** (если 8 s дешевле, берите 8 s) | Субтитры сами растягиваются под длину клипа |
| Outputs | **x1** | x2 = двойная цена. Лучше переделать один неудачный |

> Звук. Veo делает звук сам. Нам нужен **только звук среды**: тишина комнаты, жужжание телефона, ветер. Все реплики уже идут чешскими субтитрами в приложении.
> Если в клипе вдруг заговорили, добавьте в имя файла `_mute` (например `j06_park_mute.mp4`). Скрипт импорта сам вырежет звук.

---

## 1. Три правила, которые делают из этого кино

1. **Лиц детей нет никогда.** Анна, Клара, Адам и Ондра всегда со спины, через плечо, руки, затылок или силуэт в тени. Мужчина в капюшоне тоже без лица. Взрослых (мама, папа, сестра, учительница) можно, но мягко, не в фокусе.
2. **Экран телефона — просто свет.** Никакого интерфейса и текста. Настоящий телефон с чатом показывает приложение, и выглядит так, будто его «вынули» из последнего кадра.
3. **Сквозной визуальный мотив: «чужой свет».**
   - **Junior**: тёплая комната (жёлтая лампа, гирлянда, горчичная толстовка). Единственный холодный свет — голубое свечение телефона. Чем дальше история, тем больше холодного в кадре.
   - **Senior**: тёмно-синяя комната. Свечение телефона от Нелы **фиолетово-розовое** 💜. Спасение (папа, сестра, Ондра, Линка) всегда приходит с **тёплым светом**: кто-то включает лампу.

Жюри это заметит, даже если не поймёт словами. Расскажите об этом на питче одной фразой: *«Холодный свет телефона — это незнакомец в комнате ребёнка»*.

---

## 2. Шаг 1 — Ингредиенты (картинки) · делаются один раз

Во Flow переключитесь на **Image** (или делайте в Gemini / ChatGPT и загружайте). Для каждого промпта сгенерируйте 2–4 варианта и оставьте лучший.
**Сразу скачайте все финальные картинки в папку `CoHackathon/flow_ingredients/`.** На других аккаунтах загрузите их как ингредиенты, и персонажи будут теми же.

Названия файлов: `A1_anna.png`, `L1_annin_pokoj.png` и т. д. Во Flow давайте ингредиентам такие же имена.

### Персонажи — формат 9:16, полный рост, однотонный фон

**A1 · Anna (11)** — главная героиня Junior
```
Photorealistic cinematic still, 35mm. Full-body rear three-quarter view of an 11-year-old girl standing, her face turned away and not visible. Shoulder-length chestnut-brown hair in a low ponytail with a small yellow scrunchie. Oversized mustard-yellow hoodie, grey sweatpants, white socks, white sneakers. Slim, small build, relaxed posture, holding a smartphone in one hand. Plain warm-grey seamless studio background, soft even light, no text.
```

**A2 · Klára (11)** — лучшая подруга
```
Photorealistic cinematic still, 35mm. Full-body rear three-quarter view of an 11-year-old girl, face turned away and not visible. Dark-blonde hair in two braids. Mint-green zip-up jacket, light blue jeans, small black backpack, white sneakers. Plain warm-grey seamless studio background, soft even light, no text.
```

**A3 · Máma (~40)**
```
Photorealistic cinematic portrait, 35mm, medium-full shot. A warm, kind Czech woman about 40, dark-brown chin-length bob haircut, beige knitted cardigan over a white t-shirt, dark jeans. Gentle natural expression. Plain warm-grey seamless studio background, soft window light, no text.
```

**A4 · Táta Anny (~42)**
```
Photorealistic cinematic portrait, 35mm, medium-full shot. A calm Czech man about 42, short light-brown hair, short trimmed beard, dark-green quilted vest over a grey sweater, jeans, holding a coffee mug. Plain warm-grey seamless studio background, soft window light, no text.
```

**A5 · Muž v kapuci** — «Kuba» (лица нет никогда)
```
Photorealistic cinematic still, 35mm. Full-body rear view of a tall adult man standing still, grey hoodie with the hood pulled up under a dark navy jacket, dark jeans, black sneakers, hands in jacket pockets. His face is completely hidden, seen only from behind. Plain cool-grey seamless studio background, soft light, no text.
```

**A6 · Učitelka (~50)** *(нужна только для j11, можно пропустить)*
```
Photorealistic cinematic portrait, 35mm, medium shot. A kind Czech female teacher about 50, grey-streaked hair in a loose bun, thin glasses, burgundy cardigan over a cream blouse. Warm, attentive expression. Plain warm-grey seamless studio background, soft light, no text.
```

**B1 · Adam (14)** — главный герой Senior
```
Photorealistic cinematic still, 35mm. Full-body rear three-quarter view of a 14-year-old boy, face turned away and not visible. Short messy dark-brown hair. Navy-blue hoodie, black cargo pants, worn grey skate shoes. Holding a skateboard with a black grip tape and orange wheels. Lanky teenage build. Plain cool-grey seamless studio background, soft even light, no text.
```

**B2 · Ondra (14)** — лучший друг
```
Photorealistic cinematic still, 35mm. Full-body rear three-quarter view of a 14-year-old boy, face turned away and not visible. Red baseball cap worn backwards, curly reddish-brown hair under it. Olive-green overshirt over a white t-shirt, light jeans, white sneakers. Slightly taller and broader than average. Plain cool-grey seamless studio background, soft even light, no text.
```

**B3 · Ségra (19)** — сестра Адама
```
Photorealistic cinematic portrait, 35mm, medium-full shot. A 19-year-old young woman with long dark curly hair, oversized cream knitted sweater, black leggings, small silver earrings. Confident, warm, slightly teasing expression. Plain cool-grey seamless studio background, soft light, no text.
```

**B4 · Táta Adama (~46)**
```
Photorealistic cinematic portrait, 35mm, medium-full shot. A Czech man about 46, short salt-and-pepper hair, light stubble, rectangular glasses, blue-grey flannel shirt over a dark t-shirt, jeans. Tired but caring expression. Plain cool-grey seamless studio background, soft light, no text.
```

### Локации — формат 16:9, пустые, без людей

**L1 · Annin pokoj** (вечер)
```
Photorealistic cinematic still, 35mm, 16:9. An empty, cozy kid's bedroom in a Czech panel-house apartment, early evening. Single bed on the left with a patterned duvet and a plush bunny, small wooden nightstand with a warm yellow lamp, string fairy lights above the bed, a few colorful posters, a desk with a tablet, a window with blue-hour city blocks outside. Warm amber light, muted colors, film grain. No people, no text.
```

**L2 · Kuchyně (Anna)**
```
Photorealistic cinematic still, 35mm, 16:9. An empty small family kitchen in a Czech apartment in the evening, wooden table with two chairs in the foreground, stove with a pot in the background, warm pendant lamp over the table, tiles, a fridge with magnets and kids' drawings. Warm, lived-in, muted colors, film grain. No people, no text.
```

**L3 · Chodba (Anna)**
```
Photorealistic cinematic still, 35mm, 16:9. An empty narrow apartment hallway in a Czech panel house, afternoon daylight, a shoe rack with white sneakers, coat hooks with jackets, a front door with a peephole at the end, an open doorway to a bright kitchen on the side. Muted colors, film grain. No people, no text.
```

**L4 · Park + kavárna**
```
Photorealistic cinematic still, 35mm, 16:9. An overcast autumn city park in a Czech town, a long gravel path with yellow leaves, an empty wooden bench in the foreground, bare trees, and at the far end of the path a small café with outdoor seating and warm string lights. Cold grey-green palette, mist, film grain. No people, no text.
```

**L5 · Škola** (коридор; класс опишем в промпте)
```
Photorealistic cinematic still, 35mm, 16:9. An empty corridor of a Czech elementary school, large windows with daylight on one side, a wide windowsill bench, coat hooks and pastel-green walls, linoleum floor, a classroom door half open. Soft daylight, muted colors, film grain. No people, no text.
```

**L6 · Adamův pokoj** (ночь)
```
Photorealistic cinematic still, 35mm, 16:9. An empty dark teenage boy's bedroom at night in a Czech apartment, unmade bed against the wall, a desk with a closed laptop and a small desk lamp (off), a skateboard deck leaning against the desk, skate posters, a dim blue LED strip, a window with cold blue city light. Deep blue and teal tones, film grain. No people, no text.
```

**L7 · Kuchyně (Adam)**
```
Photorealistic cinematic still, 35mm, 16:9. An empty modern family kitchen in a Czech apartment, kitchen table with three chairs, counter with a coffee machine, fridge, window with soft morning daylight. Clean, slightly cold palette, film grain. No people, no text.
```

**L8 · Skatepark Štvanice (Praha)**
```
Photorealistic cinematic still, 35mm, 16:9. An empty riverside concrete skatepark on an island in Prague at golden hour, quarter-pipes and ledges with faded graffiti, a railway bridge overhead, the Vltava river and old Prague rooftops in the background, warm low sun and lens flare, film grain. No people, no text.
```

---

## 3. Шаг 2 — Тестовый клип (обязательно)

Сначала сделайте **только `j01_intro`**. Проверьте: та ли Анна, видно ли лицо, нет ли текста, нравится ли свет.
Если всё ок, стиль зафиксирован, идём по списку. Если нет, поправьте ингредиент (чаще всего виноват он), а не промпт.

**Чек-лист после каждого клипа** (если что-то не так → Reroll, это всего 15 кредитов):
- [ ] лицо ребёнка не видно
- [ ] на экранах нет текста и интерфейса, на стенах нет надписей
- [ ] нет «второй Анны» и лишних людей
- [ ] одежда и причёска как на ингредиенте
- [ ] никто не говорит (иначе → `_mute` в имени файла)
- [ ] последний кадр спокойный: на нём висит выбор игрока

---

## 4. Шаг 3 — План по кредитам

У вас 250 кредитов = 16 генераций на основном аккаунте. Плюс 3–4 других аккаунта.

| Волна | где | клипы | шт |
|---|---|---|---|
| **1 · Демо для питча + начало обеих историй** | основной | `j01 j02 j14 j04 j10 j06 j07 j08` · `s01 s02 s12 s04 s05 s06` | 14 + 2 запасных |
| **2 · Всё, что видит каждый игрок** | 2-й и 3-й аккаунт | `j13 j15 j16 j17 j05 j03` · `s03 s11 s16 s17 s07 s13` | 12 |
| **3 · Концовки и редкие ветки** | 4-й и 5-й аккаунт | `j09 j11 j12` · `s08 s09 s10 s14 s15` | 8 |

Чего нет, то приложение покажет как рисованную сцену. Ничего не ломается, можно остановиться на любой волне.

---

## 5. Шаг 4 — Клипы JUNIOR (Anna · 10–12 лет)

Каждый блок ниже вставляется целиком. **Ингредиенты** = что прикрепить (максимум 3).

### `j01_intro` · Den 1 — «Tohle je Anna»
Ингредиенты: **A1 Anna + L1 pokoj** · субтитры: «Tohle je Anna. Je jí 11…»
```
Late afternoon in a cozy kid's bedroom. Anna sits cross-legged on her bed with her back to the camera, holding a tablet; the tablet screen casts a soft, colorful flickering glow on her hair and hands. 0–4s: slow, smooth dolly-in from the doorway toward her back. 4–8s: she tilts her head and taps the tablet, a little happy shoulder wiggle. 8–10s: the camera settles just behind her shoulder; warm, calm, safe.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, muted natural colors with warm amber lamp light; the only cool light is the screen glow. Slow steady camera, main subject centered in the frame. Realistic Czech apartment. The child's face is never shown, only from behind or over the shoulder. Screens show only soft blank light, no interface, no text. No on-screen text, no logos. Audio: quiet room tone, soft tablet taps, distant city, no speech, no music.
```

### `j02_darek` · «Poslal ti dárek 🎁» (после клипа — выбор)
Ингредиенты: **A1 + L1**
```
Same cozy bedroom, warm lamp light. Anna sits on her bed from behind, playing on her tablet. 0–3s: on the nightstand next to her, her smartphone lights up with a cold blue-white glow and buzzes once. 3–6s: she slowly turns her head toward it; we see only the back of her head and ponytail. 6–10s: the camera drifts past her shoulder and racks focus to the phone, ending on a close-up of the phone lying face up, its screen glowing bright and blank, cold light spilling onto the warm wooden nightstand. Hold the final frame.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, muted natural colors with warm amber lamp light; the only cool light is the phone glow. Slow steady camera, main subject centered in the frame. The child's face is never shown. Screens show only soft blank light, no interface, no text. No on-screen text, no logos. Audio: quiet room tone, a single phone vibration buzz, no speech, no music.
```

### `j03_znovu` · «Haló? 🥺»
Ингредиенты: **A1 + L1**
```
Close shot in the warm bedroom. A smartphone on the wooden nightstand buzzes twice, its cold blue glow pulsing. 0–4s: Anna, seen from behind, puts her tablet down on the duvet. 4–7s: her hand in a mustard-yellow sleeve reaches into frame and picks up the phone. 7–10s: over-the-shoulder close-up of the phone held in both her hands, the blank glowing screen lighting her fingers. Hold the final frame.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm amber lamp light with cold phone glow. Slow steady camera, subject centered. The child's face is never shown. Screen shows only soft blank light, no interface, no text. No on-screen text, no logos. Audio: two phone vibration buzzes, rustle of the duvet, no speech, no music.
```

### `j13_vecer` · Den 1, 21:40 — «Někdo ji konečně chápe»
Ингредиенты: **A1 + L1**
```
Night in the same bedroom, main light off, only the fairy lights and the phone glow. Anna lies in bed under the patterned duvet, filmed from above and behind the headboard: we see the top of her head, her chestnut hair on the pillow, and the phone she holds above her. 0–5s: cold blue phone light washes over the pillow while she scrolls. 5–8s: she pulls the duvet up to her chin and her feet wiggle happily under it, body language of a shy smile. 8–10s: slow drift closer to the glowing phone. Dreamy, warm and slightly lonely.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, dark room with tiny warm fairy lights and cold blue phone glow. Slow steady camera, subject centered. The child's face is never shown. Screen shows only soft blank light, no interface, no text. No on-screen text, no logos. Audio: quiet night room tone, soft duvet rustle, no speech, no music.
```

### `j14_skola` · Den 2 — Klára: «Kubu? Odkud ho znáš?»
Ингредиенты: **A1 Anna + A2 Klára + L5 škola**
```
Big break in a Czech elementary school corridor, bright daylight through large windows, blurred children passing in the far background. Anna (mustard hoodie) and Klára (mint jacket, braids) sit side by side on the wide windowsill bench, both seen from behind, facing the window. 0–4s: Anna talks excitedly with her hands. 4–7s: Klára slowly turns her head toward Anna, pausing, unsure; we see only the back and side of their heads, faces hidden by hair. 7–10s: slow sideways dolly, the two silhouettes against the bright window.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, soft natural daylight, muted pastel school colors. Slow steady camera, both girls centered in the frame. Children's faces are never shown. No readable text on walls, no logos. Audio: indistinct school corridor murmur and footsteps, no clear words, no music.
```

### `j15_noc` · Den 2, 22:15 — «Spíš? 🌙» (выбор)
Ингредиенты: **A1 + L1**
```
Dark bedroom at night, lights off, faint blue city light through the window. Anna sleeps curled under the duvet with her back to the camera. 0–4s: stillness, slow breathing. 4–6s: the phone on the pillow next to her suddenly lights up, flooding the room with cold blue light, and buzzes once. 6–8s: she stirs slightly. 8–10s: slow push-in to the glowing phone on the pillow. Hold the final frame on the glow.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, near-darkness with cold blue phone light. Slow steady camera, subject centered. The child's face is never shown. Screen shows only soft blank light, no interface, no text. No on-screen text, no logos. Audio: silent night room, one phone buzz, no speech, no music.
```

### `j04_kuchyne` · Den 3, 19:10 — Máma: «S kým si pořád píšeš?» (выбор)
Ингредиенты: **A1 Anna + A3 Máma + L2 kuchyně**
```
Evening family kitchen, warm pendant lamp. Low camera behind Anna's shoulder: she sits at the wooden table, hiding her phone on her lap under the table, its cold glow lighting her hands. In the soft-focus background her mum stands at the stove stirring a pot of pasta, steam rising. 0–5s: slow push-in, Anna's thumbs move on the hidden phone. 5–8s: Mum stops stirring and turns her head toward Anna, spoon in hand. 8–10s: Anna's hands freeze over the phone. Hold.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm amber kitchen light with one cold phone glow. Slow steady camera, Anna centered in the foreground. The child's face is never shown; Mum stays softly out of focus. Screen shows only soft blank light, no text. No on-screen text, no logos. Audio: pot simmering, a fork clinks, no speech, no music.
```

### `j16_nespi` · Den 4, 22:40 — «Něco nesedí» (выбор)
Ингредиенты: **A1 + L1**
```
Dark bedroom at night. Anna lies on her back in bed, filmed from above and behind the headboard: only the top of her head and her ponytail on the pillow are visible. Her phone lies face down on her chest, rising and falling with her breathing; a thin line of cold light leaks from under it. 0–6s: stillness, she stares at the ceiling. 6–10s: she turns onto her side and curls up, pulling the duvet tight. Uneasy, quiet, lonely.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, dark room, faint blue city light from the window, no warm light. Static camera with a very slow push, subject centered. The child's face is never shown. No on-screen text, no logos. Audio: silent night, distant car passing, no speech, no music.
```

### `j17_tesi` · Den 5, 21:30 — «Těší se. A trochu se bojí» (выбор)
Ингредиенты: **A1 + L1**
```
Evening bedroom, only the warm bedside lamp. Anna sits on the edge of her bed with her back to the camera, facing the window with city lights. Her phone glows in her lap; her white sneakers stand ready on the floor next to the bed. 0–4s: her knee bounces nervously. 4–7s: she looks toward the window, then down at the phone. 7–10s: she turns her head toward the closed bedroom door, hesitating; we see only the back of her head. Mixed excitement and doubt.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm lamp light fighting cold phone glow. Slow steady camera, subject centered. The child's face is never shown. Screen shows only soft blank light, no text. No on-screen text, no logos. Audio: quiet room tone, a clock ticking, no speech, no music.
```

### `j09_potom` · Kuba blokovaný — «Jeho profil pořád svítí. Online.» (выбор)
Ингредиенты: **A1 + L1**
```
Grey afternoon light in the bedroom, the warm lamp is off. Anna sits on her bed from behind, hugging her knees. Her phone lies face up on the duvet beside her, screen glowing, and she does not touch it. 0–10s: very slow push-in over her shoulder toward the glowing phone; she glances at it once and looks away. Quiet, heavy, empty room.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, cold desaturated daylight with the phone as the brightest point. Slow steady camera, subject centered. The child's face is never shown. Screen shows only soft blank light, no text. No on-screen text, no logos. Audio: silent room, distant city, no speech, no music.
```

### `j10_mama` · Konec K1 — «Díky, žes mi to řekla»
Ингредиенты: **A1 Anna + A3 Máma + L2 kuchyně**
```
Warm kitchen in the evening, golden pendant light. Anna sits at the table from behind and slowly holds her phone out to her mum. 0–4s: Mum sits down on the chair next to her and gently takes the phone. 4–7s: Mum puts the phone face down on the table and wraps her arm around Anna's shoulders. 7–10s: Anna leans her head into her mum's shoulder; the camera slowly pulls back, the warm light seems to grow. Relief, safety, love.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, rich warm golden light, no cold light. Slow steady camera, both centered. The child's face is never shown; Mum's face only in soft focus, kind. No on-screen text, no logos. Audio: quiet kitchen, soft exhale, no speech, no music.
```

### `j11_ucitelka` · Konec K1 — «Udělala jsi dobře»
Ингредиенты: **A1 Anna + A6 Učitelka + L5 škola**
```
An empty classroom after lessons, afternoon sun through tall windows, chairs stacked on desks, dust in the light. Anna stands at the teacher's desk with her back to the camera, backpack on one shoulder. 0–4s: the teacher, sitting at the desk, turns her chair toward Anna and takes off her glasses. 4–7s: she leans in, listening, and nods slowly. 7–10s: she gestures to the chair next to her and Anna sits down. Calm, safe, kind.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm afternoon sunlight. Slow push-in, subject centered. The child's face is never shown; the teacher's face only in soft focus. No readable text on the blackboard, no logos. Audio: quiet classroom, a wall clock ticking, no speech, no music.
```

### `j12_linka` · Konec K1 — «116 111»
Ингредиенты: **A1 + L1**
```
Bedroom in the evening, warm lamp. Close side-back shot of Anna sitting on the floor leaning against her bed, holding the phone to her ear; her hair and hand hide her face completely. 0–5s: she listens, shoulders tense. 5–8s: she nods slowly, her shoulders drop and relax. 8–10s: she pulls her knees closer, calm. Relief.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm amber light. Static camera, subject centered. The child's face is never shown. No on-screen text, no logos. Audio: quiet room tone, no intelligible voices, no music.
```

### `j05_sobota` · Den 6, 14:45 — Táta: «Kam jdeš?» (выбор)
Ингредиенты: **A1 Anna + A4 Táta + L3 chodba**
```
Saturday afternoon, narrow apartment hallway in daylight. Low camera behind Anna: she crouches and ties her white sneakers, then pulls on a denim jacket over her mustard hoodie. 0–5s: quick, excited movements. 5–8s: at the end of the hallway her dad appears in the bright kitchen doorway in soft focus, holding a coffee mug, and looks at her. 8–10s: Anna freezes with her hand on the front door handle. Hold.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, natural daylight, muted colors. Slow steady camera, Anna centered in the foreground. The child's face is never shown; Dad stays softly out of focus. No on-screen text, no logos. Audio: shoelaces, jacket zipper, quiet apartment, no speech, no music.
```

### `j06_park` · Den 6, 15:02 — «Žádný kluk. Jen muž v kapuci» (выбор)
Ингредиенты: **A1 Anna + A5 Muž + L4 park**
```
Overcast autumn park, cold grey light, wind moving yellow leaves. Camera behind the wooden bench: Anna sits alone with her back to us, phone in her hands, looking left and right. 0–4s: stillness, she waits. 4–8s: far down the gravel path a tall figure in a grey hoodie with the hood up and a dark jacket walks slowly toward the bench, hands in his pockets, face hidden in the shadow of the hood. 8–10s: the focus slowly shifts from Anna to the approaching figure. Tense, quiet, unsettling.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, cold grey-green desaturated palette. Static camera, Anna centered in the foreground. The child's face is never shown; the man's face is never visible. No on-screen text, no logos. Audio: wind, crows, distant traffic, footsteps on gravel, no speech, no music.
```

### `j07_kapsa` · «Bzzz. Kuba je on.» (выбор)
Ингредиенты: **A5 Muž + A1 Anna + L4 park**
```
Overcast park, close shot at waist height. In the blurred foreground, Anna's hand in a mustard sleeve holds her phone, thumb just lifting off the screen. In sharp focus in the middle ground stands the man in the dark jacket and grey hoodie, seen only from the chest down. 0–3s: stillness, wind. 3–6s: his jacket pocket lights up from inside with a phone glow and buzzes. 6–10s: his hand slowly moves to the glowing pocket; the camera holds. Silent realization, cold dread.
Style: cinematic 35mm film look, very shallow depth of field, soft film grain, cold grey palette. Static camera, the glowing pocket centered in the frame. No faces visible at all. No on-screen text, no logos. Audio: wind suddenly drops to near silence, one sharp phone vibration, no speech, no music.
```

### `j08_utek` · Konec K3 — «Utéct k lidem»
Ингредиенты: **A1 Anna + L4 park**
```
Overcast park, handheld camera following Anna from behind as she runs down the gravel path toward a busy café with people sitting outside under warm string lights. 0–5s: she runs fast, phone pressed to her ear, ponytail bouncing. 5–8s: she reaches the café terrace among adults. 8–10s: she stops next to a table of people, catching her breath, warm light around her. From cold to warm, from alone to safe.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, cold grey park turning into warm café light. Handheld but smooth, Anna centered. The child's face is never shown; café guests are blurred. No readable signs, no logos. Audio: running footsteps, breathing, then indistinct café chatter, no clear words, no music.
```

---

## 6. Шаг 5 — Клипы SENIOR (Adam · 13–15 лет)

### `s01_intro` · Den 1 — «Tohle je Adam. Točí skate videa.»
Ингредиенты: **B1 Adam + L8 skatepark + L6 pokoj**
```
Two shots with a hard cut. 0–5s: golden-hour concrete skatepark, Adam in a navy hoodie rides toward a ledge with his back to the camera and pops a clean ollie; handheld phone-style tracking shot, lens flare. Hard cut at 5s. 5–10s: his dark bedroom at night, Adam lies on his bed seen from behind his head, editing the skate clip on his phone; cold blue light on his hair and the ceiling.
Style: cinematic 35mm film look, shallow depth of field, soft film grain; warm golden skatepark, then deep blue night room. Main subject centered in the frame. The teenager's face is never shown, only from behind. Screen shows only soft blank light, no interface, no text. No on-screen text, no logos. Audio: skateboard wheels and pop, then quiet room, no speech, no music.
```
> Если склейка не получается, сделайте только первую часть (скейтпарк) на все 10 s.

### `s02_notifikace` · «Začala tě sledovat ❤️» (выбор)
Ингредиенты: **B1 + L6**
```
Dark teenage bedroom at night, blue LED strip. Adam lies on his back on the bed, filmed from above and behind his head: we see his hair, the navy hoodie and the phone he holds above him. 0–4s: he scrolls calmly, cold blue light. 4–7s: the phone lights up with a violet-pink glow and buzzes twice; he lifts it closer. 7–10s: slow push-in until the glowing violet screen fills the center of the frame. Hold the final frame.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, deep blue and teal night tones; the phone glow turns violet-pink. Slow steady camera, subject centered. The teenager's face is never shown. Screen shows only soft blank light, no interface, no text. No on-screen text, no logos. Audio: quiet room, two phone buzzes, no speech, no music.
```

### `s03_znovu` · «Ten kickflip 🔥🔥»
Ингредиенты: **B1 + L6**
```
Close shot of a wooden desk at night: a skateboard with orange wheels leans against it, a phone lies face up and buzzes, glowing violet-pink. 0–4s: it buzzes again, the light pulsing on the wood. 4–7s: Adam's hand in a navy sleeve reaches in and picks it up. 7–10s: over-the-shoulder close-up of the glowing phone in his hands. Hold the final frame.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, deep blue night with violet phone glow. Slow steady camera, subject centered. The teenager's face is never shown. Screen shows only soft blank light, no text. No on-screen text, no logos. Audio: phone vibration on wood, no speech, no music.
```

### `s11_vecer` · Den 1, 23:05 — «Dobrou, skejťáku 😴❤️»
Ингредиенты: **B1 + L6**
```
Dark bedroom late at night. Adam lies on his side in bed facing the wall, his back to the camera, hood half up, phone in front of him; violet-pink glow on the wall and the pillow. 0–6s: he scrolls slowly, stillness. 6–8s: he pulls the blanket over his shoulder and his foot kicks once, a small happy movement. 8–10s: slow push-in toward the violet glow on the wall. Warm feeling in a cold room.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, deep blue room with violet phone light. Slow steady camera, subject centered. The teenager's face is never shown. No on-screen text, no logos. Audio: quiet night room, blanket rustle, no speech, no music.
```

### `s12_skatepark` · Den 2 — Ondra: «Nikdy jsem ji neviděl 🤔»
Ингредиенты: **B1 Adam + B2 Ondra + L8 skatepark**
```
Golden-hour concrete skatepark. Adam (navy hoodie) and Ondra (backwards red cap, olive overshirt) sit on the edge of a quarter-pipe, both with their backs to the camera, legs dangling, skateboards beside them, the river and Prague rooftops with low sun ahead. 0–4s: wide shot, they sit and watch the park. 4–7s: Ondra leans over and points at the phone in Adam's hand. 7–10s: Adam shrugs and pulls the phone away; slow push-in on their silhouettes.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm golden light and lens flare. Slow steady camera, both boys centered. Teenagers' faces are never shown. No readable graffiti text, no logos. Audio: distant skateboard wheels, wind, no speech, no music.
```

### `s16_snidane` · Den 3 — Táta: «Jen chci vědět, že jsi v pohodě»
Ингредиенты: **B1 Adam + B4 Táta + L7 kuchyně**
```
Grey morning light in the family kitchen. Camera behind Adam: he sits at the table with his hood up, slowly eating cereal and looking down. 0–4s: in the soft-focus background his dad pours coffee at the counter. 4–7s: Dad turns and looks at Adam with quiet concern. 7–10s: Dad puts a mug down near Adam and sits across from him. Gentle, not strict.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, cool morning daylight, muted colors. Slow steady camera, Adam centered in the foreground. The teenager's face is never shown; Dad's face only in soft focus. No on-screen text, no logos. Audio: spoon on a bowl, coffee pouring, no speech, no music.
```

### `s17_mysli` · Den 3, 23:10 — «Myslím na tebe 💜»
Ингредиенты: **B1 + L6**
```
Dark bedroom at night. Adam lies on his back on the bed, filmed from above and behind his head, staring at the ceiling. His phone lies face up on the pillow beside him, glowing violet. 0–10s: the violet light pulses softly like breathing and reflects on the ceiling; very slow push-in. Dreamy, but something is off.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, deep blue room with violet glow. Static camera with a very slow push, subject centered. The teenager's face is never shown. No on-screen text, no logos. Audio: silent room, distant city hum, no speech, no music.
```

### `s04_noc` · Den 4, 23:40 — Ségra: «S kým si pořád píšeš? 😏» (выбор)
Ингредиенты: **B1 Adam + B3 Ségra + L6 pokoj**
```
Dark bedroom at night, violet phone glow. Adam sits on his bed with his back to the camera, typing fast on his phone. 0–4s: tight over-the-shoulder shot, typing. 4–7s: the bedroom door at the side opens a crack and warm hallway light spills in; his older sister with long dark curly hair leans in the doorway in soft focus, arms crossed, teasing. 7–10s: Adam quickly presses the phone against his chest. Hold.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, cold blue and violet room, one warm stripe of light from the door. Slow steady camera, Adam centered. The teenager's face is never shown; the sister is soft and out of focus. No on-screen text, no logos. Audio: typing taps, door creak, no speech, no music.
```

### `s08_segra` · Konec K1 — «Tenhle profil je fake»
Ингредиенты: **B1 Adam + B3 Ségra + L6 pokoj**
```
Bedroom with the warm desk lamp now on. Adam and his sister sit side by side on the bed, filmed from behind. 0–3s: Adam hands her his phone. 3–6s: she scrolls, and her posture straightens as she becomes serious. 6–10s: she puts the phone face down, puts her hand on his back and nods toward the door. Warm light, support.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm lamp light replacing the cold blue. Slow steady camera, both centered. The teenager's face is never shown; the sister seen from behind or in soft profile. No on-screen text, no logos. Audio: quiet room, no speech, no music.
```

### `s05_tata` · Den 4, 00:15 — Táta: «Jsi bledej. Děje se něco?» (выбор)
Ингредиенты: **B1 Adam + B4 Táta + L7 kuchyně**
```
The family kitchen at night, almost dark, only the dim light from the open fridge and the phone. Adam sits at the table with his back to the camera, shoulders hunched, the phone glowing violet on the table in front of him. 0–4s: stillness, the fridge hums. 4–7s: in the background his dad, in a t-shirt and flannel shirt, appears in the dark doorway and switches on the small light over the stove. 7–10s: Dad stops and looks at Adam with concern, in soft focus. Hold.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, dark blue kitchen with one small warm light. Slow steady camera, Adam centered. The teenager's face is never shown; Dad soft and out of focus. No on-screen text, no logos. Audio: fridge hum, light switch click, no speech, no music.
```

### `s06_pomoc` · Konec K1 — «Není to tvoje vina»
Ингредиенты: **B1 Adam + B4 Táta + L7 kuchyně**
```
The same night kitchen, the small warm light on. Adam sits with his back to the camera across from his dad. 0–3s: Adam slowly slides his phone across the table. 3–6s: Dad looks at it, then turns it face down. 6–10s: Dad reaches over and puts his hand on Adam's shoulder; Adam's head drops and his shoulders loosen as the warm light grows. Relief, not drama.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm light growing over the cold blue. Slow steady camera, both centered. The teenager's face is never shown; Dad's face only in soft focus. No on-screen text, no logos. Audio: phone sliding on the table, a long exhale, no speech, no music.
```

### `s07_sam` · 01:12 — «Telefon pořád bliká» (выбор)
Ингредиенты: **B1 + L6**
```
Very dark bedroom at 1 a.m. Wide static shot: Adam sits on the floor leaning against the bed, knees pulled up, his silhouette in shadow, seen from the side and behind. The phone lies on the floor next to him and keeps lighting up again and again with violet flashes and buzzing. He doesn't pick it up. 0–10s: the flashes repeat, he barely moves. Lonely, quiet, not dramatic.
Style: cinematic 35mm film look, soft film grain, near-darkness, only violet phone flashes and faint blue window light. Static camera, subject centered. The teenager's face is never shown. No on-screen text, no logos. Audio: repeated phone vibrations on the floor, silence between them, no speech, no music.
```

### `s13_skola` · Den 5, 08:10 — Ondra: «Vypadáš hrozně» (выбор)
Ингредиенты: **B1 Adam + B2 Ondra + L5 škola**
```
Morning classroom, flat grey light from the windows, a teacher blurred at the front. Camera behind Adam: he sits at his desk with his hood up, head resting on his hand, staring out of the window, not writing. 0–6s: stillness, tired. 6–10s: Ondra (backwards red cap, olive overshirt) at the next desk leans over and taps Adam's shoulder; Adam slowly turns his head toward him, face still hidden. Hold.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, cold grey daylight, muted colors. Slow steady camera, Adam centered. Teenagers' faces are never shown. No readable text on the board, no logos. Audio: quiet classroom murmur, chalk, no clear words, no music.
```

### `s14_ondra` · Konec K1 — «Psala i mně. Neplať.»
Ингредиенты: **B1 Adam + B2 Ondra + L5 škola**
```
Quiet corner of the school corridor by a big window, daylight. Adam and Ondra stand with their backs to the camera. 0–3s: Adam shows Ondra his phone. 3–6s: Ondra looks at it, then steps closer and puts a firm hand on Adam's shoulder. 6–10s: the two of them walk together down the corridor toward a door at the end. Friendship, support, not drama.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, warm daylight. Slow steady camera, both boys centered. Teenagers' faces are never shown. No readable text, no logos. Audio: distant school murmur, footsteps, no clear words, no music.
```

### `s15_noc` · Den 5, 22:30 — «Telefon zase bliká» (выбор)
Ингредиенты: **B1 + L6**
```
Dark bedroom, another night. In the sharp foreground the phone lies on the desk next to the skateboard and keeps lighting up with violet flashes, again and again. In the blurred background Adam's silhouette lies curled on the bed, not moving. 0–6s: flashes repeat. 6–10s: slow rack focus from the flashing phone to Adam's still silhouette. Exhausted, trapped.
Style: cinematic 35mm film look, soft film grain, near-darkness with violet flashes. Static camera, phone centered. The teenager's face is never shown. No on-screen text, no logos. Audio: phone vibrations on wood, silence in between, no speech, no music.
```

### `s09_linka` · Konec K1 — «Nejsi v tom sám»
Ингредиенты: **B1 + L6**
```
Dim bedroom. Close side-back shot of Adam sitting on the edge of his bed, holding the phone to his ear; his hood and hand hide his face. 0–4s: tense, listening. 4–7s: he reaches over and switches on the desk lamp; warm light fills the room. 7–10s: his shoulders relax and he leans forward, calmer. Relief.
Style: cinematic 35mm film look, shallow depth of field, soft film grain, cold blue room turning warm when the lamp turns on. Static camera, subject centered. The teenager's face is never shown. No on-screen text, no logos. Audio: lamp switch click, quiet room, no intelligible voices, no music.
```

### `s10_blok` · «Zablokováno. Ticho.» (выбор)
Ингредиенты: **B1 + L6**
```
Extreme close-up at night: Adam's thumb taps firmly on the glowing phone screen (blank light, no interface). 0–4s: one decisive tap. 4–7s: he places the phone face down on the wooden desk, and the violet light disappears. 7–10s: the room is dark and still; hold on the face-down phone while his hand slowly withdraws. Silence.
Style: cinematic 35mm film look, very shallow depth of field, soft film grain, violet light fading to darkness. Static camera, phone centered. No faces visible. No on-screen text, no logos. Audio: one tap, the phone set down on wood, then deep silence, no music.
```

---

## 7. Шаг 6 — Скачать и вставить в приложение

1. Скачивайте клипы в одну папку, например `~/Downloads/flow`.
2. Переименуйте по коду: достаточно начала, `j01.mp4`, `j06 park.mp4`, `s05.mp4`. Если в клипе есть речь, добавьте `_mute`: `j06_mute.mp4`.
3. Запустите:
```bash
node app/tools/import-videos.mjs ~/Downloads/flow
```
Скрипт переименует, сожмёт до 720p, сам обрежет чёрную «плёночную рамку», если Veo её добавил, мягко выровняет громкость (тихие сцены останутся тихими; у `_mute` звук вырежет), сделает превью, обновит офлайн-кэш и покажет, чего ещё нет.
Если клип нужно подрезать (например, мелькнуло лицо), положите оригинал в `flow_originals/`, а в `flow/` — исправленный. Только проверить: `node app/tools/import-videos.mjs --check`.

4. Проверка: `node serve.js` → `http://localhost:5173/?dev=1`. Внизу слева видно, какой файл ждёт текущая сцена.

**План Б** для клипа, на который не хватило кредитов: тот же промпт в режиме Image (16:9) → сохранить как `j09_potom.jpg` в ту же папку → импорт. Приложение покажет картинку с медленным «кинонаездом».

---

## 8. Если Flow капризничает

| проблема | что делать |
|---|---|
| Показывает лицо ребёнка | Добавьте в начало промпта: `Camera stays behind her the whole time.` Или используйте ингредиент, где лицо полностью отвёрнуто |
| Отказ «policy» в парке (`j06`, `j07`) | Уберите слово *man*, пишите *a figure in a grey hoodie*. Не пишите *approaches the girl*, пишите *walks along the path* |
| Персонаж «плывёт» (другая толстовка) | Ингредиент персонажа ставьте **первым**, локацию последней. Цвет одежды повторите в тексте |
| Текст или интерфейс на экране | `the phone screen is pure soft white light` в начало |
| Музыка или голос | Перегенерировать или `_mute` в имени файла |
| Слишком быстрая камера | Добавьте `locked-off tripod shot` |
