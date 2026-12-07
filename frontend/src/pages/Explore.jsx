import React from 'react'
import { useSearchParams } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import FacilityCard from '../components/FacilityCard'
import RequestStatus, { StatusPanel } from '../components/RequestStatus'
import CitySelect from '../components/CitySelect'
import DiscoveryMap from '../components/DiscoveryMap'
import { FacilityCardsSkeleton } from '../components/Skeleton'
import useScrollReveal from '../motion/useScrollReveal'

export default function Explore() {
  const facilities = useFacilities()
  const resultsHeading = useScrollReveal()
  const [params, setParams] = useSearchParams()
  const city = params.get('city') || ''
  const sort = params.get('sort') || ''
  const mapView = params.get('view') === 'map'
  const list = facilities.data || []
  const visible = list.filter((facility) => !city || facility.city === city)

  function setFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  function clearFilters() {
    const next = new URLSearchParams(params)
    next.delete('city')
    next.delete('sort')
    setParams(next, { replace: true })
  }

  function setView(showMap) {
    if (showMap === mapView) return
    const next = new URLSearchParams(params)
    if (showMap) next.set('view', 'map')
    else next.delete('view')
    setParams(next)
  }

  if (sort === 'asc' || sort === 'desc') {
    visible.sort((a, b) => sort === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name))
  }

  return (
    <section className="explore-page" aria-labelledby="explore-title">
      <div className="explore-intro">
        <div className="page-heading">
          <h1 id="explore-title">Find your next court</h1>
          <p>Browse racket sports facilities across Jordan.</p>
        </div>
      </div>
      <div className="filter-bar panel" role="group" aria-label="Court filters">
        <CitySelect facilities={list} value={city} onChange={(value) => setFilter('city', value)} />
        <label className="select-field sort-select">
          <span className="select-content">
            <span className="field-label">Sort by</span>
            <select value={sort} onChange={(event) => setFilter('sort', event.target.value)}>
              <option value="">Default order</option>
              <option value="asc">Name A–Z</option>
              <option value="desc">Name Z–A</option>
            </select>
          </span>
        </label>
        {(city || sort) && <button className="text-link filter-reset" type="button" onClick={clearFilters}>Clear filters</button>}
      </div>
      <div className="results-heading" ref={resultsHeading}>
        <h2 className="section-title">Court results</h2>
        <div className="discovery-tools">
          {facilities.data && (
            <p role="status">{visible.length} {visible.length === 1 ? 'facility' : 'facilities'}{city && ` in ${city}`}</p>
          )}
          <div className="discovery-toggle" role="group" aria-label="Results view">
            <button type="button" aria-pressed={!mapView} onClick={() => setView(false)}>
              <span className="discovery-list-icon" aria-hidden="true" /> List view
            </button>
            <button type="button" aria-pressed={mapView} onClick={() => setView(true)}>
              <span className="location-pin" aria-hidden="true" /> Map view
            </button>
          </div>
        </div>
      </div>
      <RequestStatus {...facilities} placeholder={<FacilityCardsSkeleton mapView={mapView} />}>
        {visible.length ? (
          mapView ? <DiscoveryMap key={city} facilities={visible} /> : <div className="card-grid">
            {visible.map((facility, index) => <FacilityCard key={facility.facility_id} facility={facility} index={index} />)}
          </div>
        ) : (
          <StatusPanel
            title={city && list.length ? 'No facilities match this location' : 'No facilities are listed yet'}
            message={city && list.length ? 'Choose a different city or browse all locations.' : undefined}
          >
            {city && list.length > 0 && (
              <button className="button secondary" type="button" onClick={() => setFilter('city', '')}>Show all cities</button>
            )}
          </StatusPanel>
        )}
      </RequestStatus>
    </section>
  )
}
