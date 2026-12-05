# DRUHÁ STRANA — промпты для ChatGPT (визуализация UI)

## Как пользоваться
1. Новый чат в ChatGPT. **Сначала вставь «STYLE» и попроси одну картинку — экран 1.** Это будет эталон стиля.
2. Каждый следующий промпт начинай так: *«Same visual style as the previous image. »* + промпт экрана.
3. Если стиль поплыл, загрузи эталонную картинку и напиши: *«Match this style exactly.»*
4. Текст на картинках держи минимальным. Чешские буквы (č, ř, ž) AI иногда ломает. Если сломал: *«Fix the text exactly to: …»*, или убери текст и допиши его потом в Figma.
5. Форматы: экраны фильма и планшета — **16:9**, экраны телефона — **9:19.5 (вертикально)**.

---

## STYLE (вставлять первым)
```
Design a premium mobile/tablet game UI for teens 10–15, Gen Z aesthetic, Apple Design Award quality, extremely minimal, almost no text.

Visual language:
- Cinematic film layer: dark, moody, warm lamplight, subtle film grain, letterboxed 2.39:1 frames.
- UI layer on top: clean, flat, confident. Big rounded corners (28px), generous spacing, strict 8pt grid, perfect alignment.
- Palette: near-black #0E0D12 background, off-white #F4F1EA text, ONE warm accent coral #FF5A4E for danger/red flags, ONE mint #3EE6A0 for safe actions. Nothing else.
- Typography: bold geometric grotesk (like Satoshi / General Sans), huge headline sizes, tight tracking, 1–4 words per element.
- Icons: soft matte 3D "clay" objects, one object per icon, same lighting from top-left, no outlines.
- Motion feel: calm, smooth, cinematic.

Avoid: AI slop, glowing neon, purple gradients, random particles, glassmorphism everywhere, lens flares, holograms, cluttered HUDs, fake futuristic panels, emoji spam, stock-photo people, real brand logos (no Instagram, WhatsApp, TikTok, Roblox).
Characters: never show a child's face close-up; show the girl only from behind, over the shoulder, or just her hands.
```

---

## 1. Момент выбора в фильме (главный экран, эталон)
```
16:9 tablet screen. A cinematic film frame: a girl seen from behind, sitting on her bed at night reading a book, warm lamp light, her phone glowing on the nightstand. The frame is slightly darkened and slowed.
Over it, at the bottom: TWO big choice cards, one on the left, one on the right, mirrored, with lots of space between them.
Left card: a 3D clay smartphone icon + text "Podívat se". Right card: a 3D clay open book icon + text "Číst dál".
Between the cards: a thin horizontal timer bar slowly shrinking.
Nothing else on screen. No menu, no score, no logo.
```

## 2. Уведомление прямо поверх фильма
```
16:9 tablet screen. Cinematic film frame: kitchen at evening, girl from behind at the table.
At the top center, a sleek notification banner slides in (like a real phone notification but our own design): small round avatar of a cute 3D game character, name "Kuba_14", message "Ahoj! 😊".
Bottom: two choice cards left and right: "Otevřít" with a 3D clay envelope icon, "Ignorovat" with a 3D clay "moon / do not disturb" icon.
Minimal, calm, premium.
```

## 3. Переход «телефон из видео → настоящий UI»
```
16:9 tablet screen showing a transition moment, like a still from a motion design sequence:
the film frame (girl's hands holding a phone, over-the-shoulder) is blurred and darkened in the background,
and from the exact position of the phone in her hands, a crisp interactive phone UI is scaling up toward the viewer, filling the center of the screen.
The phone UI shows a simple dark home screen with 5 app icons. Sense of smooth zoom, depth, cinematic.
```

## 4. Домашний экран телефона Анны
```
Vertical phone screen 9:19.5. Dark home screen, wallpaper: soft blurred photo of an island built in a cozy pixel-free 3D game.
Only 5 app icons in one clean row/grid, soft matte 3D clay style, each with a tiny label:
"Pixelov" (turquoise little island), "Chatík" (blue speech bubble), "Zprávy" (green message), "Galerie" (photo), "Nastavení" (gear).
"Chatík" has a small coral notification badge "3".
Big clock at top "21:47". Nothing else.
```

## 5. Чат с «Кубой» (основной экран телефона)
```
Vertical phone screen 9:19.5. Our own fictional messenger "Chatík", dark mode.
Header: round avatar of a friendly 3D game character, name "Kuba_14", small green online dot.
3 message bubbles from Kuba, big readable text, max 8 words each:
"Mamky tomu nerozumí 🙄"
"Radši jí o mně neříkej"
"Bude to naše tajemství 🤫"
The last bubble has a small coral flag button on its side.
At the bottom: 3 quick-reply chips in a row: "Ok 🤐", "Proč tajné?", "Řeknu mámě".
Under them a slim safety bar with 4 small 3D clay icons only (camera, block sign, warning triangle, heart-message) — no text.
Very clean, lots of breathing room.
```

## 6. Выбор красного флага (🚩)
```
Vertical phone screen 9:19.5. The chat is dimmed in the background.
A bottom sheet slides up with the title "Co to je?" (big, bold).
A grid of 7 round 3D clay icons, each with ONE word under it:
gift "Dárek", heart-eyes "Lichotky", arrow-out-of-phone "Jinam", finger-on-lips "Tajemství", map pin "Vyptávání", theater mask "Nesedí", footsteps "Schůzka".
One extra small option at the bottom: "V pohodě ✓".
Premium, tactile, playful but not childish.
```

## 7. Ответ на флаг: «Správně»
```
Vertical phone screen 9:19.5. Over the chat, a compact card pops in with a satisfying bounce:
big mint checkmark, headline "Správně!", one short line: "Kdo chce tajemství před rodiči, ví, že by to nedovolili."
Small coral flag icon "Tajemství" stamped on the message behind.
Tiny counter in the corner: flag icon "3/7".
```

## 8. Ловушка «Ты только что написал свою школу»
```
Vertical phone screen 9:19.5. The user just typed an answer in the chat input.
Everything freezes: the screen desaturates to grey, and a huge bold word "STOP." appears in coral in the center.
Under it one line in off-white: "Kuba teď ví, kam chodíš."
And a smaller line: "Tady se nic neodeslalo."
One mint button at the bottom: "Rozumím".
Dramatic but calm, no scary imagery.
```

## 9. Выбор в реальном мире (кухня, мама)
```
16:9 tablet screen. Cinematic film frame: kitchen, mother seen softly out of focus in the background, girl from behind holding her phone.
Subtitle at the bottom center in a clean cinema style: "S kým si pořád píšeš?"
Two choice cards left and right: "Říct mámě" with a 3D clay heart-speech icon, "S nikým…" with a 3D clay zipped-mouth icon.
Timer bar between them.
```

## 10. Концовка (цветная карточка)
```
16:9 tablet screen. Full-screen ending card, minimal like a movie title card.
Big mint circle glow behind a 3D clay shield icon.
Huge headline: "HRDINKA". Small label above: "Konec 1 / 5".
One line below: "Říct to není prásknutí."
Bottom: two small buttons: "Mapa rozhodnutí" and "Druhá strana →".
Dark background, film grain.
```

## 11. Карта решений
```
16:9 tablet screen. A beautiful minimal decision map like a metro map:
a horizontal line of 7 stations (small 3D clay icons of each scene: book, game island, kitchen, secret, school, park).
The player's path is drawn in coral, the safest path in mint; "exit" points glow mint.
Title top-left: "Tvoje cesta". Very little text, elegant thin lines.
```

## 12. DRUHÁ STRANA (кульминация)
```
16:9 tablet screen. Dark room, only a laptop screen glowing (no person visible).
On the laptop screen: a list of 17 chat rows with different kids' nicknames, each row showing the SAME first message "Ahoj! Viděl jsem tvůj ostrov 😍" — repetition is the point.
On the right side a small notepad window titled "postup.txt" with 6 short lines, each line marked with a small colored flag icon:
"pochválit", "dárek", "jinam", "tajemství", "škola + fotka", "schůzka".
Huge overlay headline at the bottom in off-white: "Stejný plán. 17 dětí."
Chilling, quiet, cinematic, not horror.
```

## 13. Старт: выбор версии
```
16:9 tablet screen. Title screen of the experience "DRUHÁ STRANA" in a huge bold grotesk, film grain, dark.
Below, two large tappable cards side by side:
"JUNIOR 10–12" with a 3D clay game controller icon, "SENIOR 13–15" with a 3D clay smartphone with heart icon.
One small line at the bottom: "Nasaď si sluchátka 🎧".
Nothing else.
```

## 14. Режим учителя на проекторе
```
16:9 projector screen, light mode for a bright classroom, same design language.
Big headline: "Jaký konec jste měli?"
Four huge color blocks as a horizontal bar chart: mint "Hrdinka 12", yellow "Zablokováno 7", orange "Na poslední chvíli 4", coral "Stop 2".
Small timer top-right "31:20". Small text bottom: "Zvedněte ruku podle barvy."
Clean, readable from the back of the classroom.
```

## 15. Задание домой: карточка
```
Vertical 9:16 shareable card, like a Gen Z story graphic.
Title "DRUHÁ STRANA" small at top. Big text: "Moje 3 vlajky".
Three 3D clay icons stacked: finger-on-lips "Tajemství", arrow-out-of-phone "Jinam", footsteps "Schůzka".
Handwritten-style line: "Když chce tajemství, řeknu to mámě."
Bottom: "Linka bezpečí 116 111".
```

---

## Если картинка выглядит как «AI slop», добавь
```
Make it more minimal: remove 50% of elements, increase whitespace, larger type, fewer colors, flat background, no glow, no particles. It should look designed by a top product studio, not generated.
```
