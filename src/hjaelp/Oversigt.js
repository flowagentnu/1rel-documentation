import React from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';

// Every guide, by section, also those of the app. The list comes from menu.json, so nobody has to maintain it.
export default function Oversigt() {
  return (
    <div className="oversigt">
      {usePluginData('hjaelp').sections.map(({folder, name, pages}) => (
        <section key={folder}>
          <Heading as="h2">
            <Link to={`/docs/v2/${folder}`}>{name}</Link>
          </Heading>
          <ul>
            {pages.map(({href, title}) => (
              <li key={href}>
                <Link to={href}>{title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
