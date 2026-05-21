export default function NetworkDiagram() {
  const sources = [
    { y: 40,  label: 'COMMONWELL' },
    { y: 110, label: 'CAREQUALITY' },
    { y: 180, label: 'EHRs' },
    { y: 250, label: 'PHARMACIES' },
    { y: 320, label: 'LABS' },
  ]

  return (
    <svg viewBox="0 0 480 420" fill="none" className="mk-network">
      <defs>
        <pattern id="netgrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="480" height="420" fill="url(#netgrid)" />

      {sources.map((s, i) => (
        <g key={i}>
          <rect x="20" y={s.y} width="140" height="34" rx="2" fill="#0A0A0B" stroke="rgba(244,244,246,0.32)"/>
          <text x="34" y={s.y + 22} fontFamily="DM Mono, monospace" fontSize="10" letterSpacing="0.10em" fill="rgba(244,244,246,0.72)">{s.label}</text>
          <line x1="160" y1={s.y + 17} x2="280" y2="210" stroke="rgba(244,244,246,0.18)" strokeWidth="1" strokeDasharray="2 4">
            <animate attributeName="stroke-dashoffset" from="0" to="-6" dur="1.2s" repeatCount="indefinite" />
          </line>
        </g>
      ))}

      <rect x="280" y="180" width="120" height="64" rx="2" fill="#0A0A0B" stroke="rgba(244,244,246,0.40)" strokeWidth="1.5"/>
      <circle cx="340" cy="200" r="3.5" fill="rgba(244,244,246,0.60)">
        <animate attributeName="r" values="3.5;5;3.5" dur="1.4s" repeatCount="indefinite" />
      </circle>
      <text x="340" y="234" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="11" letterSpacing="0.10em" fill="rgba(244,244,246,0.50)">METRIPORT</text>

      <line x1="400" y1="210" x2="460" y2="210" stroke="rgba(244,244,246,0.40)" strokeWidth="1.25"/>
      <polygon points="460,210 452,206 452,214" fill="rgba(244,244,246,0.40)"/>
    </svg>
  )
}
