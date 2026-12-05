import { useLayoutEffect } from 'react';

// Skill bars grow to their data-width when they are scrolled into view.
// "skills" is the shown list; nothing happens while it is empty.
export default function useSkillBars(skills) {
  useLayoutEffect(() => {
    if (!skills) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-bar-inner').forEach((bar) => {
      bar.style.width = '0';
      observer.observe(bar);
    });

    return () => observer.disconnect();
  }, [skills]);
}
