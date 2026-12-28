// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import skaermbilleder from './src/hjaelp/skaermbilleder.js';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'FlowAgent Documentation',
  tagline: 'Trim & tune workflows with FlowAgent platform',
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

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    // Every page in the user help (docs/) is plain Markdown without a table of contents or an edit link.
    parseFrontMatter: async (params) => {
      const result = await params.defaultParseFrontMatter(params);
      if (params.filePath.startsWith(path.resolve('docs') + path.sep)) {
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
          // FP V1 is the released platform and stays the default at /docs.
          // The docs/ folder holds FP V2 (the Danish user help) under /docs/v2.
          lastVersion: '1',
          versions: {
            current: {
              label: 'FP V2',
              path: 'v2',
              banner: 'none',
            },
            '1': {
              label: 'FP V1',
              banner: 'none',
            },
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/workflows-thumbnail.jpg',
      navbar: {
        title: 'FlowAgent',
        logo: {
          alt: 'FlowAgent Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Documentation',
          },
          {
            type: 'docsVersionDropdown',
            position: 'right',
          },
          {
            href: 'https://app.flowagent.nu',
            label: 'App',
            position: 'right',
          },
          {
            href: 'https://flowagent.nu',
            label: 'flowagent.nu',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [

          {
            title: 'Sites',
            items: [
              {
                label: 'FlowAgent',
                href: 'https://flowagent.nu',
              },
              {
                label: 'API',
                href: 'https://api.flowagent.nu/',
              },
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/flowagent/',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/flowagentnu/1rel-documentation',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} FlowAgent ApS. Documented with Docusaurus.`,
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
  
        // Optional: see doc section below
        contextualSearch: false,
  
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
