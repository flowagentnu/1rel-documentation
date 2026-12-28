import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {
  IconCalendarEvent,
  IconClock,
  IconDeviceMobile,
  IconFileText,
  IconFolder,
  IconReceipt,
  IconRocket,
  IconSearch,
  IconSettings,
  IconTool,
} from '@tabler/icons-react';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const ICONS = {
  'kom-i-gang': IconRocket,
  sager: IconFolder,
  tilbud: IconFileText,
  opgaver: IconCalendarEvent,
  appen: IconDeviceMobile,
  tid: IconClock,
  faktura: IconReceipt,
  udstyr: IconTool,
  indstillinger: IconSettings,
};

function find(sections, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return sections
    .flatMap(({name, pages}) => pages.map((page) => ({...page, section: name})))
    .filter(({title, questions, section}) => {
      const text = [title, section, ...questions].join(' ').toLowerCase();
      return words.every((word) => text.includes(word));
    });
}

function FirstEvening({pages}) {
  return (
    <div className={styles.first}>
      <Heading as="h2">Ny i FlowAgent? Begynd her</Heading>
      <ol>
        {pages.slice(0, 3).map(({href, title, questions}) => (
          <li key={href}>
            <Link to={href}>{title}</Link>
            <span>{questions[0]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Results({hits}) {
  // The search in the navbar also looks inside the text of every page.
  const searchEverything = () => document.querySelector('.DocSearch-Button')?.click();
  return (
    <section className={styles.results} aria-label="Fundne vejledninger">
      <p role="status">
        {hits.length === 0 ? 'Ingen vejledning passer. Prøv et andet ord.' : hits.length === 1 ? '1 vejledning' : `${hits.length} vejledninger`}
      </p>
      <ul>
        {hits.map(({href, title, questions, section}) => (
          <li key={href}>
            <Link to={href}>{title}</Link>
            <span>{questions[0]}</span>
            <small>{section}</small>
          </li>
        ))}
      </ul>
      <button type="button" className={styles.everything} onClick={searchEverything}>
        Søg i al teksten i stedet
      </button>
    </section>
  );
}

function Sections({sections}) {
  return (
    <section className={styles.sections} aria-label="Alle områder">
      {sections.map(({folder, name, pages}) => {
        const Icon = ICONS[folder] ?? IconFileText;
        return (
          <div key={folder} className={styles.section}>
            <Heading as="h2">
              <Icon aria-hidden="true" stroke={1.75} />
              <Link to={`/docs/v2/${folder}`}>{name}</Link>
            </Heading>
            <ul>
              {pages.slice(0, 4).map(({href, title}) => (
                <li key={href}>
                  <Link to={href}>{title}</Link>
                </li>
              ))}
            </ul>
            {pages.length > 4 && (
              <Link className={styles.all} to={`/docs/v2/${folder}`} aria-label={`Se alle ${pages.length} om ${name}`}>
                Se alle {pages.length}
              </Link>
            )}
          </div>
        );
      })}
    </section>
  );
}

function News({title, href, headlines}) {
  return (
    <section className={styles.news}>
      <div className={styles.inner}>
        <div>
          <Heading as="h2">{title}</Heading>
          <Link className={styles.button} to={href}>
            Læs det hele
          </Link>
        </div>
        <ul>
          {headlines.map((headline) => (
            <li key={headline}>{headline}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  const {sections, news} = usePluginData('hjaelp');
  const [query, setQuery] = useState('');
  const count = sections.reduce((sum, {pages}) => sum + pages.length, 0);
  return (
    <Layout title="Hjælp til FlowAgent" description="Korte vejledninger til FlowAgent, trin for trin og med billeder.">
      <header className={styles.top}>
        <div className={styles.inner}>
          <div>
            <Heading as="h1">Hjælp til FlowAgent</Heading>
            <p>{count} korte vejledninger, trin for trin og med billeder.</p>
            <label htmlFor="find">Hvad vil du gøre?</label>
            <div className={styles.search}>
              <IconSearch aria-hidden="true" stroke={1.75} />
              <input
                id="find"
                type="search"
                autoComplete="off"
                placeholder="Fx ny medarbejder eller logo"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </div>
          <FirstEvening pages={sections[0].pages} />
        </div>
      </header>
      <main>
        <div className={styles.inner}>{query.trim() ? <Results hits={find(sections, query)} /> : <Sections sections={sections} />}</div>
        <News {...news} />
      </main>
    </Layout>
  );
}
