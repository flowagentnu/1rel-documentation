import React from 'react';
import Link from '@docusaurus/Link';
import {useCurrentSidebarCategory, useDocById, useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';

function Page({item, withQuestion}) {
  const doc = useDocById(item.docId);
  return (
    <li>
      <Link to={item.href}>{item.label}</Link>
      {withQuestion && `: ${doc.description}`}
    </li>
  );
}

const pages = (items) => items.flatMap((item) => (item.type === 'category' ? pages(item.items) : [item]));

function Section() {
  return useCurrentSidebarCategory().items.map((group) => (
    <React.Fragment key={group.label}>
      <Heading as="h2">{group.label}</Heading>
      <ul>
        {pages(group.items).map((item) => (
          <Page key={item.docId} item={item} withQuestion />
        ))}
      </ul>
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
        <ul>
          {pages(section.items).map((item) => (
            <Page key={item.docId} item={item} />
          ))}
        </ul>
      </React.Fragment>
    ));
}

// The lists on the front page and on each section's page come from menu.json, so nobody has to maintain them.
export default function Oversigt({docId}) {
  if (docId === 'introduction') return <Everything />;
  return docId.endsWith('/index') ? <Section /> : null;
}
