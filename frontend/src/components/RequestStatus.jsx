import React from 'react'
import { LoadingStatus } from '../motion/CourtLoader'

export function StatusPanel({ title, message, children, error = false }) {
  return (
    <div className="status panel">
      <div role={error ? 'alert' : 'status'}>
        <p className="status-title">{title}</p>
        {message && <p>{message}</p>}
      </div>
      {children}
    </div>
  )
}

export default function RequestStatus({ loading, error, retry, children, placeholder }) {
  if (loading) {
    return placeholder ?? <LoadingStatus>Finding your court…</LoadingStatus>
  }
  if (error) {
    return (
      <StatusPanel title="We couldn’t load the facilities" message="Check your connection and try again." error>
        <button className="button secondary" type="button" onClick={retry}>Try again</button>
      </StatusPanel>
    )
  }
  return children
}
