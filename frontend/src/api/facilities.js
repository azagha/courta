import { request } from './client'

function get(path, signal) {
  return request(path, { signal, errorMessage: 'Could not load facility data.' })
}

export async function getFacilities(signal, sportId) {
  const search = sportId === undefined ? '' : '?' + new URLSearchParams({ sport_id: sportId })
  const facilities = await get('/facilities/' + search, signal)
  if (!Array.isArray(facilities)) throw new Error('Invalid facility list.')
  return facilities
}

export async function getFacility(id, signal) {
  const facility = await get('/facilities/' + encodeURIComponent(id), signal)
  if (!facility || typeof facility.name !== 'string') {
    throw new Error('Invalid facility details.')
  }
  return facility
}
