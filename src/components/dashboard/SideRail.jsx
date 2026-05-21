import { Users, FileText, Hospital, BellRing, Key, Webhook, Terminal, BookOpen, Settings } from 'lucide-react'
import MetriportMark from '../MetriportMark'

const navItems = {
  clinical: [
    { id: 'patients',      icon: Users,     label: 'Patients',      count: '12,408' },
    { id: 'records',       icon: FileText,  label: 'Records',       count: '2.1M' },
    { id: 'facilities',    icon: Hospital,  label: 'Facilities',    count: '14' },
    { id: 'notifications', icon: BellRing,  label: 'Notifications', count: '3' },
  ],
  developers: [
    { id: 'developers', icon: Key,      label: 'API keys' },
    { id: 'webhooks',   icon: Webhook,  label: 'Webhooks' },
    { id: 'sandbox',    icon: Terminal, label: 'Sandbox' },
    { id: 'docs',       icon: BookOpen, label: 'Docs' },
  ],
}

function Item({ id, icon: Icon, label, count, view, setView }) {
  return (
    <button
      className={'rail-link' + (view === id ? ' is-active' : '')}
      onClick={() => setView(id)}
    >
      <Icon size={16} strokeWidth={1.5} />
      <span>{label}</span>
      {count && <span className="count">{count}</span>}
    </button>
  )
}

export default function SideRail({ view, setView }) {
  return (
    <aside className="rail dash-rail">
      <div className="rail-brand">
        <MetriportMark size={22} />
        Metriport
      </div>

      <div className="rail-section">Clinical</div>
      {navItems.clinical.map(item => (
        <Item key={item.id} {...item} view={view} setView={setView} />
      ))}

      <div className="rail-section">Developers</div>
      {navItems.developers.map(item => (
        <Item key={item.id} {...item} view={view} setView={setView} />
      ))}

      <div className="rail-footer">
        <Item id="settings" icon={Settings} label="Settings" view={view} setView={setView} />
      </div>
    </aside>
  )
}
