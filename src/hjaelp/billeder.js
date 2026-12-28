import {usePluginData} from '@docusaurus/useGlobalData';

// All pictures in docs/, so a list can show the picture of a guide. They are loaded when they come into view.
const files = require.context('../../docs', true, /\/billeder\/[\w-]+\.webp$/);

// The picture of a page: `picture` in its front matter, else the first one in its text.
// It is cropped from the top, or from the bottom with "#nederst" after the file name.
export function usePicture(docId) {
  const [file, crop] = (usePluginData('hjaelp').pictures[docId] ?? '').split('#');
  return file && {src: files(`./${file}`).default, alt: '', style: crop && {objectPosition: 'bottom left'}};
}
