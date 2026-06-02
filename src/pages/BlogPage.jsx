import { BLOG_POSTS } from '../data/content'

export default function BlogPage() {
  return (
    <section className="section">
      <h2 className="section-title">Healthy Body & Mind</h2>
      <p className="section-subtitle">Research-backed fitness articles covering muscle building, nutrition, supplements, and lifestyle</p>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 32, flexWrap: 'wrap' }}>
        {[...new Set(BLOG_POSTS.map(p => p.tag))].map(tag => (
          <span key={tag} style={{
            background: '#1a1a1a', border: '1px solid #2a2a2a',
            padding: '6px 16px', borderRadius: 20, fontSize: 13, color: '#aaa',
          }}>{tag}</span>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {BLOG_POSTS.map((post, i) => (
          <div className="exercise-card" key={i} style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: '0 0 300px' }}>
              <img src={post.img} alt={post.title}
                style={{ width: '100%', borderRadius: 8, height: 180, objectFit: 'cover' }}
              />
            </div>
            <div className="exercise-info">
              <span className="blog-date">{post.date}</span>
              <h3 style={{ color: '#fff', fontSize: 20, margin: '4px 0 8px' }}>{post.title}</h3>
              <p style={{ color: '#bbb', fontSize: 14, marginBottom: 12 }}>{post.content}</p>
              <span className="tag">{post.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
