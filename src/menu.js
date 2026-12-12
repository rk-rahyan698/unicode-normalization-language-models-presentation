/** Slide menu: chapter-grouped slide list, view options, export and shortcuts. */
export function buildMenu(deck, slides, engine) {
  const nav = document.getElementById('menu');
  const btn = document.getElementById('menuBtn');

  const groups = [];
  slides.forEach((s, i) => {
    if (s.divider || !groups.length) groups.push({ name: s.divider ? s.menu : 'Opening', items: [] });
    if (!s.divider) groups[groups.length - 1].items.push({ ...s, index: i });
  });

  const pdfUrl = `${location.pathname}?print-pdf`;
  nav.innerHTML = `
    <div class="top"><strong>Unicode Normalization &amp; LMs</strong><button class="close" aria-label="Close menu">×</button></div>
    ${groups.map((g) => `<h2>${g.name}</h2>${g.items.map((s) =>
      `<a class="item" href="#/${s.id}" data-index="${s.index}"><span class="n">${String(s.num).padStart(2, '0')}</span>${s.menu}</a>`).join('')}`).join('')}
    <h2>View</h2>
    <div class="tools">
      <label><input type="checkbox" id="rmToggle"/> Reduced motion</label>
      <button class="linkish" id="fsBtn">Fullscreen (F)</button>
      <button class="linkish" id="ovBtn">Slide overview (O)</button>
      <button class="linkish" id="notesBtn">Presenter notes window (S)</button>
      <a href="${pdfUrl}" target="_blank" rel="noopener">Export to PDF (opens print view → Save as PDF)</a>
    </div>
    <h2>Keyboard</h2>
    <div class="keys">
      <span><kbd>→</kbd> <kbd>Space</kbd></span><span>next build</span>
      <span><kbd>←</kbd></span><span>previous build</span>
      <span><kbd>R</kbd></span><span>replay this slide’s animation</span>
      <span><kbd>F</kbd></span><span>fullscreen</span>
      <span><kbd>O</kbd> / <kbd>Esc</kbd></span><span>overview on / off</span>
      <span><kbd>M</kbd></span><span>this menu</span>
      <span><kbd>S</kbd></span><span>presenter notes</span>
      <span><kbd>?</kbd></span><span>all shortcuts</span>
    </div>`;

  const open = () => { nav.hidden = false; btn.setAttribute('aria-expanded', 'true'); markCurrent(); };
  const close = () => { nav.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  const toggle = () => (nav.hidden ? open() : close());

  btn.addEventListener('click', toggle);
  nav.querySelector('.close').addEventListener('click', close);
  nav.querySelectorAll('a.item').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    deck.slide(Number(a.dataset.index), 0, -1);
    close();
  }));

  const rm = nav.querySelector('#rmToggle');
  rm.checked = document.documentElement.classList.contains('rm');
  rm.addEventListener('change', () => {
    document.documentElement.classList.toggle('rm', rm.checked);
    document.documentElement.classList.toggle('motion-ok', !rm.checked);
    try { localStorage.setItem('rm', rm.checked ? '1' : '0'); } catch { /* storage unavailable */ }
    engine.sync(true);
  });
  nav.querySelector('#fsBtn').addEventListener('click', () => {
    close();
    const el = document.documentElement;
    if (document.fullscreenElement) document.exitFullscreen(); else el.requestFullscreen?.();
  });
  nav.querySelector('#ovBtn').addEventListener('click', () => { close(); deck.toggleOverview(true); });
  nav.querySelector('#notesBtn').addEventListener('click', () => { close(); deck.getPlugin('notes')?.open(); });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !nav.hidden) close(); });

  function markCurrent() {
    const idx = deck.isReady() ? deck.getIndices().h : 0;
    nav.querySelectorAll('a.item').forEach((a) => a.classList.toggle('current', Number(a.dataset.index) === idx));
  }

  return { toggle, open, close, markCurrent };
}
