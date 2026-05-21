import { Check } from 'lucide-react'

export default function FeatureSplit({ eyebrow, title, body, bullets, visual, reverse }) {
  return (
    <section className={'mk-feature' + (reverse ? ' is-reverse' : '')}>
      <div className="mk-feature-copy">
        <div className="eyebrow" style={{ color: 'var(--accent-bright)' }}>{eyebrow}</div>
        <h2 className="mk-feature-title">{title}</h2>
        <p className="mk-feature-body">{body}</p>
        {bullets && (
          <ul className="mk-feature-bullets">
            {bullets.map((b, i) => (
              <li key={i}>
                <Check size={16} strokeWidth={2} style={{ color: 'var(--accent-bright)', flexShrink: 0, marginTop: 2 }} />
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mk-feature-visual">{visual}</div>
    </section>
  )
}
