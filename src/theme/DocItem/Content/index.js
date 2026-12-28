import React from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc, useDocsVersion} from '@docusaurus/plugin-content-docs/client';
import Omraade from '@site/src/hjaelp/Omraade';
import Opdateret from '@site/src/hjaelp/Opdateret';
import Oversigt from '@site/src/hjaelp/Oversigt';
import PaaVej from '@site/src/hjaelp/PaaVej';
import Spoergsmaal from '@site/src/hjaelp/Spoergsmaal';

// Adds what every page in the user help has around its text. FP V1 is left as it is.
export default function DocItemContentWrapper({children, ...props}) {
  const {version} = useDocsVersion();
  const {metadata, frontMatter} = useDoc();
  if (version === '1') {
    return <Content {...props}>{children}</Content>;
  }
  if (metadata.id.endsWith('/index')) {
    return (
      <Omraade docId={metadata.id} title={metadata.title}>
        {children}
      </Omraade>
    );
  }
  return (
    <Content {...props}>
      <PaaVej coming={frontMatter.coming} changes={frontMatter.changes} />
      {children}
      {metadata.id === 'introduction' && <Oversigt />}
      <Spoergsmaal questions={frontMatter.keywords} />
      <Opdateret changes={frontMatter.changes} />
    </Content>
  );
}
