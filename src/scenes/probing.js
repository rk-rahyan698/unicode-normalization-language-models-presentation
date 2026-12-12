/**
 * Slide 10 — layer-wise hidden-state probing.
 * Two encodings of the same sentence run through the same transformer.
 * Their sub-token counts differ (2 vs 3), so the target word's sub-token states
 * are pooled into one vector per layer before computing cosine similarity.
 * The convergence curves are an ILLUSTRATIVE expected pattern (hypothesis for RQ4).
 */
const LAYERS = 6;

export function probingScene(section) {
  const host = section.querySelector('#probe-stage');
  const colA = { x: 70, toks: ['হ', 'য়'] };           // Form A: 2 sub-tokens (schematic)
  const colB = { x: 360, toks: ['হ', 'য', '়'] };      // Form B: 3 sub-tokens (schematic)
  const layerY = (l) => 560 - l * 74;                   // l = 1..LAYERS
  const tokY = 700, embY = 610;

  const tokenRow = (c, cls, step) => c.toks.map((t, i) => {
    const w = c.toks.length === 2 ? 110 : 72;
    const x = c.x + i * (w + 8);
    return `<g data-s="${step}" class="pop" style="transition-delay:${i * 90}ms">
      <rect x="${x}" y="${tokY}" width="${w}" height="50" rx="6" class="${cls}"/>
      <text x="${x + w / 2}" y="${tokY + 35}" text-anchor="middle" class="t-bn" style="font-size:26px">${/\p{M}/u.test(t) ? '◌' + t : t}</text></g>`;
  }).join('');

  const vec = (x, y, seed, step, delay = 0) => `<g data-s="${step}" class="pop" style="transition-delay:${delay}ms">${
    Array.from({ length: 8 }, (_, i) => {
      const v = Math.abs(Math.sin(seed * 12.9898 + i * 78.233)) ;
      return `<rect x="${x + i * 13}" y="${y}" width="11" height="22" rx="2" fill="var(--blue)" opacity="${0.25 + v * 0.75}"/>`;
    }).join('')}</g>`;

  // illustrative curves in plot coordinates
  const px = (l) => 730 + (l - 1) * (300 / (LAYERS - 1));
  const py = (c) => 560 - c * 360;
  const freq = [0.42, 0.74, 0.9, 0.95, 0.965, 0.97];
  const rare = [0.3, 0.34, 0.4, 0.5, 0.6, 0.66];
  const path = (arr) => arr.map((c, i) => `${i ? 'L' : 'M'}${px(i + 1).toFixed(1)} ${py(c).toFixed(1)}`).join(' ');

  host.innerHTML = `
  <svg viewBox="0 0 1130 780" role="img" aria-label="Two encodings passing through transformer layers, compared with cosine similarity">
    <!-- stage labels -->
    ${[['Input', tokY + 32, 1], ['Embeddings', embY + 16, 2], ['Hidden states', layerY(LAYERS) - 20, 4]].map(([t, y, s]) =>
      `<text x="0" y="${y}" class="t-mono t-muted" style="font-size:14px" data-s="${s}">${t.toUpperCase()}</text>`).join('')}

    <!-- column headers -->
    <text x="${colA.x}" y="${tokY + 76}" class="t-blue" style="font-size:18px;font-weight:600" data-s="1">Form A · 2 sub-tokens (schematic)</text>
    <text x="${colB.x}" y="${tokY + 76}" class="t-red" style="font-size:18px;font-weight:600" data-s="1">Form B · 3 sub-tokens (schematic)</text>
    ${tokenRow(colA, 'box-blue', 1)}
    ${tokenRow(colB, 'box-red', 1)}

    <!-- embeddings -->
    ${vec(colA.x + 50, embY, 1, 2)} ${vec(colB.x + 70, embY, 2, 2, 120)}

    <!-- layer slabs -->
    ${Array.from({ length: LAYERS }, (_, i) => {
      const l = i + 1;
      return `<g data-s="3" class="up" style="transition-delay:${i * 70}ms">
        <rect x="${colA.x - 14}" y="${layerY(l)}" width="260" height="46" rx="6" class="box-soft"/>
        <rect x="${colB.x - 14}" y="${layerY(l)}" width="260" height="46" rx="6" class="box-soft"/>
        <text x="${colA.x - 24}" y="${layerY(l) + 29}" text-anchor="end" class="t-mono t-muted" style="font-size:13px">L${l === LAYERS ? 'n' : l}</text>
      </g>`;
    }).join('')}
    <text x="${(colA.x + colB.x + 246) / 2}" y="${layerY(LAYERS) - 48}" text-anchor="middle" class="t-muted" style="font-size:16px" data-s="3">same weights, run twice</text>

    <!-- flowing activations -->
    ${[colA, colB].map((c, ci) => Array.from({ length: 3 }, (_, j) =>
      `<circle class="mover flow" data-c="${ci}" data-j="${j}" r="7" fill="${ci ? 'var(--red)' : 'var(--blue)'}"/>`).join('')).join('')}

    <!-- pooled hidden states per layer -->
    ${Array.from({ length: LAYERS }, (_, i) => vec(colA.x + 70, layerY(i + 1) + 12, 10 + i, 4, i * 60) + vec(colB.x + 70, layerY(i + 1) + 12, 10 + i + (i < 2 ? 3.3 : 0.02 * i), 4, i * 60)).join('')}

    <!-- alignment brackets -->
    <g data-s="4" class="up">
      <path d="M${colA.x} ${tokY - 10} v-8 H${colA.x + 228} v8" class="wire-blue"/>
      <path d="M${colB.x} ${tokY - 10} v-8 H${colB.x + 232} v8" class="wire-red"/>
      <text x="${colA.x}" y="${tokY - 26}" class="t-muted" style="font-size:14px">pool target-word span →</text>
      <text x="${colB.x}" y="${tokY - 26}" class="t-muted" style="font-size:14px">pool target-word span →</text>
    </g>

    <!-- cosine at one layer -->
    <g data-s="5" class="pop">
      <rect x="${colA.x - 18}" y="${layerY(3) - 4}" width="${colB.x - colA.x + 268}" height="54" rx="8" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="6 5"/>
    </g>
    <g data-s="5" class="up">
      <rect x="620" y="40" width="490" height="110" rx="10" class="box"/>
      <path d="M660 130 L760 62" class="wire-blue"/><path d="M660 130 L790 104" class="wire-red"/>
      <path d="M700 104 A 46 46 0 0 1 708 122" fill="none" stroke="var(--ink)" stroke-width="2"/>
      <text x="714" y="112" style="font-size:16px">θ</text>
      <text x="820" y="88" style="font-size:20px">cos θ = <tspan class="t-mono">h<tspan baseline-shift="sub" style="font-size:13px">A</tspan>·h<tspan baseline-shift="sub" style="font-size:13px">B</tspan></tspan></text>
      <text x="884" y="120" class="t-mono" style="font-size:16px">‖h<tspan baseline-shift="sub" style="font-size:12px">A</tspan>‖ ‖h<tspan baseline-shift="sub" style="font-size:12px">B</tspan>‖</text>
      <line x1="880" y1="96" x2="1000" y2="96" stroke="var(--ink)" stroke-width="1.5"/>
    </g>

    <!-- convergence plot -->
    <g data-s="6" class="up">
      <text x="${px(1)}" y="${py(1) - 22}" style="font-size:19px;font-weight:600">Expected layer-wise convergence</text>
      <line x1="${px(1)}" y1="${py(0)}" x2="${px(LAYERS) + 10}" y2="${py(0)}" stroke="var(--ink)" stroke-width="2"/>
      <line x1="${px(1)}" y1="${py(0)}" x2="${px(1)}" y2="${py(1)}" stroke="var(--ink)" stroke-width="2"/>
      <line x1="${px(1)}" y1="${py(0.9)}" x2="${px(LAYERS)}" y2="${py(0.9)}" class="grid-line" stroke-dasharray="4 5"/>
      <text x="${px(1) - 8}" y="${py(1) + 6}" text-anchor="end" class="t-mono t-muted" style="font-size:13px">1</text>
      <text x="${px(1) - 8}" y="${py(0) + 4}" text-anchor="end" class="t-mono t-muted" style="font-size:13px">0</text>
      <text x="${px(1) - 30}" y="${py(0.5)}" class="t-muted" style="font-size:14px" transform="rotate(-90 ${px(1) - 30} ${py(0.5)})" text-anchor="middle">cosine</text>
      <text x="${px(1)}" y="${py(0) + 26}" class="t-mono t-muted" style="font-size:13px">L1 (embed)</text>
      <text x="${px(3.5)}" y="${py(0) + 26}" text-anchor="middle" class="t-mono t-muted" style="font-size:13px">middle</text>
      <text x="${px(LAYERS)}" y="${py(0) + 26}" text-anchor="end" class="t-mono t-muted" style="font-size:13px">final</text>
    </g>
    <path d="${path(freq)}" class="wire draw" style="stroke-width:3.5" data-s="6"/>
    <g data-s="6" class="up"><text x="${px(LAYERS) + 14}" y="${py(0.97) + 5}" style="font-size:15px;font-weight:600">frequent</text></g>
    <path d="${path(rare)}" class="wire draw dashed" style="stroke-width:3;stroke:var(--muted)" data-s="7"/>
    <g data-s="7" class="up"><text x="${px(LAYERS) + 14}" y="${py(0.66) + 5}" class="t-muted" style="font-size:15px;font-weight:600">rare</text></g>
    <g data-s="6"><rect x="${px(1)}" y="${py(0) + 40}" width="300" height="30" rx="4" fill="var(--red-soft)" stroke="var(--red)"/>
      <text x="${px(1) + 150}" y="${py(0) + 61}" text-anchor="middle" class="t-red t-mono" style="font-size:14px">ILLUSTRATIVE HYPOTHESIS · NOT A RESULT</text></g>
  </svg>`;

  const flows = [...host.querySelectorAll('.flow')];
  return {
    set(step, { instant }) {
      flows.forEach((f) => {
        const c = +f.dataset.c, j = +f.dataset.j;
        const x = (c ? colB.x : colA.x) + 60 + j * 60;
        const y = step >= 3 ? layerY(LAYERS) + 23 : embY + 10;
        f.style.transitionDuration = instant ? '0ms' : '650ms';
        f.style.transitionDelay = `${j * 80 + c * 40}ms`;
        f.style.transform = `translate(${x}px, ${y}px)`;
        f.style.opacity = step === 3 ? 1 : 0;
      });
    }
  };
}
