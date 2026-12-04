import '../styles/announcement.css';

export default function AnnouncementBar({ visible, onClose }) {
  if (!visible) return null;

  return (
    <div className="announcement-bar" role="region" aria-label="Announcement">
      <div className="announcement-inner">
        <div className="announcement-content">
          <span className="announcement-dot" aria-hidden="true" />
          <p className="announcement-text">
            Welcome to NEXORA - UI Reverse Engineering Challenge. Good luck!
          </p>
        </div>

        <button
          type="button"
          className="announcement-close"
          onClick={onClose}
          aria-label="Close announcement"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M11 3L3 11M3 3L11 11"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
