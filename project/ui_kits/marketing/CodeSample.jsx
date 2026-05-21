// CodeSample.jsx — tabbed code sample with copy
function CodeSample() {
  const samples = {
    curl: `# Retrieve a patient's consolidated medical record
curl https://api.metriport.com/medical/v1/patient/{id}/consolidated \\
  -H "x-api-key: $METRIPORT_API_KEY" \\
  -H "content-type: application/json"`,
    node: `import { MetriportMedicalApi } from "@metriport/api-sdk";

const metriport = new MetriportMedicalApi(process.env.METRIPORT_API_KEY);

const record = await metriport.getConsolidated({
  patientId: "01HXAB7K3J",
  resources: ["Condition", "MedicationStatement", "Observation"],
});`,
    python: `from metriport import MetriportMedicalApi

client = MetriportMedicalApi(api_key=os.environ["METRIPORT_API_KEY"])

record = client.get_consolidated(
    patient_id="01HXAB7K3J",
    resources=["Condition", "MedicationStatement", "Observation"],
)`,
  };
  const [tab, setTab] = React.useState('curl');
  const [copied, setCopied] = React.useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(samples[tab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <section className="mk-code">
      <div className="mk-code-copy">
        <div className="eyebrow" style={{ color: 'var(--accent-bright)' }}>DEVELOPER-FIRST</div>
        <h2 className="mk-feature-title">One integration. Everything.</h2>
        <p className="mk-feature-body">
          Pull a patient's full longitudinal record in a single call. FHIR-native, SDKs in every language, webhook + polling support. Sandbox keys in two minutes.
        </p>
        <div style={{ marginTop: 24 }}>
          <button className="btn btn-secondary">Read the quickstart →</button>
        </div>
      </div>
      <div className="mk-code-block">
        <div className="mk-code-tabs">
          {Object.keys(samples).map(t => (
            <button key={t} className={'mk-code-tab' + (tab === t ? ' is-on' : '')} onClick={() => setTab(t)}>{t}</button>
          ))}
          <div className="mk-code-spacer"></div>
          <button className="mk-code-copy-btn" onClick={copy}>
            {copied ? '✓ copied' : 'copy'}
          </button>
        </div>
        <pre className="mk-code-pre">{samples[tab]}</pre>
      </div>
    </section>
  );
}
window.CodeSample = CodeSample;
