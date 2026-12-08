---
title: Ewe diacritic restoration
description: Ewe was added to AfriNorm from the MAFAND-MT corpus without changing the shared code. Diacritic error rate 0.645 over three seeds.
sidebar:
  label: Ewe
  order: 6
---

| | |
|---|---|
| Code | `ewe` |
| Data | MAFAND-MT, 2,026 training sentences (51.1% carry a mark) |
| Diacritic error rate | 0.645 ± 0.075 (three seeds, 10 epochs), down from 1.0 |
| CER / diacritic F1 | 0.0098 / 0.442 |

Ewe shows the recipe runs on a new language: it was added with a config file, a loader and a run
script, with no change to the shared training, decoding or scoring code. Its accuracy is still
low: about two in three marked letters are wrong.

## Use it

The `afrinorm restore` command and `train_byt5.py` accept only the five AfriADR codes today. For
Ewe, call the Python functions directly, as `scripts/train_ext_server.py` does. See
[Add a language](../../guides/add-a-language/).

## What made the difference

| Ewe, seed 42 | DER | Diacritic F1 |
|---|---:|---:|
| 5 epochs, checkpoint picked by loss | 0.870 | 0.209 |
| 5 epochs, picked by character error rate | 0.761 | 0.342 |
| 10 epochs, picked by character error rate | 0.634 | 0.454 |

Picking the checkpoint by character error rate rather than loss, and training longer, both
helped. The spread across seeds (0.576 to 0.724) is much wider than for the AfriADR languages.

## Marks it restores

Grave, acute, circumflex, tilde, diaeresis, caron, cedilla: 7 combining marks, read from the
data.
