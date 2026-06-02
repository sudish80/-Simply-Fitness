import { Link } from 'react-router-dom'
import { MUSCLES } from '../data/exercises'
import { PROGRAMS, BLOG_POSTS } from '../data/content'

const EXERCISES_FEATURED = [
  { id: 'barbell-bench-press', name: 'Barbell Bench Press', muscleGroup: 'Chest', img: 'https://cdn.shopify.com/s/files/1/0269/5551/3900/files/Barbell-Bench-Press_0316b783-43b2-44f8-8a2b-b177a2cfcbfc_600x600.png' },
  { id: 'squat', name: 'Squat', muscleGroup: 'Legs', img: 'https://cdn.shopify.com/s/files/1/0269/5551/3900/files/Squat_d752e42d-02ba-4692-b300-c6e67ad5a4f5_600x600.png' },
  { id: 'barbell-deadlift', name: 'Barbell Deadlift', muscleGroup: 'Back & Legs', img: 'https://cdn.shopify.com/s/files/1/0269/5551/3900/files/Barbell-Deadlift_600x600.png' },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Train <span>Smart.</span><br />Get <span>Strong.</span></h1>
          <p>At Simply Fitness, we believe in making fitness easy and accessible for everyone. Learn proper form with step-by-step guides, avoid common mistakes with red-flagged don'ts, and follow expert blue-flagged tips for safe, effective training.</p>
          <Link to="/exercises" className="hero-btn">Explore 25+ Exercises</Link>
        </div>
        <div className="hero-image">
          <img src="/refs/1.jfif" alt="Workout Builder" />
        </div>
      </section>

      {/* MUSCLE GROUPS */}
      <section className="section" id="muscle-groups">
        <h2 className="section-title">Workout Exercise Guides</h2>
        <p className="section-subtitle">Learn Simply: Easy Exercise Mastery — Browse all muscle groups</p>
        <div className="muscle-grid">
          {MUSCLES.map(m => (
            <Link to={`/exercises#${m.id}`} className="muscle-card" key={m.id}>
              <img src={m.img} alt={m.name} />
              <h3>{m.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED EXERCISES */}
      <section className="section" id="featured">
        <h2 className="section-title">Featured Exercises</h2>
        <p className="section-subtitle">Step-by-step guides with proper form, technique, and images</p>
        <div className="featured-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {EXERCISES_FEATURED.map(ex => (
            <Link to={`/exercise/${ex.id}`} key={ex.id} style={{ textDecoration: 'none' }}>
              <div className="program-card" style={{ height: '100%' }}>
                <img src={ex.img} alt={ex.name} style={{ height: 260, objectFit: 'contain', background: '#111' }} />
                <div className="program-info">
                  <h3>{ex.name}</h3>
                  <p style={{ color: '#4fc3f7', fontSize: 13 }}>{ex.muscleGroup}</p>
                  <p>View exercise guide with step-by-step instructions, common mistakes, and form tips.</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* QUICK DOS / DONTS */}
      <section className="section">
        <h2 className="section-title">Quick Tips</h2>
        <p className="section-subtitle">Essential do's and don'ts for every lifter</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="dos-column" style={{ padding: 20, borderRadius: 12 }}>
            <div className="column-header"><span className="column-icon">&#10004;</span><h3 style={{ color: '#4fc3f7' }}>DO</h3></div>
            <ul style={{ listStyle: 'none', color: '#aaa', fontSize: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li>&#10003; Warm up properly before lifting</li>
              <li>&#10003; Focus on form over weight</li>
              <li>&#10003; Use progressive overload</li>
              <li>&#10003; Eat enough protein</li>
              <li>&#10003; Get 7-9 hours of sleep</li>
            </ul>
          </div>
          <div className="donts-column" style={{ padding: 20, borderRadius: 12 }}>
            <div className="column-header"><span className="column-icon">&#10008;</span><h3 style={{ color: '#ef5350' }}>DON'T</h3></div>
            <ul style={{ listStyle: 'none', color: '#aaa', fontSize: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li>&#10007; Skip warm-up sessions</li>
              <li>&#10007; Round your back on deadlifts</li>
              <li>&#10007; Train to failure every set</li>
              <li>&#10007; Copy others blindly</li>
              <li>&#10007; Ego lift with bad form</li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Link to="/dos-donts" className="hero-btn" style={{ background: 'linear-gradient(135deg, #4fc3f7, #0288d1)' }}>View All Do's & Don'ts</Link>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section" id="programs">
        <h2 className="section-title">Workout Programs</h2>
        <p className="section-subtitle">Structured plans designed for real results</p>
        <div className="program-grid">
          {PROGRAMS.map((p, i) => (
            <div className="program-card" key={i}>
              <img src={p.img} alt={p.name} />
              <div className="program-info">
                {p.badge && <img src={p.badge} alt="badge" style={{ height: 32, marginBottom: 8 }} />}
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                {p.comingSoon && <span className="coming-soon">Coming Soon</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MUSCLE ANATOMY */}
      <section className="section" style={{ textAlign: 'center' }}>
        <h2 className="section-title">How Muscle Growth Works</h2>
        <p className="section-subtitle">Understanding muscle anatomy is the first step to building strength</p>
        <div style={{
          background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 20, padding: 32,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}>
          <img
            src="//cdn.shopify.com/s/files/1/0269/5551/3900/files/AdobeStock_107548017_1024x1024.jpeg"
            alt="Muscle Anatomy Structure"
            style={{ maxWidth: '100%', borderRadius: 12, marginBottom: 24 }}
          />
          <div style={{ maxWidth: 700, textAlign: 'left' }}>
            <p style={{ color: '#bbb', fontSize: 15, lineHeight: 1.8 }}>
              <strong style={{ color: '#4fc3f7' }}>Muscle structure hierarchy:</strong> Myofilaments form myofibrils,
              myofibrils form muscle fibers, multiple fibers form a muscle belly. There are two types of hypertrophy:
              <strong style={{ color: '#4fc3f7' }}> myofibrillar</strong> (increased contractile units) and
              <strong style={{ color: '#4fc3f7' }}> sarcoplasmic</strong> (increased fluid volume).
              Train in varied rep ranges (5-25) to stimulate both types for maximum growth.
            </p>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="section" id="blog">
        <h2 className="section-title">Healthy Body & Mind</h2>
        <p className="section-subtitle">Research-backed fitness articles to help you care for your body and mind</p>
        <div className="blog-grid">
          {BLOG_POSTS.slice(0, 4).map((post, i) => (
            <div className="blog-card" key={i}>
              <img src={post.img} alt={post.title} />
              <div className="blog-info">
                <span className="blog-date">{post.date}</span>
                <h4>{post.title}</h4>
                <p>{post.excerpt.slice(0, 100)}...</p>
                <span className="tag">{post.tag}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Link to="/blog" className="hero-btn" style={{ background: 'linear-gradient(135deg, #4fc3f7, #0288d1)' }}>Read All Articles</Link>
        </div>
      </section>
    </>
  )
}
