import React, { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ApiError } from '../api/client'
import { useAuth } from '../auth/AuthProvider'
import { authFormError, loginFields, readAuthForm, registrationFields } from '../auth/forms'
import { SessionStatus } from '../auth/RequireAuth'
import AuthField from '../components/AuthField'

export default function AccountAccess({ signingUp }) {
  const auth = useAuth()
  const { state } = useLocation()
  const requested = state?.returnTo
  const redirectTo = typeof requested === 'string' && /^\/(?!\/)[^\\\s]*$/.test(requested)
    && !/^\/(?:login|register)(?:[/?#]|$)/i.test(requested) ? requested : '/facilities'

  if (auth.status === 'signedIn') return <Navigate to={redirectTo} replace />

  return (
    <section className={`auth-layout${signingUp ? ' auth-registration' : ''}`} aria-labelledby="auth-title">
      <div className="auth-photo">
        <img src={signingUp ? '/images/padel.png' : '/images/court-backdrop.png'} alt="" />
        {signingUp && (
          <div className="auth-photo-copy">
            <p>More than a court.<br />Your next game.</p>
            <p>Book. Play. Connect.</p>
          </div>
        )}
      </div>
      <div className="auth-card">
        <h1 id="auth-title">{signingUp ? 'Create your account' : 'Welcome back'}</h1>
        {auth.status === 'signedOut' ? (
          <AccountForm signingUp={signingUp} state={state} />
        ) : <SessionStatus />}
      </div>
    </section>
  )
}

function AccountForm({ signingUp, state }) {
  const { login, register, expired } = useAuth()
  const navigate = useNavigate()
  const fields = signingUp ? registrationFields : loginFields
  const form = useRef(null)
  const messageElement = useRef(null)
  const submission = useRef(null)
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState({ errors: {} })
  const { errors, message } = result

  useEffect(() => () => submission.current?.abort(), [])

  useEffect(() => {
    if (result.focus) form.current.elements.namedItem(result.focus)?.focus()
    else if (result.message) messageElement.current?.focus()
  }, [result])

  function showErrors({ errors: next = {}, message: feedback }) {
    setResult({ errors: next, message: feedback, focus: Object.keys(next)[0] })
  }

  async function submit(event) {
    event.preventDefault()
    if (submission.current) return

    const { values, errors: validationErrors } = readAuthForm(form.current, fields)
    if (Object.keys(validationErrors).length) {
      showErrors({ errors: validationErrors, message: 'Check the highlighted fields and try again.' })
      return
    }

    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(15_000)])
    submission.current = controller
    setPending(true)
    setResult({ errors: {} })

    try {
      if (signingUp) {
        await register(values, signal)
        signal.throwIfAborted()
        navigate('/login', { replace: true, state: { returnTo: state?.returnTo, registered: true } })
      } else {
        await login(values, signal)
      }
    } catch (error) {
      if (controller.signal.aborted) return
      if (signal.aborted) {
        showErrors({ message: 'COURTA took too long to respond. Check your connection and try again.' })
      } else if (error instanceof ApiError) {
        showErrors(authFormError(error, fields, signingUp))
      } else {
        showErrors({ message: 'COURTA could not complete the request. Try again.' })
      }
    } finally {
      submission.current = null
      if (!controller.signal.aborted) setPending(false)
    }
  }

  function clearError(event) {
    const { name } = event.target
    if (!errors[name] && !message && !(name === 'password' && errors.confirm_password)) return
    const next = { ...errors }
    delete next[name]
    if (name === 'password') delete next.confirm_password
    setResult({ errors: next })
  }

  const alternate = signingUp ? '/login' : '/register'
  const alternateState = { returnTo: state?.returnTo }

  return (
    <>
      {signingUp && (
        <nav className="auth-choice" aria-label="Account access">
          <span className="button primary" aria-current="page">Sign up</span>
          <Link className="button auth-secondary" to={alternate} state={alternateState}>Sign in</Link>
        </nav>
      )}
      {!signingUp && state?.registered && (
        <p className="auth-notice" role="status">Account created successfully. Sign in to continue.</p>
      )}
      {!signingUp && expired && (
        <p className="auth-notice" role="status">Your session expired. Sign in to continue.</p>
      )}
      <form className="auth-form" ref={form} noValidate onSubmit={submit} onChange={clearError} aria-busy={pending}>
        {message && <p className="auth-notice auth-error" role="alert" tabIndex={-1} ref={messageElement}>{message}</p>}
        <div className="auth-fields">
          {Object.entries(fields).map(([name, field]) => (
            <AuthField key={name} name={name} field={field} error={errors[name]} disabled={pending} />
          ))}
        </div>
        <button className="button primary auth-submit" disabled={pending}>
          {signingUp ? (pending ? 'Creating account…' : 'Create account') : (pending ? 'Signing in…' : 'Sign in')}
        </button>
      </form>
      <Link className="auth-alternate text-link" to={alternate} state={alternateState}>
        {signingUp ? 'Already have an account? Sign in' : 'Create an account'}
      </Link>
    </>
  )
}
