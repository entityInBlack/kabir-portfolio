import { useState } from 'react';
import Lightbox from './Lightbox.jsx';

// All images of a project: the first one large, the others small below it.
export default function ProjectGallery({ images, name }) {
  const [open, setOpen] = useState(null); // the number of the image shown large in the popup
  if (images.length === 0) return null;

  const altText = (i) => (images.length > 1 ? `${name}, image ${i + 1}` : name);
  const button = (i, buttonClass, imageClass) => (
    <button
      type="button"
      className={buttonClass}
      key={images[i].url}
      aria-label={`Enlarge ${altText(i)}`}
      onClick={() => setOpen(i)}
    >
      <img src={images[i].url} alt={altText(i)} className={imageClass} />
    </button>
  );

  return (
    <div className="project-gallery">
      {button(0, 'project-gallery-main', 'project-detail-img')}
      {images.length > 1 && (
        <div className="project-gallery-thumbs">
          {images.slice(1).map((image, i) => button(i + 1, 'project-gallery-thumb'))}
        </div>
      )}
      {open !== null && <Lightbox image={images[open]} alt={altText(open)} onClose={() => setOpen(null)} />}
    </div>
  );
}
