import { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [sent, setSent] = useState(false)

  const submitForm = (event) => {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <main className="contactPage">
      <section className="contactHero"><p className="contactEyebrow">We would love to hear from you</p><h1>Bring your sweet idea to the table.</h1><p>Questions about an order, a celebration or a custom box? Tell us what you are dreaming up.</p></section>
      <div className="contactLayout">
        <form className="contactForm" onSubmit={submitForm}><div className="contactFormHeader"><span>01</span><h2>Send a note</h2></div><label>Name<input name="name" placeholder="Your name" required /></label><label>Email<input type="email" name="email" placeholder="you@example.com" required /></label><label>How can we help?<select name="topic" defaultValue="Order question"><option>Order question</option><option>Custom celebration</option><option>Wholesale enquiry</option><option>Just saying hello</option></select></label><label>Message<textarea name="message" rows="5" placeholder="Tell us everything..." required /></label><button type="submit">{sent ? 'Message sent' : 'Send message'} <i className="ri-arrow-right-up-line" aria-hidden="true"></i></button>{sent && <p className="contactSuccess">Thanks, we will be in touch shortly.</p>}</form>
        <aside className="contactDetails"><div><p className="contactEyebrow">Visit the kitchen</p><h2>Come for a taste, stay for a story.</h2><p>143 Sugar Street<br />Navi Mumbai, Maharashtra</p></div><div className="contactLines"><p><i className="ri-phone-line" aria-hidden="true"></i> +91 999-765-9821</p><p><i className="ri-mail-line" aria-hidden="true"></i> hello@truffella.com</p><p><i className="ri-time-line" aria-hidden="true"></i> Mon - Sat, 9AM - 9PM</p></div><div className="contactSocial"><span>Follow along</span><div><i className="ri-instagram-line" aria-hidden="true"></i><i className="ri-facebook-fill" aria-hidden="true"></i><i className="ri-pinterest-line" aria-hidden="true"></i></div></div></aside>
      </div>
    </main>
  )
}

export default Contact
