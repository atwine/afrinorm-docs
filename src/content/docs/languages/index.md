---
title: Languages AfriNorm supports
description: Diacritic restoration for Yorùbá, Igbo, Wolof, Fon, Ghomálá' and Ewe, with Bambara and Twi blocked on data. Scores and the marks each language uses.
sidebar:
  label: Overview
  order: 0
---

| Language | Code | Data | Diacritic error rate |
|---|---|---|---:|
| [Igbo](igbo/) | `ibo` | AfriADR | 0.060 |
| [Wolof](wolof/) | `wol` | AfriADR | 0.087 |
| [Yorùbá](yoruba/) | `yor` | AfriADR | 0.095 |
| [Fon](fon/) | `fon` | AfriADR | 0.330 |
| [Ghomálá'](ghomala/) | `bbj` | AfriADR | 0.387 |
| [Ewe](ewe/) | `ewe` | MAFAND-MT | 0.645 |

Lower is better. Five seeds for the AfriADR languages, three for Ewe.

## Blocked on data

**Bambara** and **Twi** have loaders and configs, but their MAFAND-MT text carries almost no
diacritic marks, so there is nothing to learn. A better-marked corpus would unblock them. See
[Check your corpus](../guides/check-your-corpus/).

## Your language

[Add a language](../guides/add-a-language/) with a config file and a data loader.
