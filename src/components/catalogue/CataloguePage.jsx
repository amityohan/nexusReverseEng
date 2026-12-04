import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES } from '../../data/categories';
import { CATALOGUE_META } from '../../data/catalogueConfig';
import { formatINR, getProductsByCategory } from '../../data/products';
import CatalogueHeader from './CatalogueHeader';
import FilterSidebar from './FilterSidebar';
import MobileFilterDrawer from './MobileFilterDrawer';
import ActiveFilterChips from './ActiveFilterChips';
import SortDropdown from './SortDropdown';
import ProductGrid from './ProductGrid';
import ProductQuickView from './ProductQuickView';
import '../../styles/catalogue.css';

export default function CataloguePage({
  categoryId,
  searchQuery = '',
  onClearSearch,
  onNavigate,
}) {
  const isAll = categoryId === 'all';
  const category = isAll
    ? null
    : CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
  const meta = isAll
    ? { id: 'all', name: 'All Categories' }
    : CATALOGUE_META[category.id] || CATALOGUE_META.smartphones;

  const categoryProducts = useMemo(
    () => getProductsByCategory(isAll ? 'all' : category.id),
    [isAll, category]
  );

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState(null);
  const [maxPrice, setMaxPrice] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    setSelectedBrands([]);
    setMinPrice(null);
    setMaxPrice(null);
    setMinRating(0);
    setQuickViewProduct(null);
  }, [categoryId]);

  const availableBrands = useMemo(() => {
    const set = new Set(categoryProducts.map((p) => p.brand));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = categoryProducts.filter((p) => {
      if (q) {
        const haystack =
          `${p.brand} ${p.name} ${p.shortSpec} ${p.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (minPrice !== null && p.price < minPrice) return false;
      if (maxPrice !== null && p.price > maxPrice) return false;
      if (minRating > 0 && p.rating < minRating) return false;

      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'newest':
        sorted.sort((a, b) => b.releaseOrder - a.releaseOrder);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'popular':
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'recommended':
      default:
        sorted.sort(
          (a, b) =>
            Number(b.inStock) - Number(a.inStock) || b.popularity - a.popularity
        );
        break;
    }

    return sorted;
  }, [categoryProducts, searchQuery, selectedBrands, minPrice, maxPrice, minRating, sortBy]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (searchQuery.trim()) {
      chips.push({ id: 'search', type: 'search', label: `Search: "${searchQuery.trim()}"` });
    }
    selectedBrands.forEach((b) => {
      chips.push({ id: `brand-${b}`, type: 'brand', value: b, label: b });
    });
    if (minPrice !== null) {
      chips.push({ id: 'minPrice', type: 'minPrice', label: `Min ${formatINR(minPrice)}` });
    }
    if (maxPrice !== null) {
      chips.push({ id: 'maxPrice', type: 'maxPrice', label: `Max ${formatINR(maxPrice)}` });
    }
    if (minRating > 0) {
      chips.push({ id: 'rating', type: 'rating', label: `${minRating}★ & Above` });
    }
    return chips;
  }, [searchQuery, selectedBrands, minPrice, maxPrice, minRating]);

  const handleToggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleClearAll = () => {
    setSelectedBrands([]);
    setMinPrice(null);
    setMaxPrice(null);
    setMinRating(0);
    if (searchQuery.trim()) onClearSearch?.();
  };

  const handleRemoveChip = (chip) => {
    if (chip.type === 'search') onClearSearch?.();
    else if (chip.type === 'brand') handleToggleBrand(chip.value);
    else if (chip.type === 'minPrice') setMinPrice(null);
    else if (chip.type === 'maxPrice') setMaxPrice(null);
    else if (chip.type === 'rating') setMinRating(0);
  };

  const sidebarProps = {
    activeCategoryId: isAll ? 'all' : category.id,
    onNavigate,
    availableBrands,
    filters: {
      brands: selectedBrands,
      minPrice,
      maxPrice,
      minRating,
    },
    matchingCount: filteredProducts.length,
    onToggleBrand: handleToggleBrand,
    onSelectAllBrands: () => setSelectedBrands([]),
    onMinPriceChange: setMinPrice,
    onMaxPriceChange: setMaxPrice,
    onMinRatingChange: setMinRating,
    onApplyFilters: () => setMobileFiltersOpen(false),
    onClearAll: handleClearAll,
  };

  return (
    <div
      key={categoryId}
      className="catalogue-page"
      style={{
        '--cat-accent': category ? category.theme.primary : '#7c3aed',
        '--cat-glow': category ? category.theme.glow : 'rgba(124, 58, 237, 0.35)',
        '--cat-soft': category ? category.theme.soft : 'rgba(124, 58, 237, 0.14)',
      }}
    >
      <CatalogueHeader
        category={category}
        meta={meta}
        totalCount={categoryProducts.length}
        onNavigate={onNavigate}
      />

      <div className="catalogue-body">
        <div className="catalogue-layout">
          <div className="catalogue-sidebar-col">
            <FilterSidebar {...sidebarProps} />
          </div>

          <div className="catalogue-main-col">
            <SortDropdown
              matchingCount={filteredProducts.length}
              totalCount={categoryProducts.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              activeFilterCount={activeChips.length}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            />

            <ActiveFilterChips
              chips={activeChips}
              onRemoveChip={handleRemoveChip}
              onClearAll={handleClearAll}
            />

            <ProductGrid
              products={filteredProducts}
              viewMode={viewMode}
              onQuickView={setQuickViewProduct}
              onOpenProduct={(p) => onNavigate(`/product/${p.id}`)}
              onClearFilters={handleClearAll}
            />
          </div>
        </div>
      </div>

      <MobileFilterDrawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        sidebarProps={sidebarProps}
      />

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
