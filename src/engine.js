/**
 * Build-step engine.
 *
 * Every slide declares an ordered list of captions; caption i describes build i.
 * The engine adds (captions.length - 1) invisible Reveal fragments, so Reveal owns
 * navigation, the URL hash (#/slide-id/step) and the overview. Whenever the visible
 * fragment count changes, the slide is put into that build state:
 *   - declarative attributes (data-s / data-x / data-dim / data-cur) toggle classes,
 *   - counters ([data-count]) tween their numbers,
 *   - an optional scene.set(step) runs custom SVG/JS logic.
 * State is a pure function of the step, so backward navigation, direct hash links
 * and replay all restore exactly the same picture.
 */

const inRange = (spec, step) => {
  if (spec.includes('-')) {
    const [a, b] = spec.split('-').map(Number);
    return step >= a && step <= b;
  }
  return step === Number(spec);
};

const reducedMotion = () => document.documentElement.classList.contains('rm');

function tweenCount(el, to, instant) {
  const from = Number(el.dataset.from || 0);
  const dec = Number(el.dataset.dec || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const fmt = (v) => prefix + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
  cancelAnimationFrame(el._raf);
  const target = to ? Number(el.dataset.count) : from;
  if (instant || reducedMotion()) { el.textContent = fmt(target); el._val = target; return; }
  const start = el._val ?? from;
  const t0 = performance.now();
  const dur = 650;
  const tick = (now) => {
    const k = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    const v = start + (target - start) * e;
    el.textContent = fmt(v);
    el._val = v;
    if (k < 1) el._raf = requestAnimationFrame(tick);
  };
  el._raf = requestAnimationFrame(tick);
}

export function applyStep(section, step, { instant = false } = {}) {
  if (instant) section.classList.add('instant');

  section.querySelectorAll('[data-s]').forEach((el) => {
    el.classList.toggle('on', step >= Number(el.dataset.s));
  });
  section.querySelectorAll('[data-x]').forEach((el) => {
    el.classList.toggle('gone', step >= Number(el.dataset.x));
  });
  section.querySelectorAll('[data-dim]').forEach((el) => {
    el.classList.toggle('dim', step >= Number(el.dataset.dim));
  });
  section.querySelectorAll('[data-cur]').forEach((el) => {
    el.classList.toggle('cur', inRange(el.dataset.cur, step));
  });
  section.querySelectorAll('[data-count]').forEach((el) => {
    const host = el.closest('[data-s]');
    const visible = host ? step >= Number(host.dataset.s) : true;
    const at = el.dataset.countAt ? step >= Number(el.dataset.countAt) : visible;
    tweenCount(el, at, instant);
  });

  const scene = section._scene;
  if (scene && scene.set) scene.set(step, { instant: instant || reducedMotion() });

  const cap = section.querySelector('.caption');
  const captions = section._captions || [];
  if (cap) {
    const raw = captions[Math.min(step, captions.length - 1)] || '';
    const text = raw ? `<span>${raw}</span>` : '';
    if (instant || reducedMotion()) cap.innerHTML = text;
    else if (cap.innerHTML !== text) {
      cap.classList.add('swap');
      clearTimeout(cap._t);
      cap._t = setTimeout(() => { cap.innerHTML = text; cap.classList.remove('swap'); }, 200);
    }
  }
  section.dataset.step = step;

  if (instant) {
    void section.offsetWidth; // flush styles before re-enabling transitions
    requestAnimationFrame(() => requestAnimationFrame(() => section.classList.remove('instant')));
  }
}

/** Measure SVG path lengths so .draw strokes can animate their dash offset. */
function measurePaths(section) {
  section.querySelectorAll('.draw').forEach((p) => {
    try {
      const len = Math.ceil(p.getTotalLength ? p.getTotalLength() : 2000) + 2;
      p.style.setProperty('--len', len);
    } catch { /* element not rendered yet */ }
  });
}

export function prepareSection(section, slide) {
  section._captions = slide.captions || [''];
  const builds = Math.max(0, section._captions.length - 1);
  for (let i = 0; i < builds; i++) {
    const f = document.createElement('span');
    f.className = 'fragment build-marker';
    f.setAttribute('aria-hidden', 'true');
    f.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    section.appendChild(f);
  }
  if (slide.scene) section._scene = slide.scene(section) || null;
}

export function currentStep(section) {
  return section.querySelectorAll('.fragment.build-marker.visible').length;
}

export function createEngine(deck) {
  let replayToken = 0;

  const sync = (instant) => {
    const s = deck.getCurrentSlide();
    if (!s) return;
    if (!s._measured) { measurePaths(s); s._measured = true; }
    applyStep(s, currentStep(s), { instant });
  };

  deck.on('ready', () => {
    deck.getSlides().forEach((s) => { measurePaths(s); s._measured = true; applyStep(s, currentStep(s), { instant: true }); });
    sync(true);
  });
  deck.on('slidechanged', () => { replayToken++; sync(true); });
  deck.on('fragmentshown', () => sync(false));
  deck.on('fragmenthidden', () => sync(false));
  deck.on('overviewhidden', () => sync(true));

  /** R: replay the current slide's builds from the start up to where we are. */
  const replay = () => {
    const s = deck.getCurrentSlide();
    const target = currentStep(s);
    const token = ++replayToken;
    applyStep(s, 0, { instant: true });
    if (target === 0) {
      // nothing built yet: briefly hide & re-show content that animates on entry
      return;
    }
    const gap = reducedMotion() ? 60 : 720;
    let k = 0;
    const next = () => {
      if (token !== replayToken) return;
      k += 1;
      applyStep(s, k);
      if (k < target) setTimeout(next, gap);
    };
    setTimeout(next, 380);
  };

  /** Jump every slide to its final build (used for PDF export / print). */
  const finalizeAll = () => {
    deck.getSlides().forEach((s) => {
      measurePaths(s);
      applyStep(s, (s._captions || ['']).length - 1, { instant: true });
    });
  };

  return { replay, finalizeAll, sync };
}
