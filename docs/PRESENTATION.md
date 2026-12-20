# Presentation guide

Slide-by-slide list of builds (one press of → / Space each) and what every animation teaches.
Numbers in brackets are the URL build index: `#/<slide-id>/<index>` shows the state *after*
build index + 1 (Reveal’s convention).

Chapter dividers (dark, unnumbered) open Chapters 1, 2A, 2B and 2C. The 19 numbered slides
are exactly those of Version 2.0.

## Chapter 1 — Introduction

| # | Slide (hash id) | Builds |
|---|---|---|
| 1 | Title (`title`) | — dark title, running example হয় with both code-point sequences |
| 2 | Problem Statement (`problem-statement`) | **Signature.** 1 Form A code points + bytes · 2 Form B (+3 bytes) · 3 canonical equivalence; differing code points outlined · 4 unnormalized tokenizer → different token IDs (schematic) · 5 NFC maps A → B (U+09DF is a composition exclusion) vs 97.4% news usage · 6 stakeholders, urgency |
| 3 | Motivation (`motivation`) | 1 GPT-4o / DeepSeek-V3 / BLOOM-TituLLM 100% · 2 XLM-R 48% · 3 Qwen3 0% + fertility counter 7.64 → 8.84 · 4 real-world mixing · 5 inspiration |
| 4 | Vision and Scope (`vision-and-scope`) | vision · coverage counters · RQ1–RQ5 · boundaries |
| 5 | Project Outcome (`project-outcome`) | stat counters · generator → audit → guide flow · pilot readiness |
| 6 | Project Contribution (`project-contribution`) | three contribution cards · perturbation spectrum (typos / homoglyphs / segmentation / this proposal) · insight · impact |

## Chapter 2A — Methodology

| # | Slide | Builds |
|---|---|---|
| 7 | Method 1 (`method-1-prevalence-audit`) | Raw Corpora → Unicode Scanner (scan head sweeps real code points of কোথায় in both spellings) → Canonical Pair Detection → Prevalence Profile (0.64%, 223, 92.9%) |
| 8 | Method 2 (`method-2-variant-generator`) | **Signature.** Sentence তোমার বাড়ি কোথায়? → Forms 1–5 appear one by one with changed code points marked red · dots enter Byte-level BPE, SentencePiece (NFKC), NFC-enabled lanes · dots merge into the number of distinct inputs each front-end sees (computed live: 5 / 2 / 2) · RQ2 metrics |
| 9 | Method 3 (`method-3-paired-evaluation`) | **Signature.** benchmarks · Form A and Form B of one item enter the same model · answers compared · accuracy drop Δ · consistency κ grid · dual scoring · memorization check |
| 10 | Method 4 (`method-4-hidden-state-probing`) | **Signature.** sub-tokens (2 vs 3) · embeddings · activations flow through shared layers · pooled hidden state per layer + span alignment · cosine similarity at one layer · expected curve for frequent words · rare words (dashed) · role in study |
| 11 | Method 5 (`method-5-statistics`) | Plain-language slide, no diagrams: five questions revealed one by one — is the difference real (McNemar, paired bootstrap)? · too many tests (Holm)? · what causes the drop (mixed-effects regression)? · which encoding to use (RQ5)? · is the study big enough (power)? |

## Chapter 2B — Literature Review (3 papers per slide)

Slides 12–16 reveal one paper per build, then a “lens” chip pair stating what the group
covers and what it leaves open for this thesis. Every card links to the verified source.

## Chapter 2C — Research Gap

| # | Slide | Builds |
|---|---|---|
| 17 | Unaddressed Limitations (`research-gap-limitations`) | coverage matrix row groups; cells needed for the question turn green; “This Proposal” row last |
| 18 | Bridges the Gap (`research-gap-bridge`) | four gap → approach transformations, one per build |
| 19 | Thank You (`thank-you`) | dark closing slide |

## Evidence labels used in the figures

| Label | Meaning | Where |
|---|---|---|
| Pilot evidence | measured in the pilot studies reported in Version 2.0 | slides 2, 3, 5, 7 |
| Schematic | illustrates a mechanism, no data | token IDs (2), sub-tokens (10) |
| Illustrative | expected pattern / placeholder for results that do not exist yet | aggregate panels (9), convergence curves (10) |
| Computed live | derived in the browser from Unicode itself | code points, bytes, normalization results (2, 7, 8) |

## Items flagged for author review

1. **97.4% (slide 2).** 13,323 / (13,323 + 330) = 97.58%. If 97.4% comes from a different
   denominator (e.g. all য় occurrences, not only হয়), say so; otherwise consider 97.6%.
2. **Kaplan et al. (slide 16) “~70%”.** The paper reports that 23% of multi-token words are
   never decoded from the last token’s hidden state (≈ 77% are). Check which figure is intended.
3. **Petrov et al. (slide 12) “5.84× (GPT-4)”.** Confirm the figure and the tokenizer it refers to
   in the paper’s tables.
4. **Venues.** Cooper, Blanco & Surdeanu (2025) and Nahin et al. (2025) appeared in
   *Findings of ACL 2025* (the cards say so; Version 2.0 says “ACL 2025” for Cooper et al.).
   Zhao et al. (ACL 2026) lists Raoyuan Zhao first; the arXiv preprint lists Yihong Liu first.
   The thesis prompt spelled TituLLMs as “TitullLMs” — the slides use the published spelling.
5. **“~20 languages” vs “20 scripts”.** Both phrasings appear in Version 2.0; consider using one.
6. **Token alignment (slide 10).** Version 2.0 says “target-word hidden representations” but not
   how sub-tokens are pooled when lengths differ (last sub-token vs mean). The slide marks this
   as “pooling rule to confirm”.
7. **SentencePiece lane (slide 8).** The live demo uses plain NFKC. SentencePiece’s default
   `nmt_nfkc` rule set adds extra mappings, so real tokenizers still need auditing (RQ2).
8. **Power analysis (slide 11).** Values match the McNemar approximation
   Δ ≈ (z₀.₉₇₅ + z₀.₈)·√(p_d / n): 2.80·√(0.05/900) = 2.1 pts; 2.80·√(0.05/18,000) = 0.47 pts. ✓
