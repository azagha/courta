import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import MotionCard from '../motion/MotionCard'
import useScrollReveal from '../motion/useScrollReveal'
import useSports from '../api/useSports'
import RequestStatus, { StatusPanel } from './RequestStatus'
import { SportsSkeleton } from './Skeleton'
import { sportCourtsPath, sportPresentation } from './sportPresentation'

export default function SportSelector() {
  const sports = useSports()
  const sectionTitle = useScrollReveal()

  return (
    <section className="home-section" aria-labelledby="sports-title">
      <div className="section-heading" ref={sectionTitle}>
        <h2 className="section-title" id="sports-title">Racket sports</h2>
        <Link className="text-link" to="/sports">View all sports <span className="motion-arrow" aria-hidden="true">→</span></Link>
      </div>
      <RequestStatus {...sports} errorTitle="We couldn’t load the sports" placeholder={<SportsSkeleton selector />}>
        {sports.data?.length ? <SportChoices sports={sports.data} /> : <StatusPanel title="No sports are listed yet" />}
      </RequestStatus>
    </section>
  )
}

function SportChoices({ sports }) {
  const options = [...sports].sort((a, b) => sportPresentation(a.name).order - sportPresentation(b.name).order)
  const [selectedId, setSelectedId] = useState(options[0].sport_id)
  const selected = options.find(({ sport_id }) => sport_id === selectedId) ?? options[0]
  const stage = useScrollReveal()

  return (
    <div className="sport-selector">
      <fieldset className="sport-options">
        <legend className="visually-hidden">Choose a racket sport</legend>
        {options.map((sport, index) => (
          <MotionCard className="sport-option" surfaceClassName="panel" key={sport.sport_id} index={index}>
            <label className="sport-option-label">
              <input className="visually-hidden" type="radio" name="court-sport" value={sport.sport_id}
                checked={selected.sport_id === sport.sport_id} onChange={() => setSelectedId(sport.sport_id)} />
              <img src={sportPresentation(sport.name).thumbnail} alt="" loading="lazy" />
              <span>{sport.name}</span>
              <span className="motion-arrow" aria-hidden="true">→</span>
            </label>
          </MotionCard>
        ))}
      </fieldset>
      <div className="sport-stage panel" ref={stage}>
        <div className="sport-stage-photos" aria-hidden="true">
          {options.map((sport) => {
            const { src, srcSet } = sportPresentation(sport.name)
            return (
              <img key={sport.sport_id} src={src} srcSet={srcSet} sizes={srcSet ? '(max-width: 750px) 92vw, 900px' : undefined}
                className={selected.sport_id === sport.sport_id ? 'sport-photo-active' : ''} alt="" loading="lazy" />
            )
          })}
        </div>
        <div className="sport-stage-copy">
          <div className="sport-stage-description" aria-live="polite">
            <div key={selected.sport_id} className="sport-stage-text">
              <h3>{selected.name}</h3>
              <p>{sportPresentation(selected.name).description || 'Find a facility in the court directory.'}</p>
            </div>
          </div>
          <div className="sport-stage-action">
            <Link className="button primary" to={sportCourtsPath(selected.sport_id)} aria-describedby="sports-directory-scope">
              Explore courts <span className="motion-arrow" aria-hidden="true">→</span>
            </Link>
            <p id="sports-directory-scope">Find facilities offering this sport.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
