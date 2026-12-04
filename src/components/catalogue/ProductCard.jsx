import { useEffect, useRef, useState } from 'react';
import { formatINR } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import WishlistButton from './WishlistButton';

export default function ProductCard({
  product,
  index,
  viewMode,
  showNewBadge = false,
  onQuickView,
  onOpenProduct,
}) {
  const { addToCart } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1100);
  };

  const handleOpen = () => {
    if (onOpenProduct) {
      onOpenProduct(product);
    } else if (onQuickView) {
      onQuickView(product);
    }
  };

  return (
    <article
      className={`product-card ${viewMode === 'list' ? 'is-list' : ''} ${!product.inStock ? 'is-unavailable' : ''}`}
      style={{ '--card-delay': `${Math.min(index, 7) * 55}ms` }}
      data-cursor="view"
    >
      {/* TOP IMAGE AREA: Clean white surface, optional NEW pill, top-right heart icon, centered product photo */}
      <div
        className="product-card-media"
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        aria-label={`View ${product.name}`}
      >
        {showNewBadge && (
          <span className="product-new-pill">NEW</span>
        )}
        <div className="product-wishlist-corner">
          <WishlistButton product={product} />
        </div>

        <div className="product-img-frame">
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className="product-card-img"
            loading="lazy"
          />
        </div>

        {!product.inStock && (
          <span className="product-stock-pill">Out of Stock</span>
        )}
      </div>

      {/* BOTTOM CONTENT AREA matching smartphonesexplore.jpeg */}
      <div className="product-card-body">
        <div className="product-brand-row">
          <span className="product-brand">{product.brand}</span>
          <span
            className="product-rating"
            aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
          >
            <span className="product-rating-star" aria-hidden="true">★</span>
            <span>
              {product.rating.toFixed(1)}({product.reviewCount})
            </span>
          </span>
        </div>

        <button
          type="button"
          className="product-name-btn"
          onClick={handleOpen}
        >
          <h3 className="product-name">{product.name}</h3>
        </button>

        <div className="product-bottom-row">
          <div className="product-price-stack">
            <span className="product-price">{formatINR(product.price)}</span>
            {product.originalPrice && (
              <span className="product-original-price">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`product-plus-btn ${justAdded ? 'is-added' : ''}`}
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            aria-label={
              product.inStock
                ? `Add ${product.name} to bag`
                : `${product.name} is out of stock`
            }
            title={product.inStock ? 'Add to bag' : 'Out of stock'}
          >
            <span className="product-plus-label">
              {justAdded ? 'Added' : 'Add'}
            </span>
            <span className="product-plus-icon" aria-hidden="true">
              {justAdded ? (
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M4 9.5L7.2 12.7L14 5.5"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M9 3.75V14.25M3.75 9H14.25"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
