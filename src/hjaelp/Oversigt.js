import React from 'react';
import Link from '@docusaurus/Link';
import {useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';

// Every guide, by section. The list comes from menu.json, so nobody has to maintain it.
export default function Oversigt() {
  return (
    <div className="oversigt">
      {useDocsSidebar()
        .items.filter((item) => item.type === 'category')
        .map((section) => (
          <section key={section.label}>
            <Heading as="h2">
              <Link to={section.href}>{section.label}</Link>
            </Heading>
            <ul>
              {section.items
                .flatMap((group) => group.items)
                .map((item) => (
                  <li key={item.docId}>
                    <Link to={item.href}>{item.label}</Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
    </div>
  );
}
