import { useRef, useState } from 'react'
import styles from './Profile.module.css'

const storageKey = 'truffella-personal-info'
const emptyProfile = {
  name: '',
  phone: '',
  email: '',
  address: '',
  profilePicture: '',
}

const readSavedProfile = () => {
  try {
    const savedProfile = localStorage.getItem(storageKey)
    return {
      profile: savedProfile ? { ...emptyProfile, ...JSON.parse(savedProfile) } : emptyProfile,
      message: '',
      messageType: '',
    }
  } catch {
    return {
      profile: emptyProfile,
      message: 'Your saved details could not be loaded. Please try again.',
      messageType: 'error',
    }
  }
}

const Personalinfo = () => {
  const [initialState] = useState(readSavedProfile)
  const [profile, setProfile] = useState(initialState.profile)
  const [message, setMessage] = useState(initialState.message)
  const [messageType, setMessageType] = useState(initialState.messageType)
  const fileInput = useRef(null)

  const updateField = (event) => {
    const { name, value } = event.target
    setProfile((currentProfile) => ({ ...currentProfile, [name]: value }))
    setMessage('')
  }

  const handlePictureChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setMessage('Choose an image file to upload.')
      setMessageType('error')
      event.target.value = ''
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage('Your profile picture must be 2 MB or smaller.')
      setMessageType('error')
      event.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfile((currentProfile) => ({
          ...currentProfile,
          profilePicture: reader.result,
        }))
        setMessage('')
      }
    }
    reader.onerror = () => {
      setMessage('The profile picture could not be read. Please try another file.')
      setMessageType('error')
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    try {
      localStorage.setItem(storageKey, JSON.stringify(profile))
      setMessage('Your personal information has been updated.')
      setMessageType('success')
    } catch {
      setMessage('Your changes could not be saved. Try a smaller profile picture.')
      setMessageType('error')
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Your account</p>
        <h1>Personal information</h1>
        <p className={styles.subtitle}>Keep your contact details up to date for a sweeter experience.</p>
      </header>

      <form className={styles.card} onSubmit={handleSubmit}>
        <section className={styles.pictureSection} aria-labelledby="picture-heading">
          <div className={styles.picturePreview}>
            {profile.profilePicture ? (
              <img src={profile.profilePicture} alt="Your profile" />
            ) : (
              <i className="ri-user-3-line" aria-hidden="true"></i>
            )}
          </div>
          <div className={styles.pictureDetails}>
            <h2 id="picture-heading">Profile picture</h2>
            <p>Choose a clear photo. JPG, PNG, GIF or WebP, up to 2 MB.</p>
            <input
              ref={fileInput}
              className={styles.pictureInput}
              type="file"
              accept="image/*"
              aria-label="Upload profile picture"
              onChange={handlePictureChange}
            />
            <button
              className={styles.secondaryButton}
              type="button"
              onClick={() => fileInput.current?.click()}
            >
              <i className="ri-upload-2-line" aria-hidden="true"></i>
              Upload photo
            </button>
          </div>
        </section>

        <div className={styles.fields}>
          <label>
            Name
            <input
              autoComplete="name"
              name="name"
              placeholder="Your full name"
              required
              value={profile.name}
              onChange={updateField}
            />
          </label>
          <label>
            Phone number
            <input
              autoComplete="tel"
              name="phone"
              type="tel"
              placeholder="Your phone number"
              required
              value={profile.phone}
              onChange={updateField}
            />
          </label>
          <label>
            Email address
            <input
              autoComplete="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              value={profile.email}
              onChange={updateField}
            />
          </label>
          <label className={styles.fullWidthField}>
            Address
            <textarea
              autoComplete="street-address"
              name="address"
              placeholder="Street, city, state and postal code"
              rows="3"
              required
              value={profile.address}
              onChange={updateField}
            />
          </label>
        </div>

        <div className={styles.formFooter}>
          <p className={`${styles.message} ${messageType ? styles[messageType] : ''}`} role="status" aria-live="polite">
            {message}
          </p>
          <button className={styles.primaryButton} type="submit">
            Save changes
            <i className="ri-arrow-right-line" aria-hidden="true"></i>
          </button>
        </div>
      </form>
    </main>
  )
}

export default Personalinfo
