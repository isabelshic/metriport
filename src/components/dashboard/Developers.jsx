import { Copy, Trash2 } from 'lucide-react'

const keys = [
  { name: 'Production · server',  prefix: 'sk_live_a3f9c2…', created: '2025-11-03', last: '2m ago' },
  { name: 'Production · webhook', prefix: 'sk_live_b8e1d4…', created: '2025-11-03', last: '2m ago' },
  { name: 'CI / sandbox',         prefix: 'sk_test_c7f0e8…', created: '2026-01-14', last: '1h ago' },
]

const calls = [
  { t: '09:42:11', verb: 'GET',  path: '/medical/v1/patient/01HXAB7K3J/consolidated',        code: '200', dur: '312ms' },
  { t: '09:42:09', verb: 'POST', path: '/medical/v1/patient',                                code: '201', dur: '188ms' },
  { t: '09:41:54', verb: 'GET',  path: '/medical/v1/document-query/{id}',                    code: '200', dur: '94ms' },
  { t: '09:41:30', verb: 'POST', path: '/medical/v1/patient/01HXAJET0R/document-query',      code: '202', dur: '142ms' },
  { t: '09:40:18', verb: 'GET',  path: '/medical/v1/facility',                               code: '200', dur: '60ms' },
  { t: '09:39:55', verb: 'POST', path: '/medical/v1/patient/01HXAGCR8P/consolidated/query',  code: '500', dur: '4.2s' },
  { t: '09:38:02', verb: 'GET',  path: '/medical/v1/patient/01HXAD9N5L',                     code: '200', dur: '78ms' },
]

const codeColor = (c) =>
  c.startsWith('2') ? 'var(--success)'
  : c.startsWith('4') ? 'var(--warn)'
  : c.startsWith('5') ? 'var(--danger)'
  : 'var(--fg-2)'

export default function Developers() {
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 28 }}>
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.01em' }}>API keys</h2>
          <button className="btn btn-primary btn-sm">+ Generate key</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {keys.map(k => (
            <div key={k.name} className="api-key">
              <div>
                <div className="name">{k.name}</div>
                <div className="key">{k.prefix}</div>
              </div>
              <div className="meta">Created {k.created}</div>
              <div className="meta">Last used {k.last}</div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="tb-icon-btn"><Copy size={14} /></button>
                <button className="tb-icon-btn" style={{ color: 'var(--danger)' }}><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.01em' }}>API activity</h2>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="toolbar filter-pill on" style={{ padding: '0 12px', height: 30, display:'inline-flex', alignItems:'center' }}>● Live</button>
            <button className="toolbar filter-pill" style={{ padding: '0 12px', height: 30, display:'inline-flex', alignItems:'center' }}>Errors only</button>
            <button className="toolbar filter-pill" style={{ padding: '0 12px', height: 30, display:'inline-flex', alignItems:'center' }}>Last 24h</button>
          </div>
        </div>
        <div className="webhook-log dash-card">
          {calls.map((c, i) => (
            <div key={i} className="entry">
              <span className="time">{c.t}</span>
              <span className="verb">{c.verb}</span>
              <span className="path">{c.path}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: codeColor(c.code) }}>
                {c.code} · {c.dur}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
