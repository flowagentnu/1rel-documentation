import React, {useEffect, useRef, useState} from 'react';

function Stort({src, tekst, onClose}) {
  const dialog = useRef(null);
  useEffect(() => dialog.current.showModal(), []);
  return (
    <dialog ref={dialog} className="stort" aria-label={tekst} onClose={onClose} onClick={() => dialog.current.close()}>
      <img src={src} alt={tekst} />
      <button type="button">Luk</button>
    </dialog>
  );
}

// Shown at half size because the pictures are taken at double resolution. Phone screens are tall and shown a bit smaller.
export default function Skaermbillede({tekst, children}) {
  const [open, setOpen] = useState(false);
  const {src, width, height} = React.Children.only(children).props;
  const scale = height > 1.8 * width ? 2.6 : 2;
  const zoom = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setOpen(true);
  };
  return (
    <figure className="skaerm">
      <a href={src} onClick={zoom} aria-label={`Vis større: ${tekst}`}>
        <img src={src} width={Math.round(width / scale)} height={Math.round(height / scale)} loading="lazy" alt={tekst} />
      </a>
      <figcaption>{tekst}</figcaption>
      {open && <Stort src={src} tekst={tekst} onClose={() => setOpen(false)} />}
    </figure>
  );
}
