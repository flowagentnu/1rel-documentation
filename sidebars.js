import fs from 'node:fs';
import path from 'node:path';
import menu from './menu.json';

// The menus for FP V2 (docs/). Add a page by writing its file name in menu.json.
// A section with `sidebar` has a menu of its own: the app is for people in the field, the rest is for the office.
// A page with `coming` in its front matter gets the label "På vej".
const page = (section, name) => {
  const id = `${section}/${name}`;
  const frontMatter = fs.readFileSync(path.join('docs', `${id}.md`), 'utf8').split('---\n')[1];
  return {type: 'doc', id, ...(/^coming:/m.test(frontMatter) && {className: 'paa-vej'})};
};

const section = ({folder, name, sidebar, groups}) => ({
  type: 'category',
  label: name,
  collapsible: !sidebar,
  link: {type: 'doc', id: `${folder}/index`},
  items: Object.entries(groups).map(([label, pages]) => ({
    type: 'category',
    label,
    collapsible: false,
    items: pages.map((p) => page(folder, p)),
  })),
});

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: ['introduction', ...menu.filter(({sidebar}) => !sidebar).map(section)],
  appen: menu.filter(({sidebar}) => sidebar === 'appen').map(section),
};

export default sidebars;
