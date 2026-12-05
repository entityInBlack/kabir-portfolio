import { useEffect, useState } from 'react';

// The sections of the main page, from top to bottom.
const SECTIONS = ['home', 'about', 'projects', 'service', 'testimonials', 'contact'];

// The id of the section that is on screen now. Only used while "enabled" (on the main page).
export default function useSectionOnScreen(enabled) {
  const [current, setCurrent] = useState('home');

  useEffect(() => {
    if (!enabled) return undefined;

    const find = () => {
      // A section counts once its top has passed this line, a little below the menu.
      const menu = document.querySelector('.navbar')?.offsetHeight || 0;
      const line = menu + window.innerHeight * 0.25;
      let found = SECTIONS[0];
      for (const id of SECTIONS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) found = id;
      }
      // The last section may be too short to reach the line.
      const atBottom = window.scrollY > 0
        && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setCurrent(atBottom ? SECTIONS[SECTIONS.length - 1] : found);
    };

    // Also look again when the page changes height, for example after the projects load.
    const observer = new ResizeObserver(find);
    observer.observe(document.body);
    window.addEventListener('scroll', find, { passive: true });
    window.addEventListener('resize', find);
    find();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', find);
      window.removeEventListener('resize', find);
    };
  }, [enabled]);

  return current;
}
