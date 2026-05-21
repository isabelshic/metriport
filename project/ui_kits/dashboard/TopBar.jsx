// TopBar.jsx — top bar
function TopBar({ env, setEnv }) {
  return (
    <header className="tb dash-topbar">
      <div className="tb-org">
        <span className="dot"></span>
        <span>Empirical Health</span>
        <i data-lucide="chevrons-up-down" className="chev" style={{ width: 14, height: 14 }}></i>
      </div>
      <div className="tb-search">
        <i data-lucide="search" className="icn" style={{ width: 14, height: 14 }}></i>
        <input placeholder="Search patients, records, FHIR resources…"/>
        <span className="kbd">⌘K</span>
      </div>
      <span className="tb-spacer"></span>
      <div className="env-toggle">
        <button className={env === 'sandbox' ? 'on' : ''} onClick={() => setEnv('sandbox')}>Sandbox</button>
        <button className={env === 'live' ? 'on' : ''} onClick={() => setEnv('live')}>Live</button>
      </div>
      <button className="tb-icon-btn" title="Notifications">
        <i data-lucide="bell" style={{ width: 16, height: 16 }}></i>
      </button>
      <button className="tb-icon-btn" title="Help">
        <i data-lucide="help-circle" style={{ width: 16, height: 16 }}></i>
      </button>
      <div className="tb-avatar">CE</div>
    </header>
  );
}
window.TopBar = TopBar;
