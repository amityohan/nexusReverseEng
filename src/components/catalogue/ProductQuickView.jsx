import { useEffect, useRef, useState } from 'react';
import { formatINR, getDiscountPercent } from '../../data/products';
import AddToCartButton from './AddToCartButton';
import WishlistButton from './WishlistButton';

const SPEC_LABELS = {
  ram: 'RAM',
  storage: 'Storage',
  displaySize: 'Display',
  camera: 'Camera',
  os: 'OS',
  has5G: 'Network',
  processor: 'Processor',
  graphics: 'Graphics',
  screenSize: 'Screen',
  type: 'Form Factor',
  connectivity: 'Connectivity',
  noiseCancellation: 'Noise Control',
  batteryLife: 'Battery',
  wireMode: 'Mode',
  displayType: 'Display',
  healthFeatures: 'Health',
  compatibility: 'Compatibility',
  accessoryType: 'Type',
};

export default function ProductQuickView({ product, onClose }) {
  const dialogRef = useRef(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  // Fallback light-dismiss when closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const discount = product ? getDiscountPercent(product) : 0;

  return (
    <dialog
      ref={dialogRef}
      className="quickview-dialog"
      aria-labelledby="quickview-title"
      onClose={onClose}
      {...{ closedby: 'any' }}
    >
      {product && (
        <div className="quickview-shell">
          <button
            type="button"
            className="quickview-close-btn"
            onClick={onClose}
            aria-label="Close quick view"
            autoFocus
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M14 4L4 14M4 4L14 14"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="quickview-grid">
            {/* LEFT: Large Product Image */}
            <div className="quickview-media">
              {product.badge && (
                <span
                  className={`product-badge badge-${product.badge.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {product.badge}
                </span>
              )}
              <img
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                className="quickview-img"
              />
            </div>

            {/* RIGHT: Full Details & Actions */}
            <div className="quickview-details">
              <div className="quickview-meta-top">
                <span className="quickview-brand">{product.brand}</span>
                <span className="product-rating">
                  <span className="product-rating-star" aria-hidden="true">★</span>
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="product-review-count">
                    ({product.reviewCount} reviews)
                  </span>
                </span>
              </div>

              <h1 id="quickview-title" className="quickview-title">
                {product.name}
              </h1>

              <div className="quickview-price-row">
                <span className="quickview-price">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="product-original-price">
                      {formatINR(product.originalPrice)}
                    </span>
                    {discount > 0 && (
                      <span className="product-discount">Save {discount}%</span>
                    )}
                  </>
                )}
              </div>

              <p
                className={`quickview-availability ${product.inStock ? 'is-in' : 'is-out'}`}
              >
                <span className="availability-dot" aria-hidden="true" />
                <span>{product.stockLabel}</span>
              </p>

              <p className="quickview-description">{product.description}</p>

              {/* Key Specifications */}
              <div className="quickview-specs">
                <p className="quickview-specs-label">Key Specifications</p>
                <dl className="quickview-specs-grid">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="quickview-spec-item">
                      <dt>{SPEC_LABELS[key] || key}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Quantity + Add to Cart + Wishlist */}
              <div className="quickview-actions">
                <div className="qty-selector" aria-label="Quantity">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={!product.inStock || quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    disabled={!product.inStock || quantity >= 10}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <AddToCartButton
                  product={product}
                  quantity={quantity}
                  fullWidth
                />

                <WishlistButton
                  product={product}
                  className="quickview-wishlist-btn"
                  showLabel
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
