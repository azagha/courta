import React from 'react'
import { Link } from 'react-router-dom'
import MotionCard from '../motion/MotionCard'

const photoByName = new Map([
  ['alameed community park', 'alameed'],
  ['dna badminton', 'badminton'],
  ['padel arena jo', 'padel'],
  ['wepadel', 'wepadel'],
  ['wepadeljo', 'wepadel'],
  ['tennispro jordan', 'tennispro'],
  ['project padel', 'project-padel'],
  ['padel mania by the padelist', 'padel-mania'],
  ['shuttlers badminton academy', 'shuttlers'],
  ['naffa tennis academy', 'naffa'],
])

const samplePhotos = ['tennis', 'naffa', 'badminton', 'court-backdrop']

export function facilityPath(facilityId, sportId) {
  const path = '/facilities/' + encodeURIComponent(facilityId)
  return sportId === undefined ? path : path + '?' + new URLSearchParams({ sport_id: sportId })
}

export function FacilityPhoto({ facility, eager = false }) {
  const name = facility.name.trim().toLowerCase()
  const venuePhoto = photoByName.get(name)
  // Choose a stable sample across lists and details, even when filters change.
  const sampleIndex = [...String(facility.facility_id ?? name)].reduce(
    (index, character) => (index * 31 + character.codePointAt(0)) % samplePhotos.length, 0,
  )
  const photo = venuePhoto || samplePhotos[sampleIndex]

  return (
    <div className="facility-photo">
      <img
        src={'/images/' + photo + '.webp'}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
      />
      <span className="photo-label">
        {venuePhoto ? 'Illustrative photo' : 'Sample court photo'}
      </span>
    </div>
  )
}

export default function FacilityCard({ facility, index, mapAction, sportId }) {
  return (
    <MotionCard className="facility-card" surfaceClassName="panel" index={index}>
      <FacilityPhoto facility={facility} />
      <div className="facility-card-body">
        <h3>{facility.name}</h3>
        {facility.city && <p className="with-location"><span className="location-pin" aria-hidden="true" />{facility.city}</p>}
        <Link
          className="facility-card-link"
          to={facilityPath(facility.facility_id, sportId)}
          aria-label={'View facility: ' + facility.name}
        >
          View facility <span className="motion-arrow" aria-hidden="true">→</span>
        </Link>
        {mapAction}
      </div>
    </MotionCard>
  )
}
