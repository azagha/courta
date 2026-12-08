import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import useSports from '../api/useSports'
import FacilityCard from '../components/FacilityCard'
import RequestStatus, { StatusPanel } from '../components/RequestStatus'
import CitySelect from '../components/CitySelect'
import SportSelect from '../components/SportSelect'
import DiscoveryMap from '../components/DiscoveryMap'
import { FacilityCardsSkeleton } from '../components/Skeleton'
import { parseSportId } from '../components/sportPresentation'
import useScrollReveal from '../motion/useScrollReveal'

export default function Explore({ sport }) {
  return sport ? <ExploreResults sport={sport} /> : <ExploreDirectory />
}

function ExploreDirectory() {
  const sports = useSports()
  return <ExploreResults sports={sports} />
}

function ExploreResults({ sport, sports }) {
  const [params, setParams] = useSearchParams()
  const sportId = sport?.sport_id ?? parseSportId(params.get('sport_id'))
  const selectedSport = sport ?? sports?.data?.find(({ sport_id }) => sport_id === sportId)
  const facilities = useFacilities(undefined, { sportId })
  const resultsHeading = useScrollReveal()
  const city = params.get('city') || ''
  const sort = params.get('sort') || ''
  const mapView = params.get('view') === 'map'
  const list = facilities.data || []
  const visible = list.filter((facility) => !city || facility.city === city)
  const noCityMatches = city && list.length > 0
  const hasFilters = city || sort || (sports && params.has('sport_id'))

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
    if (sports) next.delete('sport_id')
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
      {sport && (
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/sports"><span aria-hidden="true">←</span> Explore sports</Link>
        </nav>
      )}
      <div className="explore-intro">
        <div className="page-heading">
          <h1 id="explore-title">{sport ? `${sport.name} courts` : 'Find your next court'}</h1>
          <p>{sport ? `Find facilities with active ${sport.name.toLowerCase()} courts.`
            : 'Browse racket sports facilities across Jordan.'}</p>
        </div>
      </div>
      <div className={`filter-bar panel${sports ? ' filter-bar-sports' : ''}`} role="group" aria-label="Court filters">
        <CitySelect facilities={list} value={city} onChange={(value) => setFilter('city', value)} />
        {sports && <SportSelect sports={sports.data} sportId={sportId} loading={sports.loading}
          onChange={(value) => setFilter('sport_id', value)} />}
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
        {hasFilters && <button className="text-link filter-reset" type="button" onClick={clearFilters}>Clear filters</button>}
        {sports?.loading && <p className="visually-hidden" role="status">Loading sports…</p>}
        {sports?.error && (
          <div className="sport-filter-status">
            <p role="alert">We couldn’t load the sports.</p>
            <button className="button secondary" type="button" onClick={sports.retry}>Retry sports</button>
          </div>
        )}
        {sports?.data?.length === 0 && <p className="sport-filter-status" role="status">No sports are listed yet.</p>}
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
          mapView ? <DiscoveryMap key={`${sportId ?? ''}:${city}`} facilities={visible} sportId={sportId} /> : <div className="card-grid">
            {visible.map((facility, index) => <FacilityCard key={facility.facility_id} facility={facility} index={index} sportId={sportId} />)}
          </div>
        ) : noCityMatches ? (
          <StatusPanel
            title="No facilities match this location"
            message="Choose a different city or browse all locations."
          >
            <button className="button secondary" type="button" onClick={() => setFilter('city', '')}>Show all cities</button>
          </StatusPanel>
        ) : sportId !== undefined ? (
          <StatusPanel
            title={selectedSport ? `No facilities offer ${selectedSport.name.toLowerCase()} yet` : 'No facilities match this sport'}
            message="Choose another sport to find a court."
          >
            {sport ? <Link className="button secondary" to="/sports">Explore sports</Link>
              : <button className="button secondary" type="button" onClick={() => setFilter('sport_id', '')}>Show all sports</button>}
          </StatusPanel>
        ) : <StatusPanel title="No facilities are listed yet" />}
      </RequestStatus>
    </section>
  )
}
