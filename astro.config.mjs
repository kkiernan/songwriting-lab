import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages project sites live under /repository-name/.
// Local development stays at / unless these environment variables are set.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE || '/',
  output: 'static',
  integrations: [
    starlight({
      title: 'The Beatles Songwriting Lab',
      description: 'Weekly music theory for pop-punk songwriters.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: 'Start here', slug: 'index' },
        {
          label: 'Lessons',
          items: [{ autogenerate: { directory: 'lessons' } }],
        },
      ],
    }),
  ],
});
