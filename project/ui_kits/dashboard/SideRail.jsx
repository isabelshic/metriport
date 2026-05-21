// SideRail.jsx — left navigation
function SideRail({ view, setView }) {
  const Item = ({ id, icon, label, count }) => (
    <a
      className={'rail-link' + (view === id ? ' is-active' : '')}
      onClick={(e) => { e.preventDefault(); setView(id); }}
      href="#"
    >
      <i data-lucide={icon}></i>
      <span>{label}</span>
      {count && <span className="count">{count}</span>}
    </a>
  );
  return (
    <aside className="rail dash-rail">
      <div className="rail-brand">
        <svg viewBox="0 0 40 40" fill="none" width="22" height="22">
          <path d="M8 30 L8 11 L14 11 L20 22 L26 11 L32 11 L32 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter" fill="none"/>
          <circle cx="20" cy="22" r="2.25" fill="#8B5CF6"/>
        </svg>
        Metriport
      </div>

      <div className="rail-section">Clinical</div>
      <Item id="patients"  icon="users"      label="Patients"   count="12,408" />
      <Item id="records"   icon="file-text"  label="Records"    count="2.1M" />
      <Item id="facilities" icon="hospital"  label="Facilities" count="14" />
      <Item id="notifications" icon="bell-ring" label="Notifications" count="3" />

      <div className="rail-section">Developers</div>
      <Item id="developers" icon="key"      label="API keys" />
      <Item id="webhooks"   icon="webhook"  label="Webhooks" />
      <Item id="sandbox"    icon="terminal" label="Sandbox" />
      <Item id="docs"       icon="book-open" label="Docs" />

      <div className="rail-footer">
        <Item id="settings" icon="settings" label="Settings" />
      </div>
    </aside>
  );
}
window.SideRail = SideRail;
