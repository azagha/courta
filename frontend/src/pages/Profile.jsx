import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'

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
    ['Birth date', user.birth_date],
  ]

  return (
    <section className="profile-page" aria-labelledby="profile-title">
      <div className="page-heading">
        <h1 className="accent" id="profile-title">My account</h1>
      </div>
      <div className="profile-layout">
        <nav className="panel profile-nav" aria-label="My account">
          <span className="button primary" aria-current="page">Profile</span>
          <Link className="button secondary" to="/reservations">Reservations</Link>
          <button className="button auth-secondary" type="button" onClick={logout}>Sign out</button>
        </nav>
        <div className="profile-content">
          <div className="panel profile-user">
            <span className="profile-initials" aria-hidden="true">{initials || [...user.username][0]}</span>
            <div><h2>{name || user.username}</h2><p>@{user.username}</p></div>
          </div>
          <section className="panel profile-details" aria-labelledby="personal-information">
            <h2 className="accent" id="personal-information">Personal information</h2>
            <dl>
              {details.filter(([, value]) => value).map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  )
}
