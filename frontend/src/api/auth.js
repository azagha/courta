import { ApiError, request } from './client'

export async function loginRequest(credentials, signal) {
  let result
  try {
    result = await request('/auth/login', { body: credentials, signal })
  } catch (error) {
    if (error.status === 401) throw new ApiError('Invalid email or password.', { status: 401 })
    throw error
  }
  if (typeof result?.access_token !== 'string' || !result.access_token || result.token_type !== 'bearer') {
    throw new ApiError('COURTA could not sign you in. Try again.')
  }
  return result.access_token
}

export function registerRequest(account, signal) {
  return request('/auth/register', { body: account, signal })
}

export async function getCurrentUser(getProtected, signal) {
  const user = await getProtected('/auth/me', { signal })
  if (!Number.isInteger(user?.user_id) || typeof user.username !== 'string') {
    throw new ApiError('COURTA could not load your account. Try again.')
  }
  return user
}
