import React from 'react';

// Shown at half size because the pictures are taken at double resolution. Phone screens are tall and shown a bit smaller.
export default function Skaermbillede({tekst, children}) {
  const {src, width, height} = React.Children.only(children).props;
  const scale = height > 1.8 * width ? 2.6 : 2;
  return (
    <figure className="skaerm">
      <a href={src} target="_blank" rel="noopener" title="Åbn billedet i fuld størrelse">
        <img src={src} width={Math.round(width / scale)} height={Math.round(height / scale)} loading="lazy" alt={tekst} />
      </a>
      <figcaption>{tekst}</figcaption>
    </figure>
  );
}
