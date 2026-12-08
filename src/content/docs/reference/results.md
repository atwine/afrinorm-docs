---
title: AfriNorm results on AfriADR
description: Diacritic error rate, CER and diacritic F1 for Yorùbá, Igbo, Wolof, Fon and Ghomálá' on the AfriADR benchmark, with baselines, a joint multilingual model and Ewe.
sidebar:
  label: Results
  order: 3
---

ByT5-small trained on the [AfriADR](https://huggingface.co/datasets/masakhane/AfriADR) training
sets and scored on its test sets, mean ± standard deviation over five seeds (42 to 46). Every seed ranks the languages in the
same order. Every number comes from a committed file in the repository's `results/` folder.

| Language | DER ↓ | CER ↓ | Diacritic F1 ↑ | Train sentences |
|---|---:|---:|---:|---:|
| Igbo | 0.0602 ± 0.0030 | 0.0139 | 0.929 | 6,998 |
| Wolof | 0.0866 ± 0.0029 | 0.0084 | 0.917 | 3,360 |
| Yorùbá | 0.0946 ± 0.0014 | 0.0480 | 0.905 | 6,644 |
| Fon | 0.330 ± 0.003 | 0.0845 | 0.684 | 2,637 |
| Ghomálá' | 0.387 ± 0.008 | 0.130 | 0.604 | 2,232 |

## Against baselines

DER, lower is better.

| Language | AfriNorm (5 seeds) | One joint model (3 seeds, 42 to 44) | BiLSTM-CRF (3 seeds) | Zero-shot Llama 3.3 70B |
|---|---:|---:|---:|---:|
| Igbo | 0.0602 | 0.0572 | 0.0789 | 0.543 |
| Wolof | 0.0866 | 0.0729 | 0.124 | 0.843 |
| Yorùbá | 0.0946 | 0.0926 | 0.148 | 0.389 |
| Fon | 0.330 | 0.319 | 0.305 | 0.749 |
| Ghomálá' | 0.387 | 0.379 | 0.422 | 0.885 |

The zero-shot LLM was a self-hosted 4-bit model with default decoding. It also rewrote base
letters often (see [metrics](../metrics/)), which inflates its DER.

## One model for all five languages

A single joint model trained on all five languages had a lower DER than separate models trained
with the same seeds (42 to 44) on every language, in 14 of 15 language-seed pairs (mean change
−5.1%). With only three seeds, the seed-level test can't reach significance (p = 0.25), so read
this as consistent rather than proven. Its training
code is on the `gpu-runs` branch and will be merged before release.

## A larger model

ByT5-base lowered Yorùbá DER from 0.0946 to 0.0890 (three seeds) without changing the ranking.

## Ewe, added later

Ewe was added from MAFAND-MT with no change to the shared code: DER went from 1.0 to
0.645 ± 0.075 (three seeds, 10 epochs). The spread is much wider than for the five main
languages.

## Why the languages rank this way

The repository's `COMPLEXITY_PROFILE.md` compares the ranking with information-theoretic
measures of how hard each language's diacritics are (Cohen & Pinter, 2026). It is a
retrospective check, consistent with the ranking but not proof of it.
