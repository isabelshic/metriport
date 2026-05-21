// PatientList.jsx
const PATIENTS = [
  { id: '01HXAB7K3J', name: 'Adams, Jordan',  dob: '1984-03-12', status: 'linked',  records: 214,   facility: 'Pacific HIE',   updated: '2m ago' },
  { id: '01HXAC8M4K', name: 'Bryant, Imani',  dob: '1979-11-02', status: 'pending', records: null,  facility: 'CommonWell',     updated: '4m ago' },
  { id: '01HXAD9N5L', name: 'Chen, Wei',      dob: '1992-06-28', status: 'linked',  records: 87,    facility: 'Carequality',    updated: '12m ago' },
  { id: '01HXAEAP6M', name: 'Davila, Rosa',   dob: '1955-01-19', status: 'linked',  records: 1402,  facility: 'eHealth Exchange', updated: '34m ago' },
  { id: '01HXAFBQ7N', name: 'Edwards, Sam',   dob: '2001-09-14', status: 'linked',  records: 42,    facility: 'CommonWell',     updated: '1h ago' },
  { id: '01HXAGCR8P', name: 'Fernandez, Lu',  dob: '1968-04-22', status: 'failed',  records: null,  facility: 'Stellaris N.',   updated: '2h ago' },
  { id: '01HXAHDS9Q', name: 'Gomes, Priya',   dob: '1988-12-07', status: 'linked',  records: 318,   facility: 'Pacific HIE',    updated: '3h ago' },
  { id: '01HXAJET0R', name: 'Harlow, Mike',   dob: '1972-07-30', status: 'linked',  records: 209,   facility: 'CommonWell',     updated: '4h ago' },
];

function StatusBadge({ status }) {
  if (status === 'linked')  return <span className="badge badge-success">● Linked</span>;
  if (status === 'pending') return <span className="badge badge-warn">● Pending</span>;
  if (status === 'failed')  return <span className="badge badge-danger">● Failed</span>;
  return <span className="badge">● {status}</span>;
}

function PatientList({ selectedId, onSelect }) {
  return (
    <table className="ptable">
      <thead>
        <tr>
          <th>Name</th>
          <th>Patient ID</th>
          <th>DOB</th>
          <th>Status</th>
          <th>Source</th>
          <th className="r">Records</th>
          <th className="r">Updated</th>
        </tr>
      </thead>
      <tbody>
        {PATIENTS.map(p => (
          <tr key={p.id} className={selectedId === p.id ? 'is-selected' : ''} onClick={() => onSelect(p)}>
            <td>{p.name}</td>
            <td className="mono">{p.id}</td>
            <td className="mono">{p.dob}</td>
            <td><StatusBadge status={p.status}/></td>
            <td className="mono">{p.facility}</td>
            <td className="r mono">{p.records ? p.records.toLocaleString() : '—'}</td>
            <td className="r mono" style={{ color: 'var(--fg-3)' }}>{p.updated}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
window.PatientList = PatientList;
window.PATIENTS = PATIENTS;
window.StatusBadge = StatusBadge;
