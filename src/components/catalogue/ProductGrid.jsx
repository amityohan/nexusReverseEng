import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  viewMode,
  onQuickView,
  onOpenProduct,
  onClearFilters,
}) {
  if (products.length === 0) {
    return (
      <div className="cat-empty-state" role="status">
        <div className="cat-empty-icon" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
            <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M8.5 11H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
        <h3 className="cat-empty-title">No products found</h3>
        <p className="cat-empty-desc">
          No devices match your current filter selection. Try adjusting your price range or clearing filters.
        </p>
        <button
          type="button"
          className="cat-empty-reset-btn"
          onClick={onClearFilters}
        >
          Clear Filters
        </button>
      </div>
    );
  }

  return (
    <div className={`product-grid ${viewMode === 'list' ? 'is-list-view' : ''}`}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          index={index}
          viewMode={viewMode}
          onQuickView={onQuickView}
          onOpenProduct={onOpenProduct}
        />
      ))}
    </div>
  );
}
