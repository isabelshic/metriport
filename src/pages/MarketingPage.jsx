import '../styles/marketing.css'
import Nav from '../components/marketing/Nav'
import Hero from '../components/marketing/Hero'
import LogosRow from '../components/marketing/LogosRow'
import StatRow from '../components/marketing/StatRow'
import FeatureSplit from '../components/marketing/FeatureSplit'
import CodeSample from '../components/marketing/CodeSample'
import Testimonial from '../components/marketing/Testimonial'
import Footer from '../components/marketing/Footer'
import NetworkDiagram from '../components/marketing/NetworkDiagram'
import { useNavigate } from 'react-router-dom'

function DashboardVisual() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-3)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Patient search</span>
      </div>
      {[
        { name: 'Adams, Jordan',  dob: '1984-03-12', badge: 'badge-success', label: '● LINKED' },
        { name: 'Bryant, Imani',  dob: '1979-11-02', badge: 'badge-warn',    label: '● PENDING' },
        { name: 'Davila, Rosa',   dob: '1955-01-19 · 1,402 records', badge: 'badge-success', label: '● LINKED' },
      ].map(p => (
        <div key={p.name} className="card" style={{ background: 'var(--bg-2)', padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--fg-1)' }}>{p.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>DOB · {p.dob}</div>
            </div>
            <span className={`badge ${p.badge}`}>{p.label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function WebhookVisual() {
  return (
    <pre style={{ background: 'transparent', padding: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.65, color: 'var(--fg-1)', margin: 0 }}>{`{
  "meta": {
    "type": "medical.document-download",
    "when": "2026-05-21T09:42:11Z"
  },
  "patients": [{
    "patientId": "01HXAB7K3J",
    "status": "completed",
    "documents": 14
  }]
}`}</pre>
  )
}

export default function MarketingPage() {
  const navigate = useNavigate()

  return (
    <>
      <Nav />
      <Hero />
      <LogosRow />
      <StatRow />

      <FeatureSplit
        eyebrow="MEDICAL API"
        title="One connection. Every record."
        body="Aggregate fragmented medical data from thousands of sources — HIEs, EHRs, ADTs, pharmacies, and labs — through a single connector. Standardized, deduplicated, and code-crosswalked to FHIR R4."
        bullets={[
          'CommonWell · Carequality · eHealth Exchange',
          'FHIR R4 + C-CDA + human-readable PDF',
          'AI-powered Medical Record Summaries',
          'Bi-directional EHR write-back',
        ]}
        visual={<NetworkDiagram />}
      />

      <FeatureSplit
        reverse
        eyebrow="PROVIDER DASHBOARD"
        title="No engineering required."
        body="Search, retrieve, and review patient records through a no-code interface designed for clinical staff. Linked accounts, real-time notifications, AI summaries — all out of the box."
        bullets={[
          'Patient search across 300M+ records',
          'AI Medical Record Summaries',
          'Real-time discharge & lab notifications',
          'PDF export + EHR integration',
        ]}
        visual={<DashboardVisual />}
      />

      <CodeSample />

      <FeatureSplit
        eyebrow="REAL-TIME NOTIFICATIONS"
        title="Know the moment something changes."
        body="Get notified when your patient is discharged from the hospital, picks up a prescription, or has a new lab result. Care teams use these signals for 30-day readmission prediction, care-gap closure, and risk adjustment."
        bullets={[
          'Webhook delivery · sub-second',
          'ADT events · pharmacy fills · lab results',
          '99.99% delivery SLA',
        ]}
        visual={<WebhookVisual />}
      />

      <Testimonial />

      <section className="mk-section" style={{ textAlign: 'center', borderBottom: '1px solid var(--border-1)' }}>
        <div className="eyebrow" style={{ color: 'var(--accent-bright)' }}>GET STARTED</div>
        <h2 className="mk-feature-title" style={{ margin: '14px auto 18px', maxWidth: 720 }}>
          Stop wrangling integrations. Start treating patients.
        </h2>
        <p className="mk-feature-body" style={{ maxWidth: 600, margin: '0 auto 32px' }}>
          Get up and running in minutes with our sandbox, then go live whenever you're ready.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-primary btn-lg">Book demo</button>
          <button className="btn btn-secondary btn-lg" onClick={() => navigate('/dashboard')}>
            View dashboard →
          </button>
        </div>
      </section>

      <Footer />
    </>
  )
}
