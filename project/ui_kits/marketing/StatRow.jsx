// StatRow.jsx — 4-up metrics
function StatRow() {
  const stats = [
    { val: '300M+', lbl: 'Patient records' },
    { val: 'Seconds', lbl: 'Time-to-data' },
    { val: '1', lbl: 'API · everything' },
    { val: 'SOC 2 / HIPAA', lbl: 'Compliance' },
  ];
  return (
    <section className="mk-statrow">
      {stats.map((s, i) => (
        <div key={i} className="mk-statrow-item">
          <div className="mk-statrow-val">{s.val}</div>
          <div className="mk-statrow-lbl">{s.lbl}</div>
        </div>
      ))}
    </section>
  );
}
window.StatRow = StatRow;
