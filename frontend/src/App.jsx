import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth/AuthProvider'
import RequireAuth, { returnDestination } from './auth/RequireAuth'
import AccountAccess from './pages/AccountAccess'
import Home from './pages/Home'
import Explore from './pages/Explore'
import ExploreSports, { SportCourts } from './pages/ExploreSports'
import FacilityDetails from './pages/FacilityDetails'
import FacilityBooking from './pages/FacilityBooking'
import Profile from './pages/Profile'
import Welcome from './pages/Welcome'
import CourtaIntro, { claimIntro } from './motion/CourtaIntro'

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
        <NavLink to="/sports">Explore sports</NavLink>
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

function AuthHeader() {
  return (
    <header className="auth-header wrap">
      <Link to="/" className="wordmark">COURTA</Link>
      <Link className="auth-home-link" to="/"><span aria-hidden="true">←</span> Back to home</Link>
    </header>
  )
}

function UnavailableAction({ title, message, backTo = '/', backLabel = 'Back to home' }) {
  return (
    <section className="state-page panel">
      <h1>{title}</h1>
      <p>{message}</p>
      <Link className="button secondary action-back" to={backTo}>{backLabel}</Link>
    </section>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const previousPath = useRef(pathname)
  const path = pathname.replace(/\/+$/, '').toLowerCase()
  const signingUp = path === '/register'
  const accessPage = signingUp || path === '/login'
  const isHome = path === ''
  const [intro, setIntro] = useState('pending')
  const introChecked = useRef(false)
  const focusAfterIntro = useRef(false)
  const introActive = isHome && intro === 'playing'
  const waitingForIntro = isHome && intro !== 'done'

  const finishIntro = useCallback(() => setIntro('done'), [])

  useLayoutEffect(() => {
    if (!isHome) {
      if (introChecked.current) finishIntro()
      return
    }
    // The ref survives StrictMode's setup/cleanup pass without claiming twice.
    if (introChecked.current) return
    introChecked.current = true
    setIntro(claimIntro() ? 'playing' : 'done')
  }, [isHome, finishIntro])

  useEffect(() => {
    if (waitingForIntro || !focusAfterIntro.current) return
    focusAfterIntro.current = false
    main.current?.focus({ preventScroll: true })
  }, [waitingForIntro])

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    if (waitingForIntro) {
      focusAfterIntro.current = true
      return
    }
    main.current?.focus({ preventScroll: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animation = main.current?.animate?.([
      { opacity: 0.65, transform: 'translateY(7px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 240, easing: 'cubic-bezier(.22, 1, .36, 1)' })
    return () => animation?.cancel()
  }, [pathname, waitingForIntro])

  return (
    <div className={`site${accessPage ? ' auth-site' : ''}`} inert={waitingForIntro}>
      {introActive && <CourtaIntro onComplete={finishIntro} />}
      <a className="skip-link" href="#main">Skip to content</a>
      {accessPage ? <AuthHeader /> : <SiteHeader />}
      <main id="main" className="wrap" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home introActive={waitingForIntro} />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/sports" element={<ExploreSports />} />
          <Route path="/sports/:sportId/courts" element={<SportCourts />} />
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
            <UnavailableAction title="Page not found" message="This page may have moved or the address may be incorrect." />
          } />
        </Routes>
      </main>
      {accessPage ? (
        <footer className="auth-footer wrap">
          <small>© {new Date().getFullYear()} COURTA</small>
        </footer>
      ) : (
        <footer className="site-footer wrap">
          <Link to="/" className="wordmark">COURTA</Link>
          <nav aria-label="Footer">
            <Link to="/welcome">About COURTA</Link>
            <Link to="/facilities">Explore courts</Link>
          </nav>
          <small>© {new Date().getFullYear()} COURTA</small>
        </footer>
      )}
    </div>
  )
}
