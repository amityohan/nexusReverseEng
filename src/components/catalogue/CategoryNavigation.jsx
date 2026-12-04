import { CATEGORIES } from '../../data/categories';

export default function CategoryNavigation({ activeCategoryId, onNavigate }) {
  return (
    <nav className="cat-nav-bar" aria-label="Catalogue categories">
      <div className="cat-nav-inner">
        <div className="cat-nav-scroll">
          {CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            const path = `/shop/${cat.id}`;
            return (
              <a
                key={cat.id}
                href={path}
                className={`cat-nav-pill ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(path);
                }}
              >
                <span className="cat-nav-num">{cat.number}</span>
                <span className="cat-nav-name">{cat.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
