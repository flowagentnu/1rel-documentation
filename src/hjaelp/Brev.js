import React from 'react';
import Heading from '@theme/Heading';
import MDXContent from '@theme/MDXContent';
import {dansk} from './Opdateret';

// One letter: what is new this month, a list to jump from, and every piece of news next to its picture.
export default function Brev({content: Content}) {
  const {title, description, date} = Content.metadata;
  return (
    <article className="brev">
      <header className="brev__top">
        <div className="brev__inder">
          <div>
            <Heading as="h1">{title}</Heading>
            <p>{description}</p>
            <time dateTime={date}>{dansk(date.slice(0, 10))}</time>
          </div>
          <nav aria-label="I dette brev">
            <strong>I dette brev</strong>
            <ul>
              {Content.toc.map(({id, value}) => (
                <li key={id}>
                  <a href={`#${id}`}>{value}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <div className="brev__inder markdown">
        <MDXContent>
          <Content />
        </MDXContent>
      </div>
    </article>
  );
}
