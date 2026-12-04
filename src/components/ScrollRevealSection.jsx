import { useEffect, useRef, useState } from 'react';
import '../styles/scrollReveal.css';

const STATEMENT_WORDS =
  'We carry fewer devices than a marketplace -- on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty'.split(
    ' '
  );

const STATS = [
  { value: '24', label: 'Flagship devices in stock' },
  { value: '6', label: 'Curated categories' },
  { value: '24h', label: 'Dispatch window' },
  { value: '7-day', label: 'Replacement guarantee' },
];

// Double-cycle 0-9 reel so every digit visibly spins through multiple numbers before landing
const DIGIT_REEL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function RollingStatValue({ value, rolled, statIndex }) {
  return (
    <span className="why-stat-value" aria-label={value}>
      {value.split('').map((char, charIdx) => {
        const isDigit = char >= '0' && char <= '9';
        if (!isDigit) {
          return (
            <span key={`${char}-${charIdx}`} className="stat-static-char" aria-hidden="true">
              {char}
            </span>
          );
        }

        const digit = Number(char);
        // Land on the second cycle (10 + digit) so even small numbers spin through a full rotation
        const targetIndex = 10 + digit;
        const delayMs = statIndex * 110 + charIdx * 95;

        return (
          <span key={`${char}-${charIdx}`} className="stat-digit-window" aria-hidden="true">
            <span
              className="stat-digit-reel"
              style={{
                transform: rolled
                  ? `translateY(-${targetIndex}em)`
                  : 'translateY(0em)',
                transitionDelay: `${delayMs}ms`,
              }}
            >
              {DIGIT_REEL.map((n, reelIdx) => (
                <span key={reelIdx} className="stat-digit-cell">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function ScrollRevealSection() {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const wordsRef = useRef([]);
  const [statsRolled, setStatsRolled] = useState(false);

  // Trigger odometer digit roll when the stats bar enters the viewport
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setStatsRolled(true);
      return;
    }

    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsRolled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const allowsMotion = window.matchMedia(
      '(prefers-reduced-motion: no-preference)'
    ).matches;

    // Native CSS Scroll-Driven Animation handles it without scroll locking when supported
    if (supportsScrollDriven || !allowsMotion) return;

    let rafId = null;

    const updateWords = () => {
      rafId = null;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.88;
      const endY = vh * 0.22;
      const progress = Math.min(
        1,
        Math.max(0, (startY - rect.top) / Math.max(1, startY - endY))
      );

      const total = STATEMENT_WORDS.length;
      wordsRef.current.forEach((el, idx) => {
        if (!el) return;
        const start = (idx / total) * 0.82;
        const end = Math.min(1, start + 0.16);
        const local = Math.min(1, Math.max(0, (progress - start) / (end - start)));
        el.style.opacity = String(0.2 + local * 0.8);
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
      aria-label="Why Nexora"
    >
      <div className="scroll-reveal-inner">
        <div className="scroll-reveal-eyebrow">
          <span className="scroll-reveal-line" aria-hidden="true" />
          <span>WHY NEXORA</span>
        </div>

        <div className="scroll-reveal-grid">
          <div className="scroll-reveal-spacer" aria-hidden="true" />

          <p className="scroll-reveal-text">
            {STATEMENT_WORDS.map((word, idx) => {
              const startPct = Math.round(12 + (idx / totalWords) * 46);
              const endPct = Math.min(72, startPct + 10);

              return (
                <span
                  key={`${word}-${idx}`}
                  ref={(node) => {
                    wordsRef.current[idx] = node;
                  }}
                  className="reveal-word"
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

        {/* 4-Column Stats Row with odometer digit rotation */}
        <div ref={statsRef} className="why-stats-row">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className="why-stat-item">
              <RollingStatValue
                value={stat.value}
                rolled={statsRolled}
                statIndex={idx}
              />
              <span className="why-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
