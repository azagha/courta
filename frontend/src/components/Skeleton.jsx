import React from 'react'

function Skeleton({ className = '', width }) {
  return <span className={`skeleton ${className}`} style={width ? { width } : undefined} />
}

function SkeletonRegion({ children, message, className = '' }) {
  return (
    <div className={`skeleton-region ${className}`}>
      <p className="visually-hidden" role="status">{message}</p>
      <div aria-hidden="true">{children}</div>
    </div>
  )
}

export function FacilityCardsSkeleton({ mapView = false }) {
  const cards = Array.from({ length: 3 }, (_, index) => (
    <div className="facility-card" key={index}>
      <div className="motion-card-surface panel">
        <Skeleton className="facility-photo skeleton-media" />
        <div className="facility-card-body">
          <Skeleton className="skeleton-card-title" width="70%" />
          <Skeleton className="skeleton-card-city" width="42%" />
          <div className="facility-card-link"><Skeleton width="46%" /></div>
          {mapView && <div className="discovery-locate"><Skeleton width="54%" /></div>}
        </div>
      </div>
    </div>
  ))

  return (
    <SkeletonRegion message="Finding your court…" className="request-loading">
      {mapView ? (
        <div className="discovery-layout">
          <div className="discovery-map panel"><Skeleton className="facility-map skeleton-media" /></div>
          <div className="discovery-results">{cards}</div>
        </div>
      ) : <div className="card-grid">{cards}</div>}
    </SkeletonRegion>
  )
}

export function SportsSkeleton({ selector = false }) {
  return (
    <SkeletonRegion message="Loading sports…">
      {selector ? (
        <div className="sport-selector">
          <div className="sport-options">
            {[0, 1, 2].map((index) => (
              <div className="sport-option panel sport-option-label" key={index}>
                <Skeleton className="skeleton-sport-thumb" />
                <Skeleton width="75%" />
              </div>
            ))}
          </div>
          <div className="sport-stage panel">
            <div className="skeleton-field">
              <Skeleton className="skeleton-page-title" width="38%" />
              <Skeleton width="65%" />
              <Skeleton className="skeleton-control" width="150px" />
            </div>
          </div>
        </div>
      ) : (
        <div className="card-grid sports-results">
          {[0, 1, 2].map((index) => (
            <div className="facility-card sport-directory-card" key={index}>
              <div className="motion-card-surface panel">
                <Skeleton className="facility-photo skeleton-media" />
                <div className="facility-card-body">
                  <Skeleton className="skeleton-card-title" width="55%" />
                  <Skeleton className="sport-directory-action" width="130px" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </SkeletonRegion>
  )
}

export function FacilityDetailSkeleton() {
  return (
    <SkeletonRegion message="Loading court details…">
      <div className="detail-heading">
        <Skeleton className="skeleton-page-title" width="min(65%, 490px)" />
        <Skeleton className="skeleton-detail-city" width="85px" />
      </div>
      <div className="detail-layout">
        <div className="detail-photo"><Skeleton className="facility-photo skeleton-media" /></div>
        <div className="detail-summary">
          <div className="facility-booking panel">
            <Skeleton className="skeleton-section-title" width="58%" />
            <div className="detail-facts">
              {[0, 1].map((index) => <div className="skeleton-field" key={index}><Skeleton width="44%" /><Skeleton width="65%" /></div>)}
            </div>
            <div className="booking-action skeleton-field">
              <Skeleton width="76%" />
              <Skeleton className="skeleton-control" />
            </div>
          </div>
          <div className="detail-about panel skeleton-field">
            <Skeleton className="skeleton-section-title" width="67%" />
            <Skeleton />
            <Skeleton width="82%" />
          </div>
        </div>
      </div>
      <div className="detail-location">
        <Skeleton className="skeleton-section-title" width="95px" />
        <div className="facility-location panel"><Skeleton className="facility-map skeleton-media" /></div>
      </div>
    </SkeletonRegion>
  )
}

export function FacilityCourtsSkeleton() {
  return (
    <SkeletonRegion message="Loading active courts…">
      <div className="reservation-sport-groups">
        <div className="reservation-sport-heading">
          <Skeleton className="reservation-sport-icon" />
          <Skeleton width="78px" />
          <Skeleton className="reservation-sport-count" width="45px" />
        </div>
        <div className="reservation-court-grid">
          {[0, 1].map((index) => (
            <div className="reservation-court" key={index}>
              <Skeleton className="reservation-court-icon" />
              <div className="skeleton-field"><Skeleton width="85%" /><Skeleton width="45%" /></div>
              <Skeleton className="reservation-court-check" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonRegion>
  )
}

export function BookingSkeleton() {
  return (
    <SkeletonRegion message="Loading booking details…">
      <Skeleton className="skeleton-page-title" width="min(78%, 355px)" />
      <Skeleton className="skeleton-detail-city" width="min(95%, 440px)" />
    </SkeletonRegion>
  )
}

export function ProfileSkeleton() {
  return (
    <section className="profile-page" aria-labelledby="profile-title">
      <div className="page-heading"><h1 id="profile-title">My account</h1></div>
      <SkeletonRegion message="Loading your profile…">
        <div className="profile-layout">
          <div className="profile-nav panel">
            {[0, 1, 2].map((index) => (
              <div className={`profile-nav-item${index === 2 ? ' profile-signout' : ''}`} key={index}><Skeleton width="65%" /></div>
            ))}
          </div>
          <div className="profile-content">
            <div className="profile-user panel">
              <Skeleton className="profile-initials" />
              <div className="skeleton-field"><Skeleton className="skeleton-section-title" width="75%" /><Skeleton width="46%" /></div>
              <div className="profile-joined"><Skeleton width="84px" /><Skeleton width="105px" /></div>
            </div>
            <div className="profile-details panel">
              <Skeleton className="skeleton-section-title" width="min(68%, 240px)" />
              <dl>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <div key={index}><dt><Skeleton width="45%" /></dt><dd><Skeleton width="66%" /></dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </SkeletonRegion>
    </section>
  )
}
