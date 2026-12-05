import { useEffect, useRef, useState } from 'react';

const DELAY = 4000; // from one change to the next, including the fade in style.css
const SWIPE = 40; // how far a finger must move, in pixels

// Images that change by themselves, with arrows, dots and swiping.
// "renderSlide" decides what one image is inside: a link, a button and so on.
export default function ImageSlider({ images, renderSlide, paused = false }) {
  const [index, setIndex] = useState(0);
  const [mouseOver, setMouseOver] = useState(false);
  const [keyboardInside, setKeyboardInside] = useState(false);
  const touchStart = useRef(null);

  const count = images.length;
  const many = count > 1;
  const current = index < count ? index : 0;
  const move = (step) => setIndex((current + step + count) % count);

  // The wait starts again after every change, also after a change by hand.
  useEffect(() => {
    if (!many || paused || mouseOver || keyboardInside) return undefined;
    const timer = setTimeout(() => setIndex((current + 1) % count), DELAY);
    return () => clearTimeout(timer);
  }, [current, count, many, paused, mouseOver, keyboardInside]);

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const moved = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (many && Math.abs(moved) > SWIPE) move(moved < 0 ? 1 : -1);
  };

  return (
    <div
      className={keyboardInside ? 'image-slider keyboard' : 'image-slider'}
      // Only a real mouse pauses it. A finger would leave it paused for good.
      onPointerEnter={(event) => event.pointerType === 'mouse' && setMouseOver(true)}
      onPointerLeave={() => setMouseOver(false)}
      onFocus={(event) => event.target.matches(':focus-visible') && setKeyboardInside(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setKeyboardInside(false)}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={onTouchEnd}
    >
      {images.map((image, i) => (
        <div className={i === current ? 'image-slide active' : 'image-slide'} key={image.url}>
          {renderSlide(image, i)}
        </div>
      ))}

      {many && (
        <>
          <button type="button" className="slider-arrow slider-arrow--prev" aria-label="Previous image" onClick={() => move(-1)}>
            &#8249;
          </button>
          <button type="button" className="slider-arrow slider-arrow--next" aria-label="Next image" onClick={() => move(1)}>
            &#8250;
          </button>
          <div className="slider-dots">
            {images.map((image, i) => (
              <button
                type="button"
                key={image.url}
                className={i === current ? 'slider-dot active' : 'slider-dot'}
                aria-label={`Image ${i + 1} of ${count}`}
                aria-current={i === current}
                onClick={() => setIndex(i)}
              ></button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
