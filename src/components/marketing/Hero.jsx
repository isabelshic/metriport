import NetworkDiagram from './NetworkDiagram'

export default function Hero() {
  return (
    <section className="mk-hero">
      <div className="mk-hero-grid" />
      <div className="mk-hero-inner">
        <div className="mk-hero-copy">
          <div className="eyebrow" style={{ color: 'var(--accent-bright)' }}>UNIVERSAL API · 300M+ PATIENTS</div>
          <h1 className="mk-hero-title">
            Comprehensive patient<br />
            medical data in <span className="mk-hero-accent">seconds</span>,<br />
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
  )
}
