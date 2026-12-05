import { useState } from 'react';
import { adminRequest } from '../adminApi.js';
import { photoData } from '../imageData.js';

// One optional photo in an admin form. "photo" is { url, publicId } or null.
// A chosen file is uploaded at once; "onBusy" keeps the form from being saved meanwhile.
export default function AdminPhotoField({ id, photo, disabled, onChange, onBusy }) {
  const [status, setStatus] = useState({ text: '', type: '' });

  const choose = async (event) => {
    const [file] = event.target.files;
    // Empty the box, so that the same file can be chosen again.
    event.target.value = '';
    if (!file) return;

    onBusy(true);
    setStatus({ text: 'Uploading...', type: '' });
    try {
      const image = await photoData(file);
      const { ok, data } = await adminRequest('/api/upload/image', { method: 'POST', body: { image } });
      if (!ok || !data.url) throw new Error('Upload failed');
      onChange({ url: data.url, publicId: data.publicId });
      setStatus({ text: 'Uploaded', type: 'success' });
    } catch {
      setStatus({ text: 'Upload failed. Try again.', type: 'error' });
    }
    onBusy(false);
  };

  return (
    <>
      {photo && (
        <ul className="image-list">
          <li>
            <img src={photo.url} alt="Chosen photo" />
            <div className="image-actions">
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  onChange(null);
                  setStatus({ text: '', type: '' });
                }}
              >
                Remove
              </button>
            </div>
          </li>
        </ul>
      )}
      <div className="image-upload-row">
        <input type="file" id={id} className="mw-100" accept="image/*" disabled={disabled} onChange={choose} />
        <span className={`upload-status ${status.type}`.trim()}>{status.text}</span>
      </div>
    </>
  );
}
