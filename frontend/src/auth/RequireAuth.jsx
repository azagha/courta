import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthProvider'

export function returnDestination({ pathname, search, hash }) {
  return pathname + search + hash
}

export function SessionStatus() {
  const { status, restoreSession, logout } = useAuth()

  if (status === 'checking') return <p className="auth-session-status" role="status">Checking your session…</p>

  return (
    <div className="auth-session-status">
      <p role="status">Could not connect to COURTA to verify your session.</p>
      <button type="button" className="button secondary" onClick={restoreSession}>Retry</button>
      <button type="button" className="button auth-secondary" onClick={logout}>Sign out</button>
    </div>
  )
}

export default function RequireAuth({ entry = '/login' }) {
  const { status, expired } = useAuth()
  const location = useLocation()

  if (status === 'signedIn') return <Outlet />
  if (status === 'signedOut') {
    return <Navigate to={expired ? '/login' : entry} state={{ returnTo: returnDestination(location) }} replace />
  }
  return <SessionStatus />
}
