import React from 'react'

export default function SportSelect({ sports = [], sportId, loading, onChange }) {
  const missingSport = sportId !== undefined && !sports.some((sport) => sport.sport_id === sportId)

  return (
    <label className="select-field sport-select">
      <svg className="sport-filter-icon" viewBox="0 0 22 22" width="17" height="17" fill="none" stroke="currentColor"
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <ellipse cx="13.5" cy="8.5" rx="4.5" ry="6" transform="rotate(45 13.5 8.5)" />
        <path d="m9.7 12.3-6.5 6.5m8.4-13.1 4.7 4.7m-7.1-2.2 4.6 4.6" />
      </svg>
      <span className="select-content">
        <span className="field-label">Sport</span>
        <select value={sportId ?? ''} disabled={loading} onChange={(event) => onChange(event.target.value)}>
          <option value="">All sports</option>
          {sports.map((sport) => <option key={sport.sport_id} value={sport.sport_id}>{sport.name}</option>)}
          {missingSport && <option value={sportId}>{loading ? 'Loading sport…' : `Sport ${sportId}`}</option>}
        </select>
      </span>
    </label>
  )
}
