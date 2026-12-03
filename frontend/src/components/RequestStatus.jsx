import React from 'react'

export default function RequestStatus({ loading, error, retry, children }) {
  if (loading) return <p className="status panel" role="status">Loading facilities…</p>
  if (error) {
    return (
      <div className="status panel">
        <p role="alert">Could not load facility data. Check that the COURTA API is running.</p>
        <button className="button secondary" onClick={retry}>Try again</button>
      </div>
    )
  }
  return children
}
