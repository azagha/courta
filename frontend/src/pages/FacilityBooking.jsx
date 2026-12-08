import React, { useCallback, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getFacilityCourts } from '../api/courts'
import useFacilities from '../api/useFacilities'
import useRequest from '../api/useRequest'
import useSports from '../api/useSports'
import { FacilityPhoto, facilityPath } from '../components/FacilityCard'
import FacilityCourts from '../components/FacilityCourts'
import RequestStatus from '../components/RequestStatus'
import { BookingSkeleton } from '../components/Skeleton'
import { parseSportId } from '../components/sportPresentation'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' })

function formatDate(value) {
  const date = new Date(value + 'T00:00:00Z')
  return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date)
}

function ReservationPreferences({ draft, onChange, hasCourt }) {
  return (
    <section className="reservation-step panel" aria-labelledby="reservation-preferences-title">
      <h2 id="reservation-preferences-title">Date, time and duration</h2>
      <p className="reservation-instruction">
        {hasCourt ? 'Enter your preferred date, start time and duration.' : 'Choose a court to set your preferences.'}
      </p>
      <fieldset className="reservation-fields" disabled={!hasCourt} aria-labelledby="reservation-preferences-title">
        <label>
          <span>Date</span>
          <input type="date" name="date" value={draft.date} onChange={onChange} />
        </label>
        <label>
          <span>Start time</span>
          <input type="time" name="time" value={draft.time} onChange={onChange} />
        </label>
        <label>
          <span>Duration in minutes</span>
          <input type="number" name="duration" min="1" step="1" inputMode="numeric"
            placeholder="Minutes" value={draft.duration} onChange={onChange} />
        </label>
      </fieldset>
    </section>
  )
}

function ReservationSummary({ facility, sportName, court, draft }) {
  const duration = Number(draft.duration)
  const rows = [
    ['Facility', facility.name],
    ['Sport', sportName],
    ['Court', court?.court_name],
    ['Date', formatDate(draft.date)],
    ['Start time', draft.time],
    ['Duration', Number.isSafeInteger(duration) && duration > 0 ? `${duration} min` : ''],
  ]

  return (
    <aside className="reservation-summary panel" aria-labelledby="reservation-summary-title">
      <h2 id="reservation-summary-title">Booking summary</h2>
      <dl aria-live="polite">
        {rows.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value || <span className="muted">Not selected</span>}</dd></div>
        ))}
      </dl>
      <p className="reservation-note">Availability checks and online reservations are currently unavailable.</p>
    </aside>
  )
}

function BookingPlanner({ facility, sportId }) {
  const facilityId = facility.facility_id
  const load = useCallback((signal) => getFacilityCourts(facilityId, sportId, signal), [facilityId, sportId])
  const courts = useRequest(load)
  const { data: sports, loading: sportsLoading } = useSports(sportId)
  const sportEntries = Array.isArray(sports) ? sports : sports ? [sports] : []
  const sportNames = new Map(sportEntries.map((sport) => [sport.sport_id, sport.name]))
  if (!sportsLoading) {
    for (const { sport_id } of courts.data ?? []) {
      if (!sportNames.has(sport_id)) sportNames.set(sport_id, `Sport ${sport_id}`)
    }
  }
  const [selectedId, setSelectedId] = useState(null)
  const [draft, setDraft] = useState({ date: '', time: '', duration: '' })
  const court = courts.data?.find(({ court_id }) => court_id === selectedId)

  function changePreference({ target }) {
    const { name, value } = target
    setDraft((previous) => ({ ...previous, [name]: value }))
  }

  return (
    <>
      <div className="reservation-intro panel">
        <div className="reservation-intro-copy">
          <h1>Book a court</h1>
          <p className="reservation-venue">{facility.name}</p>
          {facility.city && <p className="with-location muted"><span className="location-pin" aria-hidden="true" />{facility.city}</p>}
        </div>
        <FacilityPhoto facility={facility} eager />
      </div>
      <div className="reservation-layout">
        <div className="reservation-main">
          <FacilityCourts courts={courts} sportId={sportId} sportNames={sportNames} sportsLoading={sportsLoading} selectedId={selectedId} onSelect={setSelectedId} />
          <ReservationPreferences draft={draft} onChange={changePreference} hasCourt={Boolean(court)} />
        </div>
        <ReservationSummary facility={facility} sportName={sportNames.get(sportId ?? court?.sport_id)} court={court} draft={draft} />
      </div>
    </>
  )
}

export default function FacilityBooking() {
  const { id } = useParams()
  const { search } = useLocation()
  const facility = useFacilities(id)
  const rawSportId = new URLSearchParams(search).get('sport_id')
  const sportId = parseSportId(rawSportId)
  const invalidSport = rawSportId !== null && sportId === undefined

  return (
    <div className="reservation-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to={{ pathname: facilityPath(id), search: invalidSport ? '' : search }}>
          <span aria-hidden="true">←</span> Back to facility
        </Link>
      </nav>
      {invalidSport || facility.error?.status === 404 ? (
        <section className="state-page panel"><h1>{invalidSport ? 'Sport not found' : 'Facility not found'}</h1></section>
      ) : (
        <RequestStatus {...facility} placeholder={<div className="reservation-intro panel"><div className="reservation-intro-copy"><BookingSkeleton /></div></div>}>
          {facility.data && <BookingPlanner key={`${id}:${sportId ?? ''}`} facility={facility.data} sportId={sportId} />}
        </RequestStatus>
      )}
    </div>
  )
}
