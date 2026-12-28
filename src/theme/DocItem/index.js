import React from 'react';
import Head from '@docusaurus/Head';
import DocItem from '@theme-original/DocItem';
import {useDocsVersion} from '@docusaurus/plugin-content-docs/client';

// FP V1 is documented in English, everything after it in Danish.
export default function DocItemWrapper(props) {
  const {version} = useDocsVersion();
  return (
    <>
      {version !== '1' && (
        <Head>
          <html lang="da" />
        </Head>
      )}
      <DocItem {...props} />
    </>
  );
}
