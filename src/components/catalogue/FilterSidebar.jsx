import { useState } from 'react';
import { CATEGORIES } from '../../data/categories';

const SIDEBAR_CATEGORIES = [
  { id: 'all', name: 'All Categories' },
  { id: 'accessories', name: 'Accessories' },
  { id: 'headphones', name: 'Headphones' },
  { id: 'laptops', name: 'Laptops' },
  { id: 'smartphones', name: 'Smartphones' },
  { id: 'smartwatches', name: 'Smartwatches' },
  { id: 'tablets', name: 'Tablets' },
];

export default function FilterSidebar({
  activeCategoryId,
  onNavigate,
  availableBrands,
  filters,
  onToggleBrand,
  onSelectAllBrands,
  onMinPriceChange,
  onMaxPriceChange,
  onMinRatingChange,
  onApplyFilters,
  onClearAll,
}) {
  const [minInput, setMinInput] = useState(filters.minPrice || '');
  const [maxInput, setMaxInput] = useState(filters.maxPrice || '');

  const ratingOptions = [
    { value: 4, label: '4 Stars & Above' },
    { value: 3, label: '3 Stars & Above' },
    { value: 2, label: '2 Stars & Above' },
  ];

  const handleReset = () => {
    setMinInput('');
    setMaxInput('');
    onClearAll();
  };

  const handleApply = (e) => {
    e.preventDefault();
    onMinPriceChange(minInput === '' ? null : Number(minInput));
    onMaxPriceChange(maxInput === '' ? null : Number(maxInput));
    onApplyFilters?.();
  };

  const allBrandsSelected = filters.brands.length === 0;

  return (
    <aside className="filter-sidebar" aria-label="Product filters">
      {/* Header: Funnel icon + Filters | Reset */}
      <div className="filter-sidebar-header">
        <div className="filter-title-wrap">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M3.5 5H20.5L14 12.6V19L10 20.5V12.6L3.5 5Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </svg>
          <h2 className="filter-sidebar-title">Filters</h2>
        </div>

        <button
          type="button"
          className="filter-reset-btn"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>

      {/* CATEGORY */}
      <div className="filter-block">
        <p className="filter-block-label">CATEGORY</p>
        <ul className="filter-radio-list">
          {SIDEBAR_CATEGORIES.map((cat) => {
            const active = activeCategoryId === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  className={`filter-radio-row ${active ? 'is-active' : ''}`}
                  onClick={() => onNavigate(`/shop/${cat.id}`)}
                  aria-current={active ? 'page' : undefined}
                >
                  <span className="filter-radio-dot" aria-hidden="true" />
                  <span>{cat.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* BRAND (scrollable list) */}
      <div className="filter-block">
        <p className="filter-block-label">BRAND</p>
        <ul className="filter-radio-list filter-brand-scroll">
          <li>
            <button
              type="button"
              className={`filter-radio-row ${allBrandsSelected ? 'is-active' : ''}`}
              onClick={onSelectAllBrands}
            >
              <span className="filter-radio-dot" aria-hidden="true" />
              <span>All Brands</span>
            </button>
          </li>
          {availableBrands.map((brand) => {
            const active = filters.brands.includes(brand);
            return (
              <li key={brand}>
                <button
                  type="button"
                  className={`filter-radio-row ${active ? 'is-active' : ''}`}
                  onClick={() => onToggleBrand(brand)}
                  aria-pressed={active}
                >
                  <span className="filter-radio-dot" aria-hidden="true" />
                  <span>{brand}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* PRICE RANGE (₹) & CUSTOMER RATING + Apply Filters */}
      <form className="filter-block filter-form-block" onSubmit={handleApply}>
        <p className="filter-block-label">PRICE RANGE (₹)</p>
        <div className="price-inputs-row">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Min"
            value={minInput}
            onChange={(e) => {
              setMinInput(e.target.value);
              onMinPriceChange(e.target.value === '' ? null : Number(e.target.value));
            }}
            className="price-input-field"
            aria-label="Minimum price in rupees"
          />
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="Max"
            value={maxInput}
            onChange={(e) => {
              setMaxInput(e.target.value);
              onMaxPriceChange(e.target.value === '' ? null : Number(e.target.value));
            }}
            className="price-input-field"
            aria-label="Maximum price in rupees"
          />
        </div>

        <p className="filter-block-label filter-rating-heading">CUSTOMER RATING</p>
        <div className="rating-text-list">
          {ratingOptions.map((opt) => {
            const active = filters.minRating === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`rating-text-btn ${active ? 'is-active' : ''}`}
                onClick={() => onMinRatingChange(active ? 0 : opt.value)}
                aria-pressed={active}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button type="submit" className="apply-filters-btn">
          Apply Filters
        </button>
      </form>
    </aside>
  );
}
