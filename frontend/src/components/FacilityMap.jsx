import React from 'react'
import { divIcon } from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const facilityPin = divIcon({
  className: 'facility-map-pin',
  html: '<span aria-hidden="true"></span>',
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  popupAnchor: [0, -26],
})

function parseCoordinate(value, limit) {
  if (typeof value !== 'number' && typeof value !== 'string') return null
  if (typeof value === 'string' && value.trim() === '') return null

  const number = Number(value)
  return Number.isFinite(number) && Math.abs(number) <= limit ? number : null
}

export default function FacilityMap({ name, latitude, longitude }) {
  const lat = parseCoordinate(latitude, 90)
  const lng = parseCoordinate(longitude, 180)

  if (lat === null || lng === null) {
    return <p className="panel location-unavailable">Location coordinates are unavailable for this facility.</p>
  }

  const position = [lat, lng]
  const directions = new URLSearchParams({ api: '1', destination: position.join(',') })

  return (
    <div className="facility-location panel">
      <div className="facility-map-frame" role="region" aria-label={'Map of ' + name}>
        <MapContainer
          key={position.join(',')}
          center={position}
          zoom={15}
          scrollWheelZoom={false}
          className="facility-map"
        >
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={position} icon={facilityPin} title={name}>
            <Popup>{name}</Popup>
          </Marker>
        </MapContainer>
      </div>
      <div className="facility-map-actions">
        <a
          className="button primary"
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

