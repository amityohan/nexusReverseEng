import { useEffect, useRef } from 'react';
import '../styles/scrollReveal.css';

const STATEMENT_WORDS =
  'Engineered beyond the ordinary. Nexora unites precision aerospace hardware, fluid spatial interfaces, and timeless dark minimalism across six signature categories — built for those who notice every detail.'.split(
    ' '
  );

export default function ScrollRevealSection() {
  const sectionRef = useRef(null);
  const wordsRef = useRef([]);

  useEffect(() => {
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const allowsMotion = window.matchMedia(
      '(prefers-reduced-motion: no-preference)'
    ).matches;

    // Native CSS Scroll-Driven Animation handles it when supported
    if (supportsScrollDriven || !allowsMotion) return;

    let rafId = null;

    const updateWords = () => {
      rafId = null;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.4);
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.72 - rect.top) / scrollable)
      );

      const total = STATEMENT_WORDS.length;
      wordsRef.current.forEach((el, idx) => {
        if (!el) return;
        const start = (idx / total) * 0.78;
        const end = start + 0.16;
        const local = Math.min(1, Math.max(0, (progress - start) / (end - start)));
        el.style.opacity = String(0.22 + local * 0.78);
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateWords);
      }
    };

    updateWords();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const totalWords = STATEMENT_WORDS.length;

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="scroll-reveal-section"
      aria-label="Nexora philosophy"
    >
      <div className="scroll-reveal-sticky">
        <div className="scroll-reveal-inner">
          <div className="scroll-reveal-eyebrow">
            <span className="scroll-reveal-dot" aria-hidden="true" />
            <span>NEXORA PHILOSOPHY — 01/06 TO 06/06</span>
          </div>

          <p className="scroll-reveal-text">
            {STATEMENT_WORDS.map((word, idx) => {
              const startPct = Math.round(6 + (idx / totalWords) * 68);
              const endPct = Math.min(96, startPct + 14);
              const isHighlight =
                word.replace(/[.,—]/g, '').toLowerCase() === 'nexora' ||
                word.replace(/[.,—]/g, '').toLowerCase() === 'detail';

              return (
                <span
                  key={`${word}-${idx}`}
                  ref={(node) => {
                    wordsRef.current[idx] = node;
                  }}
                  className={`reveal-word ${isHighlight ? 'is-accent' : ''}`}
                  style={{
                    '--word-start': `${startPct}%`,
                    '--word-end': `${endPct}%`,
                  }}
                >
                  {word}{' '}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
