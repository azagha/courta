import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

export default function Welcome() {
  const { status } = useAuth()

  return (
    <section className="welcome-hero" aria-labelledby="welcome-title">
      <img
        className="hero-photo"
        src="/images/court-backdrop.webp"
        srcSet="/images/court-backdrop-768.webp 768w, /images/court-backdrop.webp 1440w"
        sizes="(min-width: 1312px) 1248px, 100vw"
        alt=""
        fetchPriority="high"
      />
      <div className="hero-copy">
        <h1 id="welcome-title">Your court.<br />Your people.<br /><span>Your game.</span></h1>
        <p>Discover padel, tennis and badminton courts in Jordan.</p>
        <div className="welcome-actions">
          <Link className="button primary" to="/facilities">Explore courts <span aria-hidden="true">→</span></Link>
          {status === 'signedOut' && <Link className="button secondary" to="/register">Create an account</Link>}
          {status === 'signedIn' && <Link className="button secondary" to="/profile">My profile</Link>}
        </div>
      </div>
    </section>
  )
}
