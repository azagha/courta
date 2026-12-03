import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import FacilityCard from '../components/FacilityCard'
import RequestStatus from '../components/RequestStatus'
import CitySelect from '../components/CitySelect'

const sports = [
  { name: 'Padel', photo: 'padel' },
  { name: 'Tennis', photo: 'tennis' },
  { name: 'Badminton', photo: 'badminton' },
]

export default function Home() {
  const facilities = useFacilities()
  const [city, setCity] = useState('')
  const navigate = useNavigate()

  function explore(event) {
    event.preventDefault()
    const query = city ? '?' + new URLSearchParams({ city }) : ''
    navigate('/facilities' + query)
  }

  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">Find your court.<br /><span>Own your game.</span></h1>
          <p>Padel, tennis &amp; badminton in Jordan.</p>
        </div>
      </section>
      <form className="hero-action panel" onSubmit={explore}>
        <CitySelect facilities={facilities.data} value={city} onChange={setCity} />
        <button className="button primary">Explore courts <span aria-hidden="true">→</span></button>
      </form>
      <section className="home-section" aria-labelledby="sports-title">
        <h2 className="accent" id="sports-title">Racket sports</h2>
        <div className="card-grid">
          {sports.map(({ name, photo }) => (
            <div className="sport-card" key={name}>
              <img alt="" src={'/images/' + photo + '.png'} />
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </section>
      <section className="home-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <h2 className="accent" id="featured-title">Featured facilities</h2>
          <Link className="text-link" to="/facilities">View all courts <span aria-hidden="true">→</span></Link>
        </div>
        <RequestStatus {...facilities}>
          {facilities.data?.length ? (
            <div className="card-grid">
              {facilities.data.slice(0, 3).map((facility) => (
                <FacilityCard key={facility.facility_id} facility={facility} />
              ))}
            </div>
          ) : <p className="status panel" role="status">No facilities are listed yet.</p>}
        </RequestStatus>
      </section>
    </>
  )
}
