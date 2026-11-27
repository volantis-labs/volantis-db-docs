import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import links from './src/data/links.json' with { type: 'json' };

// A sidebar group: label and page slugs in order.
const group = (label, items) => ({ label, items });

export default defineConfig({
  site: 'https://volantislabs.dev',
  base: '/volantis-db/docs',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Volantis DB Docs',
      logo: { src: './src/assets/volantis-db.svg', alt: '' },
      favicon: '/favicon.png',
      social: [{ icon: 'github', label: 'GitHub', href: links.github }],
      editLink: { baseUrl: 'https://github.com/volantis-labs/volantis-db-docs/edit/main/' },
      customCss: ['./src/styles/custom.css'],
      components: { Footer: './src/components/Footer.astro' },
      sidebar: [
        group('Get started', [
          'index',
          'get-started/install',
          'get-started/text-in-text-out',
          'get-started/requirements',
          'get-started/concepts',
        ]),
        group('Search', [
          'search/vector',
          'search/full-text',
          'search/hybrid',
          'search/filters',
          'search/embedded-namespaces',
          'search/embed-later',
          'search/diagnostics',
        ]),
        group('Models', ['models/model-pair', 'models/cache-offline', 'models/own-vectors', 'models/earlier-models']),
        group('Graph', ['graph/enable', 'graph/write', 'graph/cypher', 'graph/search-in-cypher']),
        group('Operate', [
          'operate/durability',
          'operate/snapshots-backup',
          'operate/delete-purge',
          'operate/memory',
          'operate/batches',
          'operate/verify-shell',
        ]),
        group('Platforms', ['platforms/electron', 'platforms/swift', 'platforms/c-abi', 'platforms/windows']),
        group('Reference', ['reference/apis', 'reference/errors', 'reference/limits']),
        group('Help', ['help/troubleshooting', 'help/license', 'help/report-problem']),
      ],
      plugins: [starlightLinksValidator({ errorOnFallbackPages: false })],
    }),
  ],
});
