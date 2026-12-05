// Every project image is made 16:9 in the browser before the upload, so all of them have
// one shape. The whole picture is kept; the empty space gets the site's dark card colour.
const RATIO = 16 / 9;
const FILL = '#0d1333'; // --card-bg in css/style.css

// Vercel rejects requests over 4.5 MB, and an image grows by a third when sent as text.
const MAX_LENGTH = 4_000_000;

// Widths in pixels, tried from first to last until the image is small enough.
const WIDTHS = [2400, 1800, 1200];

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
    image.onerror = () => reject(new Error('Could not open this image. Choose another one.'));
    image.src = src;
  });

const PHOTO_SIZE = 400;

// A person's photo: the middle of the picture, square and small. It is shown in a circle.
export async function photoData(file) {
  const image = await loadImage(await readFile(file));
  const { naturalWidth: width, naturalHeight: height } = image;
  const side = Math.min(width, height);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.min(side, PHOTO_SIZE));
  canvas.height = canvas.width;
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, (width - side) / 2, (height - side) / 2, side, side, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.9);
}

// The chosen file as text (a "data:" address), 16:9 and small enough to upload.
export default async function imageData(file) {
  const original = await readFile(file);
  const image = await loadImage(original);
  const { naturalWidth: width, naturalHeight: height } = image;

  // Already 16:9 and small enough, so it is sent as it is.
  if (Math.abs(width / height / RATIO - 1) < 0.005 && original.length <= MAX_LENGTH) return original;

  // The width of a 16:9 frame that just holds the whole picture.
  const frame = Math.max(width, height * RATIO);
  for (const limit of WIDTHS) {
    const scale = Math.min(1, limit / frame);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(frame * scale));
    canvas.height = Math.max(1, Math.round((frame / RATIO) * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = FILL;
    context.fillRect(0, 0, canvas.width, canvas.height);
    // Transparent parts of the picture itself stay white, as before.
    const drawWidth = width * scale;
    const drawHeight = height * scale;
    const left = (canvas.width - drawWidth) / 2;
    const top = (canvas.height - drawHeight) / 2;
    context.fillStyle = '#fff';
    context.fillRect(left, top, drawWidth, drawHeight);
    context.drawImage(image, left, top, drawWidth, drawHeight);
    const result = canvas.toDataURL('image/jpeg', 0.9);
    if (result.length <= MAX_LENGTH) return result;
  }
  throw new Error('Image is too large. Choose a smaller one.');
}
