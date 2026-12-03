const apiBase = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')

async function get(path, signal) {
  const response = await fetch(apiBase + path, {
    method: 'GET',
    signal,
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    const error = new Error('Could not load facility data.')
    error.status = response.status
    throw error
  }
  return response.json()
}

export async function getFacilities(signal) {
  const facilities = await get('/facilities/', signal)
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
