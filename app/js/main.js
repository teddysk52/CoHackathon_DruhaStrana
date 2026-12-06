/* =========================================================
   DRUHÁ STRANA · router a úvodní obrazovka
   #/            start
   #/hra/junior  #/hra/senior   (DEV: ?dev=1 a #/hra/junior/J_p3 = skok na uzel)
   #/ucitel      režim učitele
   #/tisk        papírová varianta
   #/metodika    metodika pro učitele (10 otázek)
   #/pomoc       kam se obrátit
   #/rodice      stránka pro rodiče (QR z mise domů)
   #/graf/junior mapa příběhu (graf scén a voleb, zvýrazní poslední cestu)
   #/pitch       prezentace pro porotu (←/→, N poznámky, F celá obrazovka)
   #/druha-strana/junior   ukázka odhalení pro prezentaci
   ========================================================= */
ICONS.download = '⬇️';

ICONS.mic = '🎙️'; ICONS.mask = '🎭'; ICONS.group = '👥'; ICONS.lock = ICONS.lock || '🔒';
const ARROW = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function mode(id, ic) {
  let done = null;
  try { const d = JSON.parse(localStorage.getItem('ds_done') || '{}')[id]; done = d && STORIES[id].endings[d]; } catch (e) {}
  const st = STORIES[id];
  return `<a class="mode m-${id}" href="#/hra/${id}" aria-label="${esc(st.label)}, ${st.ages} let">
            ${icon(ic, 'mode-ic')}
            ${done ? `<i class="m-done c-${done.color}" title="${esc(done.title || '')}">${icon(done.ic)}</i>` : ''}
            <span class="m-tx"><b>${nbsp(st.label)}</b><small>${st.ages} let</small></span>
            <span class="m-go">${ARROW}</span>
          </a>`;
}
function startScreen() {
  document.getElementById('app').innerHTML = `
    <div class="start grain">
      <div class="st-glow"></div>
      <main class="st-in">
        <h1 class="logo"><span class="l1">DRUHÁ</span><span class="l2">STRANA</span></h1>
        <div class="modes">
          ${mode('junior', 'controller')}
          ${mode('senior', 'phone-heart')}
        </div>
        <div class="soon" aria-label="Připravujeme">
          <small>Brzy</small>
          ${[['mic', 'Falešný hlas'], ['mask', 'Fake profil'], ['money', 'Skin za fotku'], ['group', 'Skupinový chat']]
            .map(([ic, t]) => `<span class="so-i" tabindex="0">${icon(ic)}<em>${t}</em></span>`).join('')}
        </div>
      </main>
      <footer class="st-foot">
        <span class="hint">${icon('headphones')} Sluchátka</span>
        <nav>
          <a href="#/ucitel">Pro učitele</a>
          <a href="#/pomoc" class="sos-link">${icon('call')} 116 111</a>
        </nav>
      </footer>
    </div>`;
}

function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [a, b, c] = h.split('/');
  Game.stop();
  if (a !== 'ucitel' && a !== 'tisk' && a !== 'metodika') Teacher.leave();
  if (a !== 'pitch') Pitch.leave();
  window.scrollTo(0, 0);
  if (a === 'hra' && STORIES[b]) {
    sfx('tap');
    Game.start(b, { node: DEV && c ? c : undefined });
  } else if (a === 'ucitel') Teacher.render();
  else if (a === 'tisk') Teacher.print(b);
  else if (a === 'metodika') Teacher.method();
  else if (a === 'pomoc') Screens.helpStandalone();
  else if (a === 'rodice') Screens.parents();
  else if (a === 'pitch') Pitch.start(b);
  else if (a === 'graf') Graph.render(b);
  else if (a === 'druha-strana' && STORIES[b]) Screens.demoReveal(b);
  else startScreen();
}

window.addEventListener('hashchange', route);
route();

/* ?auto=safe|pay|silent: automatický hráč pro testování (app/tools/autoplay.js) */
if (/[?&]auto=/.test(location.search)) { const sc = document.createElement('script'); sc.src = 'tools/autoplay.js'; document.body.appendChild(sc); }

/* 3D ikony načíst na pozadí, aby se emoji neproblikly; chybějící si zapamatovat */
(window.requestIdleCallback || (f => setTimeout(f, 600)))(() => {
  Object.keys(ICONS).forEach(n => {
    if (ICON_FAIL.has(n)) return;
    const im = new Image(); im.decoding = 'async';
    im.onerror = () => ICON_FAIL.add(n);
    im.src = 'assets/icons/' + n + '.png';
  });
});

/* offline (PWA): funguje jen přes http(s), ne ze souboru */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
