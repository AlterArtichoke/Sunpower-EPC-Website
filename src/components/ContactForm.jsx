import { useState } from 'react'
import { company } from '../data/site.jsx'

/*
 * Contact form.
 * Messages are sent through Web3Forms (https://web3forms.com, free) and arrive by email.
 *
 * Setup (once):
 *   1. Go to web3forms.com, enter the email that should receive enquiries, and copy the access key.
 *   2. Put it in a file named .env.local in the project root:   VITE_WEB3FORMS_KEY=your-key-here
 *      and add the same variable in Vercel → Project → Settings → Environment Variables.
 *
 * Until a key is set, the form falls back to opening the visitor's email app, addressed to company.email.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const services = ['Residential Roof-Top Solar', 'Industrial Roof-Top Solar', 'Ground Mounted Solar Solutions']
const empty = { name: '', email: '', subject: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const subject = `Website enquiry: ${form.subject} (${form.name})`

    if (!ACCESS_KEY) {
      const body = `Name: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.subject}\n\n${form.message}`
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          from_name: 'Sun Power website',
          name: form.name,
          email: form.email,
          'Interested in': form.subject,
          message: form.message,
          botcheck: '',
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Full name" value={form.name} onChange={update} required aria-label="Full name" />
      <input name="email" type="email" placeholder="Add email" value={form.email} onChange={update} required aria-label="Email" />
      <select name="subject" value={form.subject} onChange={update} required aria-label="How can we help you?" className={form.subject ? '' : 'is-placeholder'}>
        <option value="" disabled>How can we help you?</option>
        {services.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <textarea name="message" rows="5" placeholder="Your Message" value={form.message} onChange={update} required aria-label="Message" />
      <button type="submit" className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
      {status === 'sent' && (
        <p className="form__note form__note--ok" role="status">Thank you! Your message has been sent. We’ll get back to you shortly.</p>
      )}
      {status === 'error' && (
        <p className="form__note form__note--err" role="alert">
          Sorry, the message couldn’t be sent. Please call us on {company.phones[0].label} or email{' '}
          <a href={`mailto:${company.email}`}>{company.email}</a>.
        </p>
      )}
    </form>
  )
}
