import React from 'react';

const MONTHS = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];

export function dansk(date) {
  const [year, month, day] = date.split('-').map(Number);
  return `${day}. ${MONTHS[month - 1]} ${year}`;
}

// `changes` in the front matter, newest first: "2026-12-28 | What the user notices"
export default function Opdateret({changes}) {
  if (!changes) return null;
  const lines = changes.map((line) => line.split(' | '));
  const newest = lines[0][0];
  return (
    <section className="opdateret">
      <strong>Opdateret {dansk(newest)}</strong>
      <ul>
        {lines.map(([date, text]) => (
          <li key={date + text}>
            {date !== newest && `${dansk(date)}: `}
            {text}.
          </li>
        ))}
      </ul>
    </section>
  );
}
