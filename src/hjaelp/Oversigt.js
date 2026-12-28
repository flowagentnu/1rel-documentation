import React from 'react';
import Link from '@docusaurus/Link';
import {useCurrentSidebarCategory, useDocById, useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';

function Pages({items}) {
  return (
    <ul className="oversigt">
      {pages(items).map((item) => (
        <Page key={item.docId} item={item} />
      ))}
    </ul>
  );
}

function Page({item}) {
  const doc = useDocById(item.docId);
  return (
    <li>
      <Link to={item.href}>
        <strong>{item.label}</strong>
        {doc.description}
      </Link>
    </li>
  );
}

const pages = (items) => items.flatMap((item) => (item.type === 'category' ? pages(item.items) : [item]));

function Section() {
  return useCurrentSidebarCategory().items.map((group) => (
    <React.Fragment key={group.label}>
      <Heading as="h2">{group.label}</Heading>
      <Pages items={group.items} />
    </React.Fragment>
  ));
}

function Everything() {
  return useDocsSidebar()
    .items.filter((item) => item.type === 'category')
    .map((section) => (
      <React.Fragment key={section.label}>
        <Heading as="h2">
          <Link to={section.href}>{section.label}</Link>
        </Heading>
        <Pages items={section.items} />
      </React.Fragment>
    ));
}

// The lists on the front page and on each section's page come from menu.json, so nobody has to maintain them.
export default function Oversigt({docId}) {
  if (docId === 'introduction') return <Everything />;
  return docId.endsWith('/index') ? <Section /> : null;
}
