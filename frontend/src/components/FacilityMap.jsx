import React from 'react'
import { Marker, Popup } from 'react-leaflet'
import CourtMap, { courtPin, getCourtPosition } from './CourtMap'

const facilityPin = courtPin()

export default function FacilityMap({ name, city, latitude, longitude }) {
  const position = getCourtPosition({ latitude, longitude })
  if (!position) {
    return <p className="panel location-unavailable">Location coordinates are unavailable for this facility.</p>
  }

  const directions = new URLSearchParams({ api: '1', destination: position.join(',') })

  return (
    <div className="facility-location panel">
      <CourtMap key={position.join(',')} label={'Map of ' + name} center={position} zoom={15}
        unavailableMessage="Map preview unavailable. Directions are available below.">
        <Marker position={position} icon={facilityPin} title={name}>
          <Popup>{name}</Popup>
        </Marker>
      </CourtMap>
      <div className="facility-map-actions">
        <div className="map-address">
          <span className="location-pin" aria-hidden="true" />
          <div><strong>{name}</strong>{city && <p>{city}</p>}</div>
        </div>
        <a
          className="button secondary"
          href={'https://www.google.com/maps/dir/?' + directions}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}

