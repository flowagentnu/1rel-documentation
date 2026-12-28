import React from 'react';
import Head from '@docusaurus/Head';
import {Redirect} from '@docusaurus/router';

// A short address to send to the people in the field: documentation.flowagent.nu/app
export default function App() {
  return (
    <>
      <Head>
        <title>Appen til montøren</title>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content="0; url=/docs/v2/appen" />
      </Head>
      <Redirect to="/docs/v2/appen" />
    </>
  );
}
