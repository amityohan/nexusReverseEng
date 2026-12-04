import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from './catalogue/ProductCard';
import '../styles/whatPeopleBuying.css';

const TABS = [
  { id: 'editors', label: "Editor's picks", cta: "See all editor's picks" },
  { id: 'trending', label: 'Trending', cta: 'See all trending' },
  { id: 'just-landed', label: 'Just Landed', cta: 'See all just landed' },
];

export default function WhatPeopleBuyingSection({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('editors');

  const items = useMemo(() => {
    const inStock = PRODUCTS.filter((p) => p.inStock);
    if (activeTab === 'trending') {
      return [...inStock]
        .sort((a, b) => b.reviewCount - a.reviewCount)
        .slice(0, 4);
    }
    if (activeTab === 'just-landed') {
      return [...inStock]
        .sort((a, b) => b.releaseOrder - a.releaseOrder)
        .slice(0, 4);
    }
    // Editor's picks
    return [...inStock]
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 4);
  }, [activeTab]);

  const currentTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section
      id="the-edit"
      className="buying-section"
      aria-labelledby="buying-heading"
    >
      <div className="buying-inner">
        {/* Top-left eyebrow */}
        <div className="buying-eyebrow">
          <span className="buying-dash" aria-hidden="true" />
          <span>THE EDIT</span>
        </div>

        {/* Header row: heading + pill switcher */}
        <div className="buying-header">
          <h2 id="buying-heading" className="buying-heading">
            What people are <em className="buying-heading-italic">actually</em> buying
          </h2>

          <div className="buying-tabs" role="tablist" aria-label="Curated collections">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`buying-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal 4-card product strip */}
        <div key={activeTab} className="buying-grid">
          {items.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              viewMode="grid"
              showNewBadge={product.badge === 'New Arrival'}
              onOpenProduct={(p) => onNavigate(`/product/${p.id}`)}
            />
          ))}
        </div>

        {/* Centered bottom pill CTA */}
        <div className="buying-footer">
          <button
            type="button"
            className="buying-cta-pill"
            onClick={() => onNavigate('/shop/all')}
          >
            <span>{currentTabMeta.cta}</span>
            <span className="buying-cta-circle" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M17 7H8.5M17 7V15.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
