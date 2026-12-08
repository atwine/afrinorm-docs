---
title: Cite AfriNorm
description: How to cite AfriNorm, an open, extensible system for diacritic restoration in African languages. The paper is under review.
sidebar:
  label: Paper and citing
  order: 1
---

## The paper

**AfriNorm: An Open, Extensible System for Diacritic Restoration in African Languages**

Mugume Twinamatsiko Atwine, Muwonge Lawrence, Kintu Timothy, Khalifan Muwonge, Ronald Galiwango,
Grace Kebirungi, Daudi Jjingo

Africa Centers of Excellence in Bioinformatics and Data Intensive Sciences (ACE), Infectious
Diseases Institute, and School of Computer Science, Makerere University, Kampala, Uganda.

:::note[Under review]
The paper is being finalised and will be published soon. This page will then carry the journal,
DOI and full reference. Until then, cite it as below.
:::

```bibtex
@unpublished{afrinorm2026,
  title  = {AfriNorm: An Open, Extensible System for Diacritic Restoration
            in African Languages},
  author = {{Mugume Twinamatsiko Atwine} and {Muwonge Lawrence} and {Kintu Timothy} and
            {Khalifan Muwonge} and {Ronald Galiwango} and {Grace Kebirungi} and
            {Daudi Jjingo}},
  year   = {2026},
  note   = {Under review. Code: https://github.com/atwine/afrinorm}
}
```

## What AfriNorm builds on

- **Data:** [AfriADR](https://huggingface.co/datasets/masakhane/AfriADR) (Ojo et al.,
  AfroBench), built on [MAFAND-MT](https://github.com/masakhane-io/lafand-mt) (Adelani et al.).
  Neither is redistributed; the loaders fetch them at run time.
- **Model:** [ByT5](https://huggingface.co/google/byt5-small) (Xue et al., 2022). AfriNorm
  packages this proven approach as reusable tooling and does not claim the architecture.
- **Methods:** skeleton-preserving output follows Malik et al. (2026); complexity profiling
  follows Cohen & Pinter (2026).
- **Community:** [Masakhane](https://www.masakhane.io/), whose participatory approach this
  project follows. Language coverage added here is meant to be contributed back.
