import { useEffect, useState } from 'react';
import '../styles/launchOffer.css';

// Initial countdown matching timer.png: 37d 02h 56m 56s
const INITIAL_SECONDS =
  37 * 86400 + 2 * 3600 + 56 * 60 + 56;

export default function LaunchOfferBanner({ onNavigate }) {
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(remaining / 86400);
  const hrs = Math.floor((remaining % 86400) / 3600);
  const mins = Math.floor((remaining % 3600) / 60);
  const secs = remaining % 60;

  const pad = (n) => String(n).padStart(2, '0');

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard?.writeText('NEXORA');
    } catch {
      // Ignore clipboard permission errors
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="launch-offer"
      className="launch-offer-section"
      aria-labelledby="launch-offer-heading"
    >
      <div className="launch-offer-inner">
        <div className="launch-offer-card">
          {/* LEFT COLUMN */}
          <div className="launch-offer-left">
            <div className="launch-offer-eyebrow">
              <span className="launch-offer-line" aria-hidden="true" />
              <span>NEXORA LAUNCH SPECIAL</span>
            </div>

            <h2 id="launch-offer-heading" className="launch-offer-heading">
              <span className="launch-offer-off">10% Off</span>
              <em className="launch-offer-italic">your first device.</em>
            </h2>

            <p className="launch-offer-sub">
              Get 10% off on your first order. Minimum order ₹5,000.
            </p>

            <div className="launch-offer-actions">
              <button
                type="button"
                className={`launch-code-pill ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyCode}
                aria-label="Copy promo code NEXORA"
                title="Copy promo code NEXORA"
              >
                <span className="launch-code-text">
                  {copied ? 'COPIED' : 'NEXORA'}
                </span>
                <span className="launch-code-icon" aria-hidden="true">
                  {copied ? (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <rect
                        x="9"
                        y="9"
                        width="11"
                        height="11"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  )}
                </span>
              </button>

              <button
                type="button"
                className="launch-start-link"
                onClick={() => onNavigate('/shop/all')}
              >
                Start shopping
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN — LIVE COUNTDOWN TIMER */}
          <div className="launch-offer-right">
            <p className="launch-timer-label">OFFER CLOSES IN</p>
            <div
              className="launch-timer-grid"
              role="timer"
              aria-live="off"
              aria-label={`Offer closes in ${days} days, ${hrs} hours, ${mins} minutes, ${secs} seconds`}
            >
              <div className="launch-timer-unit">
                <span className="launch-timer-num">{pad(days)}</span>
                <span className="launch-timer-caption">DAYS</span>
              </div>
              <div className="launch-timer-unit">
                <span className="launch-timer-num">{pad(hrs)}</span>
                <span className="launch-timer-caption">HRS</span>
              </div>
              <div className="launch-timer-unit">
                <span className="launch-timer-num">{pad(mins)}</span>
                <span className="launch-timer-caption">MIN</span>
              </div>
              <div className="launch-timer-unit">
                <span className="launch-timer-num">{pad(secs)}</span>
                <span className="launch-timer-caption">SEC</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
