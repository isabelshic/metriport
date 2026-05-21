// PatientDetail.jsx
function PatientDetail({ patient, onBack }) {
  const [tab, setTab] = React.useState('timeline');
  const conditions = [
    { code: 'I10',   label: 'Essential hypertension',   onset: '2026-04-14', status: 'active' },
    { code: 'E78.5', label: 'Hyperlipidemia, unspecified', onset: '2024-08-02', status: 'active' },
    { code: 'M54.5', label: 'Low back pain',            onset: '2023-11-09', status: 'resolved' },
  ];
  const meds = [
    { name: 'Lisinopril 10mg', dose: '1 tab QD', start: '2026-04-15', status: 'active' },
    { name: 'Atorvastatin 20mg', dose: '1 tab QHS', start: '2024-08-02', status: 'active' },
    { name: 'Amoxicillin 500mg', dose: '1 cap TID × 10d', start: '2025-02-11', status: 'completed' },
  ];
  return (
    <div className="pd">
      <div className="pd-main">
        <div className="pd-header">
          <div>
            <button className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 10, paddingLeft: 0 }}>
              <i data-lucide="arrow-left" style={{ width: 14, height: 14 }}></i> All patients
            </button>
            <h1 className="pd-name">{patient.name}</h1>
            <div className="pd-meta">
              <span><b>{patient.id}</b></span>
              <span>DOB <b>{patient.dob}</b></span>
              <span>Source <b>{patient.facility}</b></span>
              <span>● <b>{patient.records ?? '—'} records</b></span>
            </div>
          </div>
          <div style={{ display:'flex', gap: 10 }}>
            <button className="btn btn-secondary btn-sm">
              <i data-lucide="refresh-cw" style={{ width: 14, height: 14 }}></i>
              Re-query
            </button>
            <button className="btn btn-secondary btn-sm">
              <i data-lucide="file-down" style={{ width: 14, height: 14 }}></i>
              Export PDF
            </button>
            <button className="btn btn-primary btn-sm">
              <i data-lucide="sparkles" style={{ width: 14, height: 14 }}></i>
              AI summary
            </button>
          </div>
        </div>

        <div className="tabs">
          <button className={tab==='timeline'? 'on':''}    onClick={()=>setTab('timeline')}>Timeline <span className="count">23</span></button>
          <button className={tab==='conditions'? 'on':''}  onClick={()=>setTab('conditions')}>Conditions <span className="count">{conditions.length}</span></button>
          <button className={tab==='medications'? 'on':''} onClick={()=>setTab('medications')}>Medications <span className="count">{meds.length}</span></button>
          <button className={tab==='labs'? 'on':''}        onClick={()=>setTab('labs')}>Labs <span className="count">14</span></button>
          <button className={tab==='documents'? 'on':''}   onClick={()=>setTab('documents')}>Documents <span className="count">8</span></button>
        </div>

        {tab === 'timeline' && <RecordTimeline/>}
        {tab === 'conditions' && (
          <table className="ptable" style={{ marginTop: 8 }}>
            <thead><tr><th>ICD-10</th><th>Condition</th><th>Onset</th><th>Status</th></tr></thead>
            <tbody>
              {conditions.map(c => (
                <tr key={c.code}>
                  <td className="mono">{c.code}</td>
                  <td>{c.label}</td>
                  <td className="mono">{c.onset}</td>
                  <td>{c.status === 'active'
                    ? <span className="badge badge-success">● Active</span>
                    : <span className="badge">● Resolved</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === 'medications' && (
          <table className="ptable" style={{ marginTop: 8 }}>
            <thead><tr><th>Medication</th><th>Dose</th><th>Started</th><th>Status</th></tr></thead>
            <tbody>
              {meds.map(m => (
                <tr key={m.name}>
                  <td>{m.name}</td>
                  <td className="mono">{m.dose}</td>
                  <td className="mono">{m.start}</td>
                  <td>{m.status === 'active'
                    ? <span className="badge badge-success">● Active</span>
                    : <span className="badge">● {m.status}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {(tab === 'labs' || tab === 'documents') && (
          <div className="dash-card" style={{ padding: 36, alignItems: 'center', textAlign: 'center', color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            <i data-lucide="construction" style={{ width: 24, height: 24, marginBottom: 8 }}></i>
            <div>{tab} view · stub</div>
          </div>
        )}
      </div>

      <div className="pd-side">
        <div className="dash-card">
          <h3>Vitals · latest</h3>
          <div className="row"><span className="k">Heart rate</span><span className="v">72 bpm</span></div>
          <div className="row"><span className="k">Blood pressure</span><span className="v">142 / 91</span></div>
          <div className="row"><span className="k">SpO₂</span><span className="v">98%</span></div>
          <div className="row"><span className="k">BMI</span><span className="v">28.4</span></div>
        </div>
        <div className="dash-card">
          <h3>Demographics</h3>
          <div className="row"><span className="k">Sex</span><span className="v">M</span></div>
          <div className="row"><span className="k">Address</span><span className="v">Sacramento, CA</span></div>
          <div className="row"><span className="k">Insurance</span><span className="v">Blue Cross</span></div>
          <div className="row"><span className="k">Primary care</span><span className="v">R. Patel, MD</span></div>
        </div>
        <div className="dash-card">
          <h3>Data sources · 4 linked</h3>
          <div className="row"><span className="k">CommonWell</span><span className="v" style={{ color: 'var(--success)' }}>● Live</span></div>
          <div className="row"><span className="k">Carequality</span><span className="v" style={{ color: 'var(--success)' }}>● Live</span></div>
          <div className="row"><span className="k">Empirical EHR</span><span className="v" style={{ color: 'var(--success)' }}>● Live</span></div>
          <div className="row"><span className="k">Stellaris N. Med</span><span className="v" style={{ color: 'var(--danger)' }}>● Offline</span></div>
        </div>
      </div>
    </div>
  );
}
window.PatientDetail = PatientDetail;
