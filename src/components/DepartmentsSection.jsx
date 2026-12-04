import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/categories';
import '../styles/departments.css';

const DEPARTMENTS = [
  {
    index: 0,
    id: 'smartphones',
    number: '01',
    title: 'Smartphones',
    subtitle: 'FLAGSHIP CAMERA, TITANIUM FRAMES, ALL-DAY SILICON',
    image: CATEGORIES[0].image,
    featured: true,
  },
  {
    index: 1,
    id: 'laptops',
    number: '02',
    title: 'Laptops',
    deviceCount: '2 devices',
    image: CATEGORIES[1].image,
  },
  {
    index: 2,
    id: 'headphones',
    number: '03',
    title: 'Headphones',
    deviceCount: '5 devices',
    image: CATEGORIES[2].image,
  },
  {
    index: 3,
    id: 'smartwatches',
    number: '04',
    title: 'Smartwatches',
    deviceCount: '2 devices',
    image: CATEGORIES[3].image,
  },
  {
    index: 4,
    id: 'tablets',
    number: '05',
    title: 'Tablets',
    deviceCount: '2 devices',
    image: CATEGORIES[4].image,
  },
  {
    index: 5,
    id: 'accessories',
    number: '06',
    title: 'Accessories',
    deviceCount: '7 devices',
    image: CATEGORIES[5].image,
  },
];

function DepartmentIcon({ id }) {
  switch (id) {
    case 'smartphones':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6.5" y="2.75" width="11" height="18.5" rx="2.4" stroke="currentColor" strokeWidth="1.8" />
          <line x1="10.25" y1="18" x2="13.75" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'laptops':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="16" height="11" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M2.5 18.5H21.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'headphones':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 14V12C4.5 7.85786 7.85786 4.5 12 4.5C16.1421 4.5 19.5 7.85786 19.5 12V14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <rect x="3.5" y="13" width="3.5" height="6.2" rx="1.6" stroke="currentColor" strokeWidth="1.8" />
          <rect x="17" y="13" width="3.5" height="6.2" rx="1.6" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'smartwatches':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6.75" y="6.25" width="10.5" height="11.5" rx="2.6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9.5 6.25V3.5H14.5V6.25" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9.5 17.75V20.5H14.5V17.75" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <line x1="18.25" y1="10" x2="18.25" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'tablets':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4.5" y="3" width="15" height="18" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="17.8" r="0.9" fill="currentColor" />
        </svg>
      );
    case 'accessories':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 7.5H14.5C16.1569 7.5 17.5 8.84315 17.5 10.5C17.5 12.1569 16.1569 13.5 14.5 13.5H9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M9.5 13.5H14.5C16.1569 13.5 17.5 14.8431 17.5 16.5C17.5 18.1569 16.1569 19.5 14.5 19.5H7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function DepartmentsSection({ onSelectCategory, onNavigate }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setInView(true);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleCardClick = (dept) => {
    onSelectCategory(dept.index);
    onNavigate(`/shop/${dept.id}`);
  };

  const featured = DEPARTMENTS[0];
  const stackedRight = [DEPARTMENTS[1], DEPARTMENTS[2]];
  const bottomRow = [DEPARTMENTS[3], DEPARTMENTS[4], DEPARTMENTS[5]];

  return (
    <section
      id="departments"
      ref={sectionRef}
      className={`departments-section ${inView ? 'is-visible' : ''}`}
      aria-labelledby="departments-heading"
    >
      <div className="departments-inner">
        {/* SECTION HEADER */}
        <div className="departments-header">
          <div className="departments-title-block">
            <div className="departments-eyebrow">
              <span className="departments-dash" aria-hidden="true" />
              <span>THE DEPARTMENTS</span>
            </div>

            <h2 id="departments-heading" className="departments-heading">
              Six aisles. <em className="departments-heading-italic">Nothing filler.</em>
            </h2>
          </div>

          <p className="departments-description">
            Pick a department to see every device we stock in it, with live prices and stock.
          </p>
        </div>

        {/* ASYMMETRIC TOP ROW: 01 SMARTPHONES (LEFT ~58%) + 02 LAPTOPS & 03 HEADPHONES (RIGHT STACKED) */}
        <div className="departments-top-grid">
          <button
            type="button"
            className="dept-card dept-card-featured"
            data-cursor="view"
            style={{ '--card-stagger': '0ms' }}
            onClick={() => handleCardClick(featured)}
            aria-label={`${featured.number} ${featured.title}`}
          >
            <div className="dept-card-bg" aria-hidden="true">
              <img src={featured.image} alt="" className="dept-card-bg-img" />
              <div className="dept-card-scrim" />
            </div>

            <div className="dept-card-top">
              <span className="dept-icon-circle">
                <DepartmentIcon id={featured.id} />
              </span>
              <span className="dept-number">{featured.number}</span>
            </div>

            <div className="dept-card-bottom dept-card-bottom-featured">
              <div className="dept-featured-text">
                <p className="dept-featured-kicker">{featured.subtitle}</p>
                <h3 className="dept-title dept-title-featured">{featured.title}</h3>
              </div>

              <span className="dept-arrow-circle" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17L17 7M17 7H8.5M17 7V15.5"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </button>

          <div className="departments-right-stack">
            {stackedRight.map((dept, i) => (
              <button
                key={dept.id}
                type="button"
                className="dept-card dept-card-stacked"
                data-cursor="view"
                style={{ '--card-stagger': `${(i + 1) * 70}ms` }}
                onClick={() => handleCardClick(dept)}
                aria-label={`${dept.number} ${dept.title} — ${dept.deviceCount}`}
              >
                <div className="dept-card-bg" aria-hidden="true">
                  <img src={dept.image} alt="" className="dept-card-bg-img" />
                  <div className="dept-card-scrim" />
                </div>

                <div className="dept-card-top">
                  <span className="dept-icon-circle">
                    <DepartmentIcon id={dept.id} />
                  </span>
                  <span className="dept-number">{dept.number}</span>
                </div>

                <div className="dept-card-bottom">
                  <span className="dept-count">{dept.deviceCount}</span>
                  <h3 className="dept-title">{dept.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW: THREE EQUAL CARDS (04 SMARTWATCHES, 05 TABLETS, 06 ACCESSORIES) */}
        <div className="departments-bottom-grid">
          {bottomRow.map((dept, i) => (
            <button
              key={dept.id}
              type="button"
              className="dept-card dept-card-small"
              data-cursor="view"
              style={{ '--card-stagger': `${(i + 3) * 70}ms` }}
              onClick={() => handleCardClick(dept)}
              aria-label={`${dept.number} ${dept.title} — ${dept.deviceCount}`}
            >
              <div className="dept-card-bg" aria-hidden="true">
                <img src={dept.image} alt="" className="dept-card-bg-img" />
                <div className="dept-card-scrim" />
              </div>

              <div className="dept-card-top">
                <span className="dept-icon-circle">
                  <DepartmentIcon id={dept.id} />
                </span>
                <span className="dept-number">{dept.number}</span>
              </div>

              <div className="dept-card-bottom">
                <span className="dept-count">{dept.deviceCount}</span>
                <h3 className="dept-title">{dept.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
