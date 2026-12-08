---
title: Check a corpus has diacritics before training
description: Measure how many sentences in a corpus carry diacritic marks before training a restoration model. Bambara and Twi in MAFAND-MT carry almost none.
sidebar:
  label: Check your corpus
  order: 2
---

A restoration model learns from text that has its marks. If the corpus was typed without them,
there is nothing to learn and nothing to score. This one-line check catches it:

```python
from afrinorm.eval.metrics import diacritic_marks_in_use

marked = sum(bool(diacritic_marks_in_use([ex.target])) for ex in examples) / len(examples)
print(f"{marked:.1%} of sentences carry at least one mark")
```

## What it found in MAFAND-MT

| Language | Train sentences | Share with a mark | Test: share with a mark |
|---|---:|---:|---:|
| Ewe | 2,026 | 51.1% | 62.8% |
| Bambara | 3,013 | 0.2% | 0.0% |
| Twi | 3,337 | 3.1% | 0.1% |

Ewe could be trained and scored (DER 0.645, still far behind the AfriADR languages). Bambara and
Twi could not be extended from this corpus: their test sets carry
no mark and one mark respectively. That is a finding about where the data comes from, not a bug
in the model.

If your share is low, look for a different corpus before training.
