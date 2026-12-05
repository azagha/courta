import React, { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth/AuthProvider'
import RequireAuth, { returnDestination } from './auth/RequireAuth'
import AccountAccess from './pages/AccountAccess'
import Home from './pages/Home'
import Explore from './pages/Explore'
import FacilityDetails, { FacilityBooking } from './pages/FacilityDetails'
import Profile from './pages/Profile'

function SiteHeader() {
  const { status, restoreSession } = useAuth()
  const location = useLocation()
  const state = location.pathname === '/' ? undefined : { returnTo: returnDestination(location) }

  return (
    <header className="site-header wrap">
      <Link to="/" className="wordmark">COURTA</Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/facilities">Explore courts</NavLink>
      </nav>
      <div className="header-account">
        {status === 'signedOut' && <Link className="button primary" to="/login" state={state}>Sign in</Link>}
        {status === 'signedIn' && <NavLink className="button primary" to="/profile">My profile</NavLink>}
        {status === 'unavailable' && (
          <button className="button secondary" type="button" onClick={restoreSession}>Retry session</button>
        )}
      </div>
    </header>
  )
}

function AuthHeader({ signingUp }) {
  const { state } = useLocation()
  const { status } = useAuth()
  return (
    <header className="auth-header wrap">
      <Link to="/" className="wordmark">COURTA</Link>
      {signingUp && (
        <>
          <Link className="auth-home-link" to="/"><span aria-hidden="true">← </span>Back to home</Link>
          {status === 'signedOut' && (
            <Link className="button primary auth-mobile-link" to="/login" state={{ returnTo: state?.returnTo }}>Sign in</Link>
          )}
        </>
      )}
    </header>
  )
}

function UnavailableAction({ title, message, backTo = '/', backLabel = 'Back to home' }) {
  return (
    <section className="page-heading">
      <h1 className="accent">{title}</h1>
      <p>{message}</p>
      <Link className="button secondary action-back" to={backTo}>{backLabel}</Link>
    </section>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const main = React.useRef(null)
  const path = pathname.replace(/\/+$/, '').toLowerCase()
  const signingUp = path === '/register'
  const accessPage = signingUp || path === '/login'

  useEffect(() => {
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className={`site${accessPage ? ' auth-site' : ''}${signingUp ? ' auth-site-registration' : ''}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      {accessPage ? <AuthHeader signingUp={signingUp} /> : <SiteHeader />}
      <main id="main" className="wrap" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/facilities" element={<Explore />} />
          <Route path="/facilities/:id" element={<FacilityDetails />} />
          <Route path="/login" element={<AccountAccess key="login" signingUp={false} />} />
          <Route path="/register" element={<AccountAccess key="register" signingUp />} />
          <Route element={<RequireAuth />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/reservations" element={
              <UnavailableAction title="My reservations" message="Online reservations are currently unavailable." backTo="/profile" backLabel="Back to profile" />
            } />
            <Route path="/facilities/:id/book" element={<FacilityBooking />} />
          </Route>
          <Route element={<RequireAuth entry="/register" />}>
            <Route path="/matches/:id/join" element={
              <UnavailableAction title="Join match" message="Online matchmaking is currently unavailable." />
            } />
          </Route>
          <Route path="*" element={
            <section className="page-heading">
              <h1>Page not found</h1>
              <Link className="text-link" to="/">Back to home</Link>
            </section>
          } />
        </Routes>
      </main>
      {accessPage ? (
        <footer className="auth-footer wrap">
          <small>© {new Date().getFullYear()} COURTA{signingUp && <span>. All rights reserved.</span>}</small>
        </footer>
      ) : (
        <footer className="site-footer wrap">
          <Link to="/" className="wordmark">COURTA</Link>
          <small>© {new Date().getFullYear()} COURTA. All rights reserved.</small>
        </footer>
      )}
    </div>
  )
}
