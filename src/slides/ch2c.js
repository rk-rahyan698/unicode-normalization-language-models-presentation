import { frame, li, notes } from './helpers.js';

const CH = 'Chapter 2C — Research Gap';

const matrix = [
  ['Petrov et al. (2023)', 'Cross-lang cost', 'No'],
  ['TokSuite / Zhao (2026)', 'Styling / Typos', 'Yes'],
  ['Zheng / Ghosh (25–26)', 'Token boundaries', 'Yes'],
  ['Ansary / Gorman (24–25)', 'Equivalent code pts', 'No'],
  ['This Proposal', 'Equivalent code pts', 'Yes (~20 langs)']
];

export const gap1 = {
  id: 'research-gap-limitations', num: 17, chapter: CH, menu: 'Unaddressed Limitations in Prior Work',
  captions: [
    'Putting the literature side by side: what does each study vary, and does it test LLMs?',
    'Cost studies compare languages — not encodings — and do not test LLM behaviour.',
    'Robustness studies test LLMs, but vary styling, typos, or token boundaries.',
    'Normalization studies vary equivalent code points — but never test LLMs.',
    'This proposal is the only row with equivalent code points <b>and</b> LLM tests across ~20 languages.',
    'Prior pipelines simply assume NFC is safe, without testing composition-exclusion penalties.'
  ],
  html: frame({
    kicker: 'Chapter 2C: Literature Gap (1 of 2)', title: 'Unaddressed Limitations in Prior Work',
    body: `
    <div class="split">
      <div class="card soft matrix-card">
        <div class="label" style="margin-bottom:14px">Coverage Matrix: Prior Studies vs. This Proposal</div>
        <table class="matrix">
          <thead><tr><th>Study</th><th>Input Variable</th><th>Tests LLMs?</th></tr></thead>
          <tbody>
            ${matrix.map(([a, b, c], i) => {
              const s = [1, 2, 2, 3, 4][i];
              const ours = i === 4;
              const codeCol = b.startsWith('Equivalent');
              const llm = c.startsWith('Yes');
              return `<tr class="up ${ours ? 'ours' : ''}" data-s="${s}">
                <td>${a}</td><td class="${codeCol ? 'hit' : 'miss'}">${b}</td><td class="${llm ? 'hit' : 'miss'}">${c}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
        <div class="legend" data-s="4"><span class="sw hit"></span> needed for our question <span class="sw miss"></span> not covered</div>
      </div>
      <ul class="bullets sm" style="align-content:start">
        ${li('No Cross-Script LLM Audit', 'Zero existing studies test canonically equivalent encodings on LLMs across scripts.', { s: 4, cur: '4' })}
        ${li('Perturbation Mismatch', 'Prior robustness work alters visible spelling (typos) or characters (homoglyphs).', { s: 2, cur: '2' })}
        ${li('Script Exclusions', 'Segmentation studies fix code points and explicitly exclude fragmented scripts like Bengali.', { s: 2, cur: '2' })}
        ${li('Unverified NFC Assumption', 'Pipelines assume NFC is safe without testing composition-exclusion penalties.', { s: 5, cur: '5' })}
      </ul>
    </div>`
  }) + notes('Coverage matrix reproduced from Version 2.0.')
};

const pairs = [
  ['Isolated Audits', 'Normalization studies only test NER or parsers, not generative LLMs.', 'Unified Evaluation', 'Paired testing of 12 open LLMs across ~20 scripts and 3 benchmarks.'],
  ['Confounded Length', 'Prior work rarely separates token-length inflation from encoding rarity.', 'Causal Separation', 'Mixed-effects logistic regression disentangles token length from rarity.'],
  ['Black-Box Results', 'No mechanistic tracking of where equivalent forms merge in layers.', 'Internal Probing', 'Layer-wise cosine similarity maps exact convergence depth (RQ4).'],
  ['Missing Guidance', 'Engineers lack empirical rules for script-specific preprocessing.', 'Data-Driven Policy', 'Log-likelihood preference identifies the optimal form per model (RQ5).']
];

export const gap2 = {
  id: 'research-gap-bridge', num: 18, chapter: CH, menu: 'How Our Proposal Bridges the Gap',
  captions: [
    'Four gaps, four answers. Each press turns one gap into part of the design.',
    'Isolated audits → unified evaluation: 12 open LLMs, ~20 scripts, 3 benchmarks, all paired.',
    'Confounded length → causal separation with mixed-effects logistic regression.',
    'Black-box results → internal probing of where the two forms converge (RQ4).',
    'Missing guidance → a data-driven normalization policy per model (RQ5).'
  ],
  html: frame({
    kicker: 'Chapter 2C: Literature Gap (2 of 2)', title: 'How Our Proposal Bridges the Gap',
    body: `
    <div class="bridge">
      <div class="bridge-head"><span class="label">Identified Research Gaps</span><span></span><span class="label">Our Innovative Approach</span></div>
      ${pairs.map(([g, gt, a, at], i) => `
      <div class="bridge-row" data-cur="${i + 1}">
        <div class="gapc card soft" data-dim="${i + 1}"><b>${g}:</b> ${gt}</div>
        <svg class="arrow" viewBox="0 0 120 40"><path d="M6 20 H104" class="wire-blue draw" data-s="${i + 1}"/><path d="M94 10 L108 20 L94 30" class="wire-blue" data-s="${i + 1}"/></svg>
        <div class="appc card dark left" data-s="${i + 1}"><b>${a}:</b> ${at}</div>
      </div>`).join('')}
    </div>`
  }) + notes('Each row maps a gap (left) to the component of the proposal that addresses it (right), as in Version 2.0.')
};

export const thanks = {
  id: 'thank-you', num: 19, chapter: CH, menu: 'Thank You & Questions', dark: true,
  captions: [''],
  html: `
  <div class="dark-bg"></div>
  <div class="frame center-frame">
    <div class="kicker">End of Presentation</div>
    <h1 class="hero center">Thank You &amp; Questions</h1>
    <div class="rule" style="margin:34px auto"></div>
    <p class="sub center">Unicode Normalization and Language Models — Thesis Proposal</p>
    <p class="meta center" style="margin-top:10px">Department of Computer Science and Engineering, United International University</p>
  </div>`
};

export default [gap1, gap2, thanks];
