// Remark plugin for the user help: a picture on its own line becomes a framed screenshot with a caption.
//   ![What the picture shows](billeder/name.webp)
const isPicture = (node) => node.type === 'image' && /(^|\/)billeder\//.test(node.url);

const screenshot = (node) => ({
  type: 'mdxJsxFlowElement',
  name: 'Skaermbillede',
  attributes: [{type: 'mdxJsxAttribute', name: 'tekst', value: node.alt}],
  children: [node],
});

function split(paragraph) {
  const out = [];
  let text = [];
  const flush = () => {
    if (text.some((n) => n.type !== 'text' || n.value.trim())) {
      out.push({type: 'paragraph', children: text});
    }
    text = [];
  };
  for (const child of paragraph.children) {
    if (isPicture(child)) {
      flush();
      out.push(screenshot(child));
    } else {
      text.push(child);
    }
  }
  flush();
  return out;
}

export default function skaermbilleder() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) =>
      child.type === 'paragraph' && child.children.some(isPicture) ? split(child) : [child],
    );
    node.children.forEach((child) => child.name !== 'Skaermbillede' && walk(child));
  };
  return walk;
}
