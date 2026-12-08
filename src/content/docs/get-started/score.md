---
title: Score any diacritic restoration system
description: Evaluate any diacritic restoration output (your model, a baseline or an LLM) with diacritic error rate, CER, WER, BLEU, chrF and diacritic F1.
sidebar:
  label: Score a system
  order: 4
---

The evaluation harness doesn't care where predictions came from: your model, a baseline, a
rule-based tool or a large language model.

```python
from afrinorm.eval.metrics import evaluate_all

scores = evaluate_all(references, hypotheses)   # two lists of strings, same order
print(scores["der"])                            # diacritic error rate; lower is better
```

`scores` holds nine metrics plus a sanity check:

- `der` and `wder`: diacritic error rate, per letter and per word
- `cer`, `wer`, `bleu`, `chrf`: standard text-similarity scores
- `diacritic_precision`, `diacritic_recall`, `diacritic_f1`
- `skeleton_violation_rate`: the share of sentences whose base letters differ from the reference

Read DER alongside `skeleton_violation_rate`. Where base letters differ, DER is inflated,
because a changed letter can't be cleanly separated from a missed mark. Unconstrained systems
such as LLMs often score high here.

Every metric is explained on the [metrics page](../../reference/metrics/).
