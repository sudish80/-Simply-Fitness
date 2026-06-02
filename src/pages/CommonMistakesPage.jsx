import { COMMON_MISTAKES } from '../data/content'

export default function CommonMistakesPage() {
  return (
    <section className="section">
      <h2 className="section-title">Common Exercise Mistakes</h2>
      <p className="section-subtitle">Red = what NOT to do &nbsp;|&nbsp; Blue = what to do instead</p>

      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 40, flexWrap: 'wrap' }}>
        <div style={{ background: 'linear-gradient(135deg, #0a2a3f, #0d1f2d)', border: '1px solid #1a5a7a', borderRadius: 12, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#4fc3f7', fontSize: 20 }}>&#10003;</span>
          <span style={{ color: '#4fc3f7', fontWeight: 600 }}>DO (Correct Form)</span>
        </div>
        <div style={{ background: 'linear-gradient(135deg, #2d0a0a, #1f0d0d)', border: '1px solid #7a1a1a', borderRadius: 12, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#ef5350', fontSize: 20 }}>&#10007;</span>
          <span style={{ color: '#ef5350', fontWeight: 600 }}>DON'T (Common Mistake)</span>
        </div>
      </div>

      {COMMON_MISTAKES.map((m, i) => (
        <div className="mistake-card" key={i}>
          <img src={m.img} alt={m.exercise} style={{ width: 180, height: 180, objectFit: 'contain', background: '#111', padding: 12 }} />
          <div className="mistake-content">
            <h4 style={{ color: '#fff', fontSize: 20 }}>{m.exercise}</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
              <div className="donts-column" style={{ padding: 14, borderRadius: 10 }}>
                <p style={{ color: '#ef5350', fontWeight: 600, fontSize: 14, marginBottom: 4 }}>&#10007; Don't</p>
                <p style={{ color: '#ccc', fontSize: 14 }}>{m.dont}</p>
              </div>
              <div className="dos-column" style={{ padding: 14, borderRadius: 10 }}>
                <p style={{ color: '#4fc3f7', fontWeight: 600, fontSize: 14, marginBottom: 4 }}>&#10003; Do</p>
                <p style={{ color: '#ccc', fontSize: 14 }}>{m.do}</p>
              </div>
            </div>
            <p style={{ color: '#888', fontSize: 13, marginTop: 12, lineHeight: 1.6 }}>{m.detail}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
