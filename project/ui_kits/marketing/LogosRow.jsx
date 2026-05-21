// LogosRow.jsx — strip of placeholder customer marks
function LogosRow() {
  const customers = ['Northwind Health', 'Cardia.io', 'RHTM', 'Alfie', 'Empirical', 'Tuva', 'Light-it', 'Stellaris'];
  return (
    <section className="mk-logos">
      <div className="eyebrow mk-logos-eyebrow">TRUSTED BY DIGITAL HEALTH TEAMS</div>
      <div className="mk-logos-row">
        {customers.map(c => (
          <span key={c} className="mk-logo-placeholder">{c}</span>
        ))}
      </div>
    </section>
  );
}
window.LogosRow = LogosRow;
