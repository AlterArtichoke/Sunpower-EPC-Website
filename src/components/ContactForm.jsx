import { useState } from 'react'
import { company } from '../data/site.jsx'

/*
 * Contact form.
 * For now it opens the visitor's email app with the message pre-filled, addressed to company.email.
 * To receive submissions directly instead, plug in a form service (e.g. Web3Forms / Formspree)
 * inside handleSubmit.
 */
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = form.subject || `Enquiry from ${form.name}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Full name" value={form.name} onChange={update} required aria-label="Full name" />
      <input name="email" type="email" placeholder="Add email" value={form.email} onChange={update} required aria-label="Email" />
      <input name="subject" placeholder="How can we help you?" value={form.subject} onChange={update} aria-label="Subject" />
      <textarea name="message" rows="5" placeholder="Your Message" value={form.message} onChange={update} required aria-label="Message" />
      <button type="submit" className="btn">Send Message</button>
    </form>
  )
}
