import React, { useState } from 'react'

export default function AuthField({ name, field, error, disabled }) {
  const [visible, setVisible] = useState(false)
  const { label, type = 'text', autoComplete, placeholder, optional } = field
  const password = type === 'password'
  const id = `account-${name}`

  return (
    <div className="auth-field">
      <label htmlFor={id}>
        {label}{optional && <span className="auth-optional"> (optional)</span>}
      </label>
      <div className={password ? 'auth-input auth-input-password' : 'auth-input'}>
        <input
          id={id}
          name={name}
          type={visible ? 'text' : type}
          autoComplete={autoComplete}
          placeholder={autoComplete === 'new-password' ? undefined : placeholder}
          required={!optional}
          readOnly={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          autoCapitalize={password || name === 'email' || name === 'username' ? 'none' : undefined}
          spellCheck={password || name === 'email' || name === 'username' ? false : undefined}
        />
        {password && (
          <button
            type="button"
            className="password-toggle"
            aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
            aria-controls={id}
            onClick={() => setVisible(!visible)}
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {error && <p className="auth-field-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}
