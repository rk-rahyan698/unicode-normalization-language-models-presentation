import ch1 from './ch1.js';
import ch2a from './ch2a.js';
import ch2b from './ch2b.js';
import ch2c from './ch2c.js';

/**
 * Chapter dividers are short dark interstitials. They are NOT numbered: the 19
 * content slides of Version 2.0 keep their numbers 1–19 exactly.
 */
const divider = (id, code, name, slides) => ({
  id, divider: true, dark: true, chapter: name, menu: `${code} — ${name}`,
  captions: [''],
  html: `
  <div class="dark-bg"></div>
  <div class="frame divider-frame">
    <div class="kicker">Chapter ${code}</div>
    <h1 class="hero">${name}</h1>
    <div class="rule"></div>
    <ol class="div-list">${slides.map((s) => `<li><span class="mono">${String(s.num).padStart(2, '0')}</span>${s.menu.replace(/^Lit\. \d: /, '')}</li>`).join('')}</ol>
  </div>`
});

const [title, ...intro] = ch1;

export const SLIDES = [
  title,
  divider('chapter-1', '1', 'Introduction', intro),
  ...intro,
  divider('chapter-2a', '2A', 'Methodology', ch2a),
  ...ch2a,
  divider('chapter-2b', '2B', 'Literature Review', ch2b),
  ...ch2b,
  divider('chapter-2c', '2C', 'Research Gap', ch2c.slice(0, 2)),
  ...ch2c
];

export const CONTENT_SLIDES = SLIDES.filter((s) => !s.divider);
