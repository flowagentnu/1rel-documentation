import React from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc, useDocsVersion} from '@docusaurus/plugin-content-docs/client';
import Opdateret from '@site/src/hjaelp/Opdateret';
import Oversigt from '@site/src/hjaelp/Oversigt';
import PaaVej from '@site/src/hjaelp/PaaVej';

// Adds what every page in the user help has around its text. FP V1 is left as it is.
export default function DocItemContentWrapper({children, ...props}) {
  const {version} = useDocsVersion();
  const {metadata, frontMatter} = useDoc();
  if (version === '1') {
    return <Content {...props}>{children}</Content>;
  }
  return (
    <Content {...props}>
      <PaaVej coming={frontMatter.coming} changes={frontMatter.changes} />
      {children}
      <Oversigt docId={metadata.id} />
      <Opdateret changes={frontMatter.changes} />
    </Content>
  );
}
