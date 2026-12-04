import { useState } from 'react';
import '../styles/reviews.css';

const REVIEWS = [
  {
    id: 'john-abhishua-felix',
    name: 'John Abhishua Felix',
    quote:
      'Ordered the XM6 at 11 pm, it was on my desk before lunch the next day. Seal intact, serial matched Sony’s site.',
  },
  {
    id: 'yuktha-kiran',
    name: 'Yuktha Kiran',
    quote:
      'Picked up the Aero 16 for studio editing. Factory-sealed box, verified serial on the first scan, and next-day dispatch.',
  },
  {
    id: 'paul-joe-koshy',
    name: 'Paul Joe Koshy',
    quote:
      'Ordered our phones and GaN charging kits together. Everything arrived sealed with full manufacturer warranty in under 24 hours.',
  },
];

function AvatarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9" r="3.6" fill="currentColor" />
      <path
        d="M5.5 20C5.5 16.4101 8.41015 14 12 14C15.5899 14 18.5 16.4101 18.5 20"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = REVIEWS[activeIndex];

  return (
    <section
      id="reviews"
      className="reviews-section"
      aria-label="Customer reviews"
    >
      <div className="reviews-inner">
        {/* Top-left eyebrow */}
        <div className="reviews-eyebrow">
          <span className="reviews-eyebrow-line" aria-hidden="true" />
          <span>CUSTOMER REVIEWS</span>
        </div>

        {/* Two-column editorial layout */}
        <div className="reviews-grid">
          {/* Left: Reviewer selector list */}
          <div className="reviews-list" role="tablist" aria-label="Reviewers">
            {REVIEWS.map((review, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`reviewer-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="reviewer-avatar" aria-hidden="true">
                    <AvatarIcon />
                  </span>
                  <span className="reviewer-name">{review.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Bold purple quote mark + large black review text */}
          <div className="review-quote-stage" role="tabpanel" aria-live="polite">
            <div className="review-quote-mark" aria-hidden="true">
              <svg width="68" height="54" viewBox="0 0 68 54" fill="none">
                <path
                  d="M0 4C0 1.79086 1.79086 0 4 0H24C26.2091 0 28 1.79086 28 4V26C28 40.5 19.5 49.5 6.5 53.5L3.5 47.5C12.2 44.5 16.2 38.2 16.8 30H4C1.79086 30 0 28.2091 0 26V4Z"
                  fill="currentColor"
                />
                <path
                  d="M38 4C38 1.79086 39.7909 0 42 0H62C64.2091 0 66 1.79086 66 4V26C66 40.5 57.5 49.5 44.5 53.5L41.5 47.5C50.2 44.5 54.2 38.2 54.8 30H42C39.7909 30 38 28.2091 38 26V4Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <blockquote key={activeReview.id} className="review-quote-text">
              {activeReview.quote}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
