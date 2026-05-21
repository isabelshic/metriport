// Nav.jsx — top navigation bar
function Nav() {
  const [active, setActive] = React.useState('Medical API');
  const links = ['Medical API', 'Dashboard', 'Docs', 'Pricing', 'About'];
  return (
    <nav className="mk-nav">
      <a className="mk-brand" href="#">
        <svg viewBox="0 0 40 40" fill="none" width="26" height="26">
          <path d="M8 30 L8 11 L14 11 L20 22 L26 11 L32 11 L32 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter" fill="none"/>
          <circle cx="20" cy="22" r="2.25" fill="#8B5CF6"/>
        </svg>
        <span>Metriport</span>
      </a>
      <div className="mk-nav-links">
        {links.map(l => (
          <a
            key={l}
            href="#"
            className={'mk-nav-link' + (active === l ? ' is-active' : '')}
            onClick={(e) => { e.preventDefault(); setActive(l); }}
          >{l}</a>
        ))}
      </div>
      <div className="mk-nav-actions">
        <a className="mk-nav-link" href="#">Sign in</a>
        <button className="btn btn-secondary btn-sm">View on GitHub <i data-lucide="github"></i></button>
        <button className="btn btn-primary btn-sm">Book demo</button>
      </div>
    </nav>
  );
}
window.Nav = Nav;
