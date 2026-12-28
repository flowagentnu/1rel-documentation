import React, {useEffect, useId, useRef, useState} from 'react';
import {IconPalette} from '@tabler/icons-react';

const COLORS = {violet: 'Violet', blaa: 'Blå', groen: 'Grøn', roed: 'Bordeaux', graa: 'Grå'};

// The choice is kept in the browser. docusaurus.config.js sets it before the page is drawn.
function useColor() {
  const [color, setColor] = useState('violet');
  useEffect(() => setColor(document.documentElement.dataset.farve ?? 'violet'), []);
  return [
    color,
    (next) => {
      setColor(next);
      document.documentElement.dataset.farve = next;
      try {
        localStorage.setItem('hjaelp-farve', next);
      } catch {}
    },
  ];
}

function Choices() {
  const [color, choose] = useColor();
  const name = useId();
  return (
    <fieldset className="farver__valg">
      <legend>Farve</legend>
      {Object.entries(COLORS).map(([key, label]) => (
        <label key={key}>
          <input type="radio" name={name} checked={color === key} onChange={() => choose(key)} />
          {label}
          <i data-farve={key} />
        </label>
      ))}
    </fieldset>
  );
}

export default function Farver({mobile}) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.key === 'Escape' || (event.type === 'pointerdown' && !root.current.contains(event.target))) setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [open]);
  if (mobile) {
    return (
      <li className="menu__list-item farver">
        <Choices />
      </li>
    );
  }
  return (
    <div className="navbar__item farver" ref={root}>
      <button type="button" className="clean-btn" aria-label="Vælg farve" title="Vælg farve" aria-expanded={open} onClick={() => setOpen(!open)}>
        <IconPalette aria-hidden="true" stroke={1.75} />
      </button>
      {open && <Choices />}
    </div>
  );
}
