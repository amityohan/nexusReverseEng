import { useEffect, useRef, useState } from 'react';
import { formatINR } from '../data/products';
import '../styles/spotlight.css';

const SPOTLIGHT_ITEMS = [
  {
    id: 'spot-1',
    productId: 'sp-aether-16-pro',
    number: '01',
    category: 'smartphones',
    categoryLabel: 'SMARTPHONES',
    brand: 'APPLE',
    name: 'iPhone 16 Pro Max',
    specs: ['Apple A18 Pro', '6.9" Super Retina XDR OLED, 120 Hz', '8GB'],
    price: 134900,
    image: '/products/phones/ph-1.webp',
    initialSeconds: 4 * 3600 + 38 * 60 + 24,
  },
  {
    id: 'spot-2',
    productId: 'lp-nexora-aero-16',
    number: '02',
    category: 'laptops',
    categoryLabel: 'LAPTOPS',
    brand: 'NEXORA',
    name: 'Aero 16 Obsidian Studio',
    specs: ['Nexora N3 Max', '16" 4K OLED, 120 Hz', '32GB'],
    price: 219999,
    image: '/hero-cards/laptopjpg.jpg',
    initialSeconds: 7 * 3600 + 14 * 60 + 52,
  },
  {
    id: 'spot-3',
    productId: 'hp-nexora-pulse-anc',
    number: '03',
    category: 'headphones',
    categoryLabel: 'HEADPHONES',
    brand: 'NEXORA',
    name: 'Pulse Studio ANC',
    specs: ['45mm Beryllium', 'Adaptive ANC · 60h', 'USB-C Lossless'],
    price: 39999,
    image: '/products/headphones/hp-1.webp',
    initialSeconds: 2 * 3600 + 51 * 60 + 11,
  },
  {
    id: 'spot-4',
    productId: 'sw-aether-ultra-3',
    number: '04',
    category: 'smartwatches',
    categoryLabel: 'SMARTWATCHES',
    brand: 'AETHER',
    name: 'Aether Watch Expedition',
    specs: ['Sapphire OLED', '14-Day Battery · LTE', 'Titanium'],
    price: 69999,
    image: '/products/smartwatches/sw-1.webp',
    initialSeconds: 5 * 3600 + 22 * 60 + 40,
  },
  {
    id: 'spot-5',
    productId: 'tb-nexora-slate-ultra',
    number: '05',
    category: 'tablets',
    categoryLabel: 'TABLETS',
    brand: 'NEXORA',
    name: 'Slate Ultra 13 OLED',
    specs: ['Tandem OLED 13"', 'Zero-Latency Stylus', '16GB'],
    price: 104999,
    image: '/hero-cards/tabletjpg.jpg',
    initialSeconds: 3 * 3600 + 9 * 60 + 35,
  },
];

function formatTimer(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function SpotlightSection({ onNavigate }) {
  const [elapsed, setElapsed] = useState(0);
  const trackRef = useRef(null);

  // Live 1-second ticking countdown timer
  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * 420,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="spotlight"
      className="spotlight-section"
      aria-labelledby="spotlight-heading"
    >
      <div className="spotlight-inner">
        {/* LEFT COLUMN — HEADING & DESCRIPTION */}
        <div className="spotlight-left">
          <div className="spotlight-eyebrow">
            <span className="spotlight-eyebrow-line" aria-hidden="true" />
            <span>SPOTLIGHT</span>
          </div>

          <h2 id="spotlight-heading" className="spotlight-heading">
            <span className="spotlight-heading-plain">Built to be</span>
            <em className="spotlight-heading-italic">held.</em>
          </h2>

          <p className="spotlight-description">
            The devices our team reaches for first. Scroll to move through them --each opens with full specs and live stock.
          </p>

          <div className="spotlight-nav-controls">
            <button
              type="button"
              className="spotlight-nav-btn"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll spotlight left"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M11.5 4.5L7 9L11.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="spotlight-nav-btn"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll spotlight right"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M6.5 4.5L11 9L6.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN — HORIZONTAL SCROLLING DARK PURPLE GRADIENT CARDS */}
        <div
          ref={trackRef}
          className="spotlight-track"
          role="region"
          aria-label="Spotlight featured devices"
        >
          {SPOTLIGHT_ITEMS.map((item) => {
            const remaining = Math.max(0, item.initialSeconds - elapsed);
            return (
              <article
                key={item.id}
                className="spotlight-card"
                data-cursor="view"
                onClick={() => onNavigate(`/product/${item.productId}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate(`/product/${item.productId}`);
                  }
                }}
              >
                {/* Top row: Index + Live Timer + Category Pill */}
                <div className="spotlight-card-top">
                  <span className="spotlight-card-num">{item.number}</span>

                  <div className="spotlight-card-pills">
                    <span
                      className="spotlight-timer-pill"
                      aria-label={`Offer ends in ${formatTimer(remaining)}`}
                    >
                      <span className="spotlight-timer-dot" aria-hidden="true" />
                      <span className="spotlight-timer-value">
                        {formatTimer(remaining)}
                      </span>
                    </span>

                    <span className="spotlight-cat-pill">
                      {item.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Product photo floating cleanly inside card */}
                <div className="spotlight-card-media">
                  <img
                    src={item.image}
                    alt={`${item.brand} ${item.name}`}
                    className="spotlight-card-img"
                    loading="lazy"
                  />
                </div>

                {/* Bottom info: Brand, Name, Spec Chips, Price + White Arrow Circle */}
                <div className="spotlight-card-bottom">
                  <span className="spotlight-card-brand">{item.brand}</span>
                  <h3 className="spotlight-card-title">{item.name}</h3>

                  <div className="spotlight-spec-row">
                    {item.specs.map((spec) => (
                      <span key={spec} className="spotlight-spec-pill">
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="spotlight-price-row">
                    <span className="spotlight-price">
                      {formatINR(item.price)}
                    </span>

                    <span className="spotlight-arrow-circle" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12H19M19 12L13 6M19 12L13 18"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
