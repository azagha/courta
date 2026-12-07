import React, { useEffect, useState } from 'react'
import { divIcon } from 'leaflet'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { LoadingStatus } from '../motion/CourtLoader'

export function courtPin(highlighted = false) {
  return divIcon({
    className: `facility-map-pin${highlighted ? ' facility-map-pin-active' : ''}`,
    html: '<span aria-hidden="true"></span>',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -26],
  })
}

function parseCoordinate(value, limit) {
  if (typeof value !== 'number' && typeof value !== 'string') return null
  if (typeof value === 'string' && value.trim() === '') return null
  const coordinate = Number(value)
  return Number.isFinite(coordinate) && Math.abs(coordinate) <= limit ? coordinate : null
}

export function getCourtPosition({ latitude, longitude }) {
  const lat = parseCoordinate(latitude, 90)
  const lng = parseCoordinate(longitude, 180)
  return lat === null || lng === null ? null : [lat, lng]
}

function MapResize() {
  const map = useMap()

  useEffect(() => {
    if (!('ResizeObserver' in window)) return
    const observer = new ResizeObserver(() => map.invalidateSize({ debounceMoveend: true }))
    observer.observe(map.getContainer())
    return () => observer.disconnect()
  }, [map])

  return null
}

export default function CourtMap({ label, center, zoom, bounds, boundsOptions, children, unavailableMessage }) {
  const [tileStatus, setTileStatus] = useState('loading')

  useEffect(() => {
    if (tileStatus !== 'loading') return
    const timeout = window.setTimeout(() => setTileStatus('unavailable'), 6000)
    return () => window.clearTimeout(timeout)
  }, [tileStatus])

  return (
    <div className="facility-map-frame" role="region" aria-label={label}>
      <MapContainer center={center} zoom={zoom} bounds={bounds} boundsOptions={boundsOptions} scrollWheelZoom={false} className="facility-map">
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          eventHandlers={{
            tileload: () => setTileStatus('ready'),
            load: () => setTileStatus((status) => status === 'loading' ? 'unavailable' : status),
          }}
        />
        <MapResize />
        {children}
      </MapContainer>
      {tileStatus === 'loading' && <LoadingStatus className="map-status">Loading map…</LoadingStatus>}
      {tileStatus === 'unavailable' && <p className="map-status" role="status">{unavailableMessage}</p>}
    </div>
  )
}
