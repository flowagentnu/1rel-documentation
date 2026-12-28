import React from 'react';

// `keywords` in the front matter: what people ask, in their own words. Shown on the page so that the search finds them.
export default function Spoergsmaal({questions}) {
  if (!questions) return null;
  return (
    <section className="spoergsmaal">
      <strong>Siden svarer på</strong>
      <ul>
        {questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
    </section>
  );
}
