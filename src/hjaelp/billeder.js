import {usePluginData} from '@docusaurus/useGlobalData';

// All pictures in docs/, so a list can show the picture of a guide. They are loaded when they come into view.
const files = require.context('../../docs', true, /\/billeder\/[\w-]+\.webp$/);

// The picture of a page: `picture` in its front matter, else the first one in its text.
export function usePicture(docId) {
  const file = usePluginData('hjaelp').pictures[docId];
  return file && files(`./${file}`).default;
}
