
import { Link } from 'react-router-dom'
export default function Landing() {
  return (
    <section className="landing">
      <div className="landing-card">
        <h1>GreenNest</h1>
        <p>We bring lush, low-maintenance houseplants to your home. Discover curated greens by category—perfect for any light, style, or schedule.</p>
        <Link to="/products"><button className="btn">Get Started</button></Link>
      </div>
    </section>
  )
}
