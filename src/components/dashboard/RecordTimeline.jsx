const events = [
  { date: '2026-05-19', dot: 'on',    title: 'Lab result · CBC',              sub: 'WBC 7.4 × 10⁹/L · Hgb 14.1 g/dL · Plt 251 × 10⁹/L', src: 'QUEST · CAREQUALITY' },
  { date: '2026-05-18', dot: 'on',    title: 'Encounter · Telehealth visit',  sub: 'Dr. R. Patel · 22 min · F/u hypertension management',  src: 'EMPIRICAL EHR' },
  { date: '2026-05-10', dot: 'on',    title: 'Prescription · Lisinopril 10mg', sub: '30-day supply · 1 refill remaining',                  src: 'CVS · COMMONWELL' },
  { date: '2026-04-28', dot: 'muted', title: 'Imaging · Chest X-ray',         sub: 'Unremarkable findings · radiologist signed',            src: 'STELLARIS N. MED' },
  { date: '2026-04-14', dot: 'muted', title: 'Diagnosis added · I10',         sub: 'Essential (primary) hypertension',                      src: 'COMMONWELL · C-CDA' },
  { date: '2026-03-22', dot: 'muted', title: 'Vitals · routine intake',       sub: 'BP 142/91 · HR 78 · BMI 28.4',                         src: 'EMPIRICAL EHR' },
]

export default function RecordTimeline() {
  return (
    <div className="tl">
      {events.map((e, i) => (
        <div key={i} className="tl-row">
          <div className="tl-date">{e.date}</div>
          <div className={'tl-dot' + (e.dot === 'muted' ? ' muted' : '')} />
          <div className="tl-body">
            <div className="tl-title">{e.title}</div>
            <div className="tl-sub">{e.sub}</div>
            <div className="tl-src">{e.src}</div>
          </div>
          <button className="btn btn-ghost btn-sm">View</button>
        </div>
      ))}
    </div>
  )
}
