import { useState } from 'react'
import styles from './Profile.module.css'

const profileStorageKey = 'truffella-personal-info'

const readEmail = () => {
  try {
    const profile = JSON.parse(localStorage.getItem(profileStorageKey) || '{}')
    return typeof profile.email === 'string' ? profile.email : ''
  } catch {
    return ''
  }
}

const socialProviders = [
  { name: 'Google', icon: 'ri-google-fill' },
  { name: 'Facebook', icon: 'ri-facebook-circle-fill' },
  { name: 'Apple', icon: 'ri-apple-fill' },
]

const exampleDevices = [
  {
    name: 'Windows desktop',
    detail: 'Chrome · Current device',
    lastActive: 'Active now',
    icon: 'ri-computer-line',
    status: 'Current',
  },
  {
    name: 'Mobile phone',
    detail: 'Safari · Example session',
    lastActive: 'Last active 2 days ago',
    icon: 'ri-smartphone-line',
    status: 'Recent',
  },
]

const LoginSecurity = () => {
  const [email, setEmail] = useState(readEmail)
  const [emailDraft, setEmailDraft] = useState(email)
  const [emailMessage, setEmailMessage] = useState('')
  const [emailMessageType, setEmailMessageType] = useState('')

  const saveEmail = (event) => {
    event.preventDefault()

    try {
      const profile = JSON.parse(localStorage.getItem(profileStorageKey) || '{}')
      const updatedProfile = { ...profile, email: emailDraft.trim() }
      localStorage.setItem(profileStorageKey, JSON.stringify(updatedProfile))
      setEmail(updatedProfile.email)
      setEmailDraft(updatedProfile.email)
      setEmailMessage('Your email address has been updated.')
      setEmailMessageType('success')
    } catch {
      setEmailMessage('Your email address could not be saved. Please try again.')
      setEmailMessageType('error')
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Your account</p>
        <h1>Login &amp; security</h1>
        <p className={styles.subtitle}>Manage your email, sign-in options, and account security.</p>
      </header>

      <section className={`${styles.card} ${styles.securityOverview}`} aria-label="Login and security settings">
        <div className={styles.securityPanel} role="group" aria-labelledby="email-heading">
          <div className={styles.securityCardHeading}>
            <span className={styles.securityIcon}><i className="ri-mail-check-line" aria-hidden="true"></i></span>
            <div>
              <p className={styles.securityEyebrow}>Account contact</p>
              <h2 id="email-heading">Add or update email</h2>
            </div>
          </div>
          <p className={styles.securityDescription}>
            {email ? `Current email: ${email}` : 'Add an email address to your profile.'}
          </p>
          <form onSubmit={saveEmail}>
            <label className={styles.securityField} htmlFor="accountEmail">
              Email address
              <input
                autoComplete="email"
                id="accountEmail"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                value={emailDraft}
                onChange={(event) => {
                  setEmailDraft(event.target.value)
                  setEmailMessage('')
                }}
              />
            </label>
            <div className={styles.securityFormFooter}>
              <p
                className={`${styles.message} ${emailMessageType ? styles[emailMessageType] : ''}`}
                role="status"
                aria-live="polite"
              >
                {emailMessage}
              </p>
              <button className={styles.primaryButton} type="submit">
                {email ? 'Update email' : 'Add email'}
              </button>
            </div>
          </form>
        </div>

        <div className={styles.securityPanel} role="group" aria-labelledby="password-heading">
          <div className={styles.securityCardHeading}>
            <span className={styles.securityIcon}><i className="ri-lock-password-line" aria-hidden="true"></i></span>
            <div>
              <p className={styles.securityEyebrow}>Sign-in details</p>
              <h2 id="password-heading">Update password</h2>
            </div>
          </div>
          <p className={styles.securityDescription}>
            Change your password after signing in to protect your account.
          </p>
          <div className={styles.securityUnavailable}>
            <i className="ri-information-line" aria-hidden="true"></i>
            <p>Password updates are unavailable because account sign-in is not connected yet. No password is stored on this device.</p>
          </div>
        </div>

        <div className={styles.securityPanel} role="group" aria-labelledby="social-heading">
          <div className={styles.securityCardHeading}>
            <span className={styles.securityIcon}><i className="ri-links-line" aria-hidden="true"></i></span>
            <div>
              <p className={styles.securityEyebrow}>Sign in another way</p>
              <h2 id="social-heading">Social Accounts</h2>
            </div>
          </div>
          <p className={styles.securityDescription}>Connect a social account for an alternative sign-in method.</p>
          <ul className={styles.socialAccounts}>
            {socialProviders.map(({ name, icon }) => (
              <li className={styles.socialAccount} key={name}>
                <span className={styles.socialProvider}>
                  <i className={icon} aria-hidden="true"></i>
                  {name}
                </span>
                <span className={styles.socialStatus}>Not connected</span>
                <button type="button" className={styles.connectButton} disabled title="Social sign-in is not configured">
                  Connect
                </button>
              </li>
            ))}
          </ul>
          <p className={styles.securityFootnote}>Social sign-in will be available when provider authentication is configured.</p>
        </div>

        <div className={styles.securityPanel} role="group" aria-labelledby="devices-heading">
          <div className={styles.securityCardHeading}>
            <span className={styles.securityIcon}><i className="ri-device-line" aria-hidden="true"></i></span>
            <div>
              <p className={styles.securityEyebrow}>Account activity</p>
              <h2 id="devices-heading">Devices Connected</h2>
            </div>
          </div>
          <p className={styles.securityDescription}>Review devices that have recently signed in to your account.</p>
          <p className={styles.sampleDataNote}>Example device activity only — live session tracking is not connected.</p>
          <ul className={styles.deviceHistoryList} aria-label="Example connected devices">
            {exampleDevices.map((device) => (
              <li className={styles.deviceHistoryCard} key={device.name}>
                <span className={styles.deviceHistoryIcon}>
                  <i className={device.icon} aria-hidden="true"></i>
                </span>
                <span className={styles.deviceHistoryDetails}>
                  <strong>{device.name}</strong>
                  <small>{device.detail}</small>
                  <small>{device.lastActive}</small>
                </span>
                <span className={`${styles.deviceStatus} ${device.status === 'Current' ? styles.statusCompleted : styles.deviceRecent}`}>
                  {device.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default LoginSecurity
