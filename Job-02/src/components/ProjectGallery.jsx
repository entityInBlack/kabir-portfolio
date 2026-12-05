import { useState } from 'react';
import ImageSlider from './ImageSlider.jsx';
import Lightbox from './Lightbox.jsx';

// All images of a project in one slider. Clicking an image shows it large.
export default function ProjectGallery({ images, name }) {
  const [open, setOpen] = useState(null); // the number of the image shown large in the popup
  if (images.length === 0) return null;

  const altText = (i) => (images.length > 1 ? `${name}, image ${i + 1}` : name);

  return (
    <div className="project-gallery">
      <ImageSlider
        images={images}
        paused={open !== null}
        renderSlide={(image, i) => (
          <button
            type="button"
            className="project-gallery-open"
            aria-label={`Enlarge ${altText(i)}`}
            onClick={() => setOpen(i)}
          >
            <img src={image.url} alt={altText(i)} />
          </button>
        )}
      />
      {open !== null && <Lightbox image={images[open]} alt={altText(open)} onClose={() => setOpen(null)} />}
    </div>
  );
}
