---
title: Long sentences and the 511-byte limit
description: AfriNorm cuts inputs at 511 bytes during training and decoding. How to check how many of your sentences are that long.
sidebar:
  label: Long sentences
  order: 3
---

ByT5 reads text one byte at a time, and AfriNorm cuts each sentence at 511 bytes in training and
decoding. Letters with diacritics take two or more bytes each, so a sentence reaches the limit
sooner than its character count suggests.

On the AfriADR test sets the cut is small. Marked letters beyond it are 1.6% of the test set's
marked letters for Wolof, 1.5% for Fon, 0.5% for Yorùbá and none for Igbo and Ghomálá'. It can't
change the ranking of the languages.

To check your own data, `scripts/afriadr_length_audit.py` in the repository shows how to count
the sentences over the limit.
