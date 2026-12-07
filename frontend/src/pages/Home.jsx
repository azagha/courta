import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useFacilities from '../api/useFacilities'
import FacilityCard from '../components/FacilityCard'
import RequestStatus, { StatusPanel } from '../components/RequestStatus'
import CitySelect from '../components/CitySelect'
import SportSelector from '../components/SportSelector'
import { FacilityCardsSkeleton } from '../components/Skeleton'
import { useAuth } from '../auth/AuthProvider'
import useHeroParallax from '../motion/useHeroParallax'
import useScrollReveal from '../motion/useScrollReveal'

export default function Home({ introActive }) {
  const facilities = useFacilities()
  const { status, user } = useAuth()
  const [city, setCity] = useState('')
  const navigate = useNavigate()
  const heroPhoto = useHeroParallax()
  const featuredHeading = useScrollReveal()
  const entrance = introActive ? 'hero-awaiting-intro' : 'hero-entering'
  const signedIn = status === 'signedIn'
  const firstName = signedIn ? user?.first_name?.trim() : ''

  function explore(event) {
    event.preventDefault()
    const query = city ? '?' + new URLSearchParams({ city }) : ''
    navigate('/facilities' + query)
  }

  return (
    <>
      <section className={`home-hero ${entrance}`} aria-labelledby="home-title">
        <img
          ref={heroPhoto}
          className="hero-photo"
          src="/images/padel.webp"
          srcSet="/images/padel-768.webp 768w, /images/padel.webp 1728w"
          sizes="(min-width: 1312px) 1248px, 100vw"
          alt=""
          fetchPriority="high"
        />
        <div className="hero-copy">
          <h1 id="home-title">
            <span className="hero-line">{signedIn ? (firstName ? 'Welcome back,' : 'Welcome back.') : 'Find your court.'}</span>{' '}
            <span className="hero-line">{firstName ? `${firstName}.` : 'Own your game.'}</span>
          </h1>
          <p>{signedIn ? 'Your next match awaits.' : 'Explore padel, tennis and badminton courts across Jordan.'}</p>
        </div>
      </section>
      <form className={`hero-action panel ${entrance}`} onSubmit={explore} aria-label="Find courts by location">
        <CitySelect facilities={facilities.data} value={city} onChange={setCity} />
        <button className="button primary">Explore courts <span className="motion-arrow" aria-hidden="true">→</span></button>
      </form>
      <SportSelector />
      <section className="home-section" aria-labelledby="featured-title">
        <div className="section-heading" ref={featuredHeading}>
          <h2 className="section-title" id="featured-title">Featured facilities</h2>
          <Link className="text-link" to="/facilities">View all courts <span className="motion-arrow" aria-hidden="true">→</span></Link>
        </div>
        <RequestStatus {...facilities} placeholder={<FacilityCardsSkeleton />}>
          {facilities.data?.length ? (
            <div className="card-grid">
              {facilities.data.slice(0, 3).map((facility, index) => (
                <FacilityCard key={facility.facility_id} facility={facility} index={index} />
              ))}
            </div>
          ) : <StatusPanel title="No facilities are listed yet" />}
        </RequestStatus>
      </section>
    </>
  )
}
