import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value.slice(0, 10) + 'T00:00:00Z')
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}

export default function Profile() {
  const { user, logout } = useAuth()
  const name = `${user.first_name} ${user.last_name}`.trim()
  const initials = [user.first_name, user.last_name].map((part) => [...part.trim()][0]).join('')
  const details = [
    ['First name', user.first_name],
    ['Last name', user.last_name],
    ['Username', user.username],
    ['Phone number', user.phone_number],
    ['Email address', user.email],
    ['Birth date', formatDate(user.birth_date)],
  ]
  const joined = formatDate(user.created_at)

  return (
    <section className="profile-page" aria-labelledby="profile-title">
      <div className="page-heading">
        <h1 id="profile-title">My account</h1>
      </div>
      <div className="profile-layout">
        <nav className="panel profile-nav" aria-label="My account">
          <span className="profile-nav-item" aria-current="page">Profile</span>
          <Link className="profile-nav-item" to="/reservations">Reservations</Link>
          <button className="profile-nav-item profile-signout" type="button" onClick={logout}>Sign out</button>
        </nav>
        <div className="profile-content">
          <div className="panel profile-user">
            <span className="profile-initials" aria-hidden="true">{initials || [...user.username][0]}</span>
            <div><h2>{name || user.username}</h2><p>@{user.username}</p></div>
            {joined && <p className="profile-joined"><span>Member since</span><time dateTime={user.created_at.slice(0, 10)}>{joined}</time></p>}
          </div>
          <section className="panel profile-details" aria-labelledby="personal-information">
            <h2 id="personal-information">Personal information</h2>
            <dl>
              {details.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value || <span className="muted">Not provided</span>}</dd></div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  )
}
