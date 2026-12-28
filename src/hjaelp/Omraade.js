import React, {useEffect, useRef} from 'react';
import Link from '@docusaurus/Link';
import {useCurrentSidebarCategory, useDocById} from '@docusaurus/plugin-content-docs/client';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import MDXContent from '@theme/MDXContent';
import {usePicture} from './billeder';
import {ICONS, JOURNEY} from './omraader';

function Journey({current}) {
  const shown = new Set(usePluginData('hjaelp').sections.map(({folder}) => folder));
  const nav = useRef(null);
  useEffect(() => {
    // On a phone the steps scroll sideways: begin at the current one.
    const here = nav.current?.querySelector('[aria-current]');
    if (here) nav.current.scrollLeft = here.parentElement.offsetLeft - 16;
  }, [current]);
  const steps = JOURNEY.filter(([folder]) => shown.has(folder));
  if (!steps.some(([folder]) => folder === current)) return null;
  return (
    <nav className="rejse" ref={nav} aria-label="Fra opkald til betaling">
      <ol>
        {steps.map(([folder, happens, help]) => {
          const Icon = ICONS[folder];
          return (
            <li key={folder}>
              <Link to={`/docs/v2/${folder}`} aria-current={folder === current ? 'page' : undefined}>
                <Icon aria-hidden="true" stroke={1.75} />
                <span>{happens}</span>
                <strong>{help}</strong>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// The app is for the people in the field. An office reader who ends here finds the way back.
const OFFICE = ['kom-i-gang/opret-en-medarbejder', 'opgaver/saet-opgavetyper-op', 'udstyr/lav-et-skema'];

function Office() {
  const guides = usePluginData('hjaelp').sections.flatMap(({pages}) => pages);
  return (
    <aside className="kontoret">
      <Heading as="h2">Sidder du på kontoret?</Heading>
      <p>Her gør du appen klar til montørerne:</p>
      <ul>
        {OFFICE.map((id) => guides.find(({href}) => href.endsWith(id))).map(({href, title}) => (
          <li key={href}>
            <Link to={href}>{title}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Guide({item}) {
  const {description} = useDocById(item.docId);
  const picture = usePicture(item.docId);
  return (
    <li className={item.className}>
      <Link to={item.href}>
        {picture && <img {...picture} loading="lazy" />}
        <strong>{item.label}</strong>
        <span>{description}</span>
      </Link>
    </li>
  );
}

// The page of a section: what it is about, where it fits in, and its guides with a picture each.
export default function Omraade({docId, title, children}) {
  const folder = docId.split('/')[0];
  const picture = usePicture(docId);
  return (
    <div className="theme-doc-markdown markdown omraade">
      <header className="omraade__top">
        <div>
          <Heading as="h1">{title}</Heading>
          <MDXContent>{children}</MDXContent>
        </div>
        {picture && <img {...picture} className={folder === 'appen' ? 'telefon' : undefined} />}
      </header>
      {folder !== 'appen' && <Journey current={folder} />}
      {useCurrentSidebarCategory().items.map((group) => (
        <section key={group.label}>
          <Heading as="h2">{group.label}</Heading>
          <ul className={folder === 'appen' ? 'kort kort--telefon' : 'kort'}>
            {group.items.map((item) => (
              <Guide key={item.docId} item={item} />
            ))}
          </ul>
        </section>
      ))}
      {folder === 'appen' && <Office />}
    </div>
  );
}
