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

/* ---------- Slide 11 — Method 5 (plain-language version, no diagrams) ---------- */
const points = [
  ['Is the difference real?',
   'For every model and language we compare the answers to the original and the variant of the <i>same</i> question. McNemar’s test (for accuracy) and a paired bootstrap (for translation, chrF++) tell us whether a drop is bigger than chance.'],
  ['Are we testing too many things at once?',
   'Many languages × many models means many tests, so some would look significant by luck. Holm’s correction makes the threshold stricter to prevent false alarms.'],
  ['What actually causes the drop?',
   'A variant can be both <b>longer</b> (more tokens) and <b>rarer</b>. Mixed-effects logistic regression separates these two causes, while accounting for differences between questions and between languages.'],
  ['Which encoding should we use? (RQ5)',
   'For each model we check which form it finds more natural (higher log-likelihood per character) and recommend that form.'],
  ['Is the study big enough?',
   'With 900 paired items per language (α = 0.05, power = 0.8) we can detect accuracy drops of about 2 points in one language, and as small as 0.47 points across all 20 languages.']
];

export const m5 = {
  id: 'method-5-statistics', num: 11, chapter: CH, menu: 'Method 5: Statistical Modeling & Selection',
  captions: [
    'Method 5 answers five simple questions about the results.',
    'First: is a difference between the two encodings real, or just chance?',
    'Second: with many tests, we make the bar stricter so luck does not fool us.',
    'Third: we separate the two possible causes — longer token sequences vs. rarer spellings.',
    'Fourth: we pick the encoding each model handles best (RQ5).',
    'Fifth: the study is large enough to notice even small drops.'
  ],
  html: frame({
    kicker: K(5), title: 'Method 5: Statistical Modeling &amp; Selection',
    body: `
    <ol class="plain-list">
      ${points.map(([q, a], i) => `<li class="up" data-s="${i + 1}" data-cur="${i + 1}"><span class="n mono">${i + 1}</span><div><b>${q}</b><p>${a}</p></div></li>`).join('')}
    </ol>`
  }) + notes('Plain-language summary of the statistical plan from Version 2.0: McNemar’s test and paired bootstrap (chrF++) for paired differences, Holm’s correction for multiple comparisons, mixed-effects logistic regression with item- and language-level random effects to separate token length from encoding rarity, log-likelihood preference per character for RQ5, and the power analysis (900 items/language; 5% changed answers → 2.1 pts for one language, 0.47 pts pooled over 20).')
};

export default [m1, m2, m3, m4, m5];
