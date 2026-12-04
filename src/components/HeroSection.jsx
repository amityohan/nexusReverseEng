import { useEffect, useRef } from 'react';
import { CATEGORIES } from '../data/categories';
import ProductShowcase3D from './ProductShowcase3D';
import CategoryIndicators from './CategoryIndicators';
import '../styles/hero.css';

export default function HeroSection({
  rotationStep,
  activeCategoryIndex,
  isPaused,
  onAdvanceStep,
  onSelectCategory,
  onTogglePause,
  onOpenShop,
  onNavigate,
}) {
  const sectionRef = useRef(null);
  const category = CATEGORIES[activeCategoryIndex];

  // Drive synchronized hero exit transition via CSS custom property (no React re-renders on scroll)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = null;

    const updateScrollProgress = () => {
      rafId = null;
      if (mq.matches) {
        section.style.setProperty('--hero-scroll', '0');
        return;
      }

      const rect = section.getBoundingClientRect();
      const totalDistance = Math.max(1, rect.height * 0.72);
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / totalDistance);
      section.style.setProperty('--hero-scroll', progress.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollProgress);
      }
    };

    updateScrollProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    mq.addEventListener('change', updateScrollProgress);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', updateScrollProgress);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-section"
      aria-label="Nexora featured product showcase"
    >
      <div className="hero-inner">
        <div className="hero-columns">
          {/* LEFT SECTION — CATEGORY INFORMATION */}
          <div className="hero-left">
            <div key={`meta-${category.id}`} className="hero-meta-row reveal-up">
              <span className="hero-counter">
                {category.number} / 06
              </span>
              <span className="hero-product-name">
                {category.productName}
              </span>
            </div>

            <h1
              key={`heading-${category.id}`}
              className="hero-heading"
              aria-live="polite"
            >
              <span className="reveal-mask">
                <span className="reveal-line hero-line-1">
                  <span className="hero-word-bold">
                    {category.headingLine1Before}
                  </span>{' '}
                  <span className="hero-word-script">
                    {category.headingAccent}
                  </span>{' '}
                  <span className="hero-word-bold">
                    {category.headingLine1After}
                  </span>
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-line hero-line-2">
                  <span className="hero-word-bold">
                    {category.headingLine2}
                  </span>
                </span>
              </span>
            </h1>

            <div className="reveal-mask hero-desc-mask">
              <p
                key={`desc-${category.id}`}
                className="hero-description reveal-line hero-line-3"
              >
                {category.description}
              </p>
            </div>

            <div
              key={`actions-${category.id}`}
              className="hero-actions reveal-up hero-actions-delay"
            >
              <button
                type="button"
                className="hero-primary-btn"
                style={{
                  '--btn-bg': category.theme.buttonBg,
                  '--btn-text': category.theme.buttonText,
                  '--btn-circle': category.theme.buttonCircle,
                  '--btn-arrow': category.theme.buttonArrow,
                }}
                onClick={() => onNavigate(`/shop/${category.id}`)}
              >
                <span className="hero-primary-label">{category.ctaLabel}</span>
                <span className="hero-primary-circle" aria-hidden="true">
                  <svg
                    className="hero-primary-arrow"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <button
                type="button"
                className="hero-secondary-link"
                onClick={onOpenShop}
              >
                Browse all 6 categories
              </button>
            </div>
          </div>

          {/* RIGHT SECTION — INTERACTIVE 3D PRODUCT SHOWCASE */}
          <div className="hero-right">
            <ProductShowcase3D
              rotationStep={rotationStep}
              activeCategoryIndex={activeCategoryIndex}
              isPaused={isPaused}
              onAdvanceStep={onAdvanceStep}
              onSelectCategory={onSelectCategory}
            />
          </div>
        </div>

        {/* BOTTOM CATEGORY INDICATORS & CONTROLS */}
        <CategoryIndicators
          activeCategoryIndex={activeCategoryIndex}
          isPaused={isPaused}
          onSelectCategory={onSelectCategory}
          onTogglePause={onTogglePause}
        />
      </div>
    </section>
  );
}
