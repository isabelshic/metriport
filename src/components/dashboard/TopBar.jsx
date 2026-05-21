import { Search, ChevronsUpDown, Bell, HelpCircle } from 'lucide-react'

export default function TopBar({ env, setEnv }) {
  return (
    <header className="tb dash-topbar">
      <button className="tb-org">
        <span className="dot" />
        <span>Empirical Health</span>
        <ChevronsUpDown className="chev" size={14} />
      </button>
      <div className="tb-search">
        <Search className="icn" size={14} />
        <input placeholder="Search patients, records, FHIR resources…" />
        <span className="kbd">⌘K</span>
      </div>
      <span className="tb-spacer" />
      <div className="env-toggle">
        <button className={env === 'sandbox' ? 'on' : ''} onClick={() => setEnv('sandbox')}>Sandbox</button>
        <button className={env === 'live' ? 'on' : ''} onClick={() => setEnv('live')}>Live</button>
      </div>
      <button className="tb-icon-btn" title="Notifications">
        <Bell size={16} />
      </button>
      <button className="tb-icon-btn" title="Help">
        <HelpCircle size={16} />
      </button>
      <div className="tb-avatar">CE</div>
    </header>
  )
}
