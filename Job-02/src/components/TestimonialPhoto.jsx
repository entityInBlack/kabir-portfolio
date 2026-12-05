// The client's photo in a circle, or a person icon if there is no photo.
export default function TestimonialPhoto({ url, name }) {
  return (
    <div className="testimonial-img-wrapper">
      {url ? (
        <img src={url} alt={name} className="testimonial-img" />
      ) : (
        <div className="testimonial-img testimonial-img--none" role="img" aria-label={name}>
          <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8" r="4.5" />
            <path d="M12 14c-4.4 0-8 2.5-8 5.6V21h16v-1.4c0-3.1-3.6-5.6-8-5.6z" />
          </svg>
        </div>
      )}
    </div>
  );
}
