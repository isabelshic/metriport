// Footer.jsx
function Footer() {
  const cols = [
    { title: 'Product', links: ['Medical API', 'Dashboard', 'FHIR Converter', 'Webhooks', 'Sandbox'] },
    { title: 'Developers', links: ['Docs', 'API reference', 'Quickstart', 'GitHub', 'Status'] },
    { title: 'Company', links: ['About', 'Customers', 'Blog', 'Careers', 'Contact'] },
    { title: 'Legal', links: ['Privacy', 'Terms of service', 'Security', 'HIPAA', 'BAA'] },
  ];
  return (
    <footer className="mk-footer">
      <div className="mk-footer-top">
        <div className="mk-footer-brand">
          <a className="mk-brand" href="#" style={{ color: 'var(--fg-1)' }}>
            <svg viewBox="0 0 40 40" fill="none" width="26" height="26">
              <path d="M8 30 L8 11 L14 11 L20 22 L26 11 L32 11 L32 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter" fill="none"/>
              <circle cx="20" cy="22" r="2.25" fill="#8B5CF6"/>
            </svg>
            <span>Metriport</span>
          </a>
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
        <span className="mk-footer-mono">v2.4.0 · status: ● operational</span>
      </div>
    </footer>
  );
}
window.Footer = Footer;
