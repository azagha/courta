import React, { useMemo, useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Marker, useMap } from 'react-leaflet'
import CourtMap, { courtPin, getCourtPosition } from './CourtMap'
import FacilityCard, { FacilityPhoto, facilityPath } from './FacilityCard'

const defaultPin = courtPin()
const activePin = courtPin(true)
const overview = { padding: [34, 34], maxZoom: 13 }
const reducedMotion = '(prefers-reduced-motion: reduce)'

function showPreview(element) {
  if (!element) return
  element.focus({ preventScroll: true })
  element.scrollIntoView({ block: 'nearest', behavior: window.matchMedia(reducedMotion).matches ? 'instant' : 'smooth' })
}

function FocusCourt({ position }) {
  const map = useMap()
  const [lat, lng] = position || []

  useEffect(() => {
    if (lat === undefined) return
    const zoom = Math.max(map.getZoom(), 15)
    if (window.matchMedia(reducedMotion).matches) map.setView([lat, lng], zoom, { animate: false })
    else map.flyTo([lat, lng], zoom, { duration: .65 })
  }, [lat, lng, map])

  return null
}

function DiscoveryPreview({ facility, onClose, previewRef, sportId }) {
  return (
    <section className="discovery-preview panel" aria-label="Selected court" tabIndex={-1} ref={previewRef}>
      <FacilityPhoto facility={facility} />
      <div className="discovery-preview-copy">
        <h3>{facility.name}</h3>
        {facility.city && <p>{facility.city}</p>}
        <Link to={facilityPath(facility.facility_id, sportId)} className="button primary">View court <span className="motion-arrow" aria-hidden="true">→</span></Link>
      </div>
      <button type="button" className="discovery-preview-close" aria-label="Close court preview" onClick={onClose}>×</button>
    </section>
  )
}

export default function DiscoveryMap({ facilities, sportId }) {
  const [pointerId, setPointerId] = useState(null)
  const [focusId, setFocusId] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const preview = useRef(null)
  const previewTrigger = useRef(null)
  const locations = useMemo(() => new Map(facilities.flatMap((facility) => {
    const position = getCourtPosition(facility)
    return position ? [[facility.facility_id, { facility, position }]] : []
  })), [facilities])
  const selected = locations.get(selectedId)

  useEffect(() => {
    if (selectedId !== null) showPreview(preview.current)
  }, [selectedId])

  function selectCourt(id, trigger) {
    previewTrigger.current = trigger
    setSelectedId(id)
    if (id === selectedId) showPreview(preview.current)
  }

  function closePreview() {
    setSelectedId(null)
    previewTrigger.current?.focus({ preventScroll: true })
  }

  return (
    <div className="discovery-layout">
      <div className="discovery-map panel">
        {locations.size ? (
          <>
            <CourtMap label="Map of court results" bounds={[...locations.values()].map(({ position }) => position)}
              boundsOptions={overview} unavailableMessage="Map tiles are unavailable. Court markers are still selectable.">
              <FocusCourt position={selected?.position} />
              {[...locations].map(([id, { facility, position }]) => {
                const highlighted = id === pointerId || id === focusId || id === selectedId
                return (
                  <Marker key={id} position={position} icon={highlighted ? activePin : defaultPin}
                    title={facility.name} alt={facility.name} zIndexOffset={highlighted ? 500 : 0}
                    eventHandlers={{ click: (event) => selectCourt(id, event.target.getElement()) }} />
                )
              })}
            </CourtMap>
            <p className="visually-hidden" role="status">{selected ? `${selected.facility.name} selected on the map.` : ''}</p>
            {selected && <DiscoveryPreview facility={selected.facility} onClose={closePreview} previewRef={preview} sportId={sportId} />}
          </>
        ) : (
          <div className="discovery-map-empty">
            <span className="location-pin" aria-hidden="true" />
            <p>These courts don’t have coordinates yet.</p>
            <p>Open a facility from the results to see its details.</p>
          </div>
        )}
      </div>
      <div className="discovery-results">
        {facilities.map((facility, index) => {
          const id = facility.facility_id
          return (
            <div className="discovery-result" key={id} data-selected={selectedId === id || undefined}
              onMouseEnter={() => setPointerId(id)} onMouseLeave={() => setPointerId(null)}
              onFocus={() => setFocusId(id)} onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFocusId(null)
              }}>
              <FacilityCard facility={facility} index={index} sportId={sportId} mapAction={locations.has(id) ? (
                <button type="button" className="discovery-locate" onClick={(event) => selectCourt(id, event.currentTarget)}
                  aria-label={`Show ${facility.name} on map`}>
                  <span className="location-pin" aria-hidden="true" /> Show on map
                </button>
              ) : <span className="discovery-locate">Location unavailable on map</span>} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
