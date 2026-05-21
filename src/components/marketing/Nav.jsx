import { useState } from 'react'
import { Github } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import MetriportMark from '../MetriportMark'

export default function Nav() {
  const [active, setActive] = useState('Medical API')
  const navigate = useNavigate()
  const links = ['Medical API', 'Dashboard', 'Docs', 'Pricing', 'About']

  return (
    <nav className="mk-nav">
      <button className="mk-brand" onClick={() => navigate('/')}>
        <MetriportMark size={26} />
        <span>Metriport</span>
      </button>
      <div className="mk-nav-links">
        {links.map(l => (
          <button
            key={l}
            className={'mk-nav-link' + (active === l ? ' is-active' : '')}
            onClick={() => setActive(l)}
          >{l}</button>
        ))}
      </div>
      <div className="mk-nav-actions">
        <button className="mk-nav-link">Sign in</button>
        <button className="btn btn-secondary btn-sm">
          View on GitHub <Github size={14} strokeWidth={1.5} />
        </button>
        <button className="btn btn-primary btn-sm">Book demo</button>
      </div>
    </nav>
  )
}
