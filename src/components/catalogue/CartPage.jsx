import { useState } from 'react';
import { formatINR } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import '../../styles/cartPage.css';

export default function CartPage({ onNavigate }) {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError('Please enter a promo code.');
      return;
    }
    if (code === 'NEXORA') {
      if (cartSubtotal < 5000) {
        setPromoError('Minimum order of ₹5,000 required for NEXORA.');
        setAppliedPromo(null);
        return;
      }
      setAppliedPromo({ code: 'NEXORA', rate: 0.1 });
      setPromoError('');
      return;
    }
    setPromoError('Invalid promo code. Try NEXORA for 10% off.');
    setAppliedPromo(null);
  };

  const discountAmount =
    appliedPromo && cartSubtotal >= 5000
      ? Math.round(cartSubtotal * appliedPromo.rate)
      : 0;
  const deliveryFee = cartSubtotal === 0 || cartSubtotal >= 5000 ? 0 : 499;
  const totalAmount = Math.max(0, cartSubtotal - discountAmount + deliveryFee);

  return (
    <section className="cart-page" aria-labelledby="cart-page-heading">
      <div className="cart-page-inner">
        <h1 id="cart-page-heading" className="cart-page-heading">
          Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
        </h1>

        {cartItems.length === 0 ? (
          <div className="cart-empty-card">
            <div className="cart-empty-icon" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6.5 8H17.5L18.5 20H5.5L6.5 8Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 8V6.5C9 4.84315 10.3431 3.5 12 3.5C13.6569 3.5 15 4.84315 15 6.5V8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h2 className="cart-empty-title">Your shopping cart is empty</h2>
            <p className="cart-empty-desc">
              Explore our six curated categories and add devices to your cart.
            </p>
            <button
              type="button"
              className="cart-primary-btn"
              onClick={() => onNavigate('/shop/all')}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            {/* LEFT COLUMN — ITEM DETAILS CARDS */}
            <div className="cart-items-col">
              {cartItems.map((item) => (
                <article key={item.productId} className="cart-item-card">
                  <div className="cart-item-thumb">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <div>
                        <span className="cart-item-brand">{item.brand}</span>
                        <h2 className="cart-item-name">{item.name}</h2>
                      </div>
                      <span className="cart-item-line-total">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>

                    <p className="cart-item-unit">
                      {formatINR(item.price)} per unit
                    </p>

                    <div className="cart-item-actions">
                      <div className="qty-selector" aria-label="Item quantity">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-link"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* RIGHT COLUMN — ORDER SUMMARY WITH PROMO CODE SECTION */}
            <aside className="cart-summary-card" aria-label="Order summary">
              <h2 className="cart-summary-title">Order Summary</h2>

              {/* Promo Code Section */}
              <form className="cart-promo-form" onSubmit={handleApplyPromo}>
                <label htmlFor="cart-promo-input" className="cart-promo-label">
                  Promo Code
                </label>
                <div className="cart-promo-row">
                  <input
                    id="cart-promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder="Enter code (e.g. NEXORA)"
                    className="cart-promo-input"
                  />
                  <button type="submit" className="cart-promo-btn">
                    Apply
                  </button>
                </div>

                {promoError && (
                  <p className="cart-promo-msg is-error" role="alert">
                    {promoError}
                  </p>
                )}

                {appliedPromo && discountAmount > 0 && (
                  <div className="cart-promo-applied">
                    <span>Code {appliedPromo.code} applied (10% off)</span>
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedPromo(null);
                        setPromoInput('');
                      }}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="cart-summary-row is-discount">
                    <span>Promo Discount (10%)</span>
                    <span>−{formatINR(discountAmount)}</span>
                  </div>
                )}

                <div className="cart-summary-row">
                  <span>Express Delivery</span>
                  <span>{deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</span>
                </div>
              </div>

              <div className="cart-summary-total">
                <span>Total</span>
                <strong>{formatINR(totalAmount)}</strong>
              </div>

              <p className="cart-summary-note">
                Demonstration cart — no payment gateway connected.
              </p>

              <div className="cart-summary-actions">
                <button
                  type="button"
                  className="cart-primary-btn"
                  onClick={() => onNavigate('/shop/all')}
                >
                  Continue Shopping
                </button>
                <button
                  type="button"
                  className="cart-secondary-btn"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
