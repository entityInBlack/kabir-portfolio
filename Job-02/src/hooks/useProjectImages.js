import { useRef, useState } from 'react';
import { adminRequest } from '../adminApi.js';
import imageData from '../imageData.js';
import useMountedRef from './useMountedRef.js';

export const MAX_IMAGES = 8;

const NO_STATUS = { text: '', type: '' };
const UPLOAD_FAILED = 'Upload failed. Try again.';

// Removes an upload that is no longer wanted. If this fails, the image only stays in Cloudinary.
// The server refuses to delete an image that a post uses.
const discard = (publicId) => {
  adminRequest('/api/upload/delete-image', { method: 'POST', body: { publicId } }).catch(() => {});
};

async function uploadFile(file) {
  const image = await imageData(file);
  let reply = null;
  try {
    reply = await adminRequest('/api/upload/image', { method: 'POST', body: { image } });
  } catch {
    // Handled below.
  }
  if (!reply?.ok || !reply.data.url) throw new Error(UPLOAD_FAILED);
  return { url: reply.data.url, publicId: reply.data.publicId };
}

// The project's images ([{ url, publicId }], the first one is shown on the card).
// Chosen files are uploaded at once, one after another.
export default function useProjectImages() {
  const [images, setImages] = useState([]);
  const [status, setStatus] = useState(NO_STATUS);
  const [uploading, setUploading] = useState(false);
  // The images uploaded on this page and not yet saved.
  const uploaded = useRef(new Set());
  const mounted = useMountedRef();

  // Shows the images the project already has.
  const showCurrent = (current) => {
    setImages(current.map(({ url, publicId }) => ({ url, publicId })));
  };

  const add = async (files) => {
    if (images.length + files.length > MAX_IMAGES) {
      setStatus({ text: `A project can have at most ${MAX_IMAGES} images.`, type: 'error' });
      return;
    }

    setUploading(true);
    const failures = [];
    for (const [i, file] of files.entries()) {
      // The admin left the page, so the remaining files are not uploaded.
      if (!mounted.current) return;
      setStatus({ text: `Uploading ${i + 1} of ${files.length}...`, type: '' });
      try {
        const image = await uploadFile(file);
        uploaded.current.add(image.publicId);
        setImages((current) => [...current, image]);
      } catch (error) {
        failures.push(`${file.name}: ${error.message}`);
      }
    }
    setStatus(failures.length
      ? { text: failures.join(' '), type: 'error' }
      : { text: 'Uploaded', type: 'success' });
    setUploading(false);
  };

  // An image that was already saved is deleted by the server after the project is saved.
  const remove = (publicId) => {
    setImages((current) => current.filter((image) => image.publicId !== publicId));
    setStatus(NO_STATUS);
    if (uploaded.current.delete(publicId)) discard(publicId);
  };

  const makeFirst = (publicId) => {
    setImages((current) => [
      ...current.filter((image) => image.publicId === publicId),
      ...current.filter((image) => image.publicId !== publicId),
    ]);
  };

  return { images, status, uploading, showCurrent, add, remove, makeFirst };
}
