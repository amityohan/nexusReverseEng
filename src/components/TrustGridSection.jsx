import '../styles/trustGrid.css';

const TRUST_PILLARS = [
  {
    id: 'sealed',
    title: 'Sealed & genuine',
    description:
      'Brand-sourced stock with serials you can verify with the manufacturer.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L4.5 6.2V11.6C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.6V6.2L12 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.8 12.2L11 14.4L15.4 10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'express',
    title: 'Express by default',
    description:
      'Free next-day delivery in metros on orders above ₹5,000.',
    icon: (
      <svg width="28" height="26" viewBox="0 0 28 24" fill="none" aria-hidden="true">
        <path
          d="M2.5 7.5H7.5M1.5 11H6.5M3.5 14.5H7.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M8.5 6.5H19V16.5H8.5V6.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M19 9.5H23.2L25.5 12.5V16.5H19V9.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="17.5" r="2" fill="#f5f3ef" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="22" cy="17.5" r="2" fill="#f5f3ef" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    id: 'replacement',
    title: '7-day replacement',
    description:
      'Dead on arrival or damaged in transit? We replace it, no questions asked.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4.5A7.5 7.5 0 1 1 5.4 15.5"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M5 10.5V15.5H10"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'humans',
    title: 'Humans on call',
    description:
      'Real specialists, 24/7, who can tell you which model to skip.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="currentColor" />
        <circle cx="12" cy="9.4" r="3" fill="#e6e5e0" />
        <path
          d="M6.8 18.4C7.7 15.6 9.6 14.3 12 14.3C14.4 14.3 16.3 15.6 17.2 18.4"
          fill="#e6e5e0"
        />
      </svg>
    ),
  },
];

export default function TrustGridSection() {
  return (
    <section
      id="guarantees"
      className="trust-grid-section"
      aria-label="Nexora service guarantees"
    >
      <div className="trust-grid-outer">
        <div className="trust-grid">
          {TRUST_PILLARS.map((item) => (
            <div key={item.id} className="trust-cell">
              <div className="trust-icon">{item.icon}</div>
              <div className="trust-copy">
                <h3 className="trust-title">{item.title}</h3>
                <p className="trust-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
