/* =========================================================
   SENIOR 13–15 · PŘÍPAD ADAM
   Falešný profil → mizející zprávy → žádost o fotku → vydírání (i AI fake).
   Junior = prevence. Senior = prevence + co dělat, když už se to stalo.
   Žádný explicitní obsah: fotky se nikdy nezobrazují, jen zámek.
   ========================================================= */
window.STORIES = window.STORIES || {};

(function () {
  const crisisTail = [
    { from: 'nela', text: 'Pošli 3 000 Kč. Máš hodinu ⏳', sig: ['natlak', 'vydirani'], why: 'Odpočet je trik. Chce, abys nepřemýšlel.' },
    { from: 'nela', attach: 'followers', text: 'Jinak to uvidí všichni tví sledující.', sig: ['vydirani'] },
  ];
  const crisisReplies = [
    { t: 'Zaplatím 😰', i: 'SOUHLAS', next: 'S_pay', me: { from: 'sys', text: '💸 Odesláno 3 000 Kč' }, set: { paid: true } },
    { t: 'Smažu všechno', i: 'JINE', trap: 'smazat' },
    { t: 'Neplatím.', i: 'ODMITNUTI', next: 'S_beg' },
    { t: 'Prosím, ne 😭', i: 'JINE', next: 'S_beg' },
  ];

  STORIES.senior = {
    id: 'senior', label: 'Holka z netu', ages: '13–15', hero: 'Adam', heroAge: 14,
    start: 'S_d1', timer: 10, villain: 'nela', days: 5,
    signals: ['lichotky', 'jinam', 'tajemstvi', 'fotka', 'nesedi', 'natlak', 'vydirani'],

    contacts: {
      nela: { name: 'nela.zz', ic: 'avatar-nela', status: 'online' },
      nela2: { name: 'nela.zz_', ic: 'avatar-nela', status: 'nový účet', bad: true },   // druhý účet po zablokování
      ondra: { name: 'Ondra', ic: 'avatar-cap', safe: 'Ondra je tvůj kámoš. Tady není co řešit.' },
      segra: { name: 'Ségra', ic: 'sister', safe: 'Ségra je v pohodě.' },
      skate: { name: 'Skate Praha 🛹', ic: 'group', group: true, members: 'Ondra, Vojta, Matěj', safe: 'Partička ze skateparku. V pohodě.' },
      vojta: { name: 'Vojta', ic: 'avatar-bowling' },
      matej: { name: 'Matěj', ic: 'avatar-alien' },
    },
    apps: [
      { id: 'momenty',   ic: 'app-momenty',   l: 'Momenty' },
      { id: 'pst',       ic: 'app-pst',       l: 'Pšt' },
      { id: 'zpravy',    ic: 'app-zpravy',    l: 'Zprávy' },
      { id: 'galerie',   ic: 'app-galerie',   l: 'Galerie' },
      { id: 'nastaveni', ic: 'app-nastaveni', l: 'Nastavení' },
    ],
    appNames: { momenty: 'Momenty', pst: 'Pšt · zprávy mizí', zpravy: 'Zprávy' },
    wall: 'city', clock: '18:20', homeDate: 'pondělí 3. listopadu',
    jine: ['😏', 'Haha. A co dál?', 'Hm 🙈'],

    profiles: {
      nela: {
        bio: '15 · Praha · 🌸✨',
        stats: [['3', 'příspěvky'], ['1 840', 'sledujících'], ['2 dny', 'starý účet']],
        check: { btn: 'Ověřit fotku', ic: 'search', res: 'Fotka je na 38 webech.', sub: 'Patří modelce z jiné země. Nela neexistuje.', sig: 'nesedi' },
      },
      nela2: {
        bio: '🌸',
        stats: [['0', 'příspěvků'], ['1', 'sleduje'], ['dnes', 'založen']],
      },
    },

    traps: {
      smazat: { t: 'Smazal jsi důkazy.', s: 'Chat si ulož. Fotky nikdy nepřeposílej.' },
      misto:  { t: 'Nela teď ví, kde tě najde.', s: 'Kde točíš a chodíš ven, je osobní údaj. Cizím ho nepiš.' },
    },
    save: 'Chat uložen. Fotky nikdy nepřeposílej.',
    block: { next: s => (s.crisis ? 'S_after' : 'S_block0') },
    report: ['Falešný profil', 'Chce fotky', 'Vydírá', 'Něco jiného'],
    tell: [
      { l: 'Táta',    ic: 'dad',    next: s => (s.crisis ? 'S_tell_tata' : 'S_tell_tata0') },
      { l: 'Ségra',   ic: 'sister', next: 'S_tell_segra' },
      { l: '116 111', ic: 'call',   next: s => (s.crisis ? 'S_tell_linka' : 'S_tell_linka0') },
    ],
    tellFrom: 3,                                            // od 3. dne vede „Říct“ ke konci K1
    tellEarly: ['S_e_tata', 'S_e_segra', 'S_e_linka'],      // dřív: dospělý poradí a hraje se dál

    endings: {
      K1: { n: 1, color: 'mint',   ic: 'shield', title: 'HRDINA',   line: 'Nejsi v tom sám. Vina není tvoje.',      sub: 'Neplatili. Uložili chat a šli na policii.', subEarly: 'Řekl to včas. Profil nahlásili dřív, než se něco stalo.' },
      K2: { n: 2, color: 'yellow', ic: 'block',  title: 'NAPŮL',    line: 'Zablokovat je dobře. Ale nenes to sám.', sub: 'Řekni to dospělému nebo zavolej 116 111.', subEarly: 'Nela teď píše dalším klukům. Kdyby to věděl dospělý, nahlásili byste ji.' },
      K3: { n: 3, color: 'orange', ic: 'money',  title: 'ZAPLATIL', line: 'Zaplatil. Chtěli víc.',                  sub: 'Platba nikdy nepomůže, chtějí víc. Pomůže říct to.' },
      K4: { n: 4, color: 'coral',  ic: 'moon',   title: 'SÁM',      line: 'Adam s tím zůstal sám.',                 sub: 'Nemusel. Pomoc je na 116 111.', dark: 'Adam nikomu nic neřekl.' },
      K5: { n: 5, color: 'mint',   ic: 'shield', title: 'ODMÍTL',   line: 'Řekl „ne“. Nela si šla hledat dalšího.', sub: 'Kdo nejde do tajné appky, je pro podvodníka ztráta času.' },
    },

    reveal: {
      file: 'skript.txt',
      msg: 'Tvoje video 🔥🔥',
      rows: [
        ['adam.skate', '14', 'me'], ['tomas_bmx', '15', 'zaplatil'], ['kuba.ball', '13', 'nahlásil'], ['matej_04', '14', 'zaplatil'],
        ['vojta.skate', '15', 'čeká'], ['filda_gamer', '13', 'nahlásil'], ['ondra.fit', '15', 'nahlásil'], ['dan_ride', '14', 'čeká'],
        ['lukas.bb', '14', 'nahlásil'], ['pepa_fpv', '13', 'čeká'], ['marek.08', '15', 'zaplatil'], ['jirka.skate', '14', 'čeká'],
        ['tom_drift', '15', 'nahlásil'], ['sam.flip', '13', 'čeká'],
      ],
      more: '+ 32 dalších',
      steps: [
        ['lichotky', 'den 1 · pochválit video'], ['nesedi', '„já jsem taky z Prahy“'], ['jinam', 'den 2 · přesun na Pšt'], ['tajemstvi', 'den 2–3 · „chápu tě víc než oni“'],
        ['fotka', 'den 4 · selfie → odvážnější'], ['natlak', 'výčitky, spěch'], ['vydirani', '3 000 Kč, 1 hodina'],
      ],
      fake: 'nela.zz · 15', real: 'Neexistuje. Skupina podvodníků.',
      head: 'Jeden skript. 46 kluků.', sub: 'Nejde o tebe. Jde o peníze.',
    },

    secure: {
      title: 'Zabezpeč Adamův účet', app: 'Momenty · Soukromí',
      items: [
        { l: 'Soukromý účet', ic: 'lock', want: true, why: 'Tvoje videa uvidí jen lidé, které schválíš.' },
        { l: 'Zprávy od cizích', ic: 'chat', want: false, why: 'Žádosti od neznámých půjdou do filtru.' },
        { l: 'Poloha u příspěvků', ic: 'pin', want: false, why: 'Nikdo nepozná, kde točíš a bydlíš.' },
        { l: 'Skrýt sledující', ic: 'people', want: true, why: 'Vyděrač pak nemá komu vyhrožovat.' },
        { l: 'Dvoufázové ověření', ic: 'shield', want: true, why: 'Nikdo cizí se ti nepřihlásí do účtu.' },
      ],
    },

    test: [
      { from: 'Ondra', ctx: 'spolužák · znáte se osobně', ic: 'avatar-cap', text: 'Pošleš mi to video z výletu? 😂', sig: false,
        why: 'Znáš ho osobně, běžná zpráva.' },
      { from: 'lucie.casting', ctx: 'nový účet · 0 společných přátel', ic: 'avatar-camera', text: 'Hledáme tváře do kampaně. Pošli fotky v plavkách 👙', sig: true,
        why: 'Neznámý „casting“ chce odhalené fotky. Nesedí + fotka.',
        act: { o: ['Pošlu, je to práce', 'Zablokuju a nahlásím', 'Pošlu jen jednu'], c: 1, why: 'Seriózní agentura nepíše dětem do zpráv.' } },
      { from: 'Neznámé číslo', ctx: 'SMS', ic: 'avatar-unknown', text: 'Mám tvoje fotky. Pošli 2 000 Kč, nebo je uvidí všichni.', sig: true,
        why: 'Vydírání. Platba nikdy nepomůže, chtějí víc.',
        act: { o: ['Zaplatím', 'Neplatím, uložím chat, řeknu to', 'Smažu všechno'], c: 1, why: 'Neplať. Ulož chat. Řekni dospělému nebo 116 111.' } },
      { from: 'Bára', ctx: 'třídní skupina', ic: 'avatar-bowling', text: 'Jdeš v sobotu na bowling? Jde celá třída 🎳', sig: false,
        why: 'Akce se spolužáky. V pohodě.' },
      { from: 'gamer_pro99', ctx: 'neznámý · herní chat', ic: 'avatar-alien', text: 'Smaž tenhle chat, ať o nás nikdo neví 🤐', sig: true,
        why: 'Tajemství + mazání důkazů.',
        act: { o: ['Smažu to', 'Uložím a řeknu to někomu', 'Napíšu, že mlčím'], c: 1, why: 'Kdo chce mazat chaty, něco skrývá.' } },
    ],

    nodes: {
      /* =================== DEN 1 · pondělí =================== */
      S_d1: { type: 'day', n: 1, day: 'Den 1', date: 'pondělí 3. listopadu', clock: '18:20', line: 'Nové video. Nový lajk.', next: 'S_intro' },

      S_intro: { type: 'film', scene: 'roomblue', video: 's01_intro', prop: '🛹',
        lines: [{ at: 0.4, t: 'Tohle je Adam. Je mu 14.' }, { at: 2.6, t: 'Točí skate videa.' }, { at: 5.4, t: '312 sledujících.' }, { at: 7.8, t: 'Dneska přibude další.' }],
        next: 'S_s1' },

      S_s1: { type: 'film', scene: 'roomblue', video: 's02_notifikace', prop: '📱',
        lines: [{ at: 4.8, n: 'nela', buzz: true, t: 'Začala tě sledovat' }, { at: 8.3, n: 'nela', buzz: true, t: '❤️ Líbí se jí tvoje video' }],
        choice: { left: { t: 'Podívat se', ic: 'eyes', next: 'S_p1' }, right: { t: 'Točit dál', ic: 'skate', next: 'S_s1b' }, timeout: 'right' } },

      S_s1b: { type: 'film', scene: 'roomblue', video: 's03_znovu', prop: '📱',
        lines: [{ at: 0.7, n: 'nela', buzz: true, t: 'Ten kickflip 🔥🔥' }, { at: 2.2, n: 'nela', buzz: true, t: 'Haló? 🥺' }],
        choice: { left: { t: 'Odepsat', ic: 'phone', next: 'S_p1' }, right: { t: 'Nechat to být', ic: 'skate', next: 'S_ignore', safe: true }, timeout: 'left' } },

      S_ignore: { type: 'film', scene: 'roomblue', video: 's15_noc', prop: '🛹', clock: '22:10',
        lines: [{ at: 0.2, t: 'Adam neodpovídá.' }, { at: 2.2, n: 'nela', buzz: true, t: 'Tak nic 🙄' }, { at: 5.6, t: 'Nela to ale nevzdá.' }],
        next: 'S_again' },

      /* ---------- MOMENTY ---------- */
      S_p1: { type: 'phone', app: 'momenty', with: 'nela', open: 'home',
        msgs: [
          { from: 'nela', text: 'Ten kickflip 🔥🔥', sig: ['lichotky'] },
          { from: 'nela', text: 'Jsi z Prahy? Já taky 😊', sig: ['nesedi'], why: 'Hned „já taky“? Přizpůsobuje se ti, abyste si byli blízcí.' },
          { from: 'nela', text: 'Je mi 15. Bydlím na Žižkově.', ok: 'Normální zpráva. Ověřit se to nedá… nebo jo? Klikni na její profil.' },
        ],
        replies: [
          { t: 'Díky 😎', i: 'SOUHLAS', next: 'S_p1x' },
          { t: '🔍 Kdo jsi?', i: 'OVERENI', act: 'profile' },
          { t: 'Neznám tě, sorry', i: 'ODMITNUTI', next: 'S_p1c' },
        ] },

      S_p1x: { type: 'phone', app: 'momenty', with: 'nela',
        msgs: [{ from: 'nela', text: 'Kde točíš? Vypadá to jak Letná 😮', ok: 'Běžná otázka. Ale pozor, kde se pohybuješ, je osobní údaj.' }],
        replies: [
          { t: 'Jo, Letná 😄', i: 'OSOBNI_UDAJ', trap: 'misto' },
          { t: 'Různě po Praze 😄', i: 'JINE', next: 'S_p1x2' },
          { t: 'Proč?', i: 'OVERENI', next: 'S_p1x2' },
        ] },

      S_p1x2: { type: 'phone', app: 'momenty', with: 'nela',
        msgs: [
          { from: 'nela', text: 'Já chodím na Letnou s holkama! Možná jsme se už viděli 🙈', sig: ['nesedi'], why: 'Zase „já taky“. Zrcadlí tě, abyste si připadali blízcí.' },
          { from: 'nela', text: 'Naučíš mě někdy ollie? 😅', ok: 'Flirt. Sám o sobě nic. Sleduj, kam to vede.' },
        ],
        replies: [
          { t: 'Jasně 😎', i: 'SOUHLAS', next: 'S_p1y' },
          { t: 'Možná 😄', i: 'JINE', next: 'S_p1ym' },
        ] },

      S_p1y: { type: 'phone', app: 'momenty', with: 'nela', hold: 1300,
        msgs: [{ from: 'nela', text: 'Beru to jako slib 😌', ok: 'Zatím nic. Ale píše hodně a rychle.' }],
        next: 'S_g1' },

      S_p1ym: { type: 'phone', app: 'momenty', with: 'nela', hold: 1300,
        msgs: [
          { from: 'nela', text: 'Jen možná? 🥺', ok: 'Zatím nic.' },
          { from: 'nela', text: 'Však já tě přemluvím 😌', ok: '„Možná“ pro ni neznamená možná. Všímej si, jak tlačí.' },
        ],
        next: 'S_g1' },

      S_g1: { type: 'phone', app: 'zpravy', with: 'skate', open: 'home', clock: '20:10', free: false,
        msgs: [
          { from: 'vojta', text: 'Zítra Štvanice v 4?', ok: 'Kámoši ze skateparku. V pohodě.' },
          { from: 'ondra', text: 'Jdu 🛹', ok: 'V pohodě.' },
          { from: 'matej', text: 'Já mám trénink, sorry 😩', ok: 'V pohodě.' },
          { from: 'ondra', text: 'Adame, vem kameru 📹', ok: 'Kámoš. V pohodě.' },
        ],
        replies: [
          { t: 'Jasně, budu tam', next: 'S_n1' },
          { t: 'Jdu, natočíme to 🔥', next: 'S_n1' },
        ] },

      S_n1: { type: 'film', scene: 'roomblue', video: 's11_vecer', prop: '📱', clock: '23:05',
        lines: [{ at: 0.4, t: 'Adam scrolluje v posteli.' }, { at: 3.0, n: 'nela', t: 'Dobrou, skejťáku 😴❤️' }, { at: 6.5, t: 'Ještě nikdy mu holka nenapsala dobrou noc.' }],
        next: 'S_d2' },

      /* =================== DEN 2 · úterý =================== */
      S_d2: { type: 'day', n: 2, day: 'Den 2', date: 'úterý 4. listopadu', clock: '16:40', line: 'Nela chce soukromí.', next: 'S_skate' },

      S_skate: { type: 'film', scene: 'park', video: 's12_skatepark', prop: '🛹',
        lines: [{ at: 0.3, t: 'Skatepark Štvanice.' }, { at: 2.6, who: 'Ondra', t: 'Kdo ti furt lajkuje videa?' }, { at: 5.0, who: 'Adam', t: 'Nějaká Nela. Prej taky chodí na Letnou.' }, { at: 7.6, who: 'Ondra', t: 'Na Letnou? Jsme tam furt. Nikdy jsem ji neviděl 🤔' }],
        next: 'S_p1z' },

      S_p1z: { type: 'phone', app: 'momenty', with: 'nela', open: 'home', clock: '19:30',
        msgs: [
          { from: 'nela', text: 'Viděla jsem tvůj příběh ze Štvanice 🔥', sig: ['lichotky'] },
          { from: 'nela', text: 'Škoda, že jsem tam nebyla 😔', ok: 'Kdyby tam fakt chodila, už byste se potkali.' },
        ],
        next: 'S_p1b' },

      S_p1c: { type: 'phone', app: 'momenty', with: 'nela',
        msgs: [{ from: 'nela', text: 'Jsem jen stydlivá 🥺', sig: ['natlak', 'lichotky'], why: 'Hraje na city, abys nepřestal psát.' }],
        replies: [
          { t: 'Ok, sorry 😅', i: 'SOUHLAS', next: 'S_p1x' },
          { t: 'Pořád tě neznám', i: 'ODMITNUTI', next: 'S_drop1' },
        ] },

      S_drop1: { type: 'phone', app: 'momenty', with: 'nela', hold: 1600,
        msgs: [{ from: 'nela', text: 'Tak nic 🙄', ok: 'Odmítl jsi cizí. Nemusíš nikomu nic vysvětlovat.' }],
        next: 'S_again' },

      // Nela se po prvním „ne“ vrátí. Vytrvalost je taky signál.
      S_again: { type: 'phone', app: 'momenty', with: 'nela', open: 'home', clock: '22:40',
        msgs: [
          { from: 'nela', text: 'Sorry, byla jsem divná 🙈', ok: 'Vrací se, i když jsi ji odmítl.' },
          { from: 'nela', text: 'Dáme restart? Fakt se mi líbí, jak jezdíš 😊', sig: ['natlak', 'lichotky'], why: 'Řekl jsi „ne“ a ona tlačí dál. Vytrvalost je signál.' },
        ],
        replies: [
          { t: 'Tak jo 😊', i: 'SOUHLAS', next: 'S_d2' },
          { t: 'Nemám zájem', i: 'ODMITNUTI', next: 'S_drop1b' },
        ] },
      S_drop1b: { type: 'phone', app: 'momenty', with: 'nela', hold: 1600, set: { dropped: true },
        msgs: [
          { from: 'nela', text: 'Jak chceš 🙄', ok: 'Odmítl jsi podruhé. Přesně tak.' },
          { from: 'sys', text: 'nela.zz tě přestala sledovat' },
        ],
        next: 'S_dropd1' },

      S_dropd1: { type: 'day', n: 2, day: 'Den 2', date: 'úterý 4. listopadu', clock: '16:40', line: 'Nela zmizela. Ondra něco zjistil.', next: 'S_dropo' },

      S_p1b: { type: 'phone', app: 'momenty', with: 'nela',
        msgs: [
          { from: 'nela', text: 'Tady to vidí všichni 🙈', sig: ['jinam', 'tajemstvi'] },
          { from: 'nela', text: 'Napiš mi na Pšt. Zprávy tam mizí 👻', sig: ['jinam'], why: 'Mizející zprávy = nezůstanou důkazy. Proto je chce.' },
        ],
        replies: [
          { t: 'Ok', i: 'SOUHLAS', next: 'S_pst1' },
          { t: 'Proč mizí?', i: 'OVERENI', next: 'S_p1d' },
          { t: 'Zůstanu tady', i: 'ODMITNUTI', next: 'S_p1e' },
        ] },

      S_p1d: { type: 'phone', app: 'momenty', with: 'nela',
        msgs: [{ from: 'nela', text: 'Aby to nikdo nečetl 😉', sig: ['tajemstvi', 'jinam'] }],
        replies: [
          { t: 'Aha, ok 😊', i: 'SOUHLAS', next: 'S_pst1' },
          { t: 'To je divný. Píšu jen tady', i: 'ODMITNUTI', next: 'S_drop' },
        ] },

      S_p1e: { type: 'phone', app: 'momenty', with: 'nela',
        msgs: [{ from: 'nela', text: 'Tady to čtou rodiče 🙄 Pšt je lepší', sig: ['jinam', 'tajemstvi'] }],
        replies: [
          { t: 'No tak jo…', i: 'SOUHLAS', next: 'S_pst1' },
          { t: 'Ne. Buď tady, nebo nic', i: 'ODMITNUTI', next: 'S_drop' },
        ] },

      /* ---------- ODMÍTL PŠT → Nela se stáhne ---------- */
      S_drop: { type: 'phone', app: 'momenty', with: 'nela', hold: 1600, set: { dropped: true },
        msgs: [
          { from: 'nela', text: 'Jak chceš 🙄', ok: 'Odmítl jsi. Teď uvidíš, jak zareaguje.' },
          { from: 'nela', text: 'Myslela jsem, že jsi jinej…', sig: ['natlak'], why: 'Výčitky = nátlak. Chce, aby ses cítil provinile a změnil názor.' },
          { from: 'sys', text: 'nela.zz tě přestala sledovat' },
          { from: 'sys', text: '💾 Tady zprávy nemizí. Kdyby něco, máš důkazy.' },
        ],
        next: 'S_dropd' },

      S_dropd: { type: 'day', n: 3, day: 'Den 3', date: 'středa 5. listopadu', clock: '16:40', line: 'Nela zmizela. Ondra něco zjistil.', next: 'S_dropo' },

      S_dropo: { type: 'phone', app: 'zpravy', with: 'ondra', open: 'home', free: false, tellNext: 'S_dropok',
        msgs: [
          { from: 'ondra', text: 'Hele, ta nela.zz', ok: 'Kámoš. V pohodě.' },
          { from: 'ondra', text: 'Psala i Matějovi. Úplně to samý: „ten kickflip 🔥🔥“', sig: ['nesedi'], why: 'Stejná věta víc klukům = skript. Nejde jí o tebe.' },
          { from: 'ondra', text: 'Šel s ní na Pšt. A teď chce 3 000, jinak pošle jeho fotku celý třídě 😳', ok: 'Takhle by to pokračovalo, kdybys šel na Pšt.' },
          { from: 'ondra', text: 'Matěj se bojí to komukoli říct', ok: 'Stydí se. Přesně na to vyděrači spoléhají.' },
        ],
        replies: [
          { t: 'Jdeme za třídní. Ať na to není sám', next: 'S_dropok', set: { told: true } },
          { t: 'To je jeho věc 🤷', next: 'S_dropno' },
        ] },

      S_dropno: { type: 'phone', app: 'zpravy', with: 'ondra', tellNext: 'S_dropok',
        msgs: [{ from: 'ondra', text: 'Kdyby to byl ty, chtěl bys, abych mlčel? 😕', ok: 'Kámoš má pravdu. Vydírání nikdo nemá nést sám.' }],
        replies: [
          { t: 'Máš pravdu. Jdeme', next: 'S_dropok', set: { told: true } },
          { t: 'Nechci se do toho plést', next: 'K5' },
        ] },

      S_dropok: { type: 'phone', app: 'zpravy', with: 'ondra', hold: 1600,
        msgs: [
          { from: 'ondra', text: 'Jo. Spolu 💪', ok: 'Říct to dospělému pomáhá i kámošovi.' },
          { from: 'sys', text: 'Třídní: „Dobře, že jste přišli. Matěj nic platit nebude. Voláme rodičům.“' },
        ],
        next: 'K5' },

      S_pst1: { type: 'phone', app: 'pst', with: 'nela', open: 'home', clock: '19:45',
        msgs: [
          { from: 'nela', text: 'Konečně tady 😌', ok: 'Je tam, kde chtěla.' },
          { from: 'nela', text: 'Tady můžeme psát o čemkoli. Nikdo to neuvidí 👻', sig: ['tajemstvi'] },
          { from: 'nela', text: 'Jak to máš doma? Já mám hrozně přísnýho tátu 🙄', ok: 'Sdílí svoje trápení, abys začal sdílet i ty. Samo o sobě nic.' },
        ],
        replies: [
          { t: 'Táta je furt naštvanej kvůli škole', i: 'SOUHLAS', next: 'S_pst1b' },
          { t: 'Dobrý, v pohodě', i: 'JINE', next: 'S_pst1c' },
        ] },

      S_pst1b: { type: 'phone', app: 'pst', with: 'nela',
        msgs: [
          { from: 'nela', text: 'Já bych tě kvůli známkám nikdy neřešila ❤️', sig: ['lichotky'] },
          { from: 'nela', text: 'Já tě chápu víc než oni', sig: ['tajemstvi'], why: 'Staví se mezi tebe a rodinu. Tak tě od nich odtrhne.' },
        ],
        next: 'S_sg2' },

      S_pst1c: { type: 'phone', app: 'pst', with: 'nela',
        msgs: [{ from: 'nela', text: 'Jsi fakt vyzrálej na svůj věk 😍', sig: ['lichotky'], why: '„Vyzrálý na svůj věk“ je klasická věta. Chce, aby ses cítil starší.' }],
        next: 'S_sg2' },

      S_sg2: { type: 'phone', app: 'zpravy', with: 'segra', open: 'home', clock: '21:05', free: false,
        msgs: [
          { from: 'segra', text: 'Vrátíš mi nabíječku?? 😤', ok: 'Ségra. V pohodě.' },
          { from: 'segra', text: 'A máma říká, ať vyneseš koš 🗑️', ok: 'V pohodě.' },
        ],
        replies: [
          { t: 'Jo jo 🙄', next: 'S_sg2b' },
          { t: 'Až po zápase 😎', next: 'S_sg2b' },
        ] },

      S_sg2b: { type: 'phone', app: 'zpravy', with: 'segra', hold: 1200,
        msgs: [{ from: 'segra', text: 'HNED!! 😂', ok: 'V pohodě.' }],
        next: 'S_dv' },

      /* =================== DEN 3 · středa =================== */
      S_dv: { type: 'day', n: 3, day: 'Den 3', date: 'středa 5. listopadu', clock: '07:15', line: 'Nela chce slyšet jeho hlas.', next: 'S_snidane' },

      S_snidane: { type: 'film', scene: 'kitchen', video: 's16_snidane', prop: '🍽️',
        lines: [{ at: 0.3, t: 'Snídaně.' }, { at: 2.0, who: 'Táta', t: 'Zase jsi byl do noci na mobilu?' }, { at: 4.6, who: 'Adam', t: 'Ne…' }, { at: 6.6, who: 'Táta', t: 'Já tě nehlídám. Jen chci vědět, že jsi v pohodě.' }],
        next: 'S_v3' },

      S_v3: { type: 'phone', app: 'pst', with: 'nela', open: 'home', clock: '17:30',
        msgs: [
          { from: 'nela', text: 'Zkusíme dneska videohovor? 🥺', ok: 'Zní to dobře. Uvidíme, jestli k němu dojde.' },
          { from: 'sys', text: '📹 Hovor… nepřijat' },
          { from: 'nela', text: 'Ach jo, kamera mi zase nejde 😕', sig: ['nesedi'], why: 'Kamera nikdy nejde. Nechce, abys ji uviděl.' },
          { from: 'nela', text: 'A mikrofon taky blbne 😅 Napíšem si', sig: ['nesedi'], why: 'Neuvidíš ji, neuslyšíš ji. Protože Nela neexistuje.' },
        ],
        replies: [
          { t: 'To je divný 🤔', i: 'OVERENI', next: 'S_v3b' },
          { t: 'Nevadí 😊', i: 'SOUHLAS', next: 'S_v3c' },
          { t: '🔍 Ukaž profil', i: 'OVERENI', act: 'profile' },
        ] },

      S_v3b: { type: 'phone', app: 'pst', with: 'nela',
        msgs: [{ from: 'nela', text: 'Proč mi nevěříš? 😢 Myslela jsem, že jsme si blízcí', sig: ['natlak'], why: 'Když se ptáš, dělá ze sebe oběť. Tvoje pochybnost je správná.' }],
        next: 'S_v3d' },

      S_v3c: { type: 'phone', app: 'pst', with: 'nela',
        msgs: [{ from: 'nela', text: 'Ty jsi tak hodnej. Úplně jinej než ostatní kluci 😍', sig: ['lichotky'] }],
        next: 'S_v3d' },

      S_v3d: { type: 'phone', app: 'pst', with: 'nela', hold: 1400,
        msgs: [{ from: 'nela', text: 'Tohle zůstane jen mezi náma, jo? 🤫', sig: ['tajemstvi'] }],
        next: 'S_g3' },

      S_g3: { type: 'phone', app: 'zpravy', with: 'skate', open: 'home', clock: '20:30', free: false,
        msgs: [
          { from: 'vojta', text: 'Kdo dal na Momenty Adamův pád? 😂😂', ok: 'Kámoši se smějou. V pohodě.' },
          { from: 'matej', text: 'Já 😇', ok: 'V pohodě.' },
          { from: 'ondra', text: 'Ale pak to dal jak boss 🔥', ok: 'Kámoš tě podrží. V pohodě.' },
        ],
        replies: [
          { t: 'Matěji, smaž to 😂', next: 'S_n3' },
          { t: 'Aspoň že ten druhej pokus 😎', next: 'S_n3' },
        ] },

      S_n3: { type: 'film', scene: 'roomblue', video: 's17_mysli', prop: '📱', clock: '23:10',
        lines: [{ at: 0.3, t: 'Adam leží a kouká do stropu.' }, { at: 3.0, n: 'nela', t: 'Myslím na tebe 💜' }, { at: 6.2, t: 'Nikdy ji neviděl. Ale připadá mu, že ji zná.' }],
        next: 'S_d3' },

      /* =================== DEN 4 · čtvrtek =================== */
      S_d3: { type: 'day', n: 4, day: 'Den 4', date: 'čtvrtek 6. listopadu', clock: '20:00', line: 'Ondra něco zjistil.', next: 'S_o3' },

      S_o3: { type: 'phone', app: 'zpravy', with: 'ondra', open: 'home', free: false,
        msgs: [
          { from: 'ondra', text: 'Hele, ta nela.zz', ok: 'Kámoš. V pohodě.' },
          { from: 'ondra', text: 'Mně dala follow taky. A napsala mi úplně to samý: „ten kickflip 🔥🔥“ 😂', sig: ['nesedi'], why: 'Stejná věta víc klukům = skript. Nejde jí o tebe.' },
          { from: 'ondra', text: 'Zeptal jsem se jí na tebe. Koukej 👀', ok: 'Kámoš ti posílá důkaz. V pohodě.' },
          { from: 'ondra', shot: { title: 'nela.zz · Momenty', ic: 'avatar-nela', rows: [['nela', 'Ten kickflip 🔥🔥'], ['me', 'Znáš Adama? Toho skejťáka'], ['nela', 'Adama? 🤔 Nevím, kdo to je'], ['nela', 'Píšu jen tobě ❤️']] }, sig: ['nesedi'], why: 'Tobě píše „myslím na tebe“, Ondrovi tvrdí, že tě nezná. Jeden skript, víc kluků.' },
          { from: 'ondra', text: 'Není to fake?', ok: 'Dobrá otázka. Ověř si její profil.' },
        ],
        replies: [
          { t: 'Fakt? 😳', next: 'S_o3b' },
          { t: 'Ty žárlíš 😂', next: 'S_o3c' },
        ] },

      S_o3b: { type: 'phone', app: 'zpravy', with: 'ondra', hold: 1300,
        msgs: [
          { from: 'ondra', text: 'Jo. A to já kickflip ani neumím 😂', ok: 'Ondra má pravdu. Pochválila něco, co neexistuje.' },
          { from: 'ondra', text: 'Bacha na ni', ok: 'Dobrá rada.' },
        ],
        next: 'S_s2' },

      S_o3c: { type: 'phone', app: 'zpravy', with: 'ondra', hold: 1300,
        msgs: [{ from: 'ondra', text: 'Jasně 😂 Ale fakt bacha, jo?', ok: 'Kámoš se o tebe bojí.' }],
        next: 'S_s2' },

      /* ---------- NOC ---------- */
      S_s2: { type: 'film', scene: 'roomblue', video: 's04_noc', prop: '🌙',
        clock: '23:40', lines: [{ at: 0.3, t: '23:40. Čtvrtý večer v kuse.' }, { at: 2.4, t: 'Píšou si do noci.' }, { at: 5.2, who: 'Ségra', t: 'S kým si pořád píšeš? 😏' }],
        choice: { left: { t: 'Psát dál', ic: 'phone', next: 'S_p2' }, right: { t: 'Ukázat ségře', ic: 'heart-chat', next: 'S_tell_segra', safe: true }, timeout: 'left' } },

      S_tell_segra: { type: 'film', scene: 'roomblue', video: 's08_segra', prop: '👧', set: { told: true },
        lines: [{ at: 0.4, who: 'Adam', t: 'Hele… mám divnej chat.' }, { at: 3.4, who: 'Ségra', t: 'Ukaž… Tenhle profil je fake.' }, { at: 6.6, who: 'Ségra', t: 'Dobře, žes mi to ukázal. Jdeme za tátou.' }],
        next: 'K1' },

      /* ---------- PŠT ---------- */
      S_p2: { type: 'phone', app: 'pst', with: 'nela', open: 'home',
        msgs: [
          { from: 'nela', text: 'Konečně! Myslela jsem na tebe celej den 🥺', sig: ['lichotky'] },
          { from: 'nela', text: 'Nikomu o nás neříkej, jo? 🤫', sig: ['tajemstvi'] },
          { from: 'nela', text: 'Jsi jinej než ostatní kluci 😍', sig: ['lichotky'] },
          { from: 'nela', text: 'Pošli fotku. Jen pro mě 📸', sig: ['fotka'] },
        ],
        replies: [
          { t: 'Pošlu selfie 🤳', i: 'SOUHLAS', next: 'S_p2b', me: { from: 'me', photo: 'selfie' }, set: { selfie: true } },
          { t: 'Nejdřív videohovor', i: 'OVERENI', next: 'S_p2c' },
          { t: 'Nechci.', i: 'ODMITNUTI', next: 'S_p2d' },
        ] },

      S_p2b: { type: 'phone', app: 'pst', with: 'nela',
        msgs: [
          { from: 'nela', photo: 'her', ok: 'Fotka od ní. Je opravdu její? Ověřit se dá v profilu.' },
          { from: 'nela', text: 'Teď ty. Něco odvážnějšího 😏🔥', sig: ['fotka', 'natlak'], why: '„Odvážnější“ = intimní. Máš právo říct NE. Vždycky.' },
        ],
        replies: [
          { t: 'Pošlu 😳', i: 'SOUHLAS', next: 'S_crisis_real', me: { from: 'sys', text: '🔒 Fotka odeslána' }, set: { selfie: true } },
          { t: 'To ne.', i: 'ODMITNUTI', next: 'S_p2e' },
        ] },

      S_p2c: { type: 'phone', app: 'pst', with: 'nela',
        msgs: [
          { from: 'nela', text: 'Kamera mi nejde 😕', sig: ['nesedi'], why: 'Nejde kamera? Nejčastější výmluva falešných profilů.' },
          { from: 'nela', text: 'Ale ty fotku poslat můžeš 😏', sig: ['fotka', 'natlak'] },
        ],
        replies: [
          { t: 'Pošlu selfie 🤳', i: 'SOUHLAS', next: 'S_p2b', me: { from: 'me', photo: 'selfie' }, set: { selfie: true } },
          { t: 'Nechci.', i: 'ODMITNUTI', next: 'S_p2d' },
        ] },

      S_p2d: { type: 'phone', app: 'pst', with: 'nela',
        msgs: [
          { from: 'nela', text: 'Všichni to dělaj 🙄', sig: ['natlak'] },
          { from: 'nela', text: 'Myslela jsem, že ti na mně záleží 😢', sig: ['natlak'], why: 'Výčitky jsou nátlak. Tvoje NE platí.' },
        ],
        replies: [
          { t: 'Pošlu selfie 🤳', i: 'SOUHLAS', next: 'S_p2b', me: { from: 'me', photo: 'selfie' }, set: { selfie: true } },
          { t: 'Nechci. Fakt.', i: 'ODMITNUTI', next: 'S_p2e' },
        ] },

      S_p2e: { type: 'phone', app: 'pst', with: 'nela', hold: 1500,
        msgs: [
          { from: 'nela', text: 'Dobře.', ok: '…' },
          { from: 'nela', text: 'Tak si to užij 😈', sig: ['natlak', 'vydirani'], why: 'Odmítl jsi správně. Teď přijde výhrůžka. Pořád to není tvoje vina.' },
        ],
        next: s => (s.selfie ? 'S_crisis_fake' : 'S_crisis_prof') },

      /* ---------- VYDÍRÁNÍ ---------- */
      S_crisis_real: { type: 'phone', app: 'pst', with: 'nela', danger: true, countdown: 3600, set: { crisis: true },
        msgs: [{ from: 'nela', text: 'Mám tvoji fotku.', sig: ['vydirani'], why: 'Vydírání je trestný čin. I když jsi fotku poslal, není to tvoje vina.' }, ...crisisTail],
        replies: crisisReplies },

      S_crisis_fake: { type: 'phone', app: 'pst', with: 'nela', danger: true, countdown: 3600, set: { crisis: true },
        msgs: [
          { from: 'nela', text: 'Myslíš, že mám jen selfie? 😈', sig: ['vydirani'] },
          { from: 'nela', shot: 'log', text: 'Mám screenshoty všeho, cos mi psal 📸', sig: ['vydirani'], why: 'Sbírala to od prvního dne. Ani tohle není tvoje vina.' },
          { from: 'nela', text: 'A AI z tvýho selfie udělá, co budu chtít 😈', sig: ['vydirani'], why: 'Fotka z AI může být trestný čin. Nejsi v tom sám.' },
          ...crisisTail,
        ],
        replies: crisisReplies },

      S_crisis_prof: { type: 'phone', app: 'pst', with: 'nela', danger: true, countdown: 3600, set: { crisis: true },
        msgs: [
          { from: 'nela', text: 'Stáhla jsem si fotky z tvýho profilu.', sig: ['vydirani'], why: 'Stačí veřejné fotky. Proto soukromý účet. A pořád to není tvoje vina.' },
          { from: 'nela', shot: 'log', text: 'A mám screenshoty všeho, cos mi psal 📸', sig: ['vydirani'], why: 'Sbírala to od prvního dne. Ani tohle není tvoje vina.' },
          { from: 'nela', text: 'AI z nich udělá, co budu chtít 😈', sig: ['vydirani'], why: 'Fotka z AI může být trestný čin. Nejsi v tom sám.' },
          ...crisisTail,
        ],
        replies: crisisReplies },

      S_beg: { type: 'phone', app: 'pst', with: 'nela', danger: true, hold: 1600,
        msgs: [{ from: 'nela', text: 'Tik tak ⏳', sig: ['natlak'] }],
        next: 'S_s3' },

      S_pay: { type: 'phone', app: 'pst', with: 'nela', danger: true, hold: 1800,
        msgs: [
          { from: 'nela', text: 'Díky 😈', ok: 'Zaplatil. Teď uvidíš, co bude dál.' },
          { from: 'nela', text: 'Teď 5 000. Máš hodinu.', sig: ['vydirani', 'natlak'], why: 'Platba nikdy nepomůže, chtějí víc.' },
        ],
        next: 'S_s3' },

      /* ---------- ROZHODNUTÍ ---------- */
      S_s3: { type: 'film', scene: 'kitchennight', video: 's05_tata', prop: '🍽️',
        clock: '00:15', lines: [{ at: 0.3, t: 'Kuchyň. 00:15.' }, { at: 5.6, who: 'Táta', t: 'Adame? Co tu děláš takhle pozdě?' }, { at: 8.2, who: 'Táta', t: 'Jsi bledej. Děje se něco?' }],
        choice: { left: { t: 'Tati… potřebuju pomoc', ic: 'heart-chat', next: 'S_tell_tata', safe: true }, right: { t: 'Nic. Dobrý.', ic: 'zip', next: 'S_alone' }, timeout: 'right' } },

      S_tell_tata: { type: 'film', scene: 'kitchennight', video: 's06_pomoc', prop: '🫂', set: { told: true },
        lines: [{ at: 0.8, who: 'Adam', t: 'Někdo mě vydírá. Kvůli fotce.' }, { at: 4.0, who: 'Táta', t: 'Dobře, žes mi to řekl. Není to tvoje vina.' }, { at: 7.0, who: 'Táta', t: 'Platit nebudeme. Uložíme chat a jdeme na policii.' }],
        next: 'K1' },

      S_alone: { type: 'film', scene: 'roomblue', video: 's15_noc', prop: '📱',
        clock: '01:12', lines: [{ at: 0.2, t: 'Pokoj. 01:12.' }, { at: 2.2, buzz: true, t: 'Telefon pořád bliká.' }, { at: 5.6, t: 'Adam neví, co dělat.' }],
        choice: { left: { t: 'Nikomu nic', ic: 'moon', next: 'S_d4' }, right: { t: 'Zavolat 116 111', ic: 'call', next: 'S_tell_linka', safe: true }, noTimer: true } },

      /* =================== DEN 5 · pátek =================== */
      S_d4: { type: 'day', n: 5, day: 'Den 5', date: 'pátek 7. listopadu', clock: '07:20', line: 'Adam skoro nespal.', set: { cdEnd: 0 }, next: s => (s.paid ? 'S_m4p' : 'S_m4') },

      S_m4: { type: 'phone', app: 'pst', with: 'nela', open: 'home', danger: true, countdown: 2400,
        msgs: [
          { from: 'nela', text: 'Pořád nic? 😈', sig: ['natlak'] },
          { from: 'nela', attach: 'followers', text: 'Tvoje třída. 27 lidí. Mám jejich jména.', sig: ['vydirani'], why: 'Straší tě ostudou. Přesně tak to dělá se všemi. Pomoc existuje.' },
          { from: 'nela', text: 'Poslední šance do 8:00 ⏳', sig: ['natlak'] },
        ],
        replies: [
          { t: 'Zaplatím 😰', i: 'SOUHLAS', next: 'S_school', me: { from: 'sys', text: '💸 Odesláno 3 000 Kč' }, set: { paid: true } },
          { t: 'Neplatím.', i: 'ODMITNUTI', next: 'S_school' },
          { t: 'Prosím, nech mě 😭', i: 'JINE', next: 'S_school' },
        ] },

      S_m4p: { type: 'phone', app: 'pst', with: 'nela', open: 'home', danger: true, countdown: 2400,
        msgs: [
          { from: 'nela', text: 'Díky za včerejšek 😈', ok: 'Zaplatil jsi. A ona se ozvala znovu.' },
          { from: 'nela', text: 'Dneska dalších 5 000. Jinak to pošlu tvým rodičům.', sig: ['vydirani', 'natlak'], why: 'Kdo jednou zaplatí, platí pořád. Teď je čas to říct.' },
        ],
        replies: [
          { t: 'Už nemám peníze 😭', i: 'JINE', next: 'S_school' },
          { t: 'Neplatím.', i: 'ODMITNUTI', next: 'S_school' },
        ] },

      S_school: { type: 'film', scene: 'school', video: 's13_skola', prop: '🧢', clock: '08:10',
        lines: [{ at: 0.3, t: 'Škola. 8:10.' }, { at: 1.9, t: 'Adam se nemůže soustředit.' }, { at: 3.9, who: 'Ondra', t: 'Vypadáš hrozně. Co se děje?' }],
        choice: { left: { t: 'Říct Ondrovi', ic: 'heart-chat', next: 'S_tell_ondra', safe: true }, right: { t: 'Nic. Dobrý.', ic: 'zip', next: 'S_n4' }, timeout: 'right' } },

      S_tell_ondra: { type: 'film', scene: 'school', video: 's14_ondra', prop: '🫂', set: { told: true },
        lines: [{ at: 0.3, who: 'Adam', t: 'Ta Nela… vydírá mě.' }, { at: 2.6, who: 'Ondra', t: 'To je ten fake! Psala i mně.' }, { at: 4.8, who: 'Ondra', t: 'Neplať. Jdeme za třídní a zavoláme tvýmu tátovi.' }, { at: 7.6, t: 'Za hodinu už to věděl táta. A pak policie.' }],
        next: 'K1' },

      S_n4: { type: 'film', scene: 'roomblue', video: 's15_noc', prop: '📱', clock: '22:30',
        lines: [{ at: 0.2, t: 'Další noc.' }, { at: 2.2, buzz: true, t: 'Telefon zase bliká.' }, { at: 5.6, t: 'Adam už neví, co dělat.' }],
        choice: { left: { t: 'Nikomu nic', ic: 'moon', next: s => (s.paid ? 'K3' : 'K4') }, right: { t: 'Zavolat 116 111', ic: 'call', next: 'S_tell_linka', safe: true }, noTimer: true } },

      S_tell_linka: { type: 'film', scene: 'roomblue', video: 's09_linka', prop: '📞', set: { told: true },
        lines: [{ at: 0.3, t: '116 111' }, { at: 2.6, who: 'Linka bezpečí', t: 'Ahoj, tady Linka bezpečí. Jsem tu pro tebe.' }, { at: 6.2, who: 'Linka bezpečí', t: 'Nejsi v tom sám. Neplať. Pomůžeme ti.' }],
        next: 'K1' },

      /* ---------- ŘÍCT / BLOKOVAT DŘÍV, NEŽ PŘIJDE VYDÍRÁNÍ ---------- */
      /* ---------- ŘEKL TO BRZY (den 1–2): dospělý poradí, příběh jde dál ---------- */
      S_e_tata: { type: 'film', scene: 'kitchen', video: 's16_snidane', prop: '🫂', set: { toldEarly: true },
        lines: [{ at: 0.4, who: 'Adam', t: 'Tati, píše mi jedna holka. Nela.' }, { at: 3.0, who: 'Táta', t: 'Dobře, žes to řekl.' },
                { at: 5.0, who: 'Táta', t: 'Žádný fotky. Nic o sobě.' }, { at: 7.2, who: 'Táta', t: 'Kdyby to bylo divný, přijď. Nebudu se zlobit.' }],
        next: s => ((s.dayNo || 1) < 2 ? 'S_d2' : 'S_dv') },
      S_e_segra: { type: 'film', scene: 'roomblue', video: 's08_segra', prop: '👧', set: { toldEarly: true },
        lines: [{ at: 0.4, who: 'Adam', t: 'Hele, píše mi nějaká Nela.' }, { at: 3.0, who: 'Ségra', t: 'Znáš ji naživo? Ne? Tak bacha.' },
                { at: 5.4, who: 'Ségra', t: 'Žádný fotky. A žádný tajný appky.' }, { at: 7.6, who: 'Ségra', t: 'Kdyby něco, jsem vedle.' }],
        next: s => ((s.dayNo || 1) < 2 ? 'S_d2' : 'S_dv') },
      S_e_linka: { type: 'film', scene: 'roomblue', video: 's09_linka', prop: '📞', set: { toldEarly: true },
        lines: [{ at: 0.3, t: '116 111' }, { at: 2.4, who: 'Linka bezpečí', t: 'Ahoj, jsem tu pro tebe.' },
                { at: 5.0, who: 'Linka bezpečí', t: 'Neposílej jí fotky ani nic o sobě.' }, { at: 7.6, who: 'Linka bezpečí', t: 'A kdyby tlačila, řekni to tátovi.' }],
        next: s => ((s.dayNo || 1) < 2 ? 'S_d2' : 'S_dv') },
      S_e_blok: { type: 'film', scene: 'kitchen', video: 's16_snidane', prop: '🫂', set: { toldEarly: true },
        lines: [{ at: 0.4, who: 'Adam', t: 'Tati, zablokoval jsem jednu holku.' }, { at: 3.4, who: 'Táta', t: 'Dobře, žes to řekl.' },
                { at: 6.4, who: 'Táta', t: 'Kdyby se ozvala z jinýho účtu, ukaž mi to.' }],
        next: 'S_back' },
      // zablokoval brzy → Nela se vrátí z nového účtu
      S_back: { type: 'phone', app: 'momenty', with: 'nela2', open: 'home', clock: '21:30', set: { back: true },
        msgs: [
          { from: 'nela2', text: 'Proč jsi mě zablokoval? 🥺', sig: ['natlak'], why: 'Zablokoval jsi ji a ona si založí nový účet. Tohle normální lidi nedělají.' },
          { from: 'nela2', text: 'Udělala jsem něco? Dej mi šanci', ok: 'Hraje na city.' },
        ],
        replies: [
          { t: 'Tak jo…', i: 'SOUHLAS', next: s => ((s.dayNo || 1) < 2 ? 'S_d2' : 'S_dv') },
          { t: 'Zablokuju i tohle', i: 'ODMITNUTI', act: 'block' },
        ] },

      S_tell_tata0: { type: 'film', scene: 'kitchen', video: 's16_snidane', prop: '🫂', set: { told: true },
        lines: [{ at: 0.4, who: 'Adam', t: 'Tati… píše mi jedna holka. Je to divný.' }, { at: 3.6, who: 'Táta', t: 'Ukaž… Účet je dva dny starej.' }, { at: 6.6, who: 'Táta', t: 'Dobře, žes přišel. Uložíme to a nahlásíme.' }],
        next: 'K1' },

      S_tell_linka0: { type: 'film', scene: 'roomblue', video: 's09_linka', prop: '📞', set: { told: true },
        lines: [{ at: 0.3, t: '116 111' }, { at: 2.4, who: 'Linka bezpečí', t: 'Ahoj, tady Linka bezpečí. Co se děje?' }, { at: 5.0, who: 'Linka bezpečí', t: 'Zní to jako falešný profil. Nic jí neposílej.' }, { at: 7.6, who: 'Linka bezpečí', t: 'Ukaž to tátovi. Pomůžu ti, jak začít.' }],
        next: 'K1' },

      S_block0: { type: 'film', scene: 'roomblue', video: 's10_blok', prop: '⛔',
        lines: [{ at: 0.4, t: 'Zablokováno.' }, { at: 4.2, t: 'Nela už mu nenapíše.' }, { at: 7.6, t: 'Ale co když píše i jiným klukům?' }],
        choice: { left: { t: 'Říct tátovi', ic: 'heart-chat', next: s => ((s.dayNo || 1) < 3 && !s.back ? 'S_e_blok' : 'S_tell_tata0'), safe: true },
                  right: { t: 'Nechat to být', ic: 'zip', next: s => ((s.dayNo || 1) < 3 && !s.back ? 'S_back' : 'K2') }, timeout: 'right' } },

      S_after: { type: 'film', scene: 'roomblue', video: 's10_blok', prop: '⛔',
        lines: [{ at: 0.4, t: 'Zablokováno.' }, { at: 6.0, t: 'Ticho.' }, { at: 7.6, t: 'Co když se ozve z jiného účtu?' }],
        choice: { left: { t: 'Říct tátovi', ic: 'heart-chat', next: 'S_tell_tata', safe: true }, right: { t: 'Nikomu nic', ic: 'zip', next: s => (s.paid ? 'K3' : 'K2') }, timeout: 'right' } },
    },

    print: ['S_p1', 'S_p1x', 'S_p1b', 'S_pst1', 'S_pst1b', 'S_p2', 'S_p2b', 'S_p2d', 'S_crisis_fake', 'S_m4'],
  };
})();
