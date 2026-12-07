import React from 'react'

export default function CitySelect({ facilities = [], value, onChange }) {
  const cities = [...new Set(facilities.map(({ city }) => city).filter(Boolean))].sort()
  if (value && !cities.includes(value)) cities.push(value)

  return (
    <label className="select-field city-select">
      <span className="location-pin" aria-hidden="true" />
      <span className="select-content">
        <span className="field-label">Location</span>
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">All cities</option>
          {cities.map((city) => <option key={city} value={city}>{city}</option>)}
        </select>
      </span>
    </label>
  )
}
