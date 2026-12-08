import { request } from './client'

const results = new Map()
const pending = new Map()

function isSport(sport) {
  return Number.isSafeInteger(sport?.sport_id) && typeof sport.name === 'string'
}

export function cachedSports(id) {
  if (id === undefined) return results.get(undefined)
  return results.get(undefined)?.find((sport) => sport.sport_id === id) ?? results.get(id)
}

export function loadSports(id) {
  const cached = cachedSports(id)
  if (cached !== undefined) return Promise.resolve(cached)
  if (pending.has(id)) return pending.get(id)

  const path = id === undefined ? '/sports/' : `/sports/${id}`
  const load = request(path, { errorMessage: 'Could not load sports data.' })
    .then((data) => {
      const valid = id === undefined
        ? Array.isArray(data) && data.every(isSport)
        : isSport(data) && data.sport_id === id
      if (!valid) throw new Error('Invalid sports data.')
      results.set(id, data)
      return data
    })
    .finally(() => pending.delete(id))
  pending.set(id, load)
  return load
}
