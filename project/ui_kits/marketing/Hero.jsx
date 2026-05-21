// Hero.jsx — headline + subhead + CTA + schematic network art
function Hero() {
  return (
    <section className="mk-hero">
      <div className="mk-hero-grid" />
      <div className="mk-hero-inner">
        <div className="mk-hero-copy">
          <div className="eyebrow" style={{ color: 'var(--accent-bright)' }}>UNIVERSAL API · 300M+ PATIENTS</div>
          <h1 className="mk-hero-title">
            Comprehensive patient<br/>
            medical data in <span className="mk-hero-accent">seconds</span>,<br/>
            not weeks.
          </h1>
          <p className="mk-hero-sub">
            Open-source, FHIR-native API delivering complete clinical histories from the largest Health Information Exchanges in the country — through a single integration.
          </p>
          <div className="mk-hero-ctas">
            <button className="btn btn-primary btn-lg">Book demo</button>
            <button className="btn btn-secondary btn-lg">View docs →</button>
          </div>
          <div className="mk-hero-meta">
            <span className="badge">SOC 2 TYPE II</span>
            <span className="badge">HIPAA</span>
            <span className="badge badge-accent">FHIR R4</span>
            <span className="badge">OPEN SOURCE</span>
          </div>
        </div>
        <div className="mk-hero-art">
          <NetworkDiagram />
        </div>
      </div>
    </section>
  );
}

function NetworkDiagram() {
  return (
    <svg viewBox="0 0 480 420" fill="none" className="mk-network">
      <defs>
        <pattern id="netgrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="480" height="420" fill="url(#netgrid)" />

      {/* source nodes */}
      {[
        { y: 40,  label: 'COMMONWELL' },
        { y: 110, label: 'CAREQUALITY' },
        { y: 180, label: 'EHRs' },
        { y: 250, label: 'PHARMACIES' },
        { y: 320, label: 'LABS' },
      ].map((s, i) => (
        <g key={i}>
          <rect x="20" y={s.y} width="140" height="34" rx="2" fill="#0A0A0B" stroke="rgba(244,244,246,0.32)"/>
          <text x="34" y={s.y + 22} fontFamily="DM Mono, monospace" fontSize="10" letterSpacing="0.10em" fill="rgba(244,244,246,0.72)">{s.label}</text>
          <line x1="160" y1={s.y + 17} x2="280" y2="210" stroke="rgba(139,92,246,0.45)" strokeWidth="1" strokeDasharray="2 4">
            <animate attributeName="stroke-dashoffset" from="0" to="-6" dur="1.2s" repeatCount="indefinite" />
          </line>
        </g>
      ))}

      {/* central node */}
      <rect x="280" y="180" width="120" height="64" rx="2" fill="#0A0A0B" stroke="#8B5CF6" strokeWidth="1.5"/>
      <circle cx="340" cy="200" r="3.5" fill="#8B5CF6">
        <animate attributeName="r" values="3.5;5;3.5" dur="1.4s" repeatCount="indefinite" />
      </circle>
      <text x="340" y="234" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="11" letterSpacing="0.10em" fill="#A78BFA">METRIPORT</text>

      {/* output */}
      <line x1="400" y1="210" x2="460" y2="210" stroke="#8B5CF6" strokeWidth="1.25"/>
      <polygon points="460,210 452,206 452,214" fill="#8B5CF6"/>
    </svg>
  );
}
Hero.NetworkDiagram = NetworkDiagram;
window.Hero = Hero;
window.NetworkDiagram = NetworkDiagram;
