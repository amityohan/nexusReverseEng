import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/categories';
import { useStore } from '../context/StoreContext';
import ShopDropdown from './ShopDropdown';
import '../styles/navbar.css';

export default function Navbar({
  isScrolled,
  shopOpen,
  onSetShopOpen,
  activeCategoryIndex,
  onSelectCategory,
  onNavigate,
  searchValue,
  onSearchChange,
}) {
  const { cartCount, wishlistCount, setCartOpen, setWishlistOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const isLight = isScrolled || shopOpen || mobileMenuOpen;

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleShopPointerEnter = (e) => {
    if (e.pointerType === 'touch') return;
    if (!window.matchMedia('(hover: hover)').matches) return;
    clearCloseTimer();
    onSetShopOpen(true);
  };

  const handleHeaderPointerLeave = (e) => {
    if (e.pointerType === 'touch') return;
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      onSetShopOpen(false);
    }, 120);
  };

  const handleHeaderPointerEnter = () => {
    clearCloseTimer();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onSetShopOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearCloseTimer();
    };
  }, [onSetShopOpen]);

  const handleFocusOut = (e) => {
    if (
      shopOpen &&
      headerRef.current &&
      e.relatedTarget &&
      !headerRef.current.contains(e.relatedTarget)
    ) {
      onSetShopOpen(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchValue.trim().toLowerCase();
    if (!query) return;
    const matchCategory = CATEGORIES.find(
      (cat) =>
        cat.name.toLowerCase().includes(query) ||
        cat.productName.toLowerCase().includes(query) ||
        cat.description.toLowerCase().includes(query)
    );
    if (matchCategory) {
      onNavigate(`/shop/${matchCategory.id}`);
    } else {
      onNavigate('/shop/smartphones');
    }
  };

  const handleOpenCategory = (idx) => {
    const cat = CATEGORIES[idx];
    onSelectCategory(idx);
    if (cat) {
      onNavigate(`/shop/${cat.id}`);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${isLight ? 'is-light' : ''} ${shopOpen ? 'is-shop-open' : ''}`}
      onPointerLeave={handleHeaderPointerLeave}
      onPointerEnter={handleHeaderPointerEnter}
      onBlur={handleFocusOut}
    >
      <div className="navbar-inner">
        {/* LEFT SECTION */}
        <div className="navbar-left">
          <a
            href="/"
            className="nexora-brand"
            aria-label="Nexora Home"
            onClick={(e) => {
              e.preventDefault();
              onSetShopOpen(false);
              setMobileMenuOpen(false);
              onNavigate('/');
            }}
          >
            <span className="nexora-logo-box" aria-hidden="true">
              <span className="nexora-logo-wipe" />
              <span className="nexora-logo-letter">N</span>
            </span>
            <span className="nexora-brand-name">Nexora</span>
          </a>

          <nav className="navbar-links" aria-label="Primary">
            <div
              className="nav-shop-wrapper"
              onPointerEnter={handleShopPointerEnter}
            >
              <button
                type="button"
                className={`nav-link nav-shop-trigger ${shopOpen ? 'is-active' : ''}`}
                aria-expanded={shopOpen}
                aria-controls="shop-mega-menu"
                onClick={() => onSetShopOpen(!shopOpen)}
              >
                <span>Shop</span>
                <svg
                  className={`nav-chevron ${shopOpen ? 'is-rotated' : ''}`}
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.25L6 7.75L9.5 4.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <a
              href="/shop/smartphones"
              className="nav-link"
              onPointerEnter={() => onSetShopOpen(false)}
              onClick={(e) => {
                e.preventDefault();
                handleOpenCategory(0);
              }}
            >
              New In
            </a>
            <a
              href="/pc-builder"
              className="nav-link"
              onPointerEnter={() => onSetShopOpen(false)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pc-builder');
              }}
            >
              PC Builder
            </a>
            <a
              href="/shop/accessories"
              className="nav-link"
              onPointerEnter={() => onSetShopOpen(false)}
              onClick={(e) => {
                e.preventDefault();
                handleOpenCategory(5);
              }}
            >
              Offers
            </a>
          </nav>
        </div>

        {/* RIGHT SECTION */}
        <div className="navbar-right">
          <form
            className="navbar-search"
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <svg
              className="search-icon"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="7.25"
                cy="7.25"
                r="4.75"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M11 11L13.75 13.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search devices, brands..."
              aria-label="Search devices, brands"
              className="navbar-search-input"
            />
          </form>

          <button
            type="button"
            className="nav-icon-btn"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            title="Wishlist"
            onClick={() => setWishlistOpen(true)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 20.5C12 20.5 4 15.2 4 9.25C4 6.65 6.05 4.75 8.45 4.75C10.05 4.75 11.4 5.65 12 6.9C12.6 5.65 13.95 4.75 15.55 4.75C17.95 4.75 20 6.65 20 9.25C20 15.2 12 20.5 12 20.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {wishlistCount > 0 && (
              <span className="nav-icon-badge" aria-hidden="true">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="nav-icon-btn"
            aria-label={`Shopping bag (${cartCount} items)`}
            title="Shopping Cart"
            onClick={() => onNavigate('/cart')}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6.5 8H17.5L18.5 20H5.5L6.5 8Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M9 8V6.5C9 4.84315 10.3431 3.5 12 3.5C13.6569 3.5 15 4.84315 15 6.5V8"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            {cartCount > 0 && (
              <span className="nav-icon-badge" aria-hidden="true">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="nav-signin-btn"
            onClick={() => onNavigate('/login')}
          >
            <span className="nav-signin-fill" aria-hidden="true" />
            <span className="nav-signin-label">Sign In</span>
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M15 5L5 15M5 5L15 15"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3 6H17M3 10H17M3 14H17"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* DESKTOP SHOP MEGA-MENU */}
      <ShopDropdown
        isOpen={shopOpen}
        activeCategoryIndex={activeCategoryIndex}
        onSelectCategory={handleOpenCategory}
        onClose={() => onSetShopOpen(false)}
      />

      {/* MOBILE NAVIGATION DRAWER */}
      <div
        className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-inner">
          <div className="mobile-nav-links">
            <a
              href="/shop/smartphones"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                handleOpenCategory(0);
              }}
            >
              New In
            </a>
            <a
              href="/pc-builder"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('/pc-builder');
              }}
            >
              PC Builder
            </a>
            <a
              href="/shop/accessories"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                handleOpenCategory(5);
              }}
            >
              Offers
            </a>
          </div>

          <div className="mobile-categories">
            <p className="mobile-categories-label">Shop Categories</p>
            <div className="mobile-categories-grid">
              {CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`mobile-cat-btn ${idx === activeCategoryIndex ? 'is-active' : ''}`}
                  onClick={() => {
                    handleOpenCategory(idx);
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="mobile-cat-num">{cat.number}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
