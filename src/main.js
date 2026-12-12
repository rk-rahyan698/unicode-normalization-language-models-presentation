import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/400-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/noto-sans-bengali/400.css';
import '@fontsource/noto-sans-bengali/600.css';

import 'reveal.js/dist/reveal.css';
import './styles/theme.css';
import './styles/animation.css';
import './styles/slides.css';
import './styles/ui.css';

import Reveal from 'reveal.js';
import Notes from 'reveal.js/plugin/notes/notes.esm.js';

import { SLIDES } from './slides/index.js';
import { prepareSection, createEngine } from './engine.js';
import { buildMenu } from './menu.js';

const TOTAL = SLIDES.filter((s) => !s.divider).length; // 19
const isPrint = /print-pdf/gi.test(window.location.search);
if (isPrint) document.documentElement.classList.add('print-pdf');

// Reduced motion: honour the OS setting, allow an explicit override (?motion=reduced|full)
const params = new URLSearchParams(location.search);
const storedRm = (() => { try { return localStorage.getItem('rm'); } catch { return null; } })();
const wantRm = params.get('motion') === 'reduced' || storedRm === '1' ||
  (storedRm === null && matchMedia('(prefers-reduced-motion: reduce)').matches);
if (wantRm) document.documentElement.classList.add('rm');
else if (storedRm === '0' || params.get('motion') === 'full') document.documentElement.classList.add('motion-ok');

// ---- Build the DOM from slide modules ----
const root = document.getElementById('slides');
SLIDES.forEach((slide) => {
  const sec = document.createElement('section');
  sec.id = slide.id;
  sec.dataset.num = slide.num || '';
  sec.dataset.chapter = slide.chapter || '';
  if (slide.dark) { sec.classList.add('dark'); sec.dataset.state = 'dark-slide'; sec.dataset.backgroundColor = '#161616'; }
  if (slide.divider) sec.classList.add('divider');
  sec.innerHTML = slide.html;
  root.appendChild(sec);
});
// Scenes are mounted after insertion so they can query their stage elements.
[...root.children].forEach((sec, i) => prepareSection(sec, SLIDES[i]));

// ---- Reveal ----
const deck = new Reveal({
  width: 1920,
  height: 1080,
  margin: 0.02,
  minScale: 0.1,
  maxScale: 2.5,
  center: false,
  hash: true,
  respondToHashChanges: true,
  fragmentInURL: true,
  history: false,
  controls: true,
  controlsTutorial: false,
  progress: true,
  overview: true,
  touch: true,
  scrollActivationWidth: null,      // keep slide mode (swipe = next/previous build) on phones
  transition: 'fade',
  transitionSpeed: 'fast',
  backgroundTransition: 'fade',
  pdfSeparateFragments: false,
  pdfMaxPagesPerSlide: 1,
  showNotes: false,
  slideNumber: (slide) => (slide && slide.dataset.num ? [String(slide.dataset.num).padStart(2, '0'), '/', TOTAL] : ['', '', '']),
  plugins: [Notes]
});

const engine = createEngine(deck);
const menu = buildMenu(deck, SLIDES, engine);

deck.addKeyBinding({ keyCode: 82, key: 'R', description: 'Replay animation' }, () => engine.replay());
deck.addKeyBinding({ keyCode: 77, key: 'M', description: 'Slide menu' }, () => menu.toggle());

deck.on('slidechanged', (e) => {
  document.body.classList.toggle('on-dark', e.currentSlide.classList.contains('dark'));
  menu.markCurrent();
});
deck.on('ready', (e) => {
  document.body.classList.toggle('on-dark', e.currentSlide.classList.contains('dark'));
  if (isPrint) engine.finalizeAll();
  menu.markCurrent();
  window.__deck = deck; // for automated tests
});

// Fonts change text metrics: re-layout once they are ready.
document.fonts?.ready.then(() => deck.isReady() && deck.layout());

deck.initialize();
