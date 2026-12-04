import '../styles/partners.css';

const PARTNERS = [
  'SONY',
  'ONEPLUS',
  'BOSE',
  'SAMSUNG',
  'APPLE',
  'DELL',
  'ASUS',
  'NVIDIA',
  'LENOVO',
  'SENNHEISER',
];

function PartnerGroup({ hidden = false }) {
  return (
    <div className="partners-group" aria-hidden={hidden || undefined}>
      {PARTNERS.map((brand) => (
        <span key={brand} className="partner-wordmark">
          {brand}
        </span>
      ))}
    </div>
  );
}

export default function AuthorizedPartners() {
  return (
    <section
      id="authorized-partners"
      className="partners-section"
      aria-label="Authorized partners"
    >
      <div className="partners-inner">
        <div className="partners-eyebrow">
          <span className="partners-eyebrow-line" aria-hidden="true" />
          <span>AUTHORIZED PARTNERS</span>
        </div>
      </div>

      <div className="partners-marquee-viewport">
        <div className="partners-track">
          <PartnerGroup />
          <PartnerGroup hidden />
        </div>
      </div>
    </section>
  );
}
