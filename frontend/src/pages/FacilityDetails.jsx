import React from 'react'
import { Link, useParams } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import { FacilityPhoto } from '../components/FacilityCard'
import FacilityMap from '../components/FacilityMap'
import RequestStatus from '../components/RequestStatus'
import { useAuth } from '../auth/AuthProvider'
import useScrollReveal from '../motion/useScrollReveal'
import { BookingSkeleton, FacilityDetailSkeleton } from '../components/Skeleton'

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
  const location = useScrollReveal()
  const opening = formatTime(facility.opening_time)
  const closing = formatTime(facility.closing_time)
  const hours = opening && closing ? opening + ' – ' + closing : 'Unavailable'

  return (
    <>
      <div className="detail-heading">
        <h1>{facility.name}</h1>
        {facility.city && <p className="with-location"><span className="location-pin" aria-hidden="true" />{facility.city}</p>}
      </div>
      <div className="detail-layout">
        <div className="detail-photo">
          <FacilityPhoto facility={facility} eager />
        </div>
        <div className="detail-summary">
          <aside className="facility-booking panel" aria-labelledby="visit-title">
            <h2 id="visit-title">Plan your visit</h2>
            <dl className="detail-facts">
              {facility.city && <div><dt>Location</dt><dd>{facility.city}</dd></div>}
              <div>
                <dt>Opening hours</dt>
                <dd>{hours}</dd>
                {opening && closing && closing < opening && <dd className="hours-note">Closes the next day</dd>}
              </div>
            </dl>
            <div className="booking-action">
              <p id="booking-status">Online booking is currently unavailable.</p>
              <Link className="button primary" to="book" aria-describedby="booking-status">
                {status === 'signedOut' ? 'Sign in for booking details' : 'Booking information'} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
          <section className="detail-section detail-about panel" aria-labelledby="facility-about">
            <h2 id="facility-about">About this facility</h2>
            <p>{facility.description?.trim() || 'No description is available.'}</p>
          </section>
        </div>
      </div>
      <section className="detail-section detail-location" aria-labelledby="location-title" ref={location}>
        <h2 className="section-title" id="location-title">Location</h2>
        <FacilityMap
          name={facility.name}
          city={facility.city}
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
    <section className="state-page panel">
      {facility.error?.status === 404 ? <h1>Facility not found</h1> : (
        <RequestStatus {...facility} placeholder={<BookingSkeleton />}>
          {facility.data && (
            <>
              <h1>Booking information</h1>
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
        <Link to="/facilities"><span aria-hidden="true">←</span> Explore courts</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Facility details</span>
      </nav>
      {facility.error?.status === 404 ? (
        <section className="state-page panel">
          <h1>Facility not found</h1>
          <p>This facility may have been removed from the directory.</p>
          <Link className="button secondary action-back" to="/facilities">Browse courts</Link>
        </section>
      ) : (
        <RequestStatus {...facility} placeholder={<FacilityDetailSkeleton />}>
          {facility.data && <FacilityContent facility={facility.data} />}
        </RequestStatus>
      )}
    </div>
  )
}
