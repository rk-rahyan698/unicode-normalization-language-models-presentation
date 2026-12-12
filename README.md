# Unicode Normalization and Language Models — Interactive Thesis Proposal

An interactive, animated lecture-style presentation of the thesis proposal
**“Unicode Normalization and Language Models: Measuring How Canonically Equivalent
Encodings Affect Tokenization, Accuracy, and Internal Representations”**
(Department of CSE, United International University · Supervisor: Muhammad Anwarul Azim · November 2026).

The 19 slides follow *Version 2.0* of the proposal exactly. Each press of **→ / Space**
reveals the next step of a custom SVG/JavaScript animation that explains one research idea.

- Static site: Vite + Reveal.js 5, vanilla ES modules, hand-written SVG. No backend.
- One codebase deploys to **Vercel** (served from `/`) and **GitHub Pages** (served from `/<repo>/`).

---

## Quick start

```bash
npm install       # install dependencies
npm run dev       # local dev server  → http://localhost:5173
npm run build     # production build  → dist/   (base "/", used by Vercel)
npm run build:pages   # production build with the GitHub Pages sub-path
npm run preview   # serve dist/ locally
```

Requires Node.js 18 or newer.

## Controls

| Key | Action |
|---|---|
| → / Space | next build (next animation step) |
| ← | previous build |
| R | replay the current slide’s animation from the start |
| F | fullscreen |
| O | slide overview · Esc to leave |
| M | slide menu (chapters, reduced-motion toggle, PDF export) |
| S | presenter notes window |
| ? | all shortcuts |

Also: progress bar, slide numbers (01–19), on-screen arrows, swipe on touch devices,
and URL hash links to any slide **and build**, e.g. `#/method-2-variant-generator/4`.

**Reduced motion** follows the operating-system setting; override it in the menu or with
`?motion=reduced` / `?motion=full`.

**PDF export:** open `?print-pdf` (menu → *Export to PDF*), then print → *Save as PDF*
with margins “None” and background graphics on. Every slide is exported at its final build.

## Project structure

```
index.html                  Reveal container, menu button
src/
  main.js                   builds the DOM from slide modules, configures Reveal
  engine.js                 build-step engine (fragments → declarative states, captions, replay)
  menu.js                   slide menu, view options, PDF link, shortcut list
  slides/                   slide CONTENT, one module per chapter
    ch1.js  ch2a.js  ch2b.js  ch2c.js  index.js  helpers.js
  scenes/                   custom SVG ANIMATIONS (one per signature slide)
    problem.js              slide 2  — Bengali code points → bytes → tokenizer → NFC
    prevalence.js           slide 7  — corpus scanner pipeline
    variants.js             slide 8  — five encoding forms → three tokenizer front-ends
    paired.js               slide 9  — paired model evaluation, Δ and κ
    probing.js              slide 10 — two inputs through transformer layers, cosine similarity
  data/references.js        the 15 reviewed papers with verified links
  styles/                   theme.css · animation.css · slides.css · ui.css
public/assets/              static SVG assets (favicon, figures)
docs/PRESENTATION.md        slide-by-slide build guide and review notes
.github/workflows/          CI build + GitHub Pages deployment
vercel.json                 Vercel build settings
```

### How animation works

Each slide lists its captions; caption *i* describes build *i*. The engine inserts one
invisible Reveal fragment per build, so Reveal handles keyboard, touch, overview and the
URL hash. On every change the slide is put into the state for that step:

- `data-s="k"` — element appears from step *k* (with `.up`, `.left`, `.pop` motion variants)
- `data-x="k"` — element leaves at step *k*
- `data-dim="k"` — element recedes at step *k*
- `data-cur="a-b"` — bullet is emphasised while *a ≤ step ≤ b*
- `data-count="n"` — number counts up when its container appears
- `.draw` — SVG path draws itself (stroke-dash animation)
- `scene.set(step)` — custom JavaScript for moving tokens, dots and vectors

Because state is a pure function of the step, going backwards, jumping by hash link,
exporting to PDF and replaying (R) all produce the same picture. Durations are 250–650 ms;
nothing autoplays.

Unicode facts on slides 2, 7 and 8 (code points, UTF-8 bytes, NFC/NFD/NFKC results,
number of distinct tokenizer inputs) are **computed in the browser** with
`String.prototype.normalize` and `TextEncoder`, not typed in.

## Deployment

### Vercel
`vercel.json` sets: framework Vite, `npm install`, `npm run build`, output `dist`.
Import the GitHub repository at <https://vercel.com/new>; every push to `main` redeploys
production and every pull request gets a preview URL.

### GitHub Pages
`.github/workflows/deploy-pages.yml` builds with `BASE_PATH=/<repo>/` and deploys with
`actions/deploy-pages`. One-time setup: **Settings → Pages → Source: GitHub Actions**.
On GitHub’s free plan Pages requires a **public** repository; the deploy job is skipped
while the repository is private, so CI stays green.

## Research integrity

- All statistics, terminology and the 15 references come from Version 2.0.
- Graphics are labelled by evidence type: **pilot evidence** (slide 3, 7), **illustrative /
  schematic** (token IDs on slide 2, aggregate panels on slide 9, convergence curves on
  slide 10 — an expected pattern, not a result), and **example values** (Holm p-values on slide 11).
- Items flagged for author review are listed in `docs/PRESENTATION.md`.
