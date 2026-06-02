import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/exercises">Exercise Guides</Link>
        <Link to="/programs">Programs</Link>
        <Link to="/nutrition">Nutrition</Link>
        <Link to="/blog">Blog</Link>
      </div>
      <p>&copy; 2026 Simply Fitness. All rights reserved. Based on content from simplyfitness.com</p>
    </footer>
  )
}
