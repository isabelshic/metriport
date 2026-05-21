// Toolbar.jsx — filter / search / new
function PatientsToolbar({ count }) {
  return (
    <div className="toolbar">
      <button className="filter-pill on">● All ({count})</button>
      <button className="filter-pill">● Linked</button>
      <button className="filter-pill">● Pending</button>
      <button className="filter-pill">● Failed</button>
      <span className="spacer"></span>
      <button className="btn btn-secondary btn-sm">
        <i data-lucide="filter" style={{ width: 14, height: 14 }}></i>
        Filter
      </button>
      <button className="btn btn-secondary btn-sm">
        <i data-lucide="download" style={{ width: 14, height: 14 }}></i>
        Export
      </button>
      <button className="btn btn-primary btn-sm">
        + New patient
      </button>
    </div>
  );
}
window.PatientsToolbar = PatientsToolbar;
