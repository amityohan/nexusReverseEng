import { useEffect, useRef } from 'react';
import { formatINR } from '../../data/products';
import { useStore } from '../../context/StoreContext';

export default function CartDrawer({ onNavigate }) {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (cartOpen && !dialog.open) {
      dialog.showModal();
    } else if (!cartOpen && dialog.open) {
      dialog.close();
    }
  }, [cartOpen]);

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

  return (
    <dialog
      ref={dialogRef}
      className="nexora-drawer-dialog nexora-drawer-right"
      aria-labelledby="cart-drawer-title"
      onClose={() => setCartOpen(false)}
      {...{ closedby: 'any' }}
    >
      <div className="drawer-shell">
        <div className="drawer-top">
          <div>
            <h1 id="cart-drawer-title" className="drawer-heading">
              Shopping Bag ({cartCount})
            </h1>
            <p className="drawer-sub">Demo cart state synced across categories</p>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Close shopping bag"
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
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="drawer-empty">
              <div className="drawer-empty-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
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
              <p className="drawer-empty-title">Your bag is empty</p>
              <p className="drawer-empty-desc">
                Explore our six curated departments and add devices to your bag.
              </p>
              <button
                type="button"
                className="drawer-primary-btn"
                onClick={() => {
                  setCartOpen(false);
                  onNavigate('/shop/smartphones');
                }}
              >
                Explore Catalogue
              </button>
            </div>
          ) : (
            <ul className="drawer-item-list">
              {cartItems.map((item) => (
                <li key={item.productId} className="drawer-item">
                  <div className="drawer-item-thumb">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="drawer-item-info">
                    <span className="drawer-item-brand">{item.brand}</span>
                    <p className="drawer-item-name">{item.name}</p>
                    <p className="drawer-item-unit">
                      {formatINR(item.price)} each
                    </p>
                    <div className="drawer-item-controls">
                      <div className="qty-selector qty-selector-sm">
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
                        className="drawer-remove-btn"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="drawer-item-total">
                    {formatINR(item.price * item.quantity)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-subtotal-row">
              <span>Subtotal</span>
              <strong>{formatINR(cartSubtotal)}</strong>
            </div>
            <p className="drawer-note">
              Demonstration cart — checkout &amp; payment gateway not connected.
            </p>
            <div className="drawer-footer-actions">
              <button
                type="button"
                className="drawer-secondary-btn"
                onClick={clearCart}
              >
                Clear Bag
              </button>
              <button
                type="button"
                className="drawer-primary-btn"
                onClick={() => setCartOpen(false)}
              >
                Continue Exploring
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
