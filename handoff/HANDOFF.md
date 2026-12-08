# Handoff log

Shared log for switching between Claude (Claude Code) and Devin. Read the top entry first. Add a
new entry at the top at the end of any session that made progress.

---

## 2026-12-08 (2): Claude (Claude Code): the site is live; repo moved

**Live:** https://atwine.github.io/afrinorm-docs/. The user merged PR #1; GitHub Pages publishes
from GitHub Actions on every push to `main`. Checked after the merge: publish, tests and security
scans all passed on `main`; all 25 sitemap pages return 200; search works on the live site (a
search for "Yoruba tone marks" finds the Yorùbá page even without the marks).

**New location:** `D:\GitHub Repos\AfriNorm\afrinorm-docs`, beside the code repository
`D:\GitHub Repos\AfriNorm\afrinorm` and its worktrees. Moved at the user's request.

**Decisions since entry 1.**
- No visitor analytics. GoatCounter (hosted or self-hosted) was considered and dropped; the user
  follows GitHub's own numbers for the AfriNorm repository.

**Still open.**
- Author list for the citation (see entry 1).
- Whether to skip the full security audit for this static site.
- When the paper is published: journal, DOI and full reference in `about/citing.md`.

**Workflow.** `main` changes only through pull requests from `development`. This entry is on
`development` and reaches `main` with the next pull request.

## 2026-12-08 (1): Claude (Claude Code): the site is built; first pull request open

**Branch:** `development`, in PR #1 into `main` (https://github.com/atwine/afrinorm-docs/pull/1).
`main` holds only an empty start commit, so the first publish goes through a pull request.

**What exists.** A Starlight site in design A (logo colours), picked from seven directions in the
Paper file "AfriNorm docs site - design options". Three reader paths, install/train/restore/score
pages with macOS/Linux, PowerShell and Command Prompt tabs (`src/components/OsTabs.astro`), one
page per language, reference pages, research pages, and the citation of the paper under review.
Search is Starlight's built-in Pagefind. Facts were checked against the AfriNorm worktree
`docs-readme-slim`; 15 findings were fixed.

**Tests.** `npm run test:e2e` (Playwright 1.65.1) builds the site and checks every page, every
internal link and search. 5 of 5 passed locally. `.github/workflows/tests.yml` runs them on
every push.

**Decisions by the user.**
- Design A, separate repo, Starlight like the MHT docs.
- No visitor analytics on the site; the user follows GitHub's numbers for the AfriNorm repo.

**Open.**
- Citation authors: the site uses the paper's seven authors; the AfriNorm `CITATION.cff` has six.
  The user hasn't said which is right.
- Full security audit for a first production release: suggested skipping it for a static site;
  the user hasn't decided.
- After the merge: switch on GitHub Pages (source: GitHub Actions) and check the live site.
- When the paper is published, update `src/content/docs/about/citing.md` with the journal and DOI.

**Gotchas.**
- Windows paths in MDX commands must go inside `String.raw` template literals.
- The dev server sometimes misses renamed pages; restart it or run a clean build.
- Starlight sizes the right panel's inner container from `--sl-sidebar-width`; the override is
  in `src/styles/afrinorm.css`.
