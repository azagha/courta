import React from 'react'

export function CourtLoader() {
  return (
    <svg className="court-loader" width="44" height="22" viewBox="0 0 44 22" aria-hidden="true" focusable="false">
      <path className="court-loader-lines" d="M8 12H36L42 20H2ZM22 12V20M5 16H39" />
      <g className="court-loader-travel">
        <circle className="court-loader-ball" cx="5" cy="8" r="2.6" />
      </g>
    </svg>
  )
}

export function LoadingStatus({ children, className = '' }) {
  return <p className={`loading-message ${className}`} role="status"><CourtLoader />{children}</p>
}
