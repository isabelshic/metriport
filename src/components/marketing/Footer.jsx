import MetriportMark from '../MetriportMark'

const cols = [
  { title: 'Product', links: ['Medical API', 'Dashboard', 'FHIR Converter', 'Webhooks', 'Sandbox'] },
  { title: 'Developers', links: ['Docs', 'API reference', 'Quickstart', 'GitHub', 'Status'] },
  { title: 'Company', links: ['About', 'Customers', 'Blog', 'Careers', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms of service', 'Security', 'HIPAA', 'BAA'] },
]

export default function Footer() {
  return (
    <footer className="mk-footer">
      <div className="mk-footer-top">
        <div className="mk-footer-brand">
          <div className="mk-brand" style={{ cursor: 'default' }}>
            <MetriportMark size={26} />
            <span>Metriport</span>
          </div>
          <p className="mk-footer-tag">Open-source universal API for healthcare data. Plaid for healthcare.</p>
          <div className="mk-footer-meta">
            <span className="badge">SOC 2 TYPE II</span>
            <span className="badge">HIPAA</span>
          </div>
        </div>
        {cols.map(c => (
          <div key={c.title} className="mk-footer-col">
            <div className="eyebrow">{c.title}</div>
            <ul>
              {c.links.map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mk-footer-bottom">
        <span>© Metriport, Inc. {new Date().getFullYear()}</span>
        <span>v2.4.0 · status: ● operational</span>
      </div>
    </footer>
  )
}
