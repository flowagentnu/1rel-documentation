// Rehype plugin for the letters in nyt/: each heading and what follows becomes a section of its own.
// With a picture, the text and the picture stand side by side. Without one, it is a short list.
const isScreenshot = (node) => node.name === 'Skaermbillede';
const element = (tagName, className, children) => ({type: 'element', tagName, properties: {className: [className]}, children});

export default function nyheder() {
  return (root) => {
    const sections = [];
    const code = root.children.filter((node) => node.type === 'mdxjsEsm');
    for (const node of root.children) {
      if (code.includes(node)) continue;
      if (node.tagName === 'h2') sections.push([node]);
      else if (sections.length) sections.at(-1).push(node);
    }
    const [news, short] = [true, false].map((picture) => sections.filter((nodes) => nodes.some(isScreenshot) === picture));
    root.children = [
      ...code,
      ...news.map((nodes) => element('section', 'nyhed', [element('div', 'nyhed__tekst', nodes.filter((n) => !isScreenshot(n))), ...nodes.filter(isScreenshot)])),
      element('div', 'kortnyt', short.map((nodes) => element('section', 'kortnyt__del', nodes))),
    ];
  };
}
