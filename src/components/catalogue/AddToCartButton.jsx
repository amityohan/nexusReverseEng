import { useEffect, useRef, useState } from 'react';
import { useStore } from '../../context/StoreContext';

export default function AddToCartButton({
  product,
  quantity = 1,
  className = '',
  fullWidth = false,
}) {
  const { addToCart } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = (e) => {
    e.stopPropagation();
    if (!product.inStock) return;
    addToCart(product, quantity);
    setJustAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <button
      type="button"
      className={`add-to-cart-btn ${justAdded ? 'is-added' : ''} ${!product.inStock ? 'is-disabled' : ''} ${fullWidth ? 'is-full' : ''} ${className}`}
      onClick={handleClick}
      disabled={!product.inStock}
    >
      {!product.inStock ? (
        <span>Out of Stock</span>
      ) : justAdded ? (
        <>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Added</span>
        </>
      ) : (
        <span>Add to Cart</span>
      )}
    </button>
  );
}
