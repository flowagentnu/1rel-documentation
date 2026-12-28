import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

// Gives the front page what it needs to list and count the guides and to show the newest letter,
// and the section pages a picture of each guide.
export default function hjaelp({siteDir}) {
  const read = async (file) => matter(await fs.readFile(path.join(siteDir, file), 'utf8'));
  return {
    name: 'hjaelp',
    getPathsToWatch: () => ['menu.json', 'docs/**/*.md', 'nyt/*.md'].map((p) => path.join(siteDir, p)),
    async loadContent() {
      const menu = JSON.parse(await fs.readFile(path.join(siteDir, 'menu.json'), 'utf8'));
      const pictures = {};
      const coming = [];
      const addPicture = (folder, page, {data, content}) => {
        const picture = data.picture ?? content.match(/!\[.*?\]\((billeder\/[^)]+)\)/)?.[1];
        if (picture) pictures[`${folder}/${page}`] = `${folder}/${picture}`;
      };
      await Promise.all(menu.map(async ({folder}) => addPicture(folder, 'index', await read(`docs/${folder}/index.md`))));
      const sections = await Promise.all(
        menu.map(async ({folder, name, sidebar, groups}) => ({
          folder,
          name,
          sidebar,
          pages: await Promise.all(
            Object.values(groups)
              .flat()
              .map(async (page) => {
                const file = await read(`docs/${folder}/${page}.md`);
                const {data} = file;
                addPicture(folder, page, file);
                const href = `/docs/v2/${folder}/${page}`;
                if (Array.isArray(data.coming)) coming.push(...data.coming.map((text) => ({text, title: data.title, href})));
                return {href, title: data.title, about: data.description};
              }),
          ),
        })),
      );
      const newest = (await fs.readdir(path.join(siteDir, 'nyt'))).filter((f) => /^\d{4}-\d\d\.md$/.test(f)).sort().at(-1);
      const {data, content} = await read(`nyt/${newest}`);
      const headlines = [...content.matchAll(/^## (.+)$/gm)].map(([, h]) => h).filter((h) => !['Også nyt', 'Rettet'].includes(h));
      coming.sort((a, b) => a.href.localeCompare(b.href)); // the pages are read in parallel
      return {sections, pictures, coming, news: {title: data.title, href: `/nyt/${data.slug}`, headlines}};
    },
    contentLoaded: ({content, actions}) => actions.setGlobalData(content),
  };
}
