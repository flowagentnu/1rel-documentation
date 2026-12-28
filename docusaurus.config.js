// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import nyheder from './src/hjaelp/nyheder.js';
import hjaelp from './src/hjaelp/plugin.js';
import skaermbilleder from './src/hjaelp/skaermbilleder.js';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'FlowAgent',
  tagline: 'Hjælp til FlowAgent',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://documentation.flowagent.nu',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'flowagentnu', // Usually your GitHub org/user name.
  projectName: '1rel-documentation', // Usually your repo name.
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // The site is in Danish. Texts Docusaurus doesn't have in Danish are in i18n/da/code.json.
  i18n: {
    defaultLocale: 'da',
    locales: ['da'],
  },

  headTags: [
    {
      // The color chosen with the palette in the navbar, set before the page is drawn.
      tagName: 'script',
      attributes: {},
      innerHTML: "try{const f=localStorage.getItem('hjaelp-farve');if(f)document.documentElement.dataset.farve=f}catch{}",
    },
  ],

  markdown: {
    // The user help (docs/) and the letters (nyt/) are plain Markdown without a table of contents or an edit link.
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      if (['docs', 'nyt'].some((folder) => params.filePath.startsWith(path.resolve(folder) + path.sep))) {
        result.frontMatter = {
          hide_table_of_contents: true,
          custom_edit_url: null,
          mdx: {format: 'md'},
          ...result.frontMatter,
        };
      }
      return result;
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          beforeDefaultRemarkPlugins: [skaermbilleder],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/flowagentnu/1rel-documentation/tree/main/',
          // FP V2 is the current version, so the search on the front page finds V2. On a page in V1 it finds V1.
          // FP V1 keeps its addresses at /docs.
          // The docs/ folder holds FP V2 (the Danish user help) under /docs/v2.
          lastVersion: 'current',
          versions: {
            current: {
              label: 'FP V2',
              path: 'v2',
              banner: 'none',
              badge: false,
            },
            '1': {
              label: 'FP V1',
              path: '/',
              banner: 'none',
            },
          },
        },
        // "Nyt i FlowAgent": one letter a month in nyt/.
        blog: {
          path: 'nyt',
          routeBasePath: 'nyt',
          blogTitle: 'Nyt i FlowAgent',
          blogDescription: 'Hver måned: det, der er blevet nyt og bedre i FlowAgent',
          blogSidebarCount: 0,
          postsPerPage: 'ALL',
          showReadingTime: false,
          archiveBasePath: null,
          feedOptions: {type: null},
          onUntruncatedBlogPosts: 'ignore',
          beforeDefaultRemarkPlugins: [skaermbilleder],
          rehypePlugins: [nyheder],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [hjaelp],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/workflows-thumbnail.png',
      navbar: {
        title: 'FlowAgent',
        logo: {
          alt: 'FlowAgent Logo',
          src: 'img/logo.svg',
        },
        items: [
          {to: '/docs/v2/introduction', label: 'Vejledninger', activeBaseRegex: '/docs/v2/(?!appen)', position: 'left'},
          {to: '/docs/v2/appen', label: 'Appen', activeBaseRegex: '/docs/v2/appen', position: 'left'},
          {to: '/nyt', label: 'Nyt i FlowAgent', position: 'left'},
          {to: '/docs/introduction', label: 'Version 1', activeBaseRegex: '/docs/(?!v2/)', position: 'right'},
          {type: 'custom-farver', position: 'right'},
        ],
      },
      footer: {
        links: [
          {
            title: 'Hjælp',
            items: [
              {label: 'Alle vejledninger', to: '/docs/v2/introduction'},
              {label: 'Appen til montøren', to: '/docs/v2/appen'},
              {label: 'Nyt i FlowAgent', to: '/nyt'},
            ],
          },
          {
            title: 'Version 1',
            items: [
              {label: 'Dokumentation til version 1', to: '/docs/introduction'},
              {label: 'API', href: 'https://api.flowagent.nu/'},
            ],
          },
          {
            title: 'FlowAgent',
            items: [
              {label: 'flowagent.nu', href: 'https://flowagent.nu'},
              {label: 'LinkedIn', href: 'https://www.linkedin.com/company/flowagent/'},
              {label: 'GitHub', href: 'https://github.com/flowagentnu/1rel-documentation'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} FlowAgent ApS`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['json'],
      },
      algolia: {
        // The application ID provided by Algolia
        appId: 'NN25OAXMX4',
  
        // Public API key: it is safe to commit it
        apiKey: 'e7768e36fa388dde468835b0fb35bca2',
  
        indexName: 'umentation-flowagent',
  
        // Only search the version that is being read
        contextualSearch: true,
  
        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        // externalUrlRegex: 'external\\.com|domain\\.com',
  
        // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
        // replaceSearchResultPathname: {
        //   from: '/docs/', // or as RegExp: /\/docs\//
        //   to: '/',
        // },
  
        // Optional: Algolia search parameters
        searchParameters: {},
  
        // Optional: path for search page that enabled by default (`false` to disable it)
        searchPagePath: 'search',
  
        // Optional: whether the insights feature is enabled or not on Docsearch (`false` by default)
        insights: false,
  
        //... other Algolia params
      },
    }),
};

export default config;
