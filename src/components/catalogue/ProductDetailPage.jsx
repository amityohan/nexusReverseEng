import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES } from '../../data/categories';
import {
  PRODUCTS,
  formatINR,
  getDiscountPercent,
  getProductsByCategory,
} from '../../data/products';
import AddToCartButton from './AddToCartButton';
import WishlistButton from './WishlistButton';
import ProductCard from './ProductCard';
import '../../styles/productDetail.css';

const SPEC_LABELS = {
  ram: 'RAM',
  storage: 'Storage',
  displaySize: 'Display Size',
  camera: 'Camera System',
  os: 'Operating System',
  has5G: 'Network',
  processor: 'Processor',
  graphics: 'Graphics',
  screenSize: 'Screen Size',
  type: 'Form Factor',
  connectivity: 'Connectivity',
  noiseCancellation: 'Noise Cancellation',
  batteryLife: 'Battery Life',
  wireMode: 'Connection Mode',
  displayType: 'Display Type',
  healthFeatures: 'Health & Fitness',
  compatibility: 'Compatibility',
  accessoryType: 'Accessory Type',
};

export default function ProductDetailPage({ productId, onNavigate }) {
  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0],
    [productId]
  );

  const category = useMemo(
    () => CATEGORIES.find((c) => c.id === product.category) || CATEGORIES[0],
    [product.category]
  );

  const relatedProducts = useMemo(
    () =>
      getProductsByCategory(product.category)
        .filter((p) => p.id !== product.id)
        .slice(0, 3),
    [product.category, product.id]
  );

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product.id]);

  const discount = getDiscountPercent(product);

  return (
    <section
      className="pdp-page"
      style={{ '--pdp-accent': category.theme.primary }}
      aria-labelledby="pdp-title"
    >
      <div className="pdp-inner">
        {/* Breadcrumb */}
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            Home
          </a>
          <span>/</span>
          <a
            href={`/shop/${category.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/shop/${category.id}`);
            }}
          >
            {category.name}
          </a>
          <span>/</span>
          <span aria-current="page" className="pdp-crumb-current">
            {product.name}
          </span>
        </nav>

        {/* Main 2-column showcase */}
        <div className="pdp-main-grid">
          {/* LEFT: Large Product Stage */}
          <div className="pdp-media-col">
            <div className="pdp-media-stage">
              <div className="pdp-media-top">
                {product.badge ? (
                  <span className="pdp-badge">{product.badge}</span>
                ) : (
                  <span />
                )}
                <span className="pdp-cat-tag">
                  {category.number}/06 · {category.name}
                </span>
              </div>

              <div className="pdp-img-wrap">
                <img
                  src={product.image}
                  alt={`${product.brand} ${product.name}`}
                  className="pdp-main-img"
                />
              </div>
            </div>

            <div className="pdp-trust-strip">
              <div className="pdp-trust-item">
                <strong>Sealed Warranty</strong>
                <span>Verified serial number</span>
              </div>
              <div className="pdp-trust-item">
                <strong>24h Dispatch</strong>
                <span>Free over ₹5,000</span>
              </div>
              <div className="pdp-trust-item">
                <strong>7-Day Replacement</strong>
                <span>Zero-hassle guarantee</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Details, Pricing, Actions, Specs */}
          <div className="pdp-info-col">
            <div className="pdp-brand-row">
              <span className="pdp-brand">{product.brand}</span>
              <span className="pdp-rating">
                <span className="pdp-star" aria-hidden="true">★</span>
                <strong>{product.rating.toFixed(1)}</strong>
                <span>({product.reviewCount} reviews)</span>
              </span>
            </div>

            <h1 id="pdp-title" className="pdp-title">
              {product.name}
            </h1>
            <p className="pdp-short-spec">{product.shortSpec}</p>

            {/* Price Block */}
            <div className="pdp-price-block">
              <span className="pdp-price">{formatINR(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="pdp-original-price">
                    {formatINR(product.originalPrice)}
                  </span>
                  {discount > 0 && (
                    <span className="pdp-discount-pill">Save {discount}%</span>
                  )}
                </>
              )}
            </div>

            {/* Availability */}
            <p className={`pdp-stock ${product.inStock ? 'is-in' : 'is-out'}`}>
              <span className="pdp-stock-dot" aria-hidden="true" />
              <span>{product.stockLabel}</span>
            </p>

            {/* Editorial description */}
            <p className="pdp-description">{product.description}</p>

            {/* Feature Pills */}
            {product.features && product.features.length > 0 && (
              <div className="pdp-feature-pills">
                {product.features.map((feat) => (
                  <span key={feat} className="pdp-feature-pill">
                    {feat}
                  </span>
                ))}
              </div>
            )}

            {/* Quantity + Add to Bag + Wishlist */}
            <div className="pdp-actions">
              <div className="qty-selector pdp-qty" aria-label="Quantity">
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
                className="pdp-add-btn"
                fullWidth
              />

              <WishlistButton
                product={product}
                className="pdp-wishlist-btn"
                showLabel
              />
            </div>

            {/* Full Technical Specifications */}
            <div className="pdp-specs-box">
              <h2 className="pdp-specs-heading">Technical Specifications</h2>
              <dl className="pdp-specs-grid">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="pdp-spec-cell">
                    <dt>{SPEC_LABELS[key] || key}</dt>
                    <dd>{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pdp-related">
            <div className="pdp-related-header">
              <h2>More in {category.name}</h2>
              <button
                type="button"
                className="pdp-related-link"
                onClick={() => onNavigate(`/shop/${category.id}`)}
              >
                View all {category.name} →
              </button>
            </div>

            <div className="pdp-related-grid">
              {relatedProducts.map((item, idx) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  index={idx}
                  viewMode="grid"
                  onOpenProduct={(p) => onNavigate(`/product/${p.id}`)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
