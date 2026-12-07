import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import MotionCard from '../motion/MotionCard'
import useScrollReveal from '../motion/useScrollReveal'

const sports = [
  { name: 'Padel', photo: 'padel', description: 'Quick reactions, glass-wall rallies, and a game built for doubles.' },
  { name: 'Tennis', photo: 'tennis', description: 'Find your rhythm from the baseline, build the point, then take the net.' },
  { name: 'Badminton', photo: 'badminton', description: 'Fast footwork and sharp placement turn every rally into a test of timing.' },
]

export default function SportSelector() {
  const [selected, setSelected] = useState(sports[0])
  const sectionTitle = useScrollReveal()
  const stage = useScrollReveal()

  return (
    <section className="home-section" aria-labelledby="sports-title">
      <h2 className="section-title" id="sports-title" ref={sectionTitle}>Racket sports</h2>
      <div className="sport-selector">
        <fieldset className="sport-options">
          <legend className="visually-hidden">Choose a racket sport</legend>
          {sports.map((sport, index) => (
            <MotionCard className="sport-option" surfaceClassName="panel" key={sport.photo} index={index}>
              <label className="sport-option-label">
                <input className="visually-hidden" type="radio" name="court-sport" value={sport.photo}
                  checked={selected === sport} onChange={() => setSelected(sport)} />
                <img src={`/images/${sport.photo === 'padel' ? 'padel-768' : sport.photo}.webp`} alt="" loading="lazy" />
                <span>{sport.name}</span>
                <span className="motion-arrow" aria-hidden="true">→</span>
              </label>
            </MotionCard>
          ))}
        </fieldset>
        <div className="sport-stage panel" ref={stage}>
          <div className="sport-stage-photos" aria-hidden="true">
            {sports.map((sport) => (
              <img key={sport.photo} src={`/images/${sport.photo}.webp`}
                srcSet={sport.photo === 'padel' ? '/images/padel-768.webp 768w, /images/padel.webp 1728w' : undefined}
                sizes={sport.photo === 'padel' ? '(max-width: 750px) 92vw, 900px' : undefined}
                className={selected === sport ? 'sport-photo-active' : ''} alt="" loading="lazy" />
            ))}
          </div>
          <div className="sport-stage-copy">
            <div className="sport-stage-description" aria-live="polite">
              <div key={selected.photo} className="sport-stage-text">
                <h3>{selected.name}</h3>
                <p>{selected.description}</p>
              </div>
            </div>
            <div className="sport-stage-action">
              <Link className="button primary" to="/facilities" aria-describedby="sports-directory-scope">
                Explore courts <span className="motion-arrow" aria-hidden="true">→</span>
              </Link>
              <p id="sports-directory-scope">Browse the full facility directory.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
