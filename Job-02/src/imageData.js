// Vercel rejects requests over 4.5 MB, and an image grows by a third when sent as text.
// Images over this length are made smaller in the browser before the upload.
const MAX_LENGTH = 4_000_000;

// Longest side in pixels, tried from first to last until the image is small enough.
const SIZES = [2400, 1800, 1200];

const readFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Image is too large. Choose a smaller one.'));
    image.src = src;
  });

// The chosen file as text (a "data:" address) that is small enough to upload.
export default async function imageData(file) {
  const original = await readFile(file);
  if (original.length <= MAX_LENGTH) return original;

  const image = await loadImage(original);
  for (const size of SIZES) {
    const scale = Math.min(1, size / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    // JPEG has no transparency, so transparent parts become white.
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const smaller = canvas.toDataURL('image/jpeg', 0.85);
    if (smaller.length <= MAX_LENGTH) return smaller;
  }
  throw new Error('Image is too large. Choose a smaller one.');
}
