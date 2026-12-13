import { useEffect } from 'react';

/**
 * Attaches an IntersectionObserver to all `.reveal` descendants inside `ref`
 * so they smoothly fade and translate into view once scrolled near the viewport.
 */
const useReveal = (ref, threshold = 0.08) => {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const elements = Array.from(root.querySelectorAll('.reveal'));
    if (elements.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0) scale(1)';
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ref, threshold]);
};

export default useReveal;
