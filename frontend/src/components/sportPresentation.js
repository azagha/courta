// Local photography and editorial copy for names supplied by the sports API.
const presentation = new Map([
  ['padel', {
    order: 0,
    icon: 'perforated-paddle',
    src: '/images/padel.webp',
    thumbnail: '/images/padel-768.webp',
    srcSet: '/images/padel-768.webp 768w, /images/padel.webp 1728w',
    description: 'Quick reactions, glass-wall rallies, and a game built for doubles.',
  }],
  ['tennis', {
    order: 1,
    icon: 'racket',
    src: '/images/tennis.webp',
    thumbnail: '/images/tennis.webp',
    description: 'Find your rhythm from the baseline, build the point, then take the net.',
  }],
  ['badminton', {
    order: 2,
    icon: 'shuttlecock',
    src: '/images/badminton.webp',
    thumbnail: '/images/badminton.webp',
    description: 'Fast footwork and sharp placement turn every rally into a test of timing.',
  }],
  ['pickleball', {
    order: 3,
    icon: 'paddle',
    src: '/images/pickleball.webp',
    thumbnail: '/images/pickleball-768.webp',
    srcSet: '/images/pickleball-768.webp 768w, /images/pickleball.webp 1280w',
    description: 'Play quick exchanges at the kitchen line, where placement can win the point.',
  }],
])

const fallback = {
  order: 4,
  icon: 'court',
  src: '/images/court-backdrop.webp',
  thumbnail: '/images/court-backdrop-768.webp',
  srcSet: '/images/court-backdrop-768.webp 768w, /images/court-backdrop.webp 1440w',
}

export function sportPresentation(name) {
  return presentation.get(name.trim().toLowerCase()) ?? fallback
}

export function sportCourtsPath(sportId) {
  return `/sports/${sportId}/courts`
}

export function parseSportId(value) {
  if (typeof value !== 'string' || !/^-?\d+$/.test(value)) return undefined
  const id = Number(value)
  return Number.isSafeInteger(id) ? id : undefined
}
