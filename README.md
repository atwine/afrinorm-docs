# AfriNorm documentation

The documentation site for [AfriNorm](https://github.com/atwine/afrinorm), an open toolkit for
diacritic restoration in African languages.

**Live site:** https://atwine.github.io/afrinorm-docs/

Built with [Starlight](https://starlight.astro.build/). Pages are Markdown files in
`src/content/docs/`; every page on the site has an "Edit page" link back to its file.

## Run it on your computer

Needs Node.js 22.

```bash
npm ci
npm run dev        # http://127.0.0.1:4321, reloads as you edit
```

## Test it

```bash
npx playwright install chromium   # once
npm run test:e2e                  # builds the site, then checks every page, links and search
```

The same tests run on GitHub for every push and pull request (`.github/workflows/tests.yml`).

## Publish

Every push to `main` builds the site and publishes it with GitHub Pages
(`.github/workflows/publish.yml`).

## Where things are

| Path | What it is |
|---|---|
| `src/content/docs/` | The pages. The folder names are the sidebar sections. |
| `src/components/` | Diagrams and the operating-system command tabs |
| `src/styles/afrinorm.css` | Colours, fonts and layout (design A, "logo colours") |
| `astro.config.mjs` | Site settings, sidebar and search-engine metadata |
| `tests/` | End-to-end tests |

## License

Apache-2.0, like AfriNorm itself.
