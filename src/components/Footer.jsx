import { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import '../styles/footer.css';

export default function Footer({ onNavigate }) {
  const { setWishlistOpen } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const footerRef = useRef(null);

  // Scroll-driven white -> grey progression for the giant "nexora" wordmark
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      if (mq.matches) {
        footer.style.setProperty('--wordmark-grey', '50%');
        return;
      }

      const rect = footer.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0% (all white) when footer first enters bottom of viewport; progresses to 100% (grey) as user scrolls to the bottom
      const start = vh * 0.92;
      const end = vh - rect.height;
      const denom = Math.max(1, start - end);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / denom));
      footer.style.setProperty('--wordmark-grey', `${(progress * 100).toFixed(1)}%`);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    mq.addEventListener('change', updateProgress);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', updateProgress);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const go = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer ref={footerRef} className="site-footer" aria-label="Nexora footer">
      {/* TOP SECTION — THE DROP NEWSLETTER */}
      <div className="footer-drop-band">
        <div className="footer-inner">
          <div className="footer-eyebrow">
            <span className="footer-eyebrow-line" aria-hidden="true" />
            <span>THE DROP</span>
          </div>

          <div className="footer-drop-grid">
            <div className="footer-drop-copy">
              <h2 className="footer-drop-heading">
                <span>One email a week.</span>
                <em className="footer-drop-italic">Only when it’s worth it.</em>
              </h2>
            </div>

            <div className="footer-drop-form-wrap">
              <form className="footer-drop-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="you@domain.com"
                  aria-label="Email address for weekly drop"
                  className="footer-email-input"
                />
                <button
                  type="submit"
                  className="footer-email-submit"
                  aria-label="Subscribe"
                >
                  {subscribed ? 'Joined ✓' : '→'}
                </button>
              </form>
              <p className="footer-drop-note">
                New launches, restocks and the occasional honest &ldquo;skip this one&rdquo;. Unsubscribe any time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MIDDLE SECTION — CONTACT + NAVIGATION COLUMNS + GIANT WORDMARK */}
      <div className="footer-main-band">
        <div className="footer-inner">
          <div className="footer-columns">
            {/* Contact & Socials */}
            <div className="footer-contact-col">
              <ul className="footer-contact-list">
                <li>
                  <svg className="footer-contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 21C12 21 18.5 15.2 18.5 10C18.5 6.41015 15.5899 3.5 12 3.5C8.41015 3.5 5.5 6.41015 5.5 10C5.5 15.2 12 21 12 21Z"
                      fill="currentColor"
                    />
                    <circle cx="12" cy="10" r="2.4" fill="#080808" />
                  </svg>
                  <span>NEXORA HQ, Koramangala, Bangalore 560034</span>
                </li>
                <li>
                  <svg className="footer-contact-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5.5 4.5H9L10.8 9L8.5 10.6C9.7 13 11 14.3 13.4 15.5L15 13.2L19.5 15V18.5C19.5 19.6 18.6 20.5 17.5 20.5C10.5 20.5 3.5 13.5 3.5 6.5C3.5 5.4 4.4 4.5 5.5 4.5Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>+91 1800-NEXORA</span>
                </li>
                <li>
                  <svg className="footer-contact-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M4.5 7L12 12.8L19.5 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <a href="mailto:support@nexora.com">support@nexora.com</a>
                </li>
              </ul>

              <div className="footer-socials" aria-label="Social media">
                <a href="#footer" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
                  </svg>
                </a>
                <a href="#footer" aria-label="Twitter" onClick={(e) => e.preventDefault()}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
                    <path
                      d="M16.5 9.2C16.1 9.4 15.6 9.5 15.1 9.6C15.6 9.3 16 8.8 16.2 8.2C15.7 8.5 15.2 8.7 14.6 8.8C14.1 8.3 13.5 8 12.7 8C11.3 8 10.2 9.1 10.2 10.5C10.2 10.7 10.2 10.9 10.3 11.1C8.2 11 6.4 10 5.2 8.5C5 8.9 4.9 9.3 4.9 9.8C4.9 10.7 5.3 11.4 6 11.9C5.6 11.9 5.2 11.8 4.9 11.6V11.6C4.9 12.8 5.7 13.8 6.9 14.1C6.7 14.1 6.5 14.2 6.2 14.2C6 14.2 5.9 14.2 5.7 14.1C6 15.1 7 15.8 8 15.8C7.2 16.5 6.1 16.9 4.9 16.9C4.7 16.9 4.5 16.9 4.3 16.9C5.4 17.6 6.7 18 8.2 18C12.8 18 15.3 14.2 15.3 10.9V10.6C15.8 10.2 16.2 9.8 16.5 9.2Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
                <a href="#footer" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M10 9L15.5 12L10 15V9Z" fill="currentColor" />
                  </svg>
                </a>
                <a href="#footer" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3.5" fill="currentColor" />
                    <path d="M8 10.5V16.5M8 7.5V7.6M11.5 16.5V10.5M11.5 12.5C11.5 11.2 12.4 10.5 13.6 10.5C14.8 10.5 15.5 11.3 15.5 12.7V16.5" stroke="#080808" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            {/* SHOP */}
            <div className="footer-link-col">
              <p className="footer-col-title">SHOP</p>
              <ul>
                <li><a href="/shop/laptops" onClick={(e) => go(e, '/shop/laptops')}>Laptops</a></li>
                <li><a href="/shop/smartphones" onClick={(e) => go(e, '/shop/smartphones')}>Smartphones</a></li>
                <li><a href="/shop/headphones" onClick={(e) => go(e, '/shop/headphones')}>Headphones</a></li>
                <li><a href="/shop/smartwatches" onClick={(e) => go(e, '/shop/smartwatches')}>Smartwatches</a></li>
                <li><a href="/shop/tablets" onClick={(e) => go(e, '/shop/tablets')}>Tablets</a></li>
                <li><a href="/shop/accessories" onClick={(e) => go(e, '/shop/accessories')}>Accessories</a></li>
              </ul>
            </div>

            {/* ACCOUNT */}
            <div className="footer-link-col">
              <p className="footer-col-title">ACCOUNT</p>
              <ul>
                <li><a href="/login" onClick={(e) => go(e, '/login')}>Profile</a></li>
                <li><a href="/cart" onClick={(e) => go(e, '/cart')}>Orders</a></li>
                <li>
                  <button type="button" onClick={() => setWishlistOpen(true)}>
                    Wishlist
                  </button>
                </li>
                <li><a href="/cart" onClick={(e) => go(e, '/cart')}>Cart</a></li>
                <li><a href="/login" onClick={(e) => go(e, '/login')}>Sign in</a></li>
                <li><a href="/signup" onClick={(e) => go(e, '/signup')}>Create Account</a></li>
              </ul>
            </div>

            {/* COMPANY */}
            <div className="footer-link-col">
              <p className="footer-col-title">COMPANY</p>
              <ul>
                <li><a href="/" onClick={(e) => go(e, '/')}>About</a></li>
                <li><a href="mailto:support@nexora.com">Contact</a></li>
                <li><a href="/" onClick={(e) => go(e, '/')}>FAQ</a></li>
                <li><a href="/shop/all" onClick={(e) => go(e, '/shop/all')}>Offers</a></li>
              </ul>
            </div>
          </div>

          {/* GIANT SCROLL-REACTIVE "nexora" WORDMARK (WHITE -> GREY ON SCROLL) */}
          <div className="footer-wordmark-wrap" aria-hidden="true">
            <span className="footer-wordmark">nexora</span>
          </div>
        </div>
      </div>

      {/* BOTTOM LEGAL BAR */}
      <div className="footer-bottom-bar">
        <div className="footer-inner footer-bottom-inner">
          <p className="footer-copyright">
            © 2026 NEXORA TECHNOLOGIES PVT. LTD.
          </p>

          <button
            type="button"
            className="footer-back-top"
            onClick={handleBackToTop}
          >
            <span>BACK TO TOP</span>
            <span className="footer-back-top-circle" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
