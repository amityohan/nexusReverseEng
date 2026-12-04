import { useEffect, useRef, useState } from 'react';
import '../styles/cursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, input, [role="button"], [data-cursor="interactive"]';
const DRAG_SELECTOR = '[data-cursor="drag"]';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    document.documentElement.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let rafId = null;

    const setCursorVisibility = (visible) => {
      if (dotRef.current && ringRef.current) {
        dotRef.current.dataset.visible = visible ? 'true' : 'false';
        ringRef.current.dataset.visible = visible ? 'true' : 'false';
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        setCursorVisibility(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      const isInteractive =
        target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
      const isDrag =
        target instanceof Element && Boolean(target.closest(DRAG_SELECTOR));

      if (ringRef.current && dotRef.current) {
        const state = isDrag ? 'drag' : isInteractive ? 'interactive' : 'default';
        ringRef.current.dataset.state = state;
        dotRef.current.dataset.state = state;
      }
    };

    const handleMouseDown = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = 'true';
    };

    const handleMouseUp = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = 'false';
    };

    const handleMouseLeave = () => {
      isVisible = false;
      setCursorVisibility(false);
    };

    const animateRing = () => {
      const ease = 0.14;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="nexora-cursor-layer" aria-hidden="true">
      <div
        ref={ringRef}
        className="nexora-cursor-ring"
        data-visible="false"
        data-state="default"
        data-pressed="false"
      />
      <div
        ref={dotRef}
        className="nexora-cursor-dot"
        data-visible="false"
        data-state="default"
      />
    </div>
  );
}
