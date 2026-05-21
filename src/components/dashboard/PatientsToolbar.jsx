import { Filter, Download } from 'lucide-react'

export default function PatientsToolbar({ count }) {
  return (
    <div className="toolbar">
      <button className="filter-pill on">● All ({count})</button>
      <button className="filter-pill">● Linked</button>
      <button className="filter-pill">● Pending</button>
      <button className="filter-pill">● Failed</button>
      <span className="spacer" />
      <button className="btn btn-secondary btn-sm">
        <Filter size={14} strokeWidth={1.5} /> Filter
      </button>
      <button className="btn btn-secondary btn-sm">
        <Download size={14} strokeWidth={1.5} /> Export
      </button>
      <button className="btn btn-primary btn-sm">
        + New patient
      </button>
    </div>
  )
}
