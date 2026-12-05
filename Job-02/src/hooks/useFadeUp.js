import { useLayoutEffect } from 'react';

// Cards marked "data-own-fade" load later and are handled by ContentCards.
const CARDS = ['.service-card', '.contact-info-card', '.testimonial-card']
  .map((card) => `${card}:not([data-own-fade])`)
  .join(', ');

// Cards fade up one after another when they are scrolled into view.
// Pass "content" when the cards appear later, for example after loading from the server.
export default function useFadeUp(selector = CARDS, content) {
  // A layout effect hides the cards before the first paint, so they do not flash.
  useLayoutEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(selector).forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(25px)';
      card.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [selector, content]);
}
