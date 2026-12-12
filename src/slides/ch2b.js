import { frame, notes } from './helpers.js';
import { REFS } from '../data/references.js';

const CH = 'Chapter 2B — Literature Review';
const K = (n, t) => `Chapter 2B: Literature Review (${n} of 5) — ${t}`;

const card = (r, s) => `
  <article class="card paper up" data-s="${s}">
    <div class="paper-head">
      <h3><span class="mono pn">${r.n}.</span> ${r.short}</h3>
      <div class="mono cite">${r.authors} (${r.venue})</div>
    </div>
    <ul class="bullets xs">${r.rows.map(([k, v]) => `<li><b>${k}:</b> ${v}</li>`).join('')}</ul>
    <a class="src mono" href="${r.url}" target="_blank" rel="noopener">${r.title} ↗</a>
  </article>`;

const row = (r, s) => `
  <div class="prow up" data-s="${s}">
    <div class="prow-id"><h3><span class="mono pn">${r.n}.</span> ${r.short}</h3><div class="mono cite">${r.authors} (${r.venue})</div>
      <a class="src mono" href="${r.url}" target="_blank" rel="noopener">source ↗</a></div>
    <div class="prow-body">${r.rows.map(([k, v]) => `<p><b>${k}:</b> ${v}</p>`).join('')}</div>
  </div>`;

const lens = (items) => `<div class="lens" data-s="4">${items.map(([k, v]) => `<span class="chip ${v}">${k}</span>`).join('')}</div>`;

const slide = ({ id, num, n, topic, title, menu, refs, layout, captions, lensItems, note }) => ({
  id, num, chapter: CH, menu,
  captions,
  html: frame({
    kicker: K(n, topic), title,
    body: layout === 'rows'
      ? `<div class="prows">${refs.map((r, i) => row(r, i + 1)).join('')}</div>${lens(lensItems)}`
      : `<div class="grid3 papers">${refs.map((r, i) => card(r, i + 1)).join('')}</div>${lens(lensItems)}`
  }) + notes(note + ' Bibliographic data verified against the linked source pages.')
});

export default [
  slide({
    id: 'lit-tokenization-foundations', num: 12, n: 1, topic: 'Tokenization Foundations', menu: 'Lit. 1: Subword Tokenization & Cross-Lingual Cost',
    title: 'Subword Tokenization &amp; Cross-Lingual Cost', refs: REFS.slice(0, 3),
    captions: [
      'The foundations: how subword tokenizers were built, and what they cost other languages.',
      'BPE (2016) merges frequent character pairs — with no notion of canonical equivalence.',
      'SentencePiece (2018) normalizes with NFKC by default, which many modern BPE LLMs drop.',
      'Petrov et al. (2023): Bengali pays a 5.84× token premium — but across translations, not encodings.',
      'Gap: cost is measured between languages, never between equivalent encodings of the same text.'
    ],
    lensItems: [['between languages ✓', 'green'], ['within one text, across encodings ✗', 'red']],
    note: 'Tokenization foundations.'
  }),
  slide({
    id: 'lit-segmentation-robustness', num: 13, n: 2, topic: 'Tokenizer & Segmentation Robustness', menu: 'Lit. 2: Tokenizer Choice & Non-Canonical Segmentation',
    title: 'Tokenizer Choice &amp; Non-Canonical Segmentation', refs: REFS.slice(3, 6), layout: 'rows',
    captions: [
      'Recent work asks how robust models are to the tokenizer and to unusual segmentations.',
      'TokSuite isolates tokenizer effects with 14 otherwise-identical 1B models.',
      'Broken Tokens?: models keep up to 93.4% of performance under random splits — in English only.',
      'Ghosh & Jyothi extend this to 27 languages, but omit Bengali and keep code points fixed.',
      'Gap: these studies move token boundaries; we change code points while the text stays identical.'
    ],
    lensItems: [['token boundaries ✓', 'green'], ['equivalent code points ✗', 'red']],
    note: 'Tokenizer and segmentation robustness.'
  }),
  slide({
    id: 'lit-character-perturbations', num: 14, n: 3, topic: 'Character & Unicode Perturbations', menu: 'Lit. 3: Imperceptible Attacks, Homoglyphs & Typos',
    title: 'Imperceptible Attacks, Homoglyphs &amp; Typos', refs: REFS.slice(6, 9),
    captions: [
      'Character-level perturbations: attacks, look-alikes and typos.',
      'Bad Characters: invisible characters and homoglyphs used adversarially against NLP systems.',
      'The Lies Characters Tell: LLMs restore homoglyphs far better than NFC (0.96 vs 0.64).',
      'Keyboard typos across 12 languages incl. Bengali: Qwen’s MGSM falls from 40 to 27.',
      'Gap: all three change what the text <i>is</i>; canonical pairs display identically and occur naturally.'
    ],
    lensItems: [['adversarial / visible changes ✓', 'green'], ['natural, invisible canonical variants ✗', 'red']],
    note: 'Character and Unicode perturbations.'
  }),
  slide({
    id: 'lit-indic-normalization', num: 15, n: 4, topic: 'Script Normalization & Bangla LLMs', menu: 'Lit. 4: Indic Normalization, Diacritics & Bangla Models',
    title: 'Indic Normalization, Diacritics &amp; Bangla Models', refs: REFS.slice(9, 12), layout: 'rows',
    captions: [
      'Closest prior work: normalization for Indic scripts, diacritics, and Bangla-specific models.',
      'Ansary et al.: 12.81% of Bangla words are unnormalized; normalizing lifts NER F1 from 0.73 to 0.89.',
      'Gorman & Pinter argue for consistent normalization — from a few cases, without systematic LLM tests.',
      'TituLLMs: strong Bangla LLMs, yet the tokenizer splits 100% of affected words in Pilot 2.',
      'Gap: normalization is studied for NER and parsers, not for generative LLMs.'
    ],
    lensItems: [['normalization for NER / parsing ✓', 'green'], ['effect on generative LLMs ✗', 'red']],
    note: 'Script normalization and Bangla LLMs.'
  }),
  slide({
    id: 'lit-benchmarks-probing', num: 16, n: 5, topic: 'Benchmarks & Internal Representations', menu: 'Lit. 5: Parallel Benchmarks & Transformer Probing',
    title: 'Parallel Benchmarks &amp; Transformer Probing', refs: REFS.slice(12, 15),
    captions: [
      'The tools we build on: a parallel benchmark and two ways of looking inside the model.',
      'Belebele: 900 parallel questions in 122 language variants — our core paired dataset for RQ3.',
      'Do Llamas Work in English?: probing hidden states layer by layer inspires our RQ4 method.',
      'Inner Lexicon: models rebuild whole words from sub-tokens — untested on equivalent Unicode forms.',
      'Gap: the probing tools exist; nobody has pointed them at canonically equivalent inputs.'
    ],
    lensItems: [['parallel data & probing tools ✓', 'green'], ['applied to equivalent encodings ✗', 'red']],
    note: 'Benchmarks and internal representations. Kaplan et al.: check the “~70%” figure (the paper reports 23% of multi-token words never decoded from the last token).'
  })
];
