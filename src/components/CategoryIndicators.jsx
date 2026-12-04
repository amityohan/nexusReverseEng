import { CATEGORIES } from '../data/categories';

export default function CategoryIndicators({
  activeCategoryIndex,
  isPaused,
  onSelectCategory,
  onTogglePause,
}) {
  const activeCategory = CATEGORIES[activeCategoryIndex];

  const handleScrollDown = () => {
    const target = document.getElementById('vision');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="hero-bottom-bar"
      style={{
        '--indicator-color': activeCategory.theme.primary,
        '--indicator-glow': activeCategory.theme.glow,
      }}
    >
      {/* 6 Category Indicators with gliding active top line */}
      <div className="category-indicators-wrap" role="tablist" aria-label="Product categories">
        <div className="category-track" aria-hidden="true">
          <div
            className="category-active-line"
            style={{
              transform: `translateX(${activeCategoryIndex * 100}%)`,
            }}
          />
        </div>

        <div className="category-indicators-grid">
          {CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeCategoryIndex;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`category-indicator-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectCategory(idx)}
              >
                <span className="cat-ind-num">{cat.number}</span>
                <span className="cat-ind-name">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right-side interactive hints matching reference screenshot */}
      <div className="hero-bottom-controls">
        <div className="drag-hint">
          <button
            type="button"
            className="drag-hint-badge"
            onClick={onTogglePause}
            aria-label={isPaused ? 'Play showcase rotation' : 'Pause showcase rotation'}
            title={isPaused ? 'Resume rotation' : 'Pause rotation'}
          >
            {isPaused ? (
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M4 2.75L11.25 7L4 11.25V2.75Z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.2 2.8L13 6.8L8.6 8.6L6.8 13L3.2 2.8Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
          <span className="drag-hint-text">DRAG THE RING</span>
        </div>

        <span className="bottom-controls-divider" aria-hidden="true" />

        <button
          type="button"
          className="scroll-hint-btn"
          onClick={handleScrollDown}
        >
          <span className="scroll-hint-line" aria-hidden="true" />
          <span>SCROLL</span>
        </button>
      </div>
    </div>
  );
}
