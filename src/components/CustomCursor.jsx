import { useEffect, useRef, useState } from 'react';
import '../styles/cursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, input, select, [role="button"], [data-cursor="interactive"]';
const VIEW_SELECTOR = '[data-cursor="view"]';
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
      let state = 'default';

      if (target instanceof Element) {
        const viewEl = target.closest(VIEW_SELECTOR);
        const actionBtn = target.closest('button:not([data-cursor="view"]), a:not([data-cursor="view"])');
        // Show "VIEW" circle when hovering a product item, unless directly over an inner action button (like + or heart)
        if (viewEl && (!actionBtn || !viewEl.contains(actionBtn) || actionBtn === viewEl)) {
          state = 'view';
        } else if (target.closest(DRAG_SELECTOR)) {
          state = 'drag';
        } else if (target.closest(INTERACTIVE_SELECTOR)) {
          state = 'interactive';
        }
      }

      if (ringRef.current && dotRef.current) {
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
      const ease = 0.16;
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
      >
        <span className="nexora-cursor-view-text">VIEW</span>
      </div>
      <div
        ref={dotRef}
        className="nexora-cursor-dot"
        data-visible="false"
        data-state="default"
      />
    </div>
  );
}
