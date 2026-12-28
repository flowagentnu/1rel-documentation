import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

// Gives the front page what it needs to list, search and count the guides and to show the newest letter.
export default function hjaelp({siteDir}) {
  const read = async (file) => matter(await fs.readFile(path.join(siteDir, file), 'utf8'));
  return {
    name: 'hjaelp',
    getPathsToWatch: () => ['menu.json', 'docs/**/*.md', 'nyt/*.md'].map((p) => path.join(siteDir, p)),
    async loadContent() {
      const menu = JSON.parse(await fs.readFile(path.join(siteDir, 'menu.json'), 'utf8'));
      const sections = await Promise.all(
        menu.map(async ({folder, name, groups}) => ({
          folder,
          name,
          pages: await Promise.all(
            Object.values(groups)
              .flat()
              .map(async (page) => {
                const {data} = await read(`docs/${folder}/${page}.md`);
                return {href: `/docs/v2/${folder}/${page}`, title: data.title, questions: data.keywords};
              }),
          ),
        })),
      );
      const newest = (await fs.readdir(path.join(siteDir, 'nyt'))).filter((f) => /^\d{4}-\d\d\.md$/.test(f)).sort().at(-1);
      const {data, content} = await read(`nyt/${newest}`);
      const headlines = [...content.matchAll(/^## (.+)$/gm)].map(([, h]) => h).filter((h) => !['Også nyt', 'Rettet'].includes(h));
      return {sections, news: {title: data.title, href: `/nyt/${data.slug}`, headlines}};
    },
    contentLoaded: ({content, actions}) => actions.setGlobalData(content),
  };
}
