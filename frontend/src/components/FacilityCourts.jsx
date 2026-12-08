import React from 'react'
import { Link } from 'react-router-dom'
import RequestStatus, { StatusPanel } from './RequestStatus'
import { FacilityCourtsSkeleton } from './Skeleton'
import { sportCourtsPath, sportPresentation } from './sportPresentation'

const icons = {
  'perforated-paddle': 'M9.5 14.5 4 20l-1.5-1.5L8 13M8 13c-2.2-2.2-.8-5.3 2-8.1 2.8-2.8 6.9-3.3 9-1.2 2.1 2.1 1.6 6.2-1.2 9-2.8 2.8-6.1 4-8.3 1.8ZM11 10h.01m2-3h.01m2 4h.01m2-4h.01',
  racket: 'M9.6 14.4 4 20l-1.6-1.6L8 12.8m1.6 1.6c2.2 2.2 6.1 1 8.8-1.7 2.8-2.8 3.3-6.7 1.2-8.8-2.1-2.1-6-.8-8.8 2C8 8.7 7.4 12.2 9.6 14.4ZM13 4.4l6.4 6.4m-9.4-4 6.8 6.8m-.1-10.3-8 8m11.6-6.3-9 9',
  shuttlecock: 'M6.3 14.7a3.1 3.1 0 0 0 0 4.4l.6.6a3.1 3.1 0 0 0 4.4 0l2.1-2.1-5-5-2.1 2.1Zm2.1-2.1 5-9.1 2.5 2.1 3.7-1.2-1.2 3.7 2.1 2.5-7.1 7M10 14.2l5.9-8.6m-3.9 10.6 6.4-8.1',
  paddle: 'M8.5 13.7 4 20l-1.5-1.5 5.3-5.4m.7.6 1.8 1.8c.8.8 2 .8 2.8 0l6.1-6.1c.8-.8.8-2.1 0-2.9L16.4 3.7c-.8-.8-2.1-.8-2.9 0L7.4 9.8c-.8.8-.8 2.1 0 2.9l1.1 1Zm8-1.6 2.6-2.6',
  court: 'M6 3.5h12v17H6zm0 8.5h12M6 8h12M6 16h12m-6-8v8',
}

function groupCourts(courts) {
  const groups = new Map()
  for (const court of courts) {
    const group = groups.get(court.sport_id)
    if (group) group.push(court)
    else groups.set(court.sport_id, [court])
  }
  return [...groups]
}

export default function FacilityCourts({ courts, sportId, sportNames, sportsLoading, selectedId, onSelect }) {
  const scoped = sportId !== undefined
  const loading = courts.loading || (Boolean(courts.data?.length) && sportsLoading)
  const groups = loading ? [] : groupCourts(courts.data ?? [])

  return (
    <section className="reservation-step panel" aria-labelledby="reservation-courts-title">
      <h2 id="reservation-courts-title">Choose a court</h2>
      <RequestStatus {...courts} loading={loading} errorTitle="We couldn’t load the courts" placeholder={<FacilityCourtsSkeleton />}>
        {groups.length ? (
          <fieldset className="reservation-sport-groups" aria-labelledby="reservation-courts-title">
            {groups.map(([id, sportCourts]) => {
              const name = sportNames.get(id)
              const headingId = `reservation-sport-${id}`
              const count = sportCourts.length
              return (
                <section className="reservation-sport-group" key={id} aria-labelledby={headingId}>
                  <div className="reservation-sport-heading">
                    <span className="reservation-sport-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                        <path d={icons[sportPresentation(name).icon]} />
                      </svg>
                    </span>
                    <h3 id={headingId}>{name}</h3>
                    <span className="reservation-sport-count">{count} {count === 1 ? 'court' : 'courts'}</span>
                  </div>
                  <div className="reservation-court-grid">
                    {sportCourts.map((court) => (
                      <label className="reservation-court" key={court.court_id}>
                        <input type="radio" className="visually-hidden" name="court" value={court.court_id}
                          checked={selectedId === court.court_id} onChange={() => onSelect(court.court_id)} />
                        <span className="reservation-court-icon" aria-hidden="true" />
                        <span className="reservation-court-copy"><strong>{court.court_name}</strong><span>{name}</span></span>
                        <span className="reservation-court-check" aria-hidden="true" />
                      </label>
                    ))}
                  </div>
                </section>
              )
            })}
          </fieldset>
        ) : (
          <StatusPanel title={scoped ? 'No active courts for this sport' : 'No active courts are listed yet'}>
            {scoped && <Link className="button secondary" to={sportCourtsPath(sportId)}>Find another facility</Link>}
          </StatusPanel>
        )}
      </RequestStatus>
    </section>
  )
}
