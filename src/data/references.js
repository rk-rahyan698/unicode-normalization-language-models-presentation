/**
 * The 15 papers reviewed in Version 2.0, in slide order.
 * Text fields are taken from Version 2.0. Bibliographic fields (full title,
 * venue, URL) were checked against ACL Anthology / PMLR / arXiv / conference
 * pages in December 2026. `check` records anything a reviewer should look at.
 */
export const REFS = [
  // Slide 12 — Tokenization foundations
  { n: 1, short: 'Rare Words with Subword Units', authors: 'Sennrich, Haddow & Birch', venue: 'ACL 2016', year: 2016,
    title: 'Neural Machine Translation of Rare Words with Subword Units', url: 'https://aclanthology.org/P16-1162/',
    rows: [['Objective', 'Enable open-vocabulary NMT via subword segmentation.'],
           ['Method', 'Adapted Byte Pair Encoding (BPE) to merge frequent character pairs.'],
           ['Limitation', 'Operates on raw character sequences without canonical equivalence rules.']] },
  { n: 2, short: 'SentencePiece Subword Tokenizer', authors: 'Kudo & Richardson', venue: 'EMNLP 2018', year: 2018,
    title: 'SentencePiece: A simple and language independent subword tokenizer and detokenizer for Neural Text Processing', url: 'https://aclanthology.org/D18-2012/',
    rows: [['Objective', 'Language-independent tokenization directly from raw text.'],
           ['Method', 'Unigram/BPE subword modeling with built-in NFKC normalization.'],
           ['Limitation', 'Default NFKC alters script-specific forms; modern BPE LLMs often omit it.']] },
  { n: 3, short: 'Tokenizers Introduce Unfairness', authors: 'Petrov et al.', venue: 'NeurIPS 2023', year: 2023,
    title: 'Language Model Tokenizers Introduce Unfairness Between Languages', url: 'https://arxiv.org/abs/2305.15425',
    rows: [['Objective', 'Measure token-length disparities across 200 languages.'],
           ['Method', 'Compared token premiums on FLORES-200 relative to English.'],
           ['Findings', 'Bengali costs 5.84× (GPT-4); compares translations, not equivalent encodings.']],
    check: 'Confirm the 5.84× Bengali figure and which tokenizer it refers to (cl100k_base) in the paper’s table.' },

  // Slide 13 — Tokenizer & segmentation robustness
  { n: 4, short: 'TokSuite', authors: 'Altıntaş et al.', venue: 'ICML 2026', year: 2026,
    title: 'TokSuite: Measuring the Impact of Tokenizer Choice on Language Model Behavior', url: 'https://proceedings.mlr.press/v306/altintas26a.html',
    rows: [['Objective & Method', 'Isolate tokenizer effects via 14 controlled 1B models on 5,000 items (5 languages).'],
           ['Findings & Gap', 'Unicode styling drops scores by 0.53; tests character changes, not canonical equivalence.']] },
  { n: 5, short: 'Broken Tokens?', authors: 'Zheng et al.', venue: 'NeurIPS 2025', year: 2025,
    title: 'Broken Tokens? Your Language Model can Secretly Handle Non-Canonical Tokenizations', url: 'https://arxiv.org/abs/2506.19004',
    rows: [['Objective & Method', 'Test random/char-level token splits on 20 English benchmarks (Qwen-2.5, Llama-3.1, OLMo-2).'],
           ['Findings & Gap', 'Qwen keeps 93.4% score; changes boundaries over fixed English code points only.']] },
  { n: 6, short: 'Multilingual Segmentation', authors: 'Ghosh & Jyothi', venue: 'arXiv 2026', year: 2026,
    title: 'Language Models are not Equally Robust to Non-Canonical Tokenization across Languages', url: 'https://arxiv.org/abs/2607.26831',
    rows: [['Objective & Method', 'Extend non-canonical segmentation tests to 27 languages across Llama-3.1, Qwen3, Gemma-3.'],
           ['Findings & Gap', 'Random tokens drop Llama 23.7%; omits Bengali and fixes underlying code points.']] },

  // Slide 14 — Character & Unicode perturbations
  { n: 7, short: 'Bad Characters: NLP Attacks', authors: 'Boucher et al.', venue: 'IEEE S&P 2022', year: 2022,
    title: 'Bad Characters: Imperceptible NLP Attacks', url: 'https://arxiv.org/abs/2106.09898',
    rows: [['Objective', 'Exploit invisible Unicode chars and homoglyphs against NLP pipelines.'],
           ['Method', 'Black-box injections (Bidi, invisible chars) on MT and toxic classifiers.'],
           ['Limitation', 'Focuses on adversarial attacks, not natural canonical variants.']] },
  { n: 8, short: 'The Lies Characters Tell', authors: 'Cooper, Blanco & Surdeanu', venue: 'Findings of ACL 2025', year: 2025,
    title: 'The Lies Characters Tell: Utilizing Large Language Models to Normalize Adversarial Unicode Perturbations', url: 'https://aclanthology.org/2025.findings-acl.969/',
    rows: [['Objective', 'Restore adversarial lookalike homoglyphs using LLMs.'],
           ['Method', 'GPT-4o-mini & Llama-3.1 rewrite 29,846 English tweets vs. NFC baseline.'],
           ['Findings', 'GPT-4o-mini reaches 0.96 similarity vs. NFC 0.64; homoglyphs aren’t canonical pairs.']],
    check: 'Venue is Findings of ACL 2025 (Version 2.0 says “ACL 2025”).' },
  { n: 9, short: 'Multilingual Keyboard Typos', authors: 'Zhao et al.', venue: 'ACL 2026', year: 2026,
    title: 'Evaluating Robustness of Large Language Models Against Multilingual Typographical Errors', url: 'https://aclanthology.org/2026.acl-long.729/',
    rows: [['Objective', 'Measure LLM robustness to realistic multilingual keyboard typos.'],
           ['Method', '10–70% typo rates across 12 languages (incl. Bengali) on 18 models.'],
           ['Findings', 'Qwen MGSM falls 40→27; typos alter spelling, whereas our pairs display identically.']] },

  // Slide 15 — Script normalization & Bangla LLMs
  { n: 10, short: 'Indic Grapheme Parsing', authors: 'Ansary et al.', venue: 'LREC-COLING 2024', year: 2024,
    title: 'Unicode Normalization and Grapheme Parsing of Indic Languages', url: 'https://aclanthology.org/2024.lrec-main.1479/',
    rows: [['Objective & Method', 'Rule-based normalizer for 7 Indic error types across 7 scripts (OSCAR corpus).'],
           ['Findings & Gap', '12.81% Bangla words unnormalized; NER F1 rises 0.73→0.89. Does not test generative LLMs.']] },
  { n: 11, short: 'Don’t Touch My Diacritics', authors: 'Gorman & Pinter', venue: 'NAACL 2025', year: 2025,
    title: 'Don’t Touch My Diacritics', url: 'https://aclanthology.org/2025.naacl-short.25/',
    rows: [['Objective & Method', 'Advocate consistent diacritic normalization via Hindi/Arabic parser & token audits.'],
           ['Findings & Gap', 'Hindi parser LAS improves 87.09→87.38; argues from few cases without systematic LLM tests.']] },
  { n: 12, short: 'TituLLMs (Bangla LLMs)', authors: 'Nahin et al.', venue: 'Findings of ACL 2025', year: 2025,
    title: 'TituLLMs: A Family of Bangla LLMs with Comprehensive Benchmarking', url: 'https://aclanthology.org/2025.findings-acl.1279/',
    rows: [['Objective & Method', 'Pretrain 1B & 3B Bangla LLMs on ~37B tokens with extended Bangla tokenizer & 5 benchmarks.'],
           ['Findings & Gap', 'Outperforms base multilingual models, yet tokenizer lacks normalization (100% split in Pilot 2).']] },

  // Slide 16 — Benchmarks & internal representations
  { n: 13, short: 'The Belebele Benchmark', authors: 'Bandarkar et al.', venue: 'ACL 2024', year: 2024,
    title: 'The Belebele Benchmark: a Parallel Reading Comprehension Dataset in 122 Language Variants', url: 'https://aclanthology.org/2024.acl-long.44/',
    rows: [['Objective', 'Enable fair cross-lingual reading comprehension evaluation.'],
           ['Method', '900 parallel multiple-choice questions across 122 language variants.'],
           ['Relevance', 'Provides our core paired dataset for RQ3 across ~20 scripts.']] },
  { n: 14, short: 'Do Llamas Work in English?', authors: 'Wendler et al.', venue: 'ACL 2024', year: 2024,
    title: 'Do Llamas Work in English? On the Latent Language of Multilingual Transformers', url: 'https://aclanthology.org/2024.acl-long.820/',
    rows: [['Objective', 'Identify the latent internal language of multilingual transformers.'],
           ['Method', 'Probed intermediate hidden states across transformer layers.'],
           ['Relevance', 'Inspires our RQ4 layer-wise cosine similarity probing method.']] },
  { n: 15, short: 'Inner Lexicon of LLMs', authors: 'Kaplan et al.', venue: 'ICLR 2025', year: 2025,
    title: 'From Tokens to Words: On the Inner Lexicon of LLMs', url: 'https://arxiv.org/abs/2410.05864',
    rows: [['Objective', 'Explain how LLMs detokenize subwords into whole-word concepts.'],
           ['Method', 'Layer-wise analysis of multi-token word reconstruction in LLMs.'],
           ['Relevance', 'Models recognize ~70% of multi-token words; untested on equivalent Unicode forms.']],
    check: 'The paper reports 23% of multi-token words are never decoded from the last token (≈77% are) — check the “~70%” figure.' }
];
