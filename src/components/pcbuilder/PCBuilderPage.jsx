import { useMemo, useState } from 'react';
import { PC_PARTS, PC_SLOTS, evaluateBuild } from '../../data/pcParts';
import { formatINR } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import PCModel3D from './PCModel3D';
import '../../styles/pcBuilder.css';

const INITIAL_BUILD = {
  cpu: PC_PARTS.cpu[0],
  motherboard: PC_PARTS.motherboard[0],
  ram: null,
  gpu: null,
  cooler: null,
  storage: null,
  psu: null,
};

export default function PCBuilderPage({ onNavigate }) {
  const { addToCart } = useStore();
  const [activeSlot, setActiveSlot] = useState('motherboard');
  const [selected, setSelected] = useState(INITIAL_BUILD);
  const [openUp, setOpenUp] = useState(0.35);
  const [zoom, setZoom] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);
  const [addedBanner, setAddedBanner] = useState(false);

  const summary = useMemo(() => evaluateBuild(selected), [selected]);
  const slotOptions = PC_PARTS[activeSlot] || [];

  const handleSelectPart = (part) => {
    setSelected((prev) => ({
      ...prev,
      [part.slot]: prev[part.slot]?.id === part.id ? null : part,
    }));
    setAddedBanner(false);
  };

  const handleStartAgain = () => {
    setSelected({
      cpu: null,
      motherboard: null,
      ram: null,
      gpu: null,
      cooler: null,
      storage: null,
      psu: null,
    });
    setOpenUp(0);
    setZoom(1);
    setResetSignal((n) => n + 1);
    setAddedBanner(false);
  };

  const handleAddBuildToCart = () => {
    if (summary.partsList.length === 0 || !summary.isCompatible) return;
    addToCart(
      {
        id: `custom-pc-${Date.now()}`,
        brand: 'NEXORA CUSTOM',
        name: `Custom PC (${summary.partsList.length} parts · ${summary.totalWatts}W)`,
        price: summary.finalPrice,
        image: '/hero-cards/laptopjpg.jpg',
        category: 'laptops',
        inStock: true,
      },
      1
    );
    setAddedBanner(true);
  };

  // Check if a candidate part would conflict with the currently selected other parts
  const getCandidateWarning = (candidate) => {
    const testBuild = { ...selected, [candidate.slot]: candidate };
    const testEval = evaluateBuild(testBuild);
    return testEval.invalidSlots.has(candidate.slot) ? testEval.issues[0] : null;
  };

  return (
    <section className="pcb-page" aria-labelledby="pcb-heading">
      <div className="pcb-inner">
        {/* Header matching buildyourpc.jpeg */}
        <div className="pcb-header">
          <div className="pcb-eyebrow">
            <span className="pcb-dash" aria-hidden="true" />
            <span>CUSTOM PC</span>
          </div>
          <h1 id="pcb-heading" className="pcb-heading">
            Build your PC
          </h1>
        </div>

        {/* Red Compatibility Error Banner whenever parts conflict */}
        {!summary.isCompatible && (
          <div className="pcb-error-banner" role="alert">
            <div className="pcb-error-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
                <path d="M12 7.5V13M12 16.5V16.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span>Compatibility Error Detected</span>
            </div>
            <ul className="pcb-error-list">
              {summary.issues.map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 3-Column Simulator Layout matching buildyourpc.jpeg */}
        <div className="pcb-grid">
          {/* LEFT COLUMN — COMPONENT SLOTS */}
          <div className="pcb-slots-col" role="tablist" aria-label="PC component categories">
            {PC_SLOTS.map((slot) => {
              const chosen = selected[slot.id];
              const isActive = activeSlot === slot.id;
              const isInvalid = summary.invalidSlots.has(slot.id);

              return (
                <button
                  key={slot.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pcb-slot-btn ${isActive ? 'is-active' : ''} ${isInvalid ? 'is-invalid' : ''}`}
                  onClick={() => setActiveSlot(slot.id)}
                >
                  <span className="pcb-slot-text">
                    <span className="pcb-slot-name">{slot.label}</span>
                    <span className={`pcb-slot-chosen ${chosen ? 'has-part' : ''}`}>
                      {chosen ? chosen.name : 'Not chosen'}
                    </span>
                  </span>

                  {isInvalid ? (
                    <span className="pcb-slot-status is-error" aria-label="Incompatible">
                      !
                    </span>
                  ) : chosen ? (
                    <span className="pcb-slot-status is-ok" aria-label="Selected">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M3 8.5L6.5 12L13 4.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* MIDDLE COLUMN — 2-COLUMN PART CARDS */}
          <div className="pcb-parts-col">
            <div className="pcb-parts-grid">
              {slotOptions.map((part) => {
                const isSelected = selected[part.slot]?.id === part.id;
                const warning = getCandidateWarning(part);

                return (
                  <button
                    key={part.id}
                    type="button"
                    className={`pcb-part-card ${isSelected ? 'is-selected' : ''} ${warning ? 'is-incompatible' : ''}`}
                    onClick={() => handleSelectPart(part)}
                    aria-pressed={isSelected}
                  >
                    <div className="pcb-part-top">
                      <span className="pcb-part-brand">{part.brand}</span>
                      {warning && (
                        <span className="pcb-incompat-pill">Incompatible</span>
                      )}
                      {isSelected && !warning && (
                        <span className="pcb-selected-pill">Installed</span>
                      )}
                    </div>

                    <h3 className="pcb-part-name">{part.name}</h3>

                    <div className="pcb-spec-pills">
                      {part.specs.map((spec) => (
                        <span key={spec} className="pcb-spec-pill">
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="pcb-part-footer">
                      <span className="pcb-part-price">{formatINR(part.price)}</span>
                      <span className="pcb-part-stock">{part.stock} left</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN — LIVE 3D PC MODEL + EXPLODE SLIDER + POWER & SUMMARY */}
          <aside className="pcb-right-col" aria-label="3D PC preview and build summary">
            <PCModel3D
              selected={selected}
              openUp={openUp}
              zoom={zoom}
              isCompatible={summary.isCompatible}
              resetSignal={resetSignal}
              onZoomIn={() => setZoom((z) => Math.min(1.8, Number((z + 0.18).toFixed(2))))}
              onZoomOut={() => setZoom((z) => Math.max(0.7, Number((z - 0.18).toFixed(2))))}
              onResetView={() => {
                setZoom(1);
                setResetSignal((n) => n + 1);
              }}
            />

            {/* "Open up" Exploded-View Slider */}
            <div className="pcb-openup-row">
              <label htmlFor="pcb-openup-slider" className="pcb-openup-label">
                Open up
              </label>
              <input
                id="pcb-openup-slider"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={openUp}
                onChange={(e) => setOpenUp(Number(e.target.value))}
                className="pcb-openup-slider"
              />
            </div>

            {/* Installed Parts Chips */}
            <div className="pcb-installed-chips">
              {summary.partsList.length === 0 ? (
                <span className="pcb-empty-chip">Empty chassis — choose parts</span>
              ) : (
                PC_SLOTS.filter((s) => selected[s.id]).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`pcb-installed-chip ${summary.invalidSlots.has(s.id) ? 'is-error' : ''}`}
                    onClick={() => setActiveSlot(s.id)}
                  >
                    {s.label}
                  </button>
                ))
              )}
            </div>

            {/* Compatibility status pill */}
            {summary.partsList.length > 0 && (
              <div
                className={`pcb-compat-status ${summary.isCompatible ? 'is-ok' : 'is-error'}`}
              >
                {summary.isCompatible
                  ? '✓ All selected parts are compatible'
                  : `✕ ${summary.issues.length} compatibility ${summary.issues.length === 1 ? 'issue' : 'issues'}`}
              </div>
            )}

            {/* Power & Price Summary */}
            <div className="pcb-summary-table">
              <div className="pcb-summary-row pcb-power-row">
                <span>Power use</span>
                <strong>{summary.totalWatts}W</strong>
              </div>
              <div className="pcb-summary-row">
                <span>Parts</span>
                <span className="pcb-green-val">{formatINR(summary.partsTotal)}</span>
              </div>
              <div className="pcb-summary-row">
                <span>Build adjustment</span>
                <span className="pcb-green-val">
                  {summary.buildAdjustment > 0
                    ? `-${formatINR(summary.buildAdjustment)}`
                    : '₹0'}
                </span>
              </div>
              <div className="pcb-summary-row pcb-final-row">
                <span>Price</span>
                <strong className="pcb-purple-val">
                  {formatINR(summary.finalPrice)}
                </strong>
              </div>
            </div>

            {/* Actions: Add PC to Cart + Start again */}
            <div className="pcb-actions">
              <button
                type="button"
                className="pcb-add-cart-btn"
                disabled={summary.partsList.length === 0 || !summary.isCompatible}
                onClick={handleAddBuildToCart}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 5H6.5L8.6 15.2C8.8 16.2 9.6 16.9 10.6 16.9H17.8C18.8 16.9 19.6 16.2 19.8 15.3L21 9H7.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10.2" cy="20" r="1.4" fill="currentColor" />
                  <circle cx="17.5" cy="20" r="1.4" fill="currentColor" />
                </svg>
                <span>{addedBanner ? 'Added PC to Cart ✓' : 'Add PC to Cart'}</span>
              </button>

              {addedBanner && (
                <button
                  type="button"
                  className="pcb-view-cart-link"
                  onClick={() => onNavigate('/cart')}
                >
                  Open Shopping Cart →
                </button>
              )}

              <button
                type="button"
                className="pcb-start-again-btn"
                onClick={handleStartAgain}
              >
                Start again
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
