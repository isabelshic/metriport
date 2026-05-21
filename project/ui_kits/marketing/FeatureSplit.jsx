// FeatureSplit.jsx — alternating text + visual rows
function FeatureSplit({ eyebrow, title, body, bullets, visual, reverse }) {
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
                <i data-lucide="check" style={{ color: 'var(--accent-bright)', width: 16, height: 16, marginRight: 8, verticalAlign: -3 }}></i>
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mk-feature-visual">{visual}</div>
    </section>
  );
}
window.FeatureSplit = FeatureSplit;
