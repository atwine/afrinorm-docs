---
title: Diacritic restoration metrics
description: What diacritic error rate (DER), word DER, diacritic F1, CER, WER, BLEU, chrF and the skeleton violation rate measure, and how to read them.
sidebar:
  label: Metrics
  order: 1
---

`evaluate_all(references, hypotheses)` returns every score below. CER, WER and the diacritic
scores normalize Unicode first, so the same letter typed in two different ways counts as equal.
BLEU and chrF compare the text as given.

| Key | What it measures | Better |
|---|---|---|
| `der` | Diacritic error rate: of the letters that carry a mark in the reference, the share the system got wrong. The headline number. | Lower |
| `wder` | The same, counted per word. | Lower |
| `diacritic_precision` | Of the marks the system wrote, the share that were right. Catches marks added where none belong, which DER can't see. | Higher |
| `diacritic_recall` | Of the marks that should be there, the share the system restored. Equal to 1 − DER. | Higher |
| `diacritic_f1` | Balances precision and recall. | Higher |
| `cer`, `wer` | Character and word error rate against the reference. | Lower |
| `bleu`, `chrf` | Standard text-similarity scores, for comparison with other work. | Higher |
| `skeleton_violation_rate` | A sanity check: the share of sentences whose base letters differ from the reference. | Lower |

## Reading DER with the sanity check

DER aligns the hypothesis with the reference letter by letter. When a system rewrites base
letters, that alignment breaks and DER is inflated for that stretch of text. So always read
`der` next to `skeleton_violation_rate`.

AfriNorm's own output never changes base letters. Its sanity-check rate only reflects the data:
zero for Igbo, Fon and Ghomálá', 1.8% for Wolof and 0.3% for Yorùbá, where some inputs already
differ from their references. A zero-shot LLM, by contrast, scored between 0.57 and 0.83.

## Checked against published numbers

The harness was checked by rescoring a published Yorùbá model. WER, word-level DER, BLEU and
chrF come within 10% of the published figures; CER and DER do not match. So compare CER and DER
only against systems scored with this same harness. The comparison is in
`paper_tables/table4_calibration.md` in the repository.
