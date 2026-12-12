import { frame, li, notes } from './helpers.js';
import { prevalenceScene } from '../scenes/prevalence.js';
import { variantsScene } from '../scenes/variants.js';
import { pairedScene } from '../scenes/paired.js';
import { probingScene } from '../scenes/probing.js';

const K = (n) => `Chapter 2A: Methodology (${n} of 5)`;
const CH = 'Chapter 2A — Methodology';

/* ---------- Slide 7 — Method 1 ---------- */
export const m1 = {
  id: 'method-1-prevalence-audit', num: 7, chapter: CH, menu: 'Method 1: Real-Text Prevalence Audit',
  captions: [
    'RQ1: how often do equivalent encodings actually co-occur in real text?',
    'Ingest raw corpora — Potrika news, Wikipedia and FineWeb-2 samples, across 20 scripts.',
    'Scan raw UTF-8 code points with no pre-normalization, so both spellings stay visible.',
    'Detect canonical pairs by comparing each word’s raw bytes against its NFC and NFD forms.',
    'Profile: in the Bangla pilot 0.64% of news words use the rarer form; 223 frequent words exceed 5% mixing.'
  ],
  scene: prevalenceScene,
  html: frame({
    kicker: K(1), title: 'Method 1: Real-Text Prevalence Audit',
    body: `
    <div class="split">
      <div class="stage" id="prev-stage"></div>
      <ul class="bullets sm" style="align-content:start">
        ${li('Purpose', 'Quantify how frequently equivalent encodings co-occur in real-world web and news text.', { s: 0, cur: '0' })}
        ${li('Working Principle', 'Inspects raw UTF-8 code points without pre-normalization to detect composed vs. decomposed forms.', { s: 2, cur: '2-3' })}
        ${li('Implementation', 'Scans 20 scripts across Potrika, Wikipedia, and FineWeb-2 samples.', { s: 1, cur: '1' })}
        ${li('Pilot Proof', '0.64% of Bangla news words use the rarer form; 223 frequent words exceed 5% mixing.', { s: 4, cur: '4' })}
        ${li('Expected Role', 'Establishes realistic baseline distributions for controlled benchmark perturbation.', { s: 4, cur: '4' })}
      </ul>
    </div>`
  }) + notes('Corpus Audit Workflow (RQ1). The scanner strip shows the real code points of কোথায় in both spellings. Profile figures are pilot evidence from Version 2.0; 92.9% is the maximum rarer-form share in a single outlet (slide 3).')
};

/* ---------- Slide 8 — Method 2 (signature) ---------- */
export const m2 = {
  id: 'method-2-variant-generator', num: 8, chapter: CH, menu: 'Method 2: Variant Generator & Tokenizer Audit',
  captions: [
    'One benchmark sentence. The generator turns every item, deterministically, into five paired variants.',
    'Form 1 — the original, exactly as stored in the source corpus.',
    'Form 2 — NFC. ড় and য় are composition exclusions, so NFC splits them into base + nukta.',
    'Form 3 — NFD decomposes everything, including the two-part vowel sign ো.',
    'Form 4 — the rarer natural spelling observed in news: য় typed as য + nukta.',
    'Form 5 — a stray zero-width non-joiner: invisible on screen, one extra code point.',
    'All five forms enter each of the 20 tokenizers, grouped here by front-end type.',
    'Raw byte-level BPE sees five different inputs; NFC/NFKC front-ends merge Forms 1–4 but keep the zero-width mark.',
    'RQ2 metrics: share of words whose token IDs change, and the change in tokens per word (fertility).'
  ],
  scene: variantsScene,
  html: frame({
    kicker: K(2), title: 'Method 2: Variant Generator &amp; Tokenizer Audit',
    body: `
    <div class="stage" id="variants-stage"></div>
    <ul class="bullets xs v-bullets">
      ${li('Working Principle', 'Deterministically converts every benchmark item into five paired Unicode variants.', { s: 1, cur: '1-5' })}
      ${li('Tokenizer Audit (RQ2)', 'Runs 20 tokenizers (BPE, SentencePiece, NFC-enabled) over all five paired variants.', { s: 6, cur: '6-7' })}
      ${li('Key Metrics', 'Measures percentage of words with altered token IDs and change in tokens per word (fertility).', { s: 8, cur: '8' })}
      ${li('Expected Role', 'Isolates whether a tokenizer normalizes input and quantifies resulting sequence-length overhead.', { s: 8, cur: '8' })}
    </ul>`
  }) + notes('The example sentence is “তোমার বাড়ি কোথায়?”. All code-point and byte counts, and the number of distinct inputs per front-end, are computed in the browser with String.normalize (NFC / NFKC) and TextEncoder. The SentencePiece lane uses plain NFKC; SentencePiece’s default nmt_nfkc rule set adds a few extra mappings, so real tokenizers must still be audited (that is RQ2).')
};

/* ---------- Slide 9 — Method 3 (signature) ---------- */
export const m3 = {
  id: 'method-3-paired-evaluation', num: 9, chapter: CH, menu: 'Method 3: Paired Model Evaluation',
  captions: [
    'RQ3: does the encoding change what the model answers?',
    'Three multilingual benchmarks: Belebele (QA), FLORES-200 (MT) and MGSM (Math).',
    'Paired design: the same item, in two equivalent encodings, goes into the same model.',
    'Compare the two answers. If only the encoding changed, any difference is caused by the encoding.',
    'Aggregate over items: accuracy drop Δ = original accuracy − variant accuracy.',
    'Answer consistency κ: the share of items whose answer is identical across encodings.',
    'Dual scoring: log-likelihood over options and the generated output must agree.',
    'Every model sees all 900 items × 5 forms; newly written sentences rule out memorization.'
  ],
  scene: pairedScene,
  html: frame({
    kicker: K(3), title: 'Method 3: Paired Model Evaluation (RQ3)',
    body: `
    <div class="split wide-l">
      <div class="stage" id="paired-stage"></div>
      <div class="m3-side">
        ${[['≋', 'Multilingual Benchmarks', 'Belebele (QA), FLORES-200 (MT), MGSM (Math).', 1],
           ['Δ', 'Accuracy Drop (Δ)', 'Original accuracy minus variant accuracy.', 4],
           ['κ', 'Answer Consistency (κ)', 'Share of identical answers across encodings.', 5],
           ['✓', 'Dual Scoring Check', 'Scored by log-likelihood and generated output.', 6]].map(([i, h, t, s]) =>
          `<div class="card soft mini up" data-s="${s}"><h3><span class="ico mono">${i}</span>${h}</h3><p>${t}</p></div>`).join('')}
        <ul class="bullets xs">
          ${li('Paired Design', 'Every model evaluates all 900 items per language across all five encoding forms.', { s: 2 })}
          ${li('Memorization Check', 'Repeats tests on newly written sentences to rule out benchmark contamination.', { s: 7 })}
        </ul>
      </div>
    </div>`
  }) + notes('The single-item outcome (B vs C) and the aggregate panels are illustrative only — the study has not produced RQ3 results yet. Δ and κ definitions are from Version 2.0.')
};

/* ---------- Slide 10 — Method 4 (signature) ---------- */
export const m4 = {
  id: 'method-4-hidden-state-probing', num: 10, chapter: CH, menu: 'Method 4: Layer-Wise Hidden-State Probing',
  captions: [
    'RQ4: where inside the model do two equivalent encodings become the same thing?',
    'Input: the same sentence in Form A and Form B. The tokenizer gives them different sub-token sequences.',
    'Embeddings: each sub-token becomes a vector — already different at the bottom of the network.',
    'Both sequences pass through the same transformer layers (open 1B–12B models).',
    'Lengths differ (2 vs 3 sub-tokens), so the target word’s span is pooled into one hidden state per layer.',
    'At every layer, compare the two hidden states with cosine similarity.',
    'Expected: frequent words merge in early layers — cosine rises quickly toward 1.',
    'Expected: rare words converge late or never. (Illustrative hypothesis, not a result.)',
    'This explains <i>why</i> accuracy drops when surface token sequences diverge.'
  ],
  scene: probingScene,
  html: frame({
    kicker: K(4), title: 'Method 4: Layer-Wise Hidden-State Probing',
    body: `
    <div class="split wide-l m4">
      <div class="stage" id="probe-stage"></div>
      <div class="m4-side">
      <ul class="bullets xs" style="align-content:start">
        ${li('Purpose (RQ4)', 'Locate the exact transformer layer where equivalent encodings converge internally.', { s: 0, cur: '0' })}
        ${li('Working Principle', 'Feeds identical sentences in Form A and Form B through open 1B–12B models.', { s: 1, cur: '1-4' })}
        ${li('Similarity Metric', 'Computes layer-by-layer cosine similarity between target-word hidden representations.', { s: 5, cur: '5' })}
        ${li('Expected Pattern', 'Frequent words merge in early layers; rare words converge late or never.', { s: 6, cur: '6-7' })}
        ${li('Role in Study', 'Explains <i>why</i> accuracy drops occur when surface token sequences diverge.', { s: 8, cur: '8' })}
      </ul>
      <div class="card soft align-card up" data-s="4"><b>Token alignment.</b> Form A and Form B have different sequence lengths, so hidden states are compared per <i>target-word span</i>, not per position. <span class="status hyp">pooling rule to confirm</span></div>
      </div>
    </div>`
  }) + notes('Sub-token boxes are schematic. Solid = frequent words (early merge), dashed = rare words (late / no merge): this is the EXPECTED pattern from Version 2.0, drawn as an illustration — not measured data. Alignment: Version 2.0 says “target-word hidden representations”; the exact pooling (last sub-token vs mean over the span) should be fixed in the methods chapter.')
};

/* ---------- Slide 11 — Method 5 ---------- */
const power = [['5%', 2.1, 0.47], ['10%', 2.9, 0.66], ['20%', 4.2, 0.93]];
const holm = [0.004, 0.011, 0.019, 0.034, 0.21];

const panels = `
<div class="stat-panels">
  <!-- McNemar -->
  <div class="panel card" data-s="1" data-x="2">
    <div class="label">McNemar’s test · paired accuracy</div>
    <div class="mcn">
      <div></div><div class="h">B correct</div><div class="h">B wrong</div>
      <div class="h">A correct</div><div class="c">a</div><div class="c disc">b</div>
      <div class="h">A wrong</div><div class="c disc">c</div><div class="c">d</div>
    </div>
    <p class="formula mono">χ² = (b − c)² / (b + c)</p>
    <p class="small">Only the <b>discordant</b> items (b, c) — where the encoding flipped correctness — carry evidence.</p>
  </div>
  <!-- Bootstrap -->
  <div class="panel card" data-s="2" data-x="3">
    <div class="label">Paired bootstrap · chrF++ (FLORES-200)</div>
    <svg viewBox="0 0 640 250" class="boot">
      ${Array.from({ length: 24 }, (_, i) => `<rect x="${i * 26}" y="20" width="20" height="20" rx="3" fill="${i % 7 === 3 ? 'var(--red)' : '#c9c7bf'}"/>`).join('')}
      <text x="0" y="66" class="t-muted" style="font-size:15px">resample paired sentences with replacement, many times →</text>
      ${Array.from({ length: 34 }, (_, i) => {
        const h = Math.round(110 * Math.exp(-Math.pow((i - 17) / 6.5, 2)));
        return `<rect x="${60 + i * 15}" y="${210 - h}" width="12" height="${h}" fill="var(--blue)" opacity=".75" class="vbar" data-s="2" style="transition-delay:${i * 12}ms"/>`;
      }).join('')}
      <line x1="60" y1="210" x2="580" y2="210" stroke="var(--ink)"/>
      <path d="M150 228 H520" class="wire-blue"/><text x="335" y="246" text-anchor="middle" class="t-mono t-blue" style="font-size:14px">95% CI of the paired chrF++ difference</text>
    </svg>
  </div>
  <!-- Holm -->
  <div class="panel card" data-s="3" data-x="4">
    <div class="label">Holm’s correction · many languages × models</div>
    <svg viewBox="0 0 640 250">
      ${holm.map((p, i) => {
        const thr = 0.05 / (holm.length - i);
        const pass = holm.slice(0, i + 1).every((q, j) => q <= 0.05 / (holm.length - j));
        return `<g data-s="3" class="up" style="transition-delay:${i * 110}ms">
          <text x="0" y="${34 + i * 44}" class="t-mono" style="font-size:16px">p(${i + 1}) = ${p.toFixed(3)}</text>
          <text x="200" y="${34 + i * 44}" class="t-mono t-muted" style="font-size:16px">≤ α/${holm.length - i} = ${thr.toFixed(4)} ?</text>
          <text x="470" y="${34 + i * 44}" class="${pass ? 't-green' : 't-red'}" style="font-size:16px;font-weight:600">${pass ? 'reject H₀' : 'stop'}</text></g>`;
      }).join('')}
    </svg>
    <p class="small">Step-down: sort p-values, test each against α/(m−i+1), stop at the first failure. <span class="status expected">example p-values</span></p>
  </div>
  <!-- Mixed effects -->
  <div class="panel card" data-s="4" data-x="6">
    <div class="label">Mixed-effects logistic regression</div>
    <p class="formula mono big">logit P(correct) = β₀ + β<sub>len</sub>·Δtokens + β<sub>rare</sub>·rarity<span data-s="5" class="re"> + u<sub>item</sub> + v<sub>lang</sub></span></p>
    <div class="me-chips">
      <span class="chip blue">fixed: token-length change</span>
      <span class="chip red">fixed: encoding rarity</span>
      <span class="chip ink" data-s="5">random: item</span>
      <span class="chip ink" data-s="5">random: language</span>
    </div>
    <p class="small">Separates <b>longer sequences</b> from <b>rarer spellings</b> — two causes that co-occur. <span class="status expected">schematic specification</span></p>
  </div>
  <!-- Log-likelihood preference -->
  <div class="panel card" data-s="6" data-x="7">
    <div class="label">Encoding preference (RQ5)</div>
    <p class="formula mono">pref = [ log p(text<sub>A</sub>) − log p(text<sub>B</sub>) ] / #characters</p>
    <svg viewBox="0 0 640 120">
      <line x1="320" y1="10" x2="320" y2="100" stroke="var(--ink)"/>
      <text x="320" y="118" text-anchor="middle" class="t-mono t-muted" style="font-size:13px">0</text>
      <path d="M320 55 H120" class="wire-red" stroke-width="6"/><text x="110" y="60" text-anchor="end" class="t-red" style="font-size:15px">prefers B</text>
      <path d="M320 55 H520" class="wire-blue" stroke-width="6" opacity=".3"/><text x="530" y="60" class="t-blue" style="font-size:15px">prefers A</text>
    </svg>
    <p class="small">Normalized per character, so longer encodings are not penalised for length alone.</p>
  </div>
  <!-- Power -->
  <div class="panel card" data-s="7">
    <div class="label">Power analysis: smallest detectable drop</div>
    <table class="power">
      <thead><tr><th>Answers changed</th><th>1 language</th><th>20 languages</th></tr></thead>
      <tbody>${power.map(([a, b, c], i) => `<tr data-s="7" class="up" style="transition-delay:${i * 120}ms"><td>${a}</td>
        <td class="mono"><span data-count="${b}" data-dec="1"></span> pts</td><td class="mono"><b><span data-count="${c}" data-dec="2"></span> pts</b></td></tr>`).join('')}</tbody>
    </table>
    <p class="small">900 paired items/language; α = 0.05, power = 0.8 (Connor 1987).</p>
  </div>
</div>`;

export const m5 = {
  id: 'method-5-statistics', num: 11, chapter: CH, menu: 'Method 5: Statistical Modeling & Selection',
  captions: [
    'How we decide that a difference is real, and what causes it.',
    'McNemar’s test compares paired correctness; only the discordant items count.',
    'For translation (chrF++), a paired bootstrap gives a confidence interval for the difference.',
    'Many languages × models means many tests: Holm’s step-down correction controls false positives.',
    'Mixed-effects logistic regression separates token-length inflation from encoding rarity.',
    'Random effects absorb item-level and language-level variance across the 20 scripts.',
    'RQ5: the log-likelihood difference per character picks each model’s preferred encoding.',
    'With 900 paired items, pooling 20 languages lets us detect drops as small as 0.47 points.'
  ],
  html: frame({
    kicker: K(5), title: 'Method 5: Statistical Modeling &amp; Selection',
    body: `
    <div class="split m5">
      <ul class="bullets sm" style="align-content:start">
        ${li('Paired Significance', 'McNemar’s test for paired accuracy, paired bootstrap for chrF++, and Holm’s correction.', { s: 1, cur: '1-3' })}
        ${li('Confound Control', 'Mixed-effects logistic regression separates token length from encoding rarity.', { s: 4, cur: '4' })}
        ${li('Random Effects', 'Controls for item-level and language-level variance across 20 scripts.', { s: 5, cur: '5' })}
        ${li('Encoding Preference (RQ5)', 'Measures log-likelihood difference per character to pick the optimal form.', { s: 6, cur: '6' })}
        ${li('Statistical Power', '900 paired items/language; α = 0.05, power = 0.8.', { s: 7, cur: '7' })}
      </ul>
      <div class="stage">${panels}</div>
    </div>`
  }) + notes('Power table values are taken verbatim from Version 2.0. They are consistent with the McNemar approximation Δ ≈ (z₀.₉₇₅ + z₀.₈)·√(p_d/n): e.g. 2.80·√(0.05/900) ≈ 2.1 pts and 2.80·√(0.05/18000) ≈ 0.47 pts. Holm p-values and the regression formula are illustrative.')
};

export default [m1, m2, m3, m4, m5];
