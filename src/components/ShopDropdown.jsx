import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/categories';

export default function ShopDropdown({
  isOpen,
  activeCategoryIndex,
  onSelectCategory,
  onClose,
}) {
  const [hoveredIndex, setHoveredIndex] = useState(activeCategoryIndex);

  useEffect(() => {
    if (isOpen) {
      setHoveredIndex(activeCategoryIndex);
    }
  }, [isOpen, activeCategoryIndex]);

  const previewCategory = CATEGORIES[hoveredIndex] ?? CATEGORIES[0];

  return (
    <div
      id="shop-mega-menu"
      className={`shop-dropdown ${isOpen ? 'is-open' : ''}`}
      aria-hidden={!isOpen}
    >
      <div className="shop-dropdown-inner">
        {/* LEFT SECTION — CATEGORY LIST */}
        <div className="shop-dropdown-list-col">
          <div className="shop-dropdown-header">
            <span className="shop-dropdown-kicker">CATEGORIES</span>
            <span className="shop-dropdown-counter">
              {previewCategory.number}/06
            </span>
          </div>

          <ul className="shop-category-list">
            {CATEGORIES.map((cat, idx) => {
              const isActive = idx === hoveredIndex;
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    className={`shop-category-item ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onFocus={() => setHoveredIndex(idx)}
                    onClick={() => {
                      onSelectCategory(idx);
                      onClose();
                    }}
                    tabIndex={isOpen ? 0 : -1}
                  >
                    <span className="shop-cat-indicator" aria-hidden="true" />
                    <span className="shop-cat-num">{cat.number}</span>
                    <span className="shop-cat-meta">
                      <span className="shop-cat-name">{cat.name}</span>
                      <span className="shop-cat-tagline">{cat.tagline}</span>
                    </span>
                    <svg
                      className="shop-cat-arrow"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* RIGHT SECTION — CATEGORY PREVIEW */}
        <div className="shop-dropdown-preview-col">
          <div className="shop-preview-stage">
            {CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className={`shop-preview-slide ${idx === hoveredIndex ? 'is-visible' : ''}`}
              >
                <img
                  src={cat.image}
                  alt={`Nexora ${cat.name}`}
                  className="shop-preview-image"
                />
                <div
                  className="shop-preview-glow"
                  style={{ '--preview-accent': cat.theme.primary }}
                  aria-hidden="true"
                />
              </div>
            ))}

            <div className="shop-preview-overlay">
              <div className="shop-preview-badge">
                <span>{previewCategory.number}/06</span>
                <span className="shop-preview-dot" aria-hidden="true" />
                <span>{previewCategory.productName}</span>
              </div>
              <div className="shop-preview-footer">
                <div>
                  <p className="shop-preview-title">{previewCategory.name}</p>
                  <p className="shop-preview-desc">
                    {previewCategory.description}
                  </p>
                </div>
                <button
                  type="button"
                  className="shop-preview-cta"
                  onClick={() => {
                    onSelectCategory(hoveredIndex);
                    onClose();
                  }}
                  tabIndex={isOpen ? 0 : -1}
                >
                  <span>Explore</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
