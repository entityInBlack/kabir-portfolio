import { useState } from 'react';
import { adminRequest } from '../adminApi.js';

const NO_STATUS = { text: '', type: '' };
const UPLOAD_FAILED = { text: 'Upload failed. Try again.', type: 'error' };

// The post's cover image ({ url, publicId }) and its upload, which happens as soon as a file is chosen.
export default function useCoverImage() {
  const [coverImage, setCoverImage] = useState(null);
  const [status, setStatus] = useState(NO_STATUS);

  // Shows the image the post already has.
  const showCurrent = (image) => {
    setCoverImage({ url: image.url, publicId: image.publicId });
    setStatus({ text: 'Current image', type: '' });
  };

  const upload = (file) => {
    // Same as the old page: the previous image is dropped before the new upload (task 13).
    setCoverImage(null);
    setStatus({ text: 'Uploading...', type: '' });

    const reader = new FileReader();
    reader.onload = () => {
      adminRequest('/api/upload/image', { method: 'POST', body: { image: reader.result } })
        .then(({ ok, data }) => {
          if (ok && data.url) {
            setCoverImage({ url: data.url, publicId: data.publicId });
            setStatus({ text: 'Uploaded', type: 'success' });
          } else {
            setStatus(UPLOAD_FAILED);
          }
        })
        .catch(() => setStatus(UPLOAD_FAILED));
    };
    reader.onerror = () => setStatus({ text: 'Could not read file.', type: 'error' });
    reader.readAsDataURL(file);
  };

  return { coverImage, status, showCurrent, upload };
}
