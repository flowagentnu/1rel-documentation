import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {IconFileText, IconSearch} from '@tabler/icons-react';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import {usePicture} from '@site/src/hjaelp/billeder';
import {ICONS} from '@site/src/hjaelp/omraader';
import styles from './index.module.css';

function find(sections, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return sections
    .flatMap(({name, pages}) => pages.map((page) => ({...page, section: name})))
    .filter(({title, about, questions, section}) => {
      const text = [title, section, about, ...questions].join(' ').toLowerCase();
      return words.every((word) => text.includes(word));
    });
}

function FirstEvening({pages}) {
  return (
    <div className={styles.first}>
      <Heading as="h2">Ny i FlowAgent? Begynd her</Heading>
      <ol>
        {pages.slice(0, 3).map(({href, title, about}) => (
          <li key={href}>
            <Link to={href}>{title}</Link>
            <span>{about}</span>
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
        {hits.map(({href, title, about, section}) => (
          <li key={href}>
            <Link to={href}>{title}</Link>
            <span>{about}</span>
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

function App({pages}) {
  const picture = usePicture('appen/se-dine-opgaver');
  return (
    <section className={styles.app}>
      <div className={styles.inner}>
        <img {...picture} />
        <div>
          <Heading as="h2">Er du ude på opgaven?</Heading>
          <p>Hjælpen til appen har sin egen side, skrevet til dig, der er hos kunderne.</p>
          <Link className={styles.button} to="/docs/v2/appen">
            Åbn hjælpen til appen
          </Link>
        </div>
        <ul>
          {pages.slice(1, 6).map(({href, title}) => (
            <li key={href}>
              <Link to={href}>{title}</Link>
            </li>
          ))}
        </ul>
      </div>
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
        {query.trim() ? (
          <div className={styles.inner}>
            <Results hits={find(sections, query)} />
          </div>
        ) : (
          <>
            <App pages={sections.find(({folder}) => folder === 'appen').pages} />
            <div className={styles.inner}>
              <Sections sections={sections.filter(({sidebar}) => !sidebar)} />
            </div>
          </>
        )}
        <News {...news} />
      </main>
    </Layout>
  );
}
