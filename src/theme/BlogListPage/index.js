import React from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import Brev from '@site/src/hjaelp/Brev';

// What the guides have labelled as not out yet. It disappears from here when the label does.
function Coming() {
  const {coming} = usePluginData('hjaelp');
  if (!coming.length) return null;
  return (
    <section className="paavej">
      <div className="brev__inder">
        <div>
          <Heading as="h2">På vej</Heading>
          <p>Det her er lavet og kommer med en af de næste opdateringer.</p>
        </div>
        <ul>
          {coming.map(({text, title, href}) => (
            <li key={text}>
              {text}. <Link to={href}>{title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Earlier({letters}) {
  if (!letters.length) return null;
  return (
    <section className="tidligere">
      <div className="brev__inder">
        <Heading as="h2">Tidligere breve</Heading>
        <ul>
          {letters.map(({title, description, permalink}) => (
            <li key={permalink}>
              <Link to={permalink}>{title}</Link>
              <span>{description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// "Nyt i FlowAgent": the newest letter in full, what is coming, and the earlier letters.
export default function BlogListPage({metadata, items}) {
  const [newest, ...earlier] = items.map(({content}) => content);
  return (
    <Layout title={metadata.blogTitle} description={metadata.blogDescription}>
      <main>
        <Brev content={newest} />
        <Coming />
        <Earlier letters={earlier.map((content) => content.metadata)} />
      </main>
    </Layout>
  );
}
