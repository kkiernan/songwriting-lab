import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const collections = [
  ['The Beatles', 'the-beatles'],
  ['Black Sabbath', 'black-sabbath'],
  ['Sum 41', 'sum-41'],
  ['Oasis', 'oasis'],
  ['Fountains of Wayne', 'fountains-of-wayne'],
  ['The Chart Lab', 'chart-lab'],
];

// GitHub Pages project sites live under /repository-name/.
// Local development stays at / unless these environment variables are set.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE || '/',
  output: 'static',
  integrations: [
    starlight({
      title: 'The Songwriting Lab',
      description: 'Music theory and practical exercises for songwriters, inspired by your favorite bands.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: 'Start here', slug: 'index' },
        { label: 'Browse by technique', slug: 'techniques' },
        ...collections.map(([label, directory]) => ({
          label,
          collapsed: true,
          items: [{ autogenerate: { directory: `lessons/${directory}` } }],
        })),
      ],
    }),
  ],
});
