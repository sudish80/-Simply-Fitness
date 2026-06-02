import { DOS, DONTS } from '../data/content'

export default function DosDontsPage() {
  return (
    <section className="section">
      <h2 className="section-title">Complete Do's & Don'ts Guide</h2>
      <p className="section-subtitle">Master the fundamentals of safe and effective training</p>

      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 40, flexWrap: 'wrap' }}>
        <div style={{
          background: 'linear-gradient(135deg, #0a2a3f, #0d1f2d)',
          border: '1px solid #1a5a7a',
          borderRadius: 12, padding: '16px 24px',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ color: '#4fc3f7', fontSize: 24 }}>&#10004;</span>
          <span style={{ color: '#4fc3f7', fontWeight: 700, fontSize: 18 }}>DO</span>
          <span style={{ color: '#888', fontSize: 13 }}>in blue = safe & effective</span>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #2d0a0a, #1f0d0d)',
          border: '1px solid #7a1a1a',
          borderRadius: 12, padding: '16px 24px',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ color: '#ef5350', fontSize: 24 }}>&#10008;</span>
          <span style={{ color: '#ef5350', fontWeight: 700, fontSize: 18 }}>DON'T</span>
          <span style={{ color: '#888', fontSize: 13 }}>in red = avoid & dangerous</span>
        </div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32,
        background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 20, padding: 32,
      }}>
        {/* DO COLUMN */}
        <div>
          <div className="column-header" style={{ borderBottom: '2px solid #1a5a7a', paddingBottom: 12, marginBottom: 20 }}>
            <span className="column-icon" style={{ color: '#4fc3f7' }}>&#10004;</span>
            <h3 style={{ color: '#4fc3f7', fontSize: 24 }}>DO</h3>
            <span style={{ color: '#555', fontSize: 13 }}>10 essential practices</span>
          </div>
          <div className="dos-list">
            {DOS.map((item, i) => (
              <div className="dos-item" key={i}>
                <span className="icon">&#10003;</span>
                <div className="text">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DON'T COLUMN */}
        <div>
          <div className="column-header" style={{ borderBottom: '2px solid #7a1a1a', paddingBottom: 12, marginBottom: 20 }}>
            <span className="column-icon" style={{ color: '#ef5350' }}>&#10008;</span>
            <h3 style={{ color: '#ef5350', fontSize: 24 }}>DON'T</h3>
            <span style={{ color: '#555', fontSize: 13 }}>10 common mistakes</span>
          </div>
          <div className="donts-list">
            {DONTS.map((item, i) => (
              <div className="donts-item" key={i}>
                <span className="icon">&#10007;</span>
                <div className="text">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
