import { useRef, useState } from 'react';
import { adminRequest } from '../adminApi.js';

const NO_STATUS = { text: '', type: '' };
const UPLOAD_FAILED = { text: 'Upload failed. Try again.', type: 'error' };

// The post's cover image ({ url, publicId }) and its upload, which happens as soon as a file is chosen.
// The previous image is kept until a new upload succeeds.
export default function useCoverImage() {
  const [coverImage, setCoverImage] = useState(null);
  const [status, setStatus] = useState(NO_STATUS);
  const [uploading, setUploading] = useState(false);
  // Counts the chosen files, so only the last one counts if another is chosen during an upload.
  const latest = useRef(0);

  // Shows the image the post already has.
  const showCurrent = (image) => {
    setCoverImage({ url: image.url, publicId: image.publicId });
    setStatus({ text: 'Current image', type: '' });
  };

  const upload = (file) => {
    latest.current += 1;
    const number = latest.current;
    setUploading(true);
    setStatus({ text: 'Uploading...', type: '' });

    const finish = (nextStatus, image) => {
      if (number !== latest.current) return;
      if (image) setCoverImage(image);
      setStatus(nextStatus);
      setUploading(false);
    };

    const reader = new FileReader();
    reader.onload = () => {
      adminRequest('/api/upload/image', { method: 'POST', body: { image: reader.result } })
        .then(({ ok, data }) => {
          if (ok && data.url) {
            finish({ text: 'Uploaded', type: 'success' }, { url: data.url, publicId: data.publicId });
          } else {
            finish(UPLOAD_FAILED);
          }
        })
        .catch(() => finish(UPLOAD_FAILED));
    };
    reader.onerror = () => finish({ text: 'Could not read file.', type: 'error' });
    reader.readAsDataURL(file);
  };

  return { coverImage, status, uploading, showCurrent, upload };
}
