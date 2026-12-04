import '../styles/marquee.css';

const PROMO_PHRASES = [
  'Sealed Manufacturer Warranty',
  'Free Express Delivery Over $5,000',
  'No-Cost EMI on Cards',
  'Ships in 24 Hrs',
  'Genuine Serial Number',
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {[0, 1].map((repeatIdx) =>
        PROMO_PHRASES.map((phrase, idx) => (
          <span key={`${repeatIdx}-${idx}`} className="marquee-item">
            <span className="marquee-phrase">{phrase}</span>
            <span className="marquee-star" aria-hidden="true">
              ✦
            </span>
          </span>
        ))
      )}
    </div>
  );
}

export default function PromoMarquee() {
  return (
    <section
      className="promo-marquee-section"
      aria-label="Nexora service highlights"
    >
      {/* Row 1: Dark black text, right to left */}
      <div className="marquee-row marquee-row-dark">
        <div className="marquee-track marquee-track-rtl">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>

      {/* Row 2: Light grey text, left to right */}
      <div className="marquee-row marquee-row-light">
        <div className="marquee-track marquee-track-ltr">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </section>
  );
}
