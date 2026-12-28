import React from 'react';
import Admonition from '@theme/Admonition';

// `coming` in the front matter: lines from `changes` that customers don't have yet, or one sentence for the whole page.
export default function PaaVej({coming, changes}) {
  if (!coming) return null;
  const isNewPage = Array.isArray(coming) && coming.length === changes.length;
  return (
    <Admonition type="info" title="På vej">
      {typeof coming === 'string' ? (
        <p>{coming}</p>
      ) : isNewPage ? (
        <p>Siden beskriver noget nyt, som kommer med en af de næste opdateringer.</p>
      ) : (
        <>
          <p>Det her kommer med en af de næste opdateringer:</p>
          <ul>
            {coming.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </>
      )}
    </Admonition>
  );
}
