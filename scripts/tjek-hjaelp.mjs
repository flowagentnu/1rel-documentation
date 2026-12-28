// Runs before every build and stops it if the user help (docs/) has a mistake or something internal in it.
// This repository is public, also its history. FP V1 is not checked.
import fs from 'node:fs';
import path from 'node:path';

const INTERNAL = /FP20|SUP-\d|atlassian|\bjira\b|localhost|claude\.ai|giacomo|dev test/i;
const menu = JSON.parse(fs.readFileSync('menu.json', 'utf8'));
const inMenu = new Set(menu.flatMap(({folder, groups}) => Object.values(groups).flat().map((p) => `${folder}/${p}.md`)));
const errors = [];
const files = fs.readdirSync('docs', {recursive: true}).map((f) => f.split(path.sep).join('/'));
const used = new Set();

for (const file of files.filter((f) => f.endsWith('.md'))) {
  const text = fs.readFileSync(path.join('docs', file), 'utf8');
  const [, frontMatter = '', ...body] = text.split('---\n');
  const error = (what) => errors.push(`docs/${file}: ${what}`);
  const internal = text.match(INTERNAL);
  if (internal) error(`"${internal[0]}" is internal and must not be public`);
  for (const [, link] of body.join('---\n').matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) used.add(path.posix.join(path.posix.dirname(file), link));
  for (const field of ['title', 'description']) if (!new RegExp(`^${field}: .`, 'm').test(frontMatter)) error(`${field} is missing`);
  if (file === 'introduction.md' || file.endsWith('/index.md')) continue;
  if (!inMenu.delete(file)) error('is not in menu.json');
  if (!/^changes:\n  - "?\d{4}-\d\d-\d\d \| ./m.test(frontMatter)) error('changes is missing: "2026-12-28 | What the user notices"');
}
for (const file of fs.readdirSync('nyt').filter((f) => f.endsWith('.md'))) {
  const text = fs.readFileSync(path.join('nyt', file), 'utf8');
  const internal = text.match(INTERNAL);
  if (internal) errors.push(`nyt/${file}: "${internal[0]}" is internal and must not be public`);
}
for (const file of inMenu) errors.push(`menu.json: docs/${file} does not exist`);
for (const file of files.filter((f) => f.includes('/billeder/'))) if (!used.has(file)) errors.push(`docs/${file}: the picture is not used`);

if (errors.length) {
  console.error(`The user help has ${errors.length} mistake(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
