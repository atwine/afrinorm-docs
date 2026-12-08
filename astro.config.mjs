import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages serves a project site from /<repository-name>/. The publish
// workflow sets DOCS_BASE and DOCS_SITE; on your own computer it is just "/".
const base = process.env.DOCS_BASE ?? '/';
const site = process.env.DOCS_SITE ?? 'http://localhost:4321';
const pageUrl = new URL(base, site).href;

// Tells search engines this site documents a piece of research software, so
// it can show up as software rather than as a generic web page.
const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  name: 'AfriNorm',
  description:
    'Open-source toolkit for diacritic restoration in African languages: restore tone marks and accents in Yorùbá, Igbo, Wolof, Fon, Ghomálá\' and Ewe text, score any restoration system, and add new languages.',
  url: pageUrl,
  codeRepository: 'https://github.com/atwine/afrinorm',
  programmingLanguage: 'Python',
  license: 'https://www.apache.org/licenses/LICENSE-2.0',
  keywords: [
    'diacritic restoration',
    'African languages',
    'Yoruba',
    'Igbo',
    'Wolof',
    'Fon',
    'Ghomala',
    'Ewe',
    'tone marks',
    'text normalization',
    'ByT5',
    'low-resource NLP',
    'AfriADR',
  ],
};

export default defineConfig({
  site,
  base,
  server: { host: '127.0.0.1' },
  integrations: [
    starlight({
      title: 'AfriNorm',
      description:
        'Diacritic restoration for African languages. Restore missing tone marks and accents, score any system, and add your own language.',
      logo: { src: './src/assets/logo.svg', alt: 'AfriNorm' },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/atwine/afrinorm' }],
      editLink: { baseUrl: 'https://github.com/atwine/afrinorm-docs/edit/main/' },
      customCss: [
        '@fontsource-variable/noto-sans',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/500.css',
        './src/styles/afrinorm.css',
      ],
      head: [
        { tag: 'script', attrs: { type: 'application/ld+json' }, content: JSON.stringify(softwareJsonLd) },
      ],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/Empty.astro',
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        { label: 'Start here', items: [{ autogenerate: { directory: 'start-here' } }] },
        { label: 'Get started', items: [{ autogenerate: { directory: 'get-started' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'Languages', items: [{ autogenerate: { directory: 'languages' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Research', items: [{ autogenerate: { directory: 'research' } }] },
        { label: 'About', items: [{ autogenerate: { directory: 'about' } }] },
      ],
    }),
  ],
});
