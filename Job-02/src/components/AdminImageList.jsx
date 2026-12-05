// The thumbnails in the project editor, with their "Make first" and "Remove" buttons.
export default function AdminImageList({ images, disabled, onMakeFirst, onRemove }) {
  if (images.length === 0) return null;

  return (
    <ul className="image-list">
      {images.map((image, i) => (
        <li key={image.publicId}>
          <img src={image.url} alt={`Project image ${i + 1}`} />
          {i === 0 && <span className="card-image-label">Card image</span>}
          <div className="image-actions">
            {i > 0 && (
              <button type="button" disabled={disabled} onClick={() => onMakeFirst(image.publicId)}>
                Make first
              </button>
            )}
            <button type="button" disabled={disabled} onClick={() => onRemove(image.publicId)}>
              Remove
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
