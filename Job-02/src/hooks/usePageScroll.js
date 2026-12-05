import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Where the visitor was on each page of the history, by the entry's key.
const positions = new Map();

// Content that loads late moves the target, so the page is put in place again until the
// visitor does something, or until this much time has passed.
const SETTLE_MS = 4000;
const VISITOR_ACTIONS = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

// Scrolling on the public pages:
// - Back and forward return to the same place.
// - An address with "#section" glides to that section.
// - Any other newly opened page starts at the top.
export default function usePageScroll() {
  const { pathname, hash, key } = useLocation();
  // "POP" is the browser's back or forward button, and also the first page load.
  const navigationType = useNavigationType();
  const currentKey = useRef(key);
  const previousPath = useRef(null);

  useEffect(() => {
    const remember = () => positions.set(currentKey.current, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    // Scroll events can arrive late, so also remember the place just before a click opens
    // another page. "true" runs this before the page changes.
    window.addEventListener('click', remember, true);
    return () => {
      window.removeEventListener('scroll', remember);
      window.removeEventListener('click', remember, true);
    };
  }, []);

  useLayoutEffect(() => {
    currentKey.current = key;
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    const isBack = navigationType === 'POP';
    const saved = isBack ? positions.get(key) : undefined;
    const behavior = !isBack && (samePage || hash) ? 'smooth' : 'instant';

    // A newly opened page starts at the top, also before it glides to a section.
    if (!isBack && !samePage) window.scrollTo({ top: 0, behavior: 'instant' });

    const place = () => {
      if (saved !== undefined) {
        window.scrollTo({ top: saved, behavior: 'instant' });
      } else if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    };
    place();

    if (saved === undefined && !hash) return undefined;

    // The body also changes height while the phone menu closes.
    const observer = new ResizeObserver(place);
    const stop = () => {
      observer.disconnect();
      clearTimeout(timer);
      VISITOR_ACTIONS.forEach((name) => window.removeEventListener(name, stop));
    };
    const timer = setTimeout(stop, SETTLE_MS);
    observer.observe(document.body);
    VISITOR_ACTIONS.forEach((name) => window.addEventListener(name, stop, { passive: true }));

    return stop;
    // "key" changes on every navigation, also to the same address.
  }, [key, pathname, hash, navigationType]);
}
