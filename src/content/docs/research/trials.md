---
title: Trials and what we learned
description: The experiment history behind AfriNorm's diacritic restoration results, including a decoding bug that capped every score, checkpoint selection, and why Bambara and Twi could not be extended.
sidebar:
  label: Trials and lessons
  order: 1
---

The final numbers came out of several rounds of training, auditing and fixing. The full log is in
the repository (`PHASE1_TRAINING_RESULTS.md`, `handoff/HANDOFF.md`); these are the parts most
useful to anyone building something similar.

## 1. A decoding guard was capping every result

The decoder was set never to repeat the same 3-byte sequence in a sentence, to stop an early
model from looping. An audit found that 89 to 98% of real test sentences contain a repeated byte
trigram, so the guard was blocking the correct answer for almost every sentence. Removing it,
with no retraining:

| | Wolof | Yorùbá | Fon |
|---|---|---|---|
| DER, with guard → without | 0.336 → 0.150 | 0.526 → 0.096 | 0.744 → 0.327 |
| Outputs that changed base letters | 90.4% → 9.6% | 96.4% → 3.8% | 96.8% → 9.4% |

**Lesson:** with byte-level models, check every decoding default against real data.

## 2. Pick checkpoints by output quality, not loss

Most bytes in a sentence are base letters that are always right; only the marks are hard. So
validation loss can look fine while restoration quality stalls. Switching checkpoint selection to
validation CER helped on Ewe, the one language where the two were compared directly (seed 42): DER went from 0.870 (5 epochs,
picked by loss) to 0.761 (picked by CER) to 0.634 (10 epochs, picked by CER).

## 3. Force base letters back

Even after the fix, a few outputs changed base letters, which makes DER hard to interpret.
Skeleton projection now restores every typed base letter after decoding, so the model can only
change marks.

## 4. Check the corpus before training

Bambara and Twi have MAFAND-MT text, but almost none of it carries marks: 0.0% of Bambara test
sentences and 0.1% of Twi. There was nothing to learn or score. Ewe, at 51.1% marked training
sentences, could be trained, though its DER (0.645) is still high. See [Check your corpus](../../guides/check-your-corpus/).

## 5. Seeds matter, and so does reporting them

Single runs were replaced by five seeds per language. The ranking of the languages stayed the
same in every seed. Ewe's three seeds spread from 0.576 to 0.724, a reminder that small datasets
give unstable single numbers.

## Still open

- Testing on naturally written text, rather than text with marks removed by a computer.
- A hand check of "errors" by native speakers: some flagged errors may be acceptable variants,
  or fixes of flaws in the reference text.
- Published models on Hugging Face and a `pip install` release.
