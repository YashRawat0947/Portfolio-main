import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, [data-hover], [role="button"]';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = (e) => setEnabled(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    let ringX = -100;
    let ringY = -100;
    let dotX = -100;
    let dotY = -100;
    let rafId;

    const onMove = (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
    };

    const onMouseOver = (e) => {
      if (e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR)) {
        setHovering(true);
      }
    };

    const onMouseOut = (e) => {
      if (e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR)) {
        const next = e.relatedTarget instanceof Element ? e.relatedTarget.closest(INTERACTIVE_SELECTOR) : null;
        if (!next) setHovering(false);
      }
    };

    const animate = () => {
      ringX += (dotX - ringX) * 0.14;
      ringY += (dotY - ringY) * 0.14;

      if (dot) {
        dot.style.left = `${dotX}px`;
        dot.style.top = `${dotY}px`;
      }
      if (ring) {
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
      }
      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    animate();

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
    </>
  );
};

export default CustomCursor;
