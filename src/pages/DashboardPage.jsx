import { useState, useEffect } from 'react'
import '../styles/dashboard.css'
import SideRail from '../components/dashboard/SideRail'
import TopBar from '../components/dashboard/TopBar'
import PatientList, { PATIENTS } from '../components/dashboard/PatientList'
import PatientDetail from '../components/dashboard/PatientDetail'
import PatientsToolbar from '../components/dashboard/PatientsToolbar'
import Developers from '../components/dashboard/Developers'
import RecordTimeline from '../components/dashboard/RecordTimeline'
import { Construction } from 'lucide-react'

function StubView({ view }) {
  return (
    <div style={{ padding: 28 }}>
      <div className="dash-card" style={{ padding: 64, alignItems: 'center', textAlign: 'center', color: 'var(--fg-3)' }}>
        <Construction size={28} style={{ marginBottom: 10 }} />
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {view} view · stub
        </div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-3)', marginTop: 8, maxWidth: 320 }}>
          Click <b style={{ color: 'var(--fg-1)' }}>Patients</b> or <b style={{ color: 'var(--fg-1)' }}>API keys</b> in the left rail to demo the kit's primary views.
        </p>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [view, setView] = useState('patients')
  const [env, setEnv] = useState('live')
  const [patient, setPatient] = useState(null)

  useEffect(() => {
    if (patient) setView('patient-detail')
  }, [patient])

  useEffect(() => {
    if (view !== 'patient-detail') setPatient(null)
  }, [view])

  return (
    <div className="dash">
      <SideRail view={view === 'patient-detail' ? 'patients' : view} setView={setView} />
      <TopBar env={env} setEnv={setEnv} />
      <main className="dash-main">
        {view === 'patients' && (
          <>
            <div className="page-head">
              <div className="crumb">DASHBOARD <span style={{ opacity: 0.4 }}>/</span> <b>PATIENTS</b></div>
              <h1>Patients</h1>
            </div>
            <PatientsToolbar count={PATIENTS.length} />
            <PatientList selectedId={null} onSelect={setPatient} />
          </>
        )}

        {view === 'patient-detail' && patient && (
          <>
            <div className="page-head">
              <div className="crumb">
                DASHBOARD <span style={{ opacity: 0.4 }}>/</span> PATIENTS <span style={{ opacity: 0.4 }}>/</span> <b>{patient.name.toUpperCase()}</b>
              </div>
            </div>
            <PatientDetail patient={patient} onBack={() => setView('patients')} />
          </>
        )}

        {view === 'developers' && (
          <>
            <div className="page-head">
              <div className="crumb">DASHBOARD <span style={{ opacity: 0.4 }}>/</span> <b>API KEYS</b></div>
              <h1>Developers</h1>
            </div>
            <Developers />
          </>
        )}

        {view === 'records' && (
          <>
            <div className="page-head">
              <div className="crumb">DASHBOARD <span style={{ opacity: 0.4 }}>/</span> <b>RECORDS</b></div>
              <h1>Records</h1>
            </div>
            <div style={{ padding: 28, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {[
                { lbl: 'Total records', v: '2,148,290', d: '↑ 8.4% wk' },
                { lbl: 'Documents · 24h', v: '14,206', d: '↑ 12% wk' },
                { lbl: 'Avg. retrieval', v: '3.2s', d: '↓ 0.4s wk' },
                { lbl: 'Storage', v: '142 GB', d: 'of 500 GB' },
              ].map(s => (
                <div key={s.lbl} className="dash-card">
                  <h3>{s.lbl}</h3>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 32, letterSpacing: '-0.02em', color: 'var(--fg-1)', lineHeight: 1 }}>{s.v}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--success)' }}>{s.d}</div>
                </div>
              ))}
            </div>
            <div style={{ padding: '0 28px 28px' }}>
              <div className="dash-card">
                <h3>RECENT QUERIES</h3>
                <RecordTimeline />
              </div>
            </div>
          </>
        )}

        {!['patients', 'patient-detail', 'developers', 'records'].includes(view) && (
          <>
            <div className="page-head">
              <div className="crumb">DASHBOARD <span style={{ opacity: 0.4 }}>/</span> <b>{view.toUpperCase()}</b></div>
              <h1>{view.charAt(0).toUpperCase() + view.slice(1)}</h1>
            </div>
            <StubView view={view} />
          </>
        )}
      </main>
    </div>
  )
}
