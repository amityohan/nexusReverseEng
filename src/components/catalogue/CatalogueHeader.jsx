export default function CatalogueHeader({
  category,
  meta,
  totalCount,
  onNavigate,
}) {
  return (
    <header className="cat-header">
      <div className="cat-header-inner">
        <div className="cat-eyebrow-row">
          <span className="cat-eyebrow-line" aria-hidden="true" />
          <a
            href="/shop/all"
            className="cat-eyebrow-label"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/shop/all');
            }}
          >
            ALL COLLECTIONS
          </a>
        </div>

        <div className="cat-header-subbar">
          <nav className="cat-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <span className="cat-crumb-sep" aria-hidden="true">/</span>
            <a
              href="/shop/all"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shop/all');
              }}
            >
              Shop
            </a>
            <span className="cat-crumb-sep" aria-hidden="true">/</span>
            <span aria-current="page" className="cat-crumb-current">
              {meta ? meta.name : 'All Categories'}
            </span>
          </nav>

          <span className="cat-count-label">
            {category ? `${category.number}/06 · ` : ''}
            {totalCount} {totalCount === 1 ? 'device' : 'devices'}
          </span>
        </div>
      </div>
    </header>
  );
}
