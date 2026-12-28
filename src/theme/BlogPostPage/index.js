import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Brev from '@site/src/hjaelp/Brev';

export default function BlogPostPage({content}) {
  const {title, description} = content.metadata;
  return (
    <Layout title={title} description={description}>
      <main>
        <Brev content={content} />
        <p className="brev__inder brev__alle">
          <Link to="/nyt">Se det nyeste i FlowAgent</Link>
        </p>
      </main>
    </Layout>
  );
}
