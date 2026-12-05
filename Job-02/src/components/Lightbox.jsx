import { useEffect, useRef } from 'react';

// One image shown large. It closes with ×, Esc or a click outside the image.
export default function Lightbox({ image, alt, onClose }) {
  const closeButton = useRef(null);
  // The newest "onClose", so that the effect below runs only once.
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const opener = document.activeElement;
    closeButton.current.focus({ preventScroll: true });
    const onKey = (event) => {
      if (event.key === 'Escape') close.current();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button type="button" className="lightbox-close" aria-label="Close" ref={closeButton} onClick={onClose}>
        &times;
      </button>
      <img src={image.url} alt={alt} />
    </div>
  );
}
