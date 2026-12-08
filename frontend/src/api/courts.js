import { request } from './client'

function isCourt(court) {
  return Number.isSafeInteger(court?.court_id)
    && Number.isSafeInteger(court.facility_id)
    && Number.isSafeInteger(court.sport_id)
    && typeof court.court_name === 'string'
    && typeof court.is_active === 'boolean'
}

export async function getFacilityCourts(facilityId, sportId, signal) {
  const facility = '/courts/facility/' + encodeURIComponent(facilityId)
  const path = sportId === undefined ? facility : facility + '/sport/' + encodeURIComponent(sportId)
  const courts = await request(path, { signal, errorMessage: 'Could not load court data.' })
  if (!Array.isArray(courts) || !courts.every(isCourt)) throw new Error('Invalid court list.')

  return courts.filter((court) => court.is_active && court.facility_id === Number(facilityId)
    && (sportId === undefined || court.sport_id === sportId))
}
