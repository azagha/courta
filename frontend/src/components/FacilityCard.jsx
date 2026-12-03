import React from 'react'
import { Link } from 'react-router-dom'

const photoByName = new Map([
  ['alameed community park', 'alameed'],
  ['dna badminton', 'badminton'],
  ['padel arena jo', 'padel'],
  ['wepadeljo', 'wepadel'],
  ['tennispro jordan', 'tennispro'],
  ['project padel', 'project-padel'],
  ['padel mania by the padelist', 'padel-mania'],
  ['shuttlers badminton academy', 'shuttlers'],
  ['naffa tennis academy', 'naffa'],
])

export function FacilityPhoto({ name }) {
  const venuePhoto = photoByName.get(name.trim().toLowerCase())
  const photo = venuePhoto || 'tennis'

  return (
    <div className="facility-photo">
      <img src={'/images/' + photo + '.png'} alt="" />
      <span className="photo-label">
        {venuePhoto ? 'Illustrative photo' : 'Sample court photo'}
      </span>
    </div>
  )
}

export default function FacilityCard({ facility }) {
  return (
    <article className="facility-card panel">
      <FacilityPhoto name={facility.name} />
      <div className="facility-card-body">
        <h3>{facility.name}</h3>
        <p>{facility.city}</p>
        <Link
          className="button secondary"
          to={'/facilities/' + facility.facility_id}
          aria-label={'View facility: ' + facility.name}
        >
          View facility
        </Link>
      </div>
    </article>
  )
}
