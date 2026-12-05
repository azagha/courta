import React from 'react'
import { Link, useParams } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import { FacilityPhoto } from '../components/FacilityCard'
import FacilityMap from '../components/FacilityMap'
import RequestStatus from '../components/RequestStatus'
import { useAuth } from '../auth/AuthProvider'

function formatTime(value) {
  // FastAPI can serialize a MySQL TIME as seconds or as a clock string.
  if (value === null || value === undefined || value === '') return null
  if (typeof value === 'string' && /^-?\d+:\d{2}/.test(value)) {
    const [hours, minutes] = value.split(':')
    return hours.padStart(2, '0') + ':' + minutes
  }
  const seconds = Number(value)
  if (!Number.isFinite(seconds) || seconds < 0) return null
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor(seconds / 60) % 60
  return String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0')
}

function FacilityContent({ facility }) {
  const { status } = useAuth()
  const opening = formatTime(facility.opening_time)
  const closing = formatTime(facility.closing_time)

  return (
    <>
      <div className="detail-heading">
        <h1 className="accent">{facility.name}</h1>
        <p>{facility.city}</p>
      </div>
      <div className="detail-photo">
        <FacilityPhoto name={facility.name} />
      </div>
      <dl className="detail-facts panel">
        <div><dt>City</dt><dd>{facility.city}</dd></div>
        <div><dt>Opening hours</dt><dd>{opening && closing ? opening + ' – ' + closing : 'Unavailable'}</dd></div>
      </dl>
      <div className="facility-booking">
        <Link className="button primary" to="book">
          {status === 'signedOut' ? 'Sign in to book' : 'Book a court'}
        </Link>
      </div>
      <section className="detail-section">
        <h2 className="accent">About this facility</h2>
        <p>{facility.description?.trim() || 'No description is available.'}</p>
      </section>
      <section className="detail-section">
        <h2 className="accent">Location</h2>
        <FacilityMap
          name={facility.name}
          latitude={facility.latitude}
          longitude={facility.longitude}
        />
      </section>
    </>
  )
}

export function FacilityBooking() {
  const { id } = useParams()
  const facility = useFacilities(id)
  const details = '/facilities/' + encodeURIComponent(id)

  return (
    <section className="page-heading">
      {facility.error?.status === 404 ? <h1>Facility not found</h1> : (
        <RequestStatus {...facility}>
          {facility.data && (
            <>
              <h1 className="accent">Book a court</h1>
              <p>Online booking for {facility.data.name} is currently unavailable.</p>
            </>
          )}
        </RequestStatus>
      )}
      <Link className="button secondary action-back" to={details}>Back to facility</Link>
    </section>
  )
}

export default function FacilityDetails() {
  const { id } = useParams()
  return <FacilityDetailsRequest key={id} id={id} />
}

function FacilityDetailsRequest({ id }) {
  const facility = useFacilities(id)

  return (
    <div className="detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/facilities">Explore courts</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Facility details</span>
      </nav>
      {facility.error?.status === 404 ? (
        <h1>Facility not found</h1>
      ) : (
        <RequestStatus {...facility}>
          {facility.data && <FacilityContent facility={facility.data} />}
        </RequestStatus>
      )}
    </div>
  )
}
