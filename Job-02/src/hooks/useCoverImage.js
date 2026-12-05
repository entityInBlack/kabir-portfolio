import { useRef, useState } from 'react';
import { adminRequest } from '../adminApi.js';
import imageData from '../imageData.js';

const NO_STATUS = { text: '', type: '' };
const UPLOAD_FAILED = 'Upload failed. Try again.';

// Removes an upload that is no longer wanted. If this fails, the image only stays in Cloudinary.
// The server refuses to delete an image that a post uses.
const discard = (publicId) => {
  adminRequest('/api/upload/delete-image', { method: 'POST', body: { publicId } }).catch(() => {});
};

// The post's cover image ({ url, publicId }) and its upload, which happens as soon as a file is chosen.
// The previous image is kept until a new upload succeeds.
export default function useCoverImage() {
  const [coverImage, setCoverImage] = useState(null);
  const [status, setStatus] = useState(NO_STATUS);
  const [uploading, setUploading] = useState(false);
  // Counts the chosen files, so only the last one counts if another is chosen during an upload.
  const latest = useRef(0);
  // The image uploaded on this page, if one is shown now.
  const uploaded = useRef(null);

  // Shows the image the post already has.
  const showCurrent = (image) => {
    setCoverImage({ url: image.url, publicId: image.publicId });
    setStatus({ text: 'Current image', type: '' });
  };

  const upload = async (file) => {
    latest.current += 1;
    const number = latest.current;
    setUploading(true);
    setStatus({ text: 'Uploading...', type: '' });

    let image = null;
    let failure = UPLOAD_FAILED;
    try {
      const data64 = await imageData(file).catch((error) => {
        failure = error.message;
        throw error;
      });
      const { ok, data } = await adminRequest('/api/upload/image', { method: 'POST', body: { image: data64 } });
      if (ok && data.url) image = { url: data.url, publicId: data.publicId };
    } catch {
      // "failure" holds the message.
    }

    // Another file was chosen meanwhile, so this one is not wanted.
    if (number !== latest.current) {
      if (image) discard(image.publicId);
      return;
    }

    if (image) {
      if (uploaded.current) discard(uploaded.current);
      uploaded.current = image.publicId;
      setCoverImage(image);
      setStatus({ text: 'Uploaded', type: 'success' });
    } else {
      setStatus({ text: failure, type: 'error' });
    }
    setUploading(false);
  };

  return { coverImage, status, uploading, showCurrent, upload };
}
