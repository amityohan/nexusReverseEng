import { useEffect, useRef } from 'react';
import { formatINR } from '../../data/products';
import { useStore } from '../../context/StoreContext';

export default function WishlistDrawer({ onNavigate }) {
  const {
    wishlistProducts,
    wishlistCount,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
  } = useStore();

  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (wishlistOpen && !dialog.open) {
      dialog.showModal();
    } else if (!wishlistOpen && dialog.open) {
      dialog.close();
    }
  }, [wishlistOpen]);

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
      aria-labelledby="wishlist-drawer-title"
      onClose={() => setWishlistOpen(false)}
      {...{ closedby: 'any' }}
    >
      <div className="drawer-shell">
        <div className="drawer-top">
          <div>
            <h1 id="wishlist-drawer-title" className="drawer-heading">
              Saved Wishlist ({wishlistCount})
            </h1>
            <p className="drawer-sub">Persisted across all Nexora departments</p>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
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
          {wishlistProducts.length === 0 ? (
            <div className="drawer-empty">
              <div className="drawer-empty-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 20.5C12 20.5 4 15.2 4 9.25C4 6.65 6.05 4.75 8.45 4.75C10.05 4.75 11.4 5.65 12 6.9C12.6 5.65 13.95 4.75 15.55 4.75C17.95 4.75 20 6.65 20 9.25C20 15.2 12 20.5 12 20.5Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="drawer-empty-title">No saved items yet</p>
              <p className="drawer-empty-desc">
                Tap the heart icon on any device to bookmark it for later comparison.
              </p>
              <button
                type="button"
                className="drawer-primary-btn"
                onClick={() => {
                  setWishlistOpen(false);
                  onNavigate('/shop/smartphones');
                }}
              >
                Browse Devices
              </button>
            </div>
          ) : (
            <ul className="drawer-item-list">
              {wishlistProducts.map((product) => (
                <li key={product.id} className="drawer-item">
                  <div className="drawer-item-thumb">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="drawer-item-info">
                    <span className="drawer-item-brand">{product.brand}</span>
                    <p className="drawer-item-name">{product.name}</p>
                    <p className="drawer-item-unit">
                      {formatINR(product.price)}
                    </p>
                    <div className="drawer-item-controls">
                      <button
                        type="button"
                        className="drawer-inline-cart-btn"
                        disabled={!product.inStock}
                        onClick={() => addToCart(product, 1)}
                      >
                        {product.inStock ? 'Add to Bag' : 'Out of Stock'}
                      </button>
                      <button
                        type="button"
                        className="drawer-remove-btn"
                        onClick={() => toggleWishlist(product)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
