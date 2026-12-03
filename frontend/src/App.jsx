import React, { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import FacilityDetails from './pages/FacilityDetails'

export default function App() {
  const { pathname } = useLocation()
  const main = React.useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <Link to="/" className="wordmark">COURTA</Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/facilities">Explore courts</NavLink>
        </nav>
      </header>
      <main id="main" className="wrap" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/facilities" element={<Explore />} />
          <Route path="/facilities/:id" element={<FacilityDetails />} />
          <Route path="*" element={
            <section className="page-heading">
              <h1>Page not found</h1>
              <Link className="text-link" to="/">Back to home</Link>
            </section>
          } />
        </Routes>
      </main>
      <footer className="site-footer wrap">
        <Link to="/" className="wordmark">COURTA</Link>
        <small>© {new Date().getFullYear()} COURTA. All rights reserved.</small>
      </footer>
    </div>
  )
}
