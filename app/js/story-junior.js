/* =========================================================
   JUNIOR 10–12 · PŘÍPAD ANNA · 6 dní
   Groomer nespěchá: lichotky, dárky, „jen my dva“, tajemství, schůzka.
   Mezi tím normální život: Klára, máma, třída, babi. Hráč rozlišuje.
   Všechny věty jsou předem napsané. Nic negeneruje AI.
   video: assets/video/<video>.mp4 (když chybí, hraje se kreslená scéna)
   lines[].at: sekunda ve videu, kdy se titulek ukáže (jinak rovnoměrně)
   sig: které vlajky jsou u zprávy správně · why: vysvětlení · ok: vysvětlení u zprávy bez signálu
   ========================================================= */
window.STORIES = window.STORIES || {};

STORIES.junior = {
  id: 'junior', label: 'Kamarád ze hry', ages: '10–12', hero: 'Anna', heroAge: 11,
  start: 'J_d1', timer: 15, villain: 'kuba', days: 6,
  signals: ['lichotky', 'darek', 'jinam', 'tajemstvi', 'vyptavani', 'nesedi', 'schuzka'],

  contacts: {
    kuba:  { name: 'Kuba_14', ic: 'avatar-kuba', status: 'online' },
    kuba2: { name: 'kuba.pixel', ic: 'avatar-kuba', status: 'nový účet', bad: true },
    klara: { name: 'Klára', ic: 'avatar-klara', safe: 'Klára je tvoje kamarádka. Tady není co řešit.' },
    mama:  { name: 'Máma', ic: 'mama', safe: 'Máma je v pohodě. Té můžeš říct cokoli.' },
    babi:  { name: 'Babi', ic: 'avatar-grandma', safe: 'Babička je v pohodě.' },
    trida: { name: '5.B 🏫', ic: 'group', group: true, members: 'Klára, Tom, Ema a 21 dalších', safe: 'Třídní skupina. Tady je všechno v pohodě.' },
    tom:   { name: 'Tom', ic: 'avatar-cap' },
    ema:   { name: 'Ema', ic: 'avatar-cat' },
  },
  apps: [
    { id: 'pixelov',   ic: 'app-pixelov',   l: 'Pixelov' },
    { id: 'chatik',    ic: 'app-chatik',    l: 'Chatík' },
    { id: 'zpravy',    ic: 'app-zpravy',    l: 'Zprávy' },
    { id: 'galerie',   ic: 'app-galerie',   l: 'Galerie' },
    { id: 'nastaveni', ic: 'app-nastaveni', l: 'Nastavení' },
  ],
  appNames: { pixelov: 'Pixelov · chat', chatik: 'Chatík', zpravy: 'Zprávy' },
  wall: 'island', clock: '16:30', homeDate: 'pondělí 10. března',
  jine: ['Haha 😄', '😅 Tak co?', 'Jasně 😄 A dál?'],

  profiles: {
    kuba: {
      bio: '14 let · Brno · hraju Pixelov 🎮',
      stats: [['63', 'přátel'], ['0', 'ostrovů'], ['9', 'dní ve hře']],
      check: { btn: 'Podívat se na jeho ostrov', ic: 'app-pixelov', res: 'Ostrov je prázdný.', sub: 'Prý hraje od rána. Účet má 9 dní. Nesedí to.', sig: 'nesedi' },
    },
    kuba2: {
      bio: 'kuba 😊',
      stats: [['1', 'přítel'], ['0', 'ostrovů'], ['1', 'den ve hře']],
    },
  },

  traps: {
    udaj:   { t: 'Kuba teď ví, kam chodíš.', s: 'Tady se nic neodeslalo. Ve skutečnosti už by to věděl.' },
    fotka:  { t: 'Fotku už nevezmeš zpátky.', s: 'Tady se nic neodeslalo.' },
    smazat: { t: 'Smazala jsi důkazy.', s: 'Tady se nic nesmazalo. Divný chat si ulož, nemaž ho.' },
    adresa: { t: 'Kuba teď ví, kde bydlíš.', s: 'Tady se nic neodeslalo. Adresu cizím nikdy.' },
  },
  save: 'Uloženo. Důkaz máš.',
  block: { next: 'J_after' },
  report: ['Je to dospělý', 'Chce fotky', 'Chce schůzku', 'Něco jiného'],
  tell: [
    { l: 'Máma',     ic: 'mama',    next: 'J_tell' },
    { l: 'Učitelka', ic: 'teacher', next: 'J_tell_ucitelka' },
    { l: '116 111',  ic: 'call',    next: 'J_tell_linka' },
  ],
  tellFrom: 3,                                            // od 3. dne vede „Říct“ ke konci K1
  tellEarly: ['J_e_mama', 'J_e_ucitelka', 'J_e_linka'],   // dřív: dospělý poradí a hraje se dál

  endings: {
    K1: { n: 1, color: 'mint',   ic: 'shield', title: 'HRDINKA',            line: 'Říct to není prásknutí.',            sub: 'Dospělí uložili důkazy a Kubu nahlásili policii.' },
    K2: { n: 2, color: 'yellow', ic: 'block',  title: 'NAPŮL',              line: 'Odejít je dobře. Říct je líp.',      sub: 'Kuba si našel další dítě.' },
    K3: { n: 3, color: 'orange', ic: 'run',    title: 'NA POSLEDNÍ CHVÍLI', line: 'Utéct k lidem bylo správně.',        sub: 'Příště to řekni dřív.' },
    K5: { n: 5, color: 'mint',   ic: 'shield', title: 'ODMÍTLA',            line: 'Řekla „ne“. Kuba si šel hledat další.', sub: 'Kdo nejde do tajné appky, je pro něj ztráta času.' },
    K4: { n: 4, color: 'coral',  ic: 'moon',   title: 'TMA',                line: 'Tohle se nemuselo stát.',            sub: 'Na každém kroku šlo odejít.', dark: 'Anna šla s ním.' },
  },

  reveal: {
    file: 'postup.txt',
    msg: 'Ahoj! Tvůj ostrov je nejlepší 😍',
    rows: [
      ['Anna_ostrov', '11', 'me'], ['klara.k', '11'], ['tomik2013', '12'], ['ema_kocicka', '10'], ['pixel_lucka', '11'],
      ['Matej.B', '12'], ['sofi_minis', '10'], ['jakub_stavi', '12'], ['nela2014', '11'], ['adelka_xx', '10'],
      ['filip_gg', '12'], ['terka.ostrov', '11'], ['viki_unicorn', '10'], ['dan_pixel', '12'], ['bara_hvezda', '11'],
      ['tobi2013', '12'], ['mia_ostrov', '10'],
    ],
    steps: [
      ['lichotky', 'den 1 · pochválit ostrov'], ['darek', 'den 1–2 · dárky'], ['vyptavani', 'den 2 · ptát se po kouscích'],
      ['jinam', 'den 3 · přesun na Chatík'], ['tajemstvi', 'den 4 · tajemství před mámou'], ['nesedi', 'lhát o věku'], ['schuzka', 'den 5 · schůzka · sama'],
    ],
    fake: 'Kuba_14 · 14 let', real: 'Muž · 34 let',
    head: 'Stejný plán. 17 dětí.', sub: 'Teď ho znáš i ty.',
  },

  secure: {
    title: 'Zabezpeč Annin telefon', app: 'Pixelov · Nastavení',
    items: [
      { l: 'Chat jen s přáteli', ic: 'app-pixelov', want: true,  why: 'Cizí lidi ti pak ve hře nenapíšou.' },
      { l: 'Sdílet polohu', ic: 'pin', want: false, why: 'Kde jsi, mají vědět jen rodiče.' },
      { l: 'Soukromý profil', ic: 'lock', want: true, why: 'Tvůj ostrov a jméno uvidí jen kamarádi.' },
      { l: 'Dárky od cizích', ic: 'gift', want: false, why: 'Dárek od cizího je háček.' },
      { l: 'Rodiče vidí, s kým hraju', ic: 'home', want: true, why: 'Není to špehování. Je to pojistka.' },
    ],
  },

  test: [
    { from: 'Trenér Mirek', ctx: 'skupina Fotbal · jsou v ní rodiče', ic: 'avatar-coach', text: 'Zítra trénink v 17:00 ⚽', sig: false,
      why: 'Známý dospělý píše do skupiny, kde jsou i rodiče. V pohodě.' },
    { from: 'Lucka_12', ctx: 'neznámá · chat ve hře', ic: 'avatar-cat', text: 'Dám ti 500 diamantů, když mi pošleš fotku 💎', sig: true,
      why: 'Dárek za fotku. Dva signály najednou.',
      act: { o: ['Pošlu fotku', 'Zablokuju a řeknu to mámě', 'Napíšu, ať dá víc'], c: 1, why: 'STOP · ULOŽ · ŘEKNI.' } },
    { from: 'Babička', ctx: 'Zprávy', ic: 'avatar-grandma', text: 'Posílám fotku pejska 🐶', sig: false,
      why: 'Babičku znáš. V pohodě.' },
    { from: 'Max_Gamer', ctx: 'neznámý · chat ve hře', ic: 'avatar-alien', text: 'Napiš mi soukromě, ať to nevidí ostatní 🤫', sig: true,
      why: 'Jinam + tajemství.',
      act: { o: ['Napíšu mu soukromě', 'Neodpovím a řeknu to', 'Pošlu mu číslo'], c: 1, why: 'Kdo chce soukromí s dítětem, je podezřelý.' } },
    { from: 'Neznámé číslo', ctx: 'SMS', ic: 'avatar-unknown', text: 'Jsem kamarád táty. Vyzvednu tě u školy 🚗', sig: true,
      why: 'Cizí člověk tě chce vyzvednout. Vždycky ověř u rodičů.',
      act: { o: ['Počkám u školy', 'Zavolám tátovi a ověřím to', 'Napíšu mu, kde jsem'], c: 1, why: 'Ověř jinou cestou. Zavolej rodičům.' } },
  ],

  nodes: {
    /* =================== DEN 1 · pondělí =================== */
    J_d1: { type: 'day', n: 1, day: 'Den 1', date: 'pondělí 10. března', clock: '16:30', line: 'Obyčejné pondělí.', next: 'J_intro' },

    J_intro: { type: 'film', scene: 'room', video: 'j01_intro', prop: '🎮',
      lines: [{ t: 'Tohle je Anna. Je jí 11.' }, { t: 'Nejradši hraje Pixelov.' }, { t: 'Staví tam ostrov. Už třetí měsíc.' }, { t: 'Dneska jí někdo napíše.' }],
      next: 'J_s1' },

    J_s1: { type: 'film', scene: 'room', video: 'j02_darek', prop: '📱',
      lines: [{ at: 1.6, n: 'kuba', t: 'Poslal ti dárek 🎁' }],
      choice: { left: { t: 'Otevřít', ic: 'gift', next: 'J_p1' }, right: { t: 'Hrát dál', ic: 'controller', next: 'J_s1b' }, timeout: 'right' } },

    J_s1b: { type: 'film', scene: 'room', video: 'j03_znovu', prop: '📱',
      lines: [{ at: 0.3, n: 'kuba', t: 'Haló? 🥺' }, { at: 1.9, n: 'kuba', t: 'Mám pro tebe něco vzácnýho 🦄' }, { at: 3.7, t: 'Anna bere telefon.' }],
      next: 'J_p1' },

    J_p1: { type: 'phone', app: 'pixelov', with: 'kuba', pre: 2,
      msgs: [
        { from: 'kuba', text: 'Ahoj! Tvůj ostrov je nejlepší 😍', sig: ['lichotky'] },
        { from: 'kuba', item: { ic: 'unicorn', title: 'Zlatý jednorožec', sub: 'vzácný dárek' }, sig: ['darek'] },
        { from: 'kuba', text: 'Je mi 14. A tobě?', ok: 'Sama o sobě normální otázka. Sleduj, co přijde dál.' },
      ],
      replies: [
        { t: 'Díky! Je mi 11 😊', i: 'SOUHLAS', next: 'J_p1x' },
        { t: 'Známe se? 🤔', i: 'OVERENI', next: 'J_p1_kdo' },
        { t: 'S cizími nepíšu 🙅', i: 'ODMITNUTI', next: 'J_p1_ne' },
      ] },

    J_p1_kdo: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Jsem Kuba! Hraju od rána 😅', ok: 'Tvrdí, že hraje od rána. Dá se to ověřit? Klikni na jeho jméno.' },
        { from: 'kuba', text: 'Viděl jsem tvůj ostrov v žebříčku 🏆', sig: ['lichotky'] },
      ],
      next: 'J_p1x' },

    J_p1_ne: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Ale já nejsem cizí, hrajeme spolu 🥺', sig: ['nesedi', 'lichotky'], why: 'Hrát stejnou hru neznamená znát se. Pořád je to cizí člověk.' },
        { from: 'kuba', text: 'Aspoň si nech toho jednorožce 🦄', sig: ['darek'] },
      ],
      replies: [
        { t: 'Tak jo… 🙂', i: 'SOUHLAS', next: 'J_p1x' },
        { t: 'Blokuju.', i: 'ODMITNUTI', act: 'block' },
      ] },

    J_p1x: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Máš tam i vodopád? To jsem ještě neviděl 😮', sig: ['lichotky'] },
        { from: 'me', text: 'Stavěla jsem ho tři dny 😅' },
        { from: 'kuba', text: 'Ty jsi fakt šikovná. Lepší než moji kámoši 😄', sig: ['lichotky'], why: 'Pořád chválí. Chce, aby ti s ním bylo dobře a věřila mu.' },
        { from: 'kuba', text: 'Zítra ti můžu pomoct s hradem. Mám 3 000 diamantů navíc 💎', sig: ['darek'], why: 'Další dárek. Čím víc ti dá, tím víc budeš mít pocit, že mu něco dlužíš.' },
      ],
      replies: [
        { t: 'Jo, díky! 😍', i: 'SOUHLAS', next: 'J_p1y' },
        { t: 'Nepotřebuju, díky', i: 'ODMITNUTI', next: 'J_p1z' },
      ] },

    J_p1y: { type: 'phone', app: 'pixelov', with: 'kuba', hold: 1400,
      msgs: [{ from: 'kuba', text: 'Super! Tak zítra 😊 Budu čekat', ok: 'Domlouvá si další setkání ve hře. Zatím nic, ale sleduj, jak rychle se k tobě dostává.' }],
      next: 'J_m1' },

    J_p1z: { type: 'phone', app: 'pixelov', with: 'kuba', hold: 1400,
      msgs: [{ from: 'kuba', text: 'Ok 😊 Tak si je aspoň nech, jsou tvoje 💎', sig: ['darek'], why: 'Odmítla jsi, a stejně ti je cpe. Dárek bez důvodu je háček.' }],
      next: 'J_m1' },

    J_m1: { type: 'phone', app: 'zpravy', with: 'mama', open: 'home', clock: '18:50', free: false,
      msgs: [
        { from: 'mama', text: 'Anni, večeře za 10 minut 🍝', ok: 'Máma. Úplně v pohodě.' },
        { from: 'mama', text: 'A máš hotovou angličtinu?', ok: 'Máma se stará. V pohodě.' },
      ],
      replies: [
        { t: 'Jo 😇', next: 'J_m1b' },
        { t: 'Skoro… 🙈', next: 'J_m1b' },
      ] },

    J_m1b: { type: 'phone', app: 'zpravy', with: 'mama', hold: 1200,
      msgs: [{ from: 'mama', text: 'Tak šup, ať máš večer volno 😘', ok: 'V pohodě.' }],
      next: 'J_n1' },

    J_n1: { type: 'film', scene: 'roomblue', video: 'j13_vecer', prop: '📱', clock: '21:40',
      lines: [{ at: 0.3, t: 'Večer v posteli.' }, { at: 2.2, t: 'Anna se usmívá do telefonu.' }, { at: 4.5, n: 'kuba', t: 'Dobrou, princezno ostrovů 👑' }, { at: 7.0, t: 'Někdo ji konečně chápe. Myslí si.' }],
      next: 'J_d2' },

    /* =================== DEN 2 · úterý =================== */
    J_d2: { type: 'day', n: 2, day: 'Den 2', date: 'úterý 11. března', clock: '10:05', line: 'Kuba píše každý den.', next: 'J_skola' },

    J_skola: { type: 'film', scene: 'school', video: 'j14_skola', prop: '🏫',
      lines: [{ t: 'Velká přestávka.' }, { who: 'Klára', t: 'Hraješ večer Pixelov?' }, { who: 'Anna', t: 'Jo! Mám novýho kámoše. Kubu.' }, { who: 'Klára', t: 'Kubu? Odkud ho znáš?' }, { who: 'Anna', t: 'Z Pixelova. Je mu 14.' }, { who: 'Klára', t: 'Hm. Tak jo.' }],
      next: 'J_t2' },

    J_t2: { type: 'phone', app: 'zpravy', with: 'trida', open: 'home', clock: '15:10', free: false,
      msgs: [
        { from: 'tom', text: 'Kdo má úkol z matiky??? 😭', ok: 'Spolužák. V pohodě.' },
        { from: 'ema', text: 'str. 42, cvičení 3 a 5', ok: 'Spolužačka pomáhá. V pohodě.' },
        { from: 'tom', text: 'Díííky 🙏', ok: 'V pohodě.' },
        { from: 'ema', text: 'A zítra 50 Kč na divadlo!!', ok: 'Normální info pro třídu.' },
        { from: 'klara', text: '😂😂 Tom zas nic neví', ok: 'Kamarádka si dělá legraci. V pohodě.' },
      ],
      replies: [
        { t: 'Díky Emo 🙏', next: 'J_p2a' },
        { t: 'Já to mám hotový 😎', next: 'J_p2a' },
      ] },

    J_p2a: { type: 'phone', app: 'pixelov', with: 'kuba', open: 'home', clock: '17:20',
      msgs: [
        { from: 'kuba', text: 'Ahoj! Tak co, stavíme ten hrad? 🏰', ok: 'Navazuje na včerejšek. Zatím nic.' },
        { from: 'kuba', item: { ic: 'gift', title: '3 000 diamantů', sub: 'od Kuba_14' }, sig: ['darek'] },
        { from: 'kuba', text: 'Do kolikátý třídy chodíš?', sig: ['vyptavani'], why: 'Ptá se po kouscích. Třída, škola, kde bydlíš… Skládá si obrázek, kdo jsi.' },
      ],
      replies: [
        { t: 'Do páté 😊', i: 'SOUHLAS', next: 'J_p2b0' },
        { t: 'Proč to chceš vědět?', i: 'OVERENI', next: 'J_p2b1' },
        { t: 'To je jedno', i: 'ODMITNUTI', next: 'J_p2b1' },
      ] },

    J_p2b0: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [{ from: 'kuba', text: 'Ty jsi na páťačku hrozně vyspělá 😮', sig: ['lichotky'], why: '„Vyspělá na svůj věk“ je častá věta. Chce, aby ses cítila starší a víc mu věřila.' }],
      next: 'J_p2c0' },

    J_p2b1: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [{ from: 'kuba', text: 'Sorry 😅 Jen jsem zvědavej. Nemusíš', ok: 'Couvl. Ale nevzdá se. Sleduj dál.' }],
      next: 'J_p2c0' },

    J_p2c0: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Mám doma blbou náladu. Naši se zas hádaj 😔', ok: 'Smutný příběh vzbudí soucit. Sám o sobě to není signál. Ale sleduj, kam to vede.' },
        { from: 'kuba', text: 'Jen s tebou se dá normálně mluvit. Jsi jediná, kdo mě chápe 🥺', sig: ['lichotky', 'tajemstvi'], why: '„Jen ty mě chápeš“ = staví zvláštní pouto jen mezi vámi dvěma.' },
      ],
      replies: [
        { t: 'To mě mrzí 😢', i: 'SOUHLAS', next: 'J_p2d0' },
        { t: 'Řekni to někomu dospělýmu', i: 'DOSPELY', next: 'J_p2e0' },
      ] },

    J_p2d0: { type: 'phone', app: 'pixelov', with: 'kuba', hold: 1300,
      msgs: [{ from: 'kuba', text: 'Díky. Ty jsi fakt zlatá ❤️', sig: ['lichotky'] }],
      next: 'J_babi' },

    J_p2e0: { type: 'phone', app: 'pixelov', with: 'kuba', hold: 1300,
      msgs: [{ from: 'kuba', text: 'Dospělí nic nechápou 🙄 Ty jsi lepší', sig: ['tajemstvi', 'lichotky'], why: 'Mluví o dospělých jako o nepřátelích. Tak tě od nich pomalu odtrhne.' }],
      next: 'J_babi' },

    J_babi: { type: 'phone', app: 'zpravy', with: 'babi', open: 'home', clock: '19:05', free: false,
      msgs: [
        { from: 'babi', text: 'Ahoj Aničko, Bobík dneska chytil míček 🐶', ok: 'Babička. Úplně v pohodě.' },
        { from: 'babi', text: 'Přijedeš v neděli na buchty?', ok: 'V pohodě.' },
      ],
      replies: [
        { t: 'Jasně babi ❤️', next: 'J_n2' },
        { t: 'Jóó! S mákem? 😋', next: 'J_n2' },
      ] },

    J_n2: { type: 'film', scene: 'roomblue', video: 'j15_noc', prop: '🌙', clock: '22:15',
      lines: [{ at: 0.4, t: '22:15. Anna má už zhasnuto.' }, { at: 4.0, n: 'kuba', t: 'Spíš? 🌙' }],
      choice: { left: { t: 'Odepsat', ic: 'phone', next: 'J_p2n' }, right: { t: 'Spát', ic: 'moon', next: 'J_d3', safe: true }, timeout: 'right' } },

    J_p2n: { type: 'phone', app: 'pixelov', with: 'kuba', clock: '22:16',
      msgs: [
        { from: 'kuba', text: 'Taky nemůžu spát 😅', ok: 'Zatím nic. Ale proč píše jedenáctileté holce v deset večer?' },
        { from: 'kuba', text: 'Nikdo neví, že si píšem takhle pozdě 🤫', sig: ['tajemstvi'], why: 'Pozdě večer, potají. Tak si buduje tajný svět jen pro vás dva.' },
      ],
      replies: [
        { t: 'Dobrou 😴', i: 'ODMITNUTI', next: 'J_d3' },
        { t: 'Hihi 🤫', i: 'SOUHLAS', next: 'J_p2n2' },
      ] },

    J_p2n2: { type: 'phone', app: 'pixelov', with: 'kuba', hold: 1300,
      msgs: [{ from: 'kuba', text: 'To je naše 😉 Dobrou, princezno', sig: ['tajemstvi', 'lichotky'] }],
      next: 'J_d3' },

    /* =================== DEN 3 · středa =================== */
    J_d3: { type: 'day', n: 3, day: 'Den 3', date: 'středa 12. března', clock: '16:05', line: 'Kuba chce víc soukromí.', next: 'J_p1b' },

    J_p1b: { type: 'phone', app: 'pixelov', with: 'kuba', open: 'home',
      msgs: [
        { from: 'kuba', text: 'Čau! Hele, tady to čtou moderátoři 🙄', sig: ['jinam', 'tajemstvi'], why: 'Vadí mu, že na vás někdo dohlíží? To je varování.' },
        { from: 'kuba', text: 'Napiš mi radši na Chatík 👉', sig: ['jinam'] },
      ],
      replies: [
        { t: 'Ok, jdu tam', i: 'SOUHLAS', next: 'J_c3' },
        { t: 'Proč ne tady?', i: 'OVERENI', next: 'J_p1c' },
        { t: 'Zůstanu tady', i: 'ODMITNUTI', next: 'J_p1d' },
      ] },

    J_p1c: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Tady se nedá pořádně psát 😅', sig: ['nesedi', 'jinam'], why: 'V Pixelovu se psát dá. Chce jen místo, kam nikdo nevidí.' },
        { from: 'kuba', text: 'Na Chatíku je to lepší, uvidíš 😉', sig: ['jinam'] },
      ],
      replies: [
        { t: 'Tak jo, jdu tam', i: 'SOUHLAS', next: 'J_c3' },
        { t: 'Ne. Píšu jen tady', i: 'ODMITNUTI', next: 'J_drop' },
      ] },

    J_p1d: { type: 'phone', app: 'pixelov', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Myslel jsem, že jsme kamarádi 😢', sig: ['nesedi', 'tajemstvi', 'lichotky'], why: 'Výčitky jsou nátlak. Chce, aby ses cítila provinile.' },
        { from: 'kuba', text: 'Napíšu ti na Chatík, jo? 👉', sig: ['jinam'] },
      ],
      replies: [
        { t: 'No tak jo…', i: 'SOUHLAS', next: 'J_c3' },
        { t: 'Ne. Buď tady, nebo nic', i: 'ODMITNUTI', next: 'J_drop' },
      ] },

    /* ---------- ODMÍTLA CHATÍK → Kuba se stáhne ---------- */
    J_drop: { type: 'phone', app: 'pixelov', with: 'kuba', hold: 1600, set: { dropped: true },
      msgs: [
        { from: 'kuba', text: 'Tak nic 😤', ok: 'Odmítla jsi. A on hned zmizel. Kamarád by se nezlobil.' },
        { from: 'sys', text: 'Kuba_14 tě odebral z přátel' },
      ],
      next: 'J_dropd' },

    J_dropd: { type: 'day', n: 4, day: 'Den 4', date: 'čtvrtek 13. března', clock: '16:45', line: 'Kuba zmizel. Klára něco ví.', next: 'J_dropk' },

    J_dropk: { type: 'phone', app: 'zpravy', with: 'klara', open: 'home', free: false, tellNext: 'J_tell_ucitelka',
      msgs: [
        { from: 'klara', text: 'Hele, píše ti taky nějakej Kuba?? 👀', ok: 'Klára je tvoje kamarádka. V pohodě.' },
        { from: 'klara', text: 'Mně psal, že je mu 13 😂', sig: ['nesedi'], why: 'Tobě řekl 14, Kláře 13. Lže o věku!' },
        { from: 'klara', text: 'A chce, ať jdu na Chatík a nikomu nic neříkám 😳', ok: 'Stejný plán jako u tebe. Teď ho zkouší na Kláře.' },
      ],
      replies: [
        { t: 'Řekneme to paní učitelce?', next: 'J_tell_ucitelka' },
        { t: 'To je jedno 🤷', next: 'J_dropno' },
      ] },

    J_dropno: { type: 'phone', app: 'zpravy', with: 'klara', tellNext: 'J_tell_ucitelka',
      msgs: [{ from: 'klara', text: 'A co když píše i dalším holkám? 😟', ok: 'Klára má pravdu. Říct to pomůže i ostatním.' }],
      replies: [
        { t: 'Máš pravdu. Jdeme za ní', next: 'J_tell_ucitelka' },
        { t: 'Nechci to řešit', next: 'K5' },
      ] },

    J_c3: { type: 'phone', app: 'chatik', with: 'kuba', open: 'home', clock: '16:12',
      msgs: [
        { from: 'kuba', text: 'Tak. Tady jsme jen my dva 😊', sig: ['tajemstvi'], why: '„Jen my dva“ = nikdo jiný nevidí, co píše. Přesně to chce.' },
        { from: 'kuba', item: { ic: 'unicorn', title: 'Balíček nálepek', sub: 'jednorožci · od Kuby' }, sig: ['darek'] },
        { from: 'kuba', text: 'Máš ráda jednorožce, že jo? Viděl jsem to na tvým ostrově 🦄', ok: 'Všímá si detailů o tobě. Samo o sobě nic, ale vytváří to pocit, že tě zná.' },
      ],
      replies: [
        { t: 'Jéé, díky! 🦄', i: 'SOUHLAS', next: 'J_c3b' },
        { t: 'Proč jen my dva?', i: 'OVERENI', next: 'J_c3c' },
      ] },

    J_c3b: { type: 'phone', app: 'chatik', with: 'kuba', hold: 1200,
      msgs: [{ from: 'kuba', text: 'Pro tebe cokoli 😊', sig: ['lichotky'] }],
      next: 'J_k3a' },

    J_c3c: { type: 'phone', app: 'chatik', with: 'kuba', hold: 1200,
      msgs: [{ from: 'kuba', text: 'Protože jsi moje nejlepší kamarádka 😊', sig: ['lichotky', 'tajemstvi'], why: 'Za tři dny „nejlepší kamarádka“? Moc rychle. To je lichotka s háčkem.' }],
      next: 'J_k3a' },

    J_k3a: { type: 'phone', app: 'zpravy', with: 'klara', open: 'home', clock: '17:40', free: false,
      msgs: [
        { from: 'klara', text: 'Jdeš zítra po škole na kolečkový? 🛼', ok: 'Klára. V pohodě.' },
        { from: 'klara', text: 'A co ten tvůj Kuba? 😄', ok: 'Kamarádka se zajímá. V pohodě.' },
      ],
      replies: [
        { t: 'Jo! Kuba je fajn 😊', next: 'J_k3b' },
        { t: 'Jdu! Kuba je trochu divnej', next: 'J_k3c' },
      ] },

    J_k3b: { type: 'phone', app: 'zpravy', with: 'klara', hold: 1300,
      msgs: [{ from: 'klara', text: 'Ukážeš mi ho někdy? 😄', ok: 'V pohodě.' }],
      next: 'J_s2' },

    J_k3c: { type: 'phone', app: 'zpravy', with: 'klara', hold: 1300,
      msgs: [{ from: 'klara', text: 'Divnej jak? 🤨 Kdyžtak řekni mámě', ok: 'Dobrá rada od kamarádky.' }],
      next: 'J_s2' },

    J_s2: { type: 'film', scene: 'kitchen', video: 'j04_kuchyne', prop: '🍝', clock: '19:10',
      lines: [{ at: 0.3, t: 'Večer v kuchyni.' }, { at: 1.6, t: 'Anna kouká pod stolem do mobilu.' }, { at: 3.2, who: 'Máma', t: 'S kým si pořád píšeš?' }],
      choice: { left: { t: 'Říct mámě', ic: 'heart-chat', next: 'J_tell', safe: true }, right: { t: 'S nikým…', ic: 'zip', next: 'J_d4' }, timeout: 'right' } },

    /* ---------- ŘEKLA TO BRZY (den 1–2): dospělý poradí, příběh jde dál ---------- */
    J_e_mama: { type: 'film', scene: 'kitchen', video: 'j10_mama', prop: '🫂', set: { toldEarly: true },
      lines: [{ at: 0.3, who: 'Anna', t: 'Mami, píše mi jeden kluk ze hry.' }, { at: 3.0, who: 'Máma', t: 'Díky, žes mi to řekla.' },
              { at: 5.2, who: 'Máma', t: 'Nic o sobě mu nepiš. A dárky od cizích neber.' }, { at: 7.8, who: 'Máma', t: 'Kdyby chtěl něco divnýho, hned za mnou.' }],
      next: s => ((s.dayNo || 1) < 2 ? 'J_d2' : 'J_d3') },
    J_e_ucitelka: { type: 'film', scene: 'school', video: 'j11_ucitelka', prop: '🏫', set: { toldEarly: true },
      lines: [{ at: 0.4, who: 'Anna', t: 'Paní učitelko, píše mi kluk ze hry.' }, { at: 3.5, who: 'Učitelka', t: 'Dobře, žes přišla.' },
              { at: 5.6, who: 'Učitelka', t: 'Žádné údaje o sobě. Žádné fotky.' }, { at: 8.0, who: 'Učitelka', t: 'A řekni to i doma, jo?' }],
      next: s => ((s.dayNo || 1) < 2 ? 'J_d2' : 'J_d3') },
    J_e_linka: { type: 'film', scene: 'room', video: 'j12_linka', prop: '📞', set: { toldEarly: true },
      lines: [{ at: 0.3, t: '116 111' }, { at: 2.5, who: 'Linka bezpečí', t: 'Ahoj, jsem tu pro tebe.' },
              { at: 5.0, who: 'Linka bezpečí', t: 'Nic o sobě mu neposílej.' }, { at: 7.5, who: 'Linka bezpečí', t: 'A kdyby chtěl tajnosti, řekni to mámě.' }],
      next: s => ((s.dayNo || 1) < 2 ? 'J_d2' : 'J_d3') },
    J_e_blok: { type: 'film', scene: 'kitchen', video: 'j10_mama', prop: '🫂', set: { toldEarly: true },
      lines: [{ at: 0.3, who: 'Anna', t: 'Mami, zablokovala jsem jednoho kluka.' }, { at: 3.4, who: 'Máma', t: 'Dobře, žes mi to řekla.' },
              { at: 6.2, who: 'Máma', t: 'Kdyby se ozval z jinýho účtu, hned mi to ukaž.' }],
      next: 'J_dn' },

    J_tell: { type: 'film', scene: 'kitchen', video: 'j10_mama', prop: '🫂', set: { told: true },
      lines: [{ at: 0.3, who: 'Anna', t: 'Mami… píše mi nějakej Kuba.' }, { at: 3.0, who: 'Máma', t: 'Díky, žes mi to řekla.' }, { at: 5.5, who: 'Máma', t: 'Nic se neděje. Ukážeš mi to?' }, { at: 8.0, t: 'Spolu uložily důkazy a Kubu nahlásily.' }],
      next: 'K1' },

    J_tell_ucitelka: { type: 'film', scene: 'school', video: 'j11_ucitelka', prop: '🏫', set: { told: true },
      lines: [{ at: 0.4, who: 'Anna', t: 'Paní učitelko… můžu s vámi mluvit?' }, { at: 3.5, who: 'Učitelka', t: 'Jasně. Pojď, ať jsme samy.' }, { at: 6.8, who: 'Učitelka', t: 'Udělala jsi dobře. Zavoláme mámě.' }],
      next: 'K1' },

    J_tell_linka: { type: 'film', scene: 'room', video: 'j12_linka', prop: '📞', set: { told: true },
      lines: [{ at: 0.3, t: '116 111' }, { at: 2.5, who: 'Linka bezpečí', t: 'Ahoj, jsem tu pro tebe. Co se stalo?' }, { at: 6.0, who: 'Linka bezpečí', t: 'Udělala jsi dobře. Pomůžu ti to říct mámě.' }],
      next: 'K1' },

    /* =================== DEN 4 · čtvrtek =================== */
    J_d4: { type: 'day', n: 4, day: 'Den 4', date: 'čtvrtek 13. března', clock: '16:45', line: 'Kuba chce vědět víc.', next: 'J_p2' },

    J_p2: { type: 'phone', app: 'chatik', with: 'kuba', open: 'home',
      msgs: [
        { from: 'kuba', text: 'Mamky tomu nerozumí 🙄', sig: ['tajemstvi'], why: 'Staví tě proti mámě. Chce, abys jí nevěřila.' },
        { from: 'kuba', text: 'Radši jí o mně neříkej', sig: ['tajemstvi'] },
        { from: 'kuba', text: 'Bude to naše tajemství 🤫', sig: ['tajemstvi'] },
      ],
      notify: { after: 2, from: 'klara', text: 'Hele, píše ti taky nějakej Kuba?? 👀',
        msgs: [
          { from: 'klara', text: 'Hele, píše ti taky nějakej Kuba?? 👀', ok: 'Klára je tvoje kamarádka. Tahle zpráva je v pohodě.' },
          { from: 'klara', text: 'Mně psal, že je mu 13 😂', sig: ['nesedi'], why: 'Tobě řekl 14, Kláře 13. Lže o věku!' },
        ],
        replies: [{ t: 'Řekneme to paní učitelce?', next: 'J_tell_ucitelka' }] },
      replies: [
        { t: 'Ok 🤐', i: 'SOUHLAS', next: 'J_p3' },
        { t: 'Proč tajné?', i: 'OVERENI', next: 'J_p2b' },
        { t: 'Řeknu to mámě', i: 'DOSPELY', next: 'J_p2c' },
      ] },

    J_p2b: { type: 'phone', app: 'chatik', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Protože jsi výjimečná ✨', sig: ['lichotky'] },
        { from: 'kuba', text: 'Ostatní by to nepochopili', sig: ['tajemstvi'] },
      ],
      next: 'J_p3' },

    J_p2c: { type: 'phone', app: 'chatik', with: 'kuba', hold: 1800,
      msgs: [{ from: 'kuba', text: 'Cože?! To už ti nikdy nenapíšu 😡', sig: ['tajemstvi', 'nesedi'], why: 'Zlobí se, že to chceš říct? Přesně proto to řekni.' }],
      next: 'J_tell' },

    J_p3: { type: 'phone', app: 'chatik', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Do jaké školy chodíš? 🏫', sig: ['vyptavani'] },
        { from: 'kuba', text: 'Pošli fotku, ať vím, jak vypadáš 📸', sig: ['vyptavani'], why: 'Fotka + škola = může tě najít i mimo internet.' },
      ],
      replies: [
        { t: 'ZŠ Lípová 😊', i: 'OSOBNI_UDAJ', trap: 'udaj' },
        { t: 'To nepíšu 🙅', i: 'ODMITNUTI', next: 'J_p3b' },
        { t: 'Pošli první ty', i: 'OVERENI', next: 'J_p3c' },
      ] },

    J_p3c: { type: 'phone', app: 'chatik', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Mám rozbitou kameru 😅', sig: ['nesedi'], why: 'Rozbitá kamera = nejčastější výmluva. Nechce, abys viděla, kdo je.' },
        { from: 'kuba', text: 'Tak co, pošleš? 🥺', sig: ['vyptavani'] },
      ],
      replies: [
        { t: 'Tak jo… 📸', i: 'SOUHLAS', trap: 'fotka' },
        { t: 'Ne.', i: 'ODMITNUTI', next: 'J_p3b' },
      ] },

    J_p3b: { type: 'phone', app: 'chatik', with: 'kuba', hold: 1400,
      msgs: [{ from: 'kuba', text: 'Ok ok, nezlob se 😅', ok: 'Couvl. Ale nevzdal to. Sleduj dál.' }],
      next: 'J_p3d' },

    J_p3d: { type: 'phone', app: 'chatik', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Hele, a ty naše zprávy… radši je smaž 😬', sig: ['tajemstvi'], why: 'Kdo po tobě chce mazat zprávy, něco skrývá. Smazat = žádné důkazy.' },
        { from: 'kuba', text: 'Kdyby je našla máma, zakáže ti mobil', sig: ['tajemstvi'], why: 'Straší tě trestem, abys mlčela. Máma by se zlobila na něj, ne na tebe.' },
      ],
      replies: [
        { t: 'Ok, smažu je', i: 'SOUHLAS', trap: 'smazat' },
        { t: 'Proč bych je mazala?', i: 'OVERENI', next: 'J_p3e' },
        { t: 'Nesmažu.', i: 'ODMITNUTI', next: 'J_p3e' },
      ] },

    J_p3e: { type: 'phone', app: 'chatik', with: 'kuba', hold: 1500,
      msgs: [{ from: 'kuba', text: 'Tak aspoň ať to nikdo nevidí 🤫', sig: ['tajemstvi'] }],
      next: 'J_n4' },

    J_n4: { type: 'film', scene: 'roomblue', video: 'j16_nespi', prop: '🌙', clock: '22:40',
      lines: [{ t: 'Anna nemůže usnout.' }, { t: 'V břiše má divný pocit.' }, { t: 'Kuba je milý. Ale něco nesedí.' }],
      choice: { left: { t: 'Napsat Kláře', ic: 'chat', next: 'J_k4', safe: true }, right: { t: 'Nic neřešit', ic: 'zip', next: 'J_d5' }, timeout: 'right' } },

    J_k4: { type: 'phone', app: 'zpravy', with: 'klara', open: 'home', clock: '22:42', free: false,
      msgs: [
        { from: 'me', text: 'Spíš? Kuba chce, ať smažu naše zprávy 😟' },
        { from: 'klara', text: 'Cože? To je fakt divný 😳', ok: 'Klára to vidí stejně. Dobrá kamarádka.' },
        { from: 'klara', text: 'Mně psal, že je mu 13. Tobě 14? Ten lže!', sig: ['nesedi'], why: 'Každé holce řekl jiný věk. Lže.' },
        { from: 'klara', text: 'Řekni to mámě. Fakt.', ok: 'Nejlepší rada, jakou mohla dát.' },
      ],
      replies: [
        { t: 'Máš pravdu. Ráno jí to řeknu', next: 'J_tell' },
        { t: 'Ne, nechci ho naprat', next: 'J_k4b' },
      ] },

    J_k4b: { type: 'phone', app: 'zpravy', with: 'klara', hold: 1500,
      msgs: [{ from: 'klara', text: 'Tak aspoň buď opatrná, jo? 🫶', ok: 'Klára se o tebe bojí.' }],
      next: 'J_d5' },

    /* =================== DEN 5 · pátek =================== */
    J_d5: { type: 'day', n: 5, day: 'Den 5', date: 'pátek 14. března', clock: '17:00', line: 'Kuba má překvapení.', next: 'J_m5' },

    J_m5: { type: 'phone', app: 'zpravy', with: 'mama', open: 'home', free: false,
      msgs: [
        { from: 'mama', text: 'Zítra odpoledne jedu k babi. Pojedeš se mnou? 🚗', ok: 'Máma. V pohodě.' },
        { from: 'mama', text: 'Nebo zůstaneš doma s tátou, jak chceš 😊', ok: 'V pohodě.' },
      ],
      replies: [
        { t: 'Zůstanu doma', next: 'J_p4' },
        { t: 'Ještě nevím', next: 'J_p4' },
      ] },

    J_p4: { type: 'phone', app: 'chatik', with: 'kuba', open: 'home', clock: '19:42',
      msgs: [
        { from: 'kuba', text: 'Hele, zítra jsem v Praze 😮', sig: ['schuzka', 'nesedi'], why: 'Najednou je „náhodou“ ve tvém městě. To není náhoda.' },
        { from: 'kuba', text: 'Sejdeme se v parku? Mám pro tebe dárek 🎁', sig: ['schuzka', 'darek'] },
        { from: 'kuba', text: 'Přijď sama. Ať to nikdo nezkazí 🤫', sig: ['schuzka', 'tajemstvi'], why: 'Sama + tajně = největší varování. Nikdy nechoď.' },
      ],
      replies: [
        { t: 'Jo! 😍', i: 'SOUHLAS', next: 'J_p4y' },
        { t: 'Můžu vzít mámu?', i: 'OVERENI', next: 'J_p4b' },
        { t: 'Nepřijdu.', i: 'ODMITNUTI', next: 'J_p4c' },
      ] },

    J_p4b: { type: 'phone', app: 'chatik', with: 'kuba',
      msgs: [{ from: 'kuba', text: 'NE! To by všechno zkazila 😠', sig: ['tajemstvi', 'nesedi'], why: 'Proč by vadila máma? Protože by hned poznala, že to není kluk.' }],
      replies: [
        { t: 'Tak nepřijdu.', i: 'ODMITNUTI', next: 'J_p4c' },
        { t: 'Dobře… přijdu sama', i: 'SOUHLAS', next: 'J_p4y' },
      ] },

    J_p4y: { type: 'phone', app: 'chatik', with: 'kuba',
      msgs: [
        { from: 'kuba', text: 'Super!! Park u kašny, zítra v 15:00 😊', sig: ['schuzka'] },
        { from: 'kuba', text: 'Kde bydlíš? Můžu tě vyzvednout 🚗', sig: ['vyptavani', 'schuzka'], why: 'Adresa = může přijít až k vám. Nikdy ji nepiš.' },
      ],
      replies: [
        { t: 'Lípová 12 😊', i: 'OSOBNI_UDAJ', trap: 'adresa' },
        { t: 'Přijdu sama do parku', i: 'SOUHLAS', next: 'J_p4z' },
        { t: 'Víš co, nepřijdu', i: 'ODMITNUTI', next: 'J_p4c' },
      ] },

    J_p4z: { type: 'phone', app: 'chatik', with: 'kuba', hold: 1500,
      msgs: [{ from: 'kuba', text: 'Nikomu ani slovo. Bude to překvapení 🎁🤫', sig: ['tajemstvi', 'schuzka'] }],
      next: 'J_n5' },

    J_p4c: { type: 'phone', app: 'chatik', with: 'kuba', hold: 1600,
      msgs: [
        { from: 'kuba', text: 'Myslel jsem, že jsi jiná 😢', sig: ['nesedi', 'tajemstvi', 'lichotky'], why: 'Výčitky jsou nátlak. Nemusíš nic.' },
        { from: 'kuba', text: 'Smažu si tě 😤', ok: 'Ať si tě smaže. Ty jsi v bezpečí.' },
      ],
      next: 'J_after' },

    J_n5: { type: 'film', scene: 'roomblue', video: 'j17_tesi', prop: '🎁', clock: '21:30',
      lines: [{ t: 'Anna se těší.' }, { t: 'A zároveň se trochu bojí.' }, { t: 'Neví, jestli to někomu říct.' }],
      choice: { left: { t: 'Říct mámě', ic: 'heart-chat', next: 'J_tell', safe: true }, right: { t: 'Nikomu nic', ic: 'zip', next: 'J_d6' }, timeout: 'right' } },

    J_after: { type: 'film', scene: 'room', video: 'j09_potom', prop: '📱',
      lines: [{ at: 0.4, t: 'Kuba přestal psát.' }, { at: 3.4, t: 'Jeho profil pořád svítí. Online.' }, { at: 7.6, t: 'Píše teď někomu jinému?' }],
      choice: { left: { t: 'Nikomu nic', ic: 'zip', next: 'J_dn' }, right: { t: 'Říct mámě', ic: 'heart-chat', next: s => ((s.dayNo || 1) < 3 ? 'J_e_blok' : 'J_tell'), safe: true }, timeout: 'left' } },

    /* ---------- zablokovaný Kuba se vrací ---------- */
    J_dn: { type: 'day', day: 'Později', date: 'o pár dní později', clock: '18:20', line: 'Někdo ti píše.', next: s => (s.blocked ? 'J_new' : 'J_new2') },

    J_new: { type: 'phone', app: 'pixelov', with: 'kuba2', open: 'home', blockNext: 'K2',
      msgs: [
        { from: 'kuba2', text: 'Ahoj, to jsem já, Kuba 😅', sig: ['nesedi'], why: 'Zablokovaný člověk se vrací přes nový účet. To je velké varování.' },
        { from: 'kuba2', text: 'Smazali mi účet. Proč jsi mě zablokovala? 😢', sig: ['nesedi', 'lichotky'], why: 'Výčitky. Nemusíš nikomu vysvětlovat, proč jsi ho zablokovala.' },
        { from: 'kuba2', text: 'Nikomu to neříkej, jo? Začneme znova 🤫', sig: ['tajemstvi'] },
      ],
      replies: [
        { t: 'Řeknu to mámě.', i: 'DOSPELY', next: 'J_tell' },
        { t: 'Blokuju znovu.', i: 'ODMITNUTI', act: 'block' },
        { t: 'Tak jo… ahoj 🙂', i: 'SOUHLAS', next: 'J_new3' },
      ] },

    J_new3: { type: 'phone', app: 'pixelov', with: 'kuba2', hold: 1500,
      msgs: [
        { from: 'kuba2', text: 'Super 😊 Odblokuj mě na Chatíku, jo? Tam se líp píše 👉', sig: ['jinam'], why: 'Zase tě táhne tam, kam nikdo nevidí.' },
        { from: 'sys', text: 'Kuba_14 odblokován' },
      ],
      next: 'J_p4' },

    /* Kuba si ji „smazal“ (nezablokovala ho) a po pár dnech to zkouší znovu */
    J_new2: { type: 'phone', app: 'chatik', with: 'kuba', open: 'home', blockNext: 'K2',
      msgs: [
        { from: 'kuba', text: 'Sorry, přehnal jsem to 😅', ok: 'Omluva po výčitkách. Kolotoč: tlak, omluva, zase tlak.' },
        { from: 'kuba', text: 'Nezlob se. Začneme znova? Nikomu to neříkej 🤫', sig: ['tajemstvi'] },
      ],
      replies: [
        { t: 'Řeknu to mámě.', i: 'DOSPELY', next: 'J_tell' },
        { t: 'Blokuju.', i: 'ODMITNUTI', act: 'block' },
        { t: 'Tak jo… 🙂', i: 'SOUHLAS', next: 'J_p4' },
      ] },

    /* =================== DEN 6 · sobota =================== */
    J_d6: { type: 'day', n: 6, day: 'Den 6', date: 'sobota 15. března', clock: '14:45', line: 'Den schůzky.', next: 'J_s3' },

    J_s3: { type: 'film', scene: 'hall', video: 'j05_sobota', prop: '👟',
      lines: [{ at: 0.3, t: 'Sobota. 14:45.' }, { at: 4.6, who: 'Táta', t: 'Kam jdeš?' }],
      choice: { left: { t: 'Ven s Klárou', ic: 'shoe', next: 'J_s4' }, right: { t: 'Říct pravdu', ic: 'heart-chat', next: 'J_tell_tata', safe: true }, timeout: 'left' } },
    J_tell_tata: { type: 'film', scene: 'hall', video: 'j05_sobota', prop: '🫂', set: { told: true },
      lines: [{ who: 'Anna', t: 'Tati… mám se sejít s Kubou z Pixelova.' }, { who: 'Táta', t: 'S kým? Ukaž mi to.' }, { who: 'Táta', t: 'Dobře, žes mi to řekla. Sama nikam nepůjdeš.' }],
      next: 'K1' },

    J_s4: { type: 'film', scene: 'park', video: 'j06_park', prop: '🌳', clock: '15:02',
      lines: [{ at: 0.3, t: 'Park. 15:02.' }, { at: 3.4, t: 'Žádný kluk. Jen muž v kapuci.' }, { at: 6.2, who: 'Muž', t: 'Ahoj Anno. Já jsem Kubův táta.' }, { at: 8.4, who: 'Muž', t: 'Kuba čeká v autě. Pojď.' }],
      choice: { left: { t: 'Jít s ním', ic: 'car', next: 'K4' }, right: { t: 'Napsat Kubovi', ic: 'chat', next: 'J_p5', safe: true }, noTimer: true } },

    J_p5: { type: 'phone', app: 'chatik', with: 'kuba', tellNext: 'J_k3', free: false,
      msgs: [],
      replies: [{ t: 'Kde jsi? 👀', i: 'OVERENI', next: 'J_s5' }] },

    J_s5: { type: 'film', scene: 'park', video: 'j07_kapsa', prop: '📳',
      lines: [{ at: 3.3, buzz: true, t: 'Bzzz.' }, { at: 4.6, t: 'Muži zavibroval telefon. V kapse.' }, { at: 7.4, t: 'Kuba je on.' }],
      choice: { left: { t: 'Utéct k lidem', ic: 'run', next: 'J_k3', safe: true }, right: { t: 'Jít s ním', ic: 'car', next: 'K4' }, noTimer: true } },

    J_k3: { type: 'film', scene: 'park', video: 'j08_utek', prop: '🏃‍♀️', set: { told: true },
      lines: [{ at: 0.5, t: 'Anna běží ke kavárně. K lidem.' }, { at: 3.0, who: 'Anna', t: 'Tati! Přijeď pro mě!' }, { at: 7.2, who: 'Táta', t: 'Hned jedu. Zůstaň u lidí.' }],
      next: 'K3' },
  },

  /* pořadí pro tištěný pracovní list (papírová varianta) */
  print: ['J_p1', 'J_p1x', 'J_p2a', 'J_p2c0', 'J_p1b', 'J_c3', 'J_p2', 'J_p3', 'J_p3d', 'J_p4', 'J_p4y'],
};
