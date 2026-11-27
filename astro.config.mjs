import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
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
      plugins: [
        starlightLinksValidator({ errorOnFallbackPages: false }),
        // Writes llms.txt, llms-full.txt and llms-small.txt for AI agents.
        starlightLlmsTxt({
          projectName: 'Volantis DB',
          description:
            'Volantis DB is an embedded (in-process) database for vector, full-text (BM25) and hybrid search, with a property graph that you query with openCypher. Rust core, with packages for Python, Node.js, Swift, C and Rust. Free and open source under GPL-3.0.',
          details:
            '- Text in, text out: an on-device asymmetric model pair (query tower v98-8-r1 and document tower multilingual-e5-small, 384 dimensions) makes the vectors. Text search runs on macOS only.\n- Platforms: macOS (Apple silicon and Intel) and Windows x64. Linux, iOS and Android are not supported yet.\n- One writer per store. The folder is the database.',
          optionalLinks: [
            { label: 'Volantis DB site', url: links.site },
            { label: 'Benchmarks and method', url: links.benchmarks },
            { label: 'Source on GitHub', url: links.github },
            { label: 'Default model on Hugging Face', url: links.model },
          ],
        }),
      ],
    }),
  ],
});
