import { useStore } from '../../context/StoreContext';

export default function WishlistButton({ product, className = '', showLabel = false }) {
  const { isWishlisted, toggleWishlist } = useStore();
  const active = isWishlisted(product.id);

  return (
    <button
      type="button"
      className={`wishlist-btn ${active ? 'is-active' : ''} ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(product);
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      title={active ? 'Remove from wishlist' : 'Save to wishlist'}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20.5C12 20.5 4 15.2 4 9.25C4 6.65 6.05 4.75 8.45 4.75C10.05 4.75 11.4 5.65 12 6.9C12.6 5.65 13.95 4.75 15.55 4.75C17.95 4.75 20 6.65 20 9.25C20 15.2 12 20.5 12 20.5Z"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showLabel && <span>{active ? 'Saved' : 'Wishlist'}</span>}
    </button>
  );
}
