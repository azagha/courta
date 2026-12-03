import React from 'react'
import { useSearchParams } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import FacilityCard from '../components/FacilityCard'
import RequestStatus from '../components/RequestStatus'
import CitySelect from '../components/CitySelect'

export default function Explore() {
  const facilities = useFacilities()
  const [params, setParams] = useSearchParams()
  const city = params.get('city') || ''
  const sort = params.get('sort') || ''
  const list = facilities.data || []
  const visible = list.filter((facility) => !city || facility.city === city)

  function setFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  if (sort === 'asc' || sort === 'desc') {
    visible.sort((a, b) => sort === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name))
  }

  return (
    <section className="explore-page" aria-labelledby="explore-title">
      <div className="page-heading">
        <h1 id="explore-title">Find your next court</h1>
        <p>Explore racket sports facilities across Jordan.</p>
      </div>
      <div className="filter-bar panel">
        <CitySelect facilities={list} value={city} onChange={(value) => setFilter('city', value)} />
      </div>
      <div className="results-heading">
        <h2>Court results</h2>
        <label>
          Sort by
          <select value={sort} onChange={(event) => setFilter('sort', event.target.value)}>
            <option value="">Default order</option>
            <option value="asc">Name A–Z</option>
            <option value="desc">Name Z–A</option>
          </select>
        </label>
      </div>
      <RequestStatus {...facilities}>
        {visible.length ? (
          <div className="card-grid">
            {visible.map((facility) => <FacilityCard key={facility.facility_id} facility={facility} />)}
          </div>
        ) : <p className="status panel" role="status">{city && list.length ? 'No facilities match this city.' : 'No facilities are listed yet.'}</p>}
      </RequestStatus>
    </section>
  )
}
