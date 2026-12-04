export default function ActiveFilterChips({ chips, onRemoveChip, onClearAll }) {
  if (!chips.length) return null;

  return (
    <div className="active-chips-bar" aria-label="Active filters">
      <div className="active-chips-list">
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className="filter-chip"
            onClick={() => onRemoveChip(chip)}
            aria-label={`Remove filter ${chip.label}`}
          >
            <span>{chip.label}</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M9 3L3 9M3 3L9 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ))}
      </div>

      <button type="button" className="chips-clear-btn" onClick={onClearAll}>
        Clear All
      </button>
    </div>
  );
}
