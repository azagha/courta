export const loginFields = {
  email: { label: 'Email address', type: 'email', autoComplete: 'username', placeholder: 'you@example.com' },
  password: { label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: '••••••••' },
}

export const registrationFields = {
  username: { label: 'Username', autoComplete: 'username', placeholder: 'Choose a username', min: 3, max: 20 },
  first_name: { label: 'First name', autoComplete: 'given-name', placeholder: 'First name', min: 1, max: 50 },
  last_name: { label: 'Last name', autoComplete: 'family-name', placeholder: 'Last name', min: 1, max: 50 },
  email: { ...loginFields.email, autoComplete: 'email', max: 100 },
  phone_number: { label: 'Phone number', type: 'tel', autoComplete: 'tel', placeholder: '0790001234', min: 7, max: 20 },
  birth_date: { label: 'Birth date', type: 'date', autoComplete: 'bday', optional: true },
  password: { ...loginFields.password, autoComplete: 'new-password', placeholder: 'Create a password', min: 8, max: 128 },
  confirm_password: { label: 'Confirm password', type: 'password', autoComplete: 'new-password', placeholder: 'Re-enter your password' },
}

const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u
const uniqueErrors = {
  username: 'That username is already taken.',
  email: 'An account already uses this email address.',
  phone_number: 'An account already uses this phone number.',
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000-')) return false
  const date = new Date(value)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function validateField(field, value) {
  const { label, type, min, max, optional } = field
  if (!value) return optional ? '' : `Enter your ${label.toLowerCase()}.`
  const length = [...value].length
  if (type === 'email' && !emailPattern.test(value)) return 'Enter a valid email address.'
  if (type === 'date' && !validDate(value)) return 'Enter a valid birth date.'
  if (min && max && (length < min || length > max)) {
    return min === 1 ? `Use ${max} characters or fewer.` : `Use ${min} to ${max} characters.`
  }
  if (max && length > max) return `Use ${max} characters or fewer.`
  return ''
}

export function readAuthForm(form, fields) {
  const data = new FormData(form)
  const values = {}
  const errors = {}

  for (const [name, field] of Object.entries(fields)) {
    const input = form.elements.namedItem(name)
    const raw = data.get(name) ?? ''
    const value = field.type === 'password' ? raw : raw.trim()
    values[name] = value || (field.optional ? null : '')
    const error = input.validity.badInput ? `Enter a valid ${field.label.toLowerCase()}.` : validateField(field, value)
    if (error) errors[name] = error
  }

  if (fields.confirm_password && !errors.confirm_password && values.confirm_password !== values.password) {
    errors.confirm_password = 'Passwords must match.'
  }
  delete values.confirm_password
  return { values, errors }
}

export function authFormError(error, fields, signingUp) {
  if (error.status === 422) {
    const errors = {}
    for (const name of error.fields ?? []) {
      if (Object.hasOwn(fields, name)) errors[name] = `Check your ${fields[name].label.toLowerCase()}.`
    }
    return { errors, message: 'Check your details and try again.' }
  }

  if (signingUp && error.status === 409) {
    return error.conflict
      ? { errors: { [error.conflict]: uniqueErrors[error.conflict] } }
      : { message: 'An account already uses one of these details. Check your username, email and phone number.' }
  }

  return { message: error.message }
}
