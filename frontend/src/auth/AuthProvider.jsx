import React, { createContext, startTransition, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, loginRequest, registerRequest } from '../api/auth'
import { ApiError, request } from '../api/client'

const AuthContext = createContext(null)
const tokenKey = 'courta.accessToken'

function readToken() {
  try {
    return sessionStorage.getItem(tokenKey)
  } catch {
    return null
  }
}

function saveToken(token) {
  try {
    if (token) sessionStorage.setItem(tokenKey, token)
    else sessionStorage.removeItem(tokenKey)
  } catch {
    // Browser storage can be disabled. The active tab can still use its in-memory session.
  }
}

function expirationTime(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const { exp } = JSON.parse(atob(payload))
    return Number.isFinite(exp) ? exp * 1000 : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const token = useRef(undefined)
  if (token.current === undefined) token.current = readToken()
  const restoration = useRef(null)
  const [session, setSession] = useState(() => ({ status: token.current ? 'checking' : 'signedOut' }))

  const clearSession = useCallback((expired = false) => {
    restoration.current?.abort()
    token.current = null
    saveToken(null)
    setSession({ status: 'signedOut', expired })
  }, [])

  const requestProtected = useCallback(async (path, options) => {
    const accessToken = token.current
    if (!accessToken) throw new ApiError('Sign in to continue.', { status: 401 })

    try {
      return await request(path, { ...options, token: accessToken })
    } catch (error) {
      if (error.status === 401 && token.current === accessToken) clearSession(true)
      throw error
    }
  }, [clearSession])

  const restoreSession = useCallback(async () => {
    const accessToken = token.current
    if (!accessToken) return

    restoration.current?.abort()
    const controller = new AbortController()
    restoration.current = controller
    const timeout = setTimeout(() => controller.abort(), 12_000)
    setSession({ status: 'checking' })

    try {
      const user = await getCurrentUser(requestProtected, controller.signal)
      if (restoration.current === controller && token.current === accessToken) {
        setSession({ status: 'signedIn', user })
      }
    } catch {
      if (restoration.current === controller && token.current === accessToken) {
        setSession({ status: 'unavailable' })
      }
    } finally {
      clearTimeout(timeout)
      if (restoration.current === controller) restoration.current = null
    }
  }, [requestProtected])

  useEffect(() => {
    restoreSession()
    return () => {
      restoration.current?.abort()
      restoration.current = null
    }
  }, [restoreSession])

  useEffect(() => {
    if (session.status !== 'signedIn' && session.status !== 'unavailable') return
    const accessToken = token.current
    const expires = expirationTime(accessToken)
    if (expires === null) return

    let timeout
    function scheduleExpiration() {
      if (token.current !== accessToken) return
      const remaining = expires - Date.now()
      if (remaining <= 0) clearSession(true)
      else timeout = setTimeout(scheduleExpiration, Math.min(remaining, 2_147_483_647))
    }

    scheduleExpiration()
    return () => clearTimeout(timeout)
  }, [session, clearSession])

  async function login(credentials, signal) {
    const accessToken = await loginRequest(credentials, signal)
    let user
    try {
      user = await getCurrentUser((path, options) => request(path, {
        ...options, token: accessToken,
      }), signal)
    } catch (error) {
      if (error.status === 401) throw new ApiError('COURTA could not verify your sign-in. Try again.')
      throw error
    }
    signal.throwIfAborted()

    token.current = accessToken
    saveToken(accessToken)
    setSession({ status: 'signedIn', user })
  }

  function logout() {
    startTransition(() => {
      clearSession()
      navigate('/', { replace: true })
    })
  }

  return (
    <AuthContext.Provider value={{
      ...session,
      login,
      register: registerRequest,
      logout,
      restoreSession,
      requestProtected,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
