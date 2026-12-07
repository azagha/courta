import React, { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ApiError } from '../api/client'
import { useAuth } from '../auth/AuthProvider'
import { authFormError, loginFields, readAuthForm, registrationFields } from '../auth/forms'
import { SessionStatus } from '../auth/RequireAuth'
import AuthField from '../components/AuthField'
import { CourtLoader } from '../motion/CourtLoader'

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
        <img
          src={signingUp ? '/images/padel.webp' : '/images/court-backdrop.webp'}
          srcSet={signingUp
            ? '/images/padel-768.webp 768w, /images/padel.webp 1728w'
            : '/images/court-backdrop-768.webp 768w, /images/court-backdrop.webp 1440w'}
          sizes="(max-width: 760px) 100vw, 50vw"
          alt=""
        />
        {signingUp && (
          <div className="auth-photo-copy">
            <p>More than a court.<br />Your next game.</p>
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
  const alternateLink = (
    <p className="auth-alternate">
      {signingUp ? 'Already have an account?' : 'New to COURTA?'}{' '}
      <Link className="text-link" to={alternate} state={alternateState}>
        {signingUp ? 'Sign in' : 'Create an account'}
      </Link>
    </p>
  )

  return (
    <>
      {signingUp && alternateLink}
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
          {pending && <CourtLoader />}
          {signingUp ? (pending ? 'Creating account…' : 'Create account') : (pending ? 'Signing in…' : 'Sign in')}
        </button>
      </form>
      {!signingUp && alternateLink}
    </>
  )
}
