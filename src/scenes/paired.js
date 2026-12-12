/**
 * Slide 9 — paired model evaluation.
 * Two canonically equivalent versions of the same item go through the same model;
 * their answers are compared, then aggregated into Δ (accuracy drop) and κ
 * (answer consistency). Aggregate graphics are ILLUSTRATIVE (no results exist yet)
 * and are labelled as such in the figure.
 */
export function pairedScene(section) {
  const host = section.querySelector('#paired-stage');

  // deterministic illustrative pattern for the consistency grid (no data behind it)
  const grid = Array.from({ length: 60 }, (_, i) => ((i * 37) % 60) < 6);

  host.innerHTML = `
  <svg viewBox="0 0 1120 770" role="img" aria-label="Paired evaluation of two equivalent inputs">
    <!-- benchmarks -->
    <g data-s="1" class="up">
      <text x="0" y="24" class="t-mono t-muted" style="font-size:16px">BENCHMARKS · 900 items / language × 5 forms</text>
      ${[['Belebele', 'QA'], ['FLORES-200', 'MT'], ['MGSM', 'Math']].map(([b, t], i) => `
        <rect x="${i * 250}" y="40" width="232" height="56" rx="28" class="box"/>
        <text x="${i * 250 + 116}" y="75" text-anchor="middle" style="font-size:21px"><tspan style="font-weight:600">${b}</tspan> <tspan class="t-muted">(${t})</tspan></text>`).join('')}
    </g>

    <!-- inputs -->
    <g data-s="2" class="left">
      <rect x="0" y="150" width="300" height="80" rx="10" class="box-blue"/>
      <text x="20" y="184" style="font-size:20px;font-weight:600">Item k · Form A</text>
      <text x="20" y="212" class="t-mono t-muted" style="font-size:15px">original encoding</text>
      <rect x="0" y="270" width="300" height="80" rx="10" class="box-red"/>
      <text x="20" y="304" style="font-size:20px;font-weight:600">Item k · Form B</text>
      <text x="20" y="332" class="t-mono t-muted" style="font-size:15px">equivalent variant</text>
    </g>
    <path d="M310 190 C 380 190, 380 250, 440 250" class="wire draw" data-s="2"/>
    <path d="M310 310 C 380 310, 380 250, 440 250" class="wire draw" data-s="2"/>
    <g data-s="2" class="pop">
      <rect x="440" y="180" width="220" height="140" rx="12" class="box-dark"/>
      <text x="550" y="240" text-anchor="middle" class="t-white" style="font-size:24px;font-weight:600">Same model</text>
      <text x="550" y="270" text-anchor="middle" style="font-size:16px;fill:#bbb">1 of 12 open LLMs</text>
    </g>
    <circle class="mover pdot" data-k="0" r="10" fill="var(--blue)" stroke="#fff" stroke-width="2"/>
    <circle class="mover pdot" data-k="1" r="10" fill="var(--red)" stroke="#fff" stroke-width="2"/>

    <!-- outputs -->
    <path d="M660 220 H740" class="wire draw" data-s="3"/>
    <path d="M660 280 H740" class="wire draw" data-s="3"/>
    <g data-s="3" class="left">
      <rect x="740" y="190" width="200" height="56" rx="8" class="box-green"/>
      <text x="760" y="226" style="font-size:20px">answer <tspan class="t-mono" style="font-weight:600">B</tspan>  ✓</text>
      <rect x="740" y="256" width="200" height="56" rx="8" class="box-red"/>
      <text x="760" y="292" style="font-size:20px">answer <tspan class="t-mono" style="font-weight:600">C</tspan>  ✗</text>
      <text x="960" y="244" class="t-red" style="font-size:40px">≠</text>
      <text x="740" y="340" class="t-mono t-muted" style="font-size:14px">schematic outcome for one item</text>
    </g>

    <!-- aggregate: accuracy drop -->
    <g data-s="4" class="up">
      <text x="0" y="420" style="font-size:22px;font-weight:600">Accuracy drop (Δ)</text>
      <line x1="0" y1="690" x2="340" y2="690" stroke="var(--ink)" stroke-width="2"/>
      <rect x="40" y="470" width="100" height="220" fill="var(--ink)" class="vbar" data-s="4"/>
      <rect x="200" y="512" width="100" height="178" fill="var(--red)" class="vbar" data-s="4"/>
      <text x="90" y="720" text-anchor="middle" style="font-size:17px">Original</text>
      <text x="250" y="720" text-anchor="middle" style="font-size:17px">Variant</text>
      <path d="M318 470 H332 V512 H318" class="wire-red"/>
      <text x="340" y="498" class="t-red t-mono" style="font-size:22px;font-weight:600">Δ</text>
      <text x="0" y="750" class="t-mono t-muted" style="font-size:14px">Δ = acc(original) − acc(variant)</text>
    </g>

    <!-- aggregate: consistency -->
    <g data-s="5" class="up">
      <text x="420" y="420" style="font-size:22px;font-weight:600">Answer consistency (κ)</text>
      ${grid.map((d, i) => `<rect x="${420 + (i % 12) * 30}" y="${446 + Math.floor(i / 12) * 30}" width="24" height="24" rx="3"
          fill="${d ? 'var(--red)' : 'var(--green)'}" class="pop" data-s="5" style="transition-delay:${(i % 12) * 25 + Math.floor(i / 12) * 40}ms"/>`).join('')}
      <text x="420" y="620" class="t-muted" style="font-size:16px"><tspan fill="var(--green)">■</tspan> same answer   <tspan fill="var(--red)">■</tspan> answer changed</text>
      <text x="420" y="650" class="t-mono t-muted" style="font-size:14px">κ = share of identical answers across encodings</text>
    </g>

    <!-- dual scoring -->
    <g data-s="6" class="up">
      <text x="820" y="420" style="font-size:22px;font-weight:600">Dual scoring</text>
      <text x="820" y="452" class="t-muted" style="font-size:16px">log-likelihood of each option</text>
      ${[['A', 46], ['B', 120], ['C', 92], ['D', 30]].map(([o, w], i) => `
        <text x="820" y="${486 + i * 34}" class="t-mono" style="font-size:17px">${o}</text>
        <rect x="846" y="${472 + i * 34}" width="${w * 1.6}" height="20" rx="3" fill="${o === 'B' ? 'var(--blue)' : '#c9c7bf'}" class="bar-fill" data-s="6"/>`).join('')}
      <text x="820" y="640" class="t-muted" style="font-size:16px">generated output</text>
      <rect x="820" y="652" width="270" height="44" rx="6" class="box"/>
      <text x="836" y="681" class="t-mono" style="font-size:17px">“Answer: B”</text>
    </g>

    <g data-s="4"><text x="1120" y="760" text-anchor="end" class="t-mono t-muted" style="font-size:14px">aggregate panels are illustrative — no results yet</text></g>
  </svg>`;

  const dots = [...host.querySelectorAll('.pdot')];
  const pos = (k, step) => {
    if (step < 2) return [150, k ? 310 : 190, 0];
    if (step === 2) return [550, 250, 1];
    return [k ? 840 : 840, k ? 284 : 218, 0];
  };
  return {
    set(step) {
      dots.forEach((d) => {
        const k = +d.dataset.k;
        const [x, y, o] = pos(k, step);
        d.style.transitionDelay = `${k * 120}ms`;
        d.style.transform = `translate(${x}px, ${y}px)`;
        d.style.opacity = o;
      });
    }
  };
}
