---
title: afrinorm command reference
description: Options for the afrinorm restore command and the train_byt5.py training script.
sidebar:
  label: CLI
  order: 2
---

These commands are the same on macOS, Linux and Windows. On Windows, write folder paths with
backslashes (`outputs\yor\final`) and set `PYTHONUTF8=1` first
([Install](../../get-started/install/#windows-one-more-setting)).

## `afrinorm restore`

Restore each line of a UTF-8 text file and print the result.

```text
afrinorm restore --lang LANG INPUT_PATH [--checkpoint PATH]
```

| Argument | Required | What it is |
|---|---|---|
| `--lang` | Yes | One of `bbj`, `fon`, `ibo`, `wol`, `yor`. |
| `INPUT_PATH` | Yes | A UTF-8 text file, one input per line. |
| `--checkpoint` | No | A trained model folder or a Hugging Face model name. Without it you get the untrained base model and a warning. |

## `scripts/train_byt5.py`

```text
python scripts/train_byt5.py --lang LANG [options]
```

| Option | Default | What it does |
|---|---|---|
| `--lang` | (required) | Language code, as above. |
| `--epochs` | 3 | Training passes over the data. The published results used 5. |
| `--select-by` | `cer` | Validation score that picks the saved checkpoint: `cer`, `der` or `loss`. |
| `--seed` | 42 | Random seed. |
| `--output-dir` | `outputs` | The model is saved to `<output-dir>/<lang>/final`. |
| `--model-name` | `google/byt5-small` | The base model to fine-tune. |
| `--max-length` | 512 | Longest input and output, in bytes (one is reserved, so 511 bytes of text). |
| `--learning-rate` | 5e-4 | Learning rate. |
| `--train-batch-size` / `--eval-batch-size` | 8 / 16 | Batch sizes. |
| `--max-train-samples`, `--max-eval-samples`, `--max-test-samples` | all | Caps for quick test runs. |
