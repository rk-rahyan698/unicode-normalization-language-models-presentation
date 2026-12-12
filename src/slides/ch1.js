import { frame, li, notes, cps, utf8 } from './helpers.js';
import { problemScene } from '../scenes/problem.js';

const K = 'Chapter 1: Introduction';

/* ---------- Slide 1 — Title ---------- */
const FORM_A = '\u09B9\u09DF';             // হ + য় (precomposed)
const FORM_B = '\u09B9\u09AF\u09BC';       // হ + য + ় (decomposed, = NFC)

export const title = {
  id: 'title', num: 1, chapter: 'Chapter 1 — Introduction', menu: 'Title', dark: true,
  captions: [''],
  html: `
  <div class="dark-bg"></div>
  <div class="frame title-frame">
    <div class="title-grid">
      <div>
        <div class="kicker">Thesis Proposal &amp; Pilot Study</div>
        <h1 class="hero">Unicode Normalization<br/>and Language Models</h1>
        <div class="rule"></div>
        <p class="sub">Measuring how canonically equivalent encodings affect tokenization, accuracy, and internal representations</p>
        <p class="meta" style="margin-top:42px">Department of Computer Science and Engineering, United International University<br/>
        Supervisor: Muhammad Anwarul Azim &nbsp;|&nbsp; November 2026</p>
      </div>
      <svg class="title-mark" viewBox="0 0 520 560" aria-label="One visible word, two code-point sequences">
        <text x="260" y="250" text-anchor="middle" class="t-bn" style="font-size:210px;fill:#fafafa">${FORM_A}</text>
        <g class="t-mono" style="font-size:24px">
          <text x="20" y="360" style="fill:#9b9b96">A</text>
          <text x="60" y="360" class="t-mono" style="fill:#ddd">${cps(FORM_A).join('  ')}</text>
          <text x="20" y="410" style="fill:#9b9b96">B</text>
          <text x="60" y="410" class="t-mono" style="fill:#ddd">${cps(FORM_B).join('  ')}</text>
        </g>
        <path d="M60 440 H500" stroke="#444" stroke-width="2"/>
        <text x="20" y="485" class="t-mono" style="font-size:19px;fill:#9b9b96">same pixels · different code points</text>
      </svg>
    </div>
  </div>
  ${notes('Thesis proposal and pilot study. The glyph on the right is the running example: the Bangla word হয় can be stored as two different code-point sequences that render identically. Navigate with → / Space; every press reveals one build.')}`
};

/* ---------- Slide 2 — Problem Statement (signature animation) ---------- */
export const problem = {
  id: 'problem-statement', num: 2, chapter: 'Chapter 1 — Introduction', menu: 'Problem Statement',
  captions: [
    'A reader sees one Bangla word: <span class="bn">হয়</span>. Press → to look underneath.',
    'Form A stores it as two code points, with the precomposed letter য় (U+09DF).',
    'Form B stores the same word as three code points — য + nukta ় — and needs 3 more UTF-8 bytes.',
    'Unicode declares both forms <b>canonically equivalent</b>: same text, different bytes.',
    'A tokenizer without normalization receives two different byte streams, so it emits different tokens.',
    'NFC rewrites Form A into Form B, because U+09DF is a composition exclusion — yet Form A is 97.4% of news usage.',
    'Everyone downstream inherits the mismatch: users, NLP engineers, and low-resource language communities.'
  ],
  scene: problemScene,
  html: frame({
    kicker: K, title: 'Problem Statement',
    body: `
    <div class="split wide-r">
      <ul class="bullets sm" style="align-content:start">
        ${li('Core Problem', 'Unicode allows identical text to be stored as different byte sequences.', { s: 1, cur: '1-3' })}
        ${li('Tokenizer Blindness', 'Unnormalized tokenizers treat canonically equivalent forms as distinct inputs.', { s: 4, cur: '4' })}
        ${li('NFC Mismatch', 'Standard NFC splits Bangla U+09DF (<span class="bn">য়</span>) into two code points, contradicting 97.4% of real news usage.', { s: 5, cur: '5' })}
        ${li('Affected Stakeholders', 'Multilingual LLM users, NLP engineers, and low-resource language communities across ~20 scripts.', { s: 6, cur: '6' })}
        ${li('Urgency', 'Silent encoding shifts inflate token costs and risk degrading model reliability.', { s: 6, cur: '6' })}
      </ul>
      <div class="stage" id="problem-stage"></div>
    </div>`
  }) + notes('Form A (precomposed) has 13,323 news uses; Form B (decomposed, which is also what NFC produces) has 330. Both are canonically equivalent. Byte sequences: Form A E0 A6 B9 | E0 A7 9F; Form B adds E0 A6 BC for the nukta, i.e. +3 bytes. The token boxes are schematic: they illustrate that different byte streams yield different token IDs; measured divergence is on the next slide.')
};

/* ---------- Slide 3 — Motivation ---------- */
const bars = [
  { name: 'GPT-4o (none)', v: 100, note: '100% (+5.8% tok)' },
  { name: 'DeepSeek-V3', v: 100, note: '100% (+2.8% tok)' },
  { name: 'BLOOM / TituLLM', v: 100, note: '100% (+5.2/0.2%)' },
  { name: 'XLM-R (SP)', v: 48, note: '48% (+6.3% tok)' },
  { name: 'Qwen3 (NFC)', v: 0, note: '0% (8.84 tok/w)' }
];
const barStep = [1, 1, 1, 2, 3];
const chart = `
<svg viewBox="0 0 1060 470" role="img" aria-label="Pilot 2: share of words receiving different tokens under equivalent encoding">
  <text x="0" y="22" style="font-size:24px;font-weight:600">Pilot 2 Evidence: Words Receiving Different Tokens Under Equivalent Encoding</text>
  <line x1="250" y1="50" x2="250" y2="440" class="grid-line"/>
  ${[0, 25, 50, 75, 100].map((p) => `<line x1="${250 + p * 5.6}" y1="50" x2="${250 + p * 5.6}" y2="440" class="grid-line" style="stroke-dasharray:3 5"/>
  <text x="${250 + p * 5.6}" y="465" text-anchor="middle" class="t-mono t-muted" style="font-size:16px">${p}%</text>`).join('')}
  ${bars.map((b, i) => {
    const y = 70 + i * 74;
    const col = b.v === 0 ? 'var(--green)' : b.v < 100 ? '#8a5b4f' : 'var(--red)';
    return `<g data-s="${barStep[i]}" class="up">
      <text x="0" y="${y + 30}" style="font-size:22px;font-weight:500">${b.name}</text>
      <rect x="250" y="${y + 8}" width="560" height="32" rx="3" fill="#e6e4dd"/>
      <rect x="250" y="${y + 8}" width="${Math.max(b.v * 5.6, 6)}" height="32" rx="3" fill="${col}" class="bar-fill" data-s="${barStep[i]}"/>
      <text x="826" y="${y + 31}" class="t-mono" style="font-size:19px">${b.note}</text>
    </g>`;
  }).join('')}
</svg>`;

export const motivation = {
  id: 'motivation', num: 3, chapter: 'Chapter 1 — Introduction', menu: 'Motivation',
  captions: [
    'Pilot 2 asked: when only the encoding changes, does the tokenizer still produce the same tokens?',
    'Three unnormalized tokenizers split 100% of affected words differently — and use more tokens.',
    'XLM-R’s SentencePiece pipeline still diverges on 48% of words.',
    'Qwen3 normalizes with NFC: no divergence — but fertility rises from 7.64 to 8.84 tokens per word.',
    'This is not hypothetical: one Bangla outlet writes up to 92.9% of these words in the rarer form.',
    'So the question is empirical: do models need script-aware normalization instead of default NFC?'
  ],
  html: frame({
    kicker: K, title: 'Motivation',
    body: `
    <div class="motiv">
      <div class="card soft chart-card">${chart}
        <div class="fert" data-s="3">
          <span class="label">Qwen3 fertility with NFC</span>
          <div class="fert-row"><span class="mono" data-count="7.64" data-from="7.64" data-dec="2"></span>
          <svg viewBox="0 0 120 30" width="110" height="30"><path d="M5 15 H105 M93 5 L107 15 L93 25" class="wire-red draw" data-s="3"/></svg>
          <span class="mono red-num" data-count="8.84" data-from="7.64" data-dec="2"></span><span class="unit">tokens / word</span></div>
        </div>
        <div class="evid"><span class="status pilot">Pilot evidence</span></div>
      </div>
      <ul class="bullets sm motiv-bullets">
        ${li('Real-World Mixing', 'Bangla newspapers mix encodings widely (up to 92.9% rarer form in one outlet).', { s: 4 })}
        ${li('Existing Shortcoming', 'Blindly applying NFC increases Qwen3 fertility from 7.64 to 8.84 tokens/word.', { s: 3 })}
        ${li('Proposed Inspiration', 'Empirically test whether models need script-aware normalization rather than default NFC.', { s: 5 })}
      </ul>
    </div>`
  }) + notes('All values on this slide are pilot evidence (Pilot 2) taken from Version 2.0. Parentheses show the token-count change. BLOOM / TituLLM reported as +5.2% / +0.2%.')
};

/* ---------- Slide 4 — Vision and Scope ---------- */
const rqs = [
  ['RQ1', 'Prevalence'], ['RQ2', 'Tokenization'], ['RQ3', 'Accuracy'], ['RQ4', 'Hidden states'], ['RQ5', 'Optimal normalization']
];
export const vision = {
  id: 'vision-and-scope', num: 4, chapter: 'Chapter 1 — Introduction', menu: 'Vision and Scope',
  captions: [
    'Where the project is heading, and where it deliberately stops.',
    'Long-term vision: LLM pipelines that behave the same whatever the encoding.',
    'Coverage: ~20 languages and scripts, 20 tokenizers, 12 open-weight models (1B–12B).',
    'Five research questions follow the text from corpus to model internals to a policy.',
    'Boundaries: only canonical equivalence and stray zero-width marks — not typos or homoglyphs.',
    'Timeline: full empirical study by May 2027; thesis defense in October 2027.'
  ],
  html: frame({
    kicker: K, title: 'Vision and Scope',
    body: `
    <div class="vision">
      <div class="col">
        <div class="col-head"><span class="ico">◎</span> Vision &amp; Core Objectives</div>
        <ul class="bullets sm">
          ${li('Long-Term Vision', 'Encoding-invariant, equitable LLM pipelines across all world scripts.', { s: 1 })}
          ${li('Coverage', 'Audit ~20 languages, 20 tokenizers, and 12 open models (1B–12B parameters).', { s: 2 })}
          ${li('Five Research Questions', 'Measure prevalence (RQ1), tokenization (RQ2), accuracy (RQ3), hidden states (RQ4), and optimal normalization (RQ5).', { s: 3 })}
        </ul>
        <div class="stat-row" data-s="2">
          <div><b class="mono">~<span data-count="20"></span></b><span>languages / scripts</span></div>
          <div><b class="mono" data-count="20"></b><span>tokenizers</span></div>
          <div><b class="mono" data-count="12"></b><span>open models</span></div>
        </div>
      </div>
      <div class="col">
        <div class="col-head muted"><span class="ico">▦</span> Boundaries &amp; Limitations</div>
        <ul class="bullets sm">
          ${li('Canonical Focus', 'Restricted to Unicode canonical equivalence and stray zero-width marks—not typos or homoglyphs.', { s: 4 })}
          ${li('Model Scale', 'Evaluates open-weight 1B–12B models to enable layer-wise hidden-state probing.', { s: 4 })}
          ${li('Timeline', 'Full empirical study completes May 2027; thesis defense in October 2027.', { s: 5 })}
        </ul>
      </div>
      <div class="rq-strip" data-s="3">
        ${rqs.map(([k, v], i) => `<div class="rq up" data-s="3" style="transition-delay:${i * 90}ms"><span class="mono">${k}</span>${v}</div>`).join('<span class="rq-arrow">→</span>')}
      </div>
      <svg class="timeline" viewBox="0 0 1700 110" data-s="5">
        <path d="M40 40 H1660" class="wire draw" data-s="5"/>
        ${[[40, 'Nov 2026', 'Proposal & pilot'], [850, 'May 2027', 'Full empirical study complete'], [1660, 'Oct 2027', 'Thesis defense']].map(([x, d, t], i) => `
          <g data-s="5" class="pop" style="transition-delay:${200 + i * 160}ms"><circle cx="${x}" cy="40" r="11" fill="${i === 2 ? 'var(--ink)' : 'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/>
          <text x="${x}" y="88" text-anchor="${i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}" style="font-size:21px"><tspan class="t-mono" style="font-weight:600">${d}</tspan>  ·  ${t}</text></g>`).join('')}
      </svg>
    </div>`
  }) + notes('“Nov 2026 — proposal & pilot” comes from the title slide date; the other two milestones are stated on this slide in Version 2.0.')
};

/* ---------- Slide 5 — Project Outcome ---------- */
export const outcome = {
  id: 'project-outcome', num: 5, chapter: 'Chapter 1 — Introduction', menu: 'Project Outcome',
  captions: [
    'What the project will deliver.',
    'Planned scale: ~20 languages, 12 models, 900 paired items per language — sensitive to drops of 0.47 points.',
    'A variant generator turns any benchmark into five canonically equivalent encoding forms.',
    'A diagnostic audit reports accuracy drop Δ, answer consistency κ, and fertility shifts per script.',
    'An evidence-based decision guide: when to apply NFC, and when to avoid it.',
    'The Bangla Belebele pilot (900 items, 3 models) runs in about 2 days on a free GPU.'
  ],
  html: frame({
    kicker: K, title: 'Project Outcome',
    body: `
    <div class="outcome">
      <div class="stats4" data-s="1">
        <div><b class="mono">~<span data-count="20"></span></b><span>Languages &amp; Scripts</span></div>
        <div><b class="mono" data-count="12"></b><span>Open Models (1B–12B)</span></div>
        <div><b class="mono" data-count="900"></b><span>Paired Items / Language</span></div>
        <div><b class="mono" data-count="0.47" data-dec="2" data-suffix="pt"></b><span>Min Detectable Drop</span></div>
      </div>
      <svg class="flow" viewBox="0 0 1720 120">
        ${[['Benchmark item', 2], ['Variant generator', 2], ['5 equivalent forms', 2], ['Diagnostic audit: Δ · κ · fertility', 3], ['Normalization decision guide', 4]].map(([t, s], i, a) => {
          const w = [240, 260, 260, 420, 380][i];
          const x = a.slice(0, i).reduce((acc, _, j) => acc + [240, 260, 260, 420, 380][j] + 40, 0);
          return `<g data-s="${s}" class="left"><rect x="${x}" y="20" width="${w}" height="74" rx="8" class="${i === 4 ? 'box-dark' : 'box'}"/>
          <text x="${x + w / 2}" y="64" text-anchor="middle" style="font-size:21px;font-weight:500" class="${i === 4 ? 't-white' : ''}">${t}</text>
          ${i < 4 ? `<path d="M${x + w + 6} 57 H${x + w + 34}" class="wire"/><path d="M${x + w + 26} 50 L${x + w + 34} 57 L${x + w + 26} 64" class="wire"/>` : ''}</g>`;
        }).join('')}
      </svg>
      <ul class="bullets">
        ${li('Variant Generator Suite', 'Automated tool converting any benchmark into five canonically equivalent encoding forms.', { s: 2 })}
        ${li('Diagnostic Audit', 'Quantified accuracy drop (Δ), answer consistency (κ), and token fertility shifts per script.', { s: 3 })}
        ${li('Actionable Decision Guide', 'Evidence-based normalization policy telling engineers when to apply or avoid NFC.', { s: 4 })}
        ${li('Pilot Readiness', 'Initial Bangla Belebele pilot (900 items, 3 models) executable in ~2 days on a free GPU.', { s: 5 })}
      </ul>
    </div>`
  }) + notes('0.47 pt is the planned minimum detectable drop pooled over 20 languages at 5% changed answers (power analysis on slide 11). These are design targets, not results.')
};

/* ---------- Slide 6 — Project Contribution ---------- */
const spectrum = [
  ['Typos', 'visible spelling changes', 'red'],
  ['Homoglyphs', 'different characters that look alike', 'red'],
  ['Segmentation-only', 'token boundaries move; code points fixed', 'muted'],
  ['This proposal', 'code points change; display stays identical', 'blue']
];
export const contribution = {
  id: 'project-contribution', num: 6, chapter: 'Chapter 1 — Introduction', menu: 'Project Contribution',
  captions: [
    'Three concrete contributions.',
    'First: the first systematic LLM evaluation of canonical equivalence across 20 scripts.',
    'Second: an open converter that produces canonical benchmark variants for anyone to reuse.',
    'Third: model-specific normalization recommendations for real pipelines.',
    'Originality: the text stays canonically identical — unlike typo, homoglyph or segmentation-only studies.',
    'Mechanistic insight: track where equivalent encodings converge inside transformer layers.',
    'Practical impact: prevent silent token inflation and accuracy drops in Indic, Korean and Vietnamese NLP.'
  ],
  html: frame({
    kicker: K, title: 'Project Contribution',
    body: `
    <div class="contrib">
      <div class="grid3">
        ${[['01', 'Cross-Script Audit', 'First systematic LLM evaluation across 20 scripts.'],
           ['02', 'Public Test Suite', 'Open converter for canonical benchmark variants.'],
           ['03', 'Pipeline Guidelines', 'Model-specific normalization recommendations.']].map(([n, h, t], i) =>
          `<div class="card soft up" data-s="${i + 1}"><div class="mono num">${n}</div><h3>${h}</h3><p>${t}</p></div>`).join('')}
      </div>
      <div class="spectrum" data-s="4">
        ${spectrum.map(([a, b, c], i) => `<div class="sp ${c} up" data-s="4" style="transition-delay:${i * 110}ms"><b>${a}</b><span>${b}</span></div>`).join('')}
      </div>
      <ul class="bullets">
        ${li('Novelty Over Prior Work', 'Keeps text canonically identical—unlike typo, homoglyph, or segmentation-only studies.', { s: 4 })}
        ${li('Mechanistic Insight', 'Tracks where equivalent encodings converge inside transformer layers via cosine similarity.', { s: 5 })}
        ${li('Practical Impact', 'Prevents silent token inflation and accuracy drops in Indic, Korean, and Vietnamese NLP.', { s: 6 })}
      </ul>
    </div>`
  })
};

export default [title, problem, motivation, vision, outcome, contribution];
