import React from 'react'
import { Link, useParams } from 'react-router-dom'
import useSports from '../api/useSports'
import RequestStatus, { StatusPanel } from '../components/RequestStatus'
import { SportsSkeleton } from '../components/Skeleton'
import { parseSportId, sportCourtsPath, sportPresentation } from '../components/sportPresentation'
import MotionCard from '../motion/MotionCard'
import Explore from './Explore'

export default function ExploreSports() {
  const sports = useSports()

  return (
    <section className="explore-page" aria-labelledby="sports-directory-title">
      <div className="explore-intro">
        <div className="page-heading">
          <h1 id="sports-directory-title">Explore sports</h1>
          <p>Choose a racket sport to explore courts across Jordan.</p>
        </div>
      </div>
      <div className="sports-directory-content">
        <RequestStatus {...sports} errorTitle="We couldn’t load the sports" placeholder={<SportsSkeleton />}>
          {sports.data?.length ? (
            <div className="card-grid sports-results">
              {sports.data.map((sport, index) => {
                const { src, srcSet } = sportPresentation(sport.name)
                return (
                  <MotionCard className="facility-card sport-directory-card" surfaceClassName="panel" key={sport.sport_id} index={index}>
                    <div className="facility-photo">
                      <img src={src} srcSet={srcSet} sizes={srcSet ? '(max-width: 560px) 92vw, 460px' : undefined} alt="" loading="lazy" />
                    </div>
                    <div className="facility-card-body">
                      <h2>{sport.name}</h2>
                      <Link className="button primary sport-directory-action" to={sportCourtsPath(sport.sport_id)}
                        aria-label={`Explore courts for ${sport.name}`}>
                        Explore courts <span className="motion-arrow" aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </MotionCard>
                )
              })}
            </div>
          ) : <StatusPanel title="No sports are listed yet" />}
        </RequestStatus>
      </div>
    </section>
  )
}

function SportNotFound() {
  return (
    <section className="state-page panel">
      <h1>Sport not found</h1>
      <Link className="button secondary action-back" to="/sports">Explore sports</Link>
    </section>
  )
}

function SportCourtsRequest({ id }) {
  const sport = useSports(id)
  if (sport.error?.status === 404) return <SportNotFound />

  return (
    <RequestStatus {...sport} errorTitle="We couldn’t load this sport" loadingMessage="Loading sport…">
      {sport.data && <Explore sport={sport.data} />}
    </RequestStatus>
  )
}

export function SportCourts() {
  const { sportId } = useParams()
  const id = parseSportId(sportId)
  if (id === undefined) return <SportNotFound />
  return <SportCourtsRequest key={id} id={id} />
}
