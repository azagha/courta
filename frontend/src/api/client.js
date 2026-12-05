const apiBase = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, { status, fields, conflict } = {}) {
    super(message)
    this.status = status
    this.fields = fields
    this.conflict = conflict
  }
}

const registrationConflicts = new Map([
  ['Username already exists', 'username'],
  ['Email already exists', 'email'],
  ['Phone number already exists', 'phone_number'],
])

export async function request(path, { body, token, signal, errorMessage } = {}) {
  let response
  try {
    response = await fetch(apiBase + path, {
      method: body === undefined ? 'GET' : 'POST',
      signal,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      ...((token || body !== undefined) && { cache: 'no-store' }),
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError('Could not connect to COURTA. Check your connection and try again.')
  }

  if (!response.ok) {
    const { status } = response
    let fields
    let conflict

    if (body !== undefined && (status === 409 || status === 422)) {
      const payload = await response.json().catch(() => null)
      const detail = payload?.detail
      if (status === 409) conflict = registrationConflicts.get(detail)
      if (status === 422 && Array.isArray(detail)) {
        fields = detail.filter((issue) => issue?.loc?.[0] === 'body' && typeof issue.loc[1] === 'string')
          .map((issue) => issue.loc[1])
      }
    }

    throw new ApiError(errorMessage || 'COURTA could not complete the request. Try again.', {
      status, fields, conflict,
    })
  }

  return response.json()
}
