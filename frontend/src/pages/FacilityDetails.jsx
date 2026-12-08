import React from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import { FacilityPhoto, facilityPath } from '../components/FacilityCard'
import FacilityMap from '../components/FacilityMap'
import RequestStatus from '../components/RequestStatus'
import { parseSportId, sportCourtsPath } from '../components/sportPresentation'
import useScrollReveal from '../motion/useScrollReveal'
import { FacilityDetailSkeleton } from '../components/Skeleton'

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

function FacilityContent({ facility, search }) {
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
              <p id="booking-status">Choose a court and plan your visit.</p>
              <Link className="button primary" to={{ pathname: 'book', search }} aria-describedby="booking-status">
                Book now <span aria-hidden="true">→</span>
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

export default function FacilityDetails() {
  const { id } = useParams()
  const { search } = useLocation()
  const rawSportId = new URLSearchParams(search).get('sport_id')
  const sportId = parseSportId(rawSportId)
  if (rawSportId !== null && sportId === undefined) {
    return (
      <section className="state-page panel">
        <h1>Sport not found</h1>
        <Link className="button secondary action-back" to={facilityPath(id)}>Back to facility</Link>
      </section>
    )
  }
  return <FacilityDetailsRequest key={id} id={id} sportId={sportId} search={search} />
}

function FacilityDetailsRequest({ id, sportId, search }) {
  const facility = useFacilities(id)
  const directory = sportId === undefined ? '/facilities' : sportCourtsPath(sportId)

  return (
    <div className="detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to={directory}><span aria-hidden="true">←</span> Explore courts</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Facility details</span>
      </nav>
      {facility.error?.status === 404 ? (
        <section className="state-page panel">
          <h1>Facility not found</h1>
          <p>This facility may have been removed from the directory.</p>
          <Link className="button secondary action-back" to={directory}>Browse courts</Link>
        </section>
      ) : (
        <RequestStatus {...facility} placeholder={<FacilityDetailSkeleton />}>
          {facility.data && <FacilityContent facility={facility.data} search={search} />}
        </RequestStatus>
      )}
    </div>
  )
}
