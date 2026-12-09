'use client'

import { FormEvent, useState } from 'react'

const enquiryTypes = [
  'General enquiry',
  'Independent investigations',
  'Governance and advisory',
  'Compliance and organisational risk',
  'Other',
]

export default function ContactForm() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const enquiryType = String(formData.get('enquiryType') ?? '')
    const message = String(formData.get('message') ?? '').trim()
    const subject = encodeURIComponent(`${enquiryType} — Website enquiry`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nEnquiry type: ${enquiryType}\n\n${message}`)

    setStatus('Your email app should open with your enquiry ready to send. If it does not, email info@parametricglobal.co.uk.')
    window.location.href = `mailto:info@parametricglobal.co.uk?subject=${subject}&body=${body}`
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="contact-field-label">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="contact-field"
            placeholder="e.g. Alex Morgan"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="contact-field-label">Work email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="contact-field"
            placeholder="you@organisation.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-enquiry-type" className="contact-field-label">What would you like to discuss?</label>
        <select id="contact-enquiry-type" name="enquiryType" defaultValue="General enquiry" className="contact-field contact-select">
          {enquiryTypes.map((enquiryType) => (
            <option key={enquiryType} value={enquiryType}>{enquiryType}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="contact-field-label">How can we help?</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          className="contact-field resize-y"
          placeholder="A brief outline is all you need to start."
        />
      </div>

      <div className="flex flex-col gap-5 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="contact-form-note max-w-[22rem] text-navy/55">
          Your message will open in your email app so you can review it before sending.
        </p>
        <button type="submit" className="contact-submit group inline-flex min-h-14 shrink-0 items-center justify-between gap-8 bg-navy px-6 text-left text-xs font-medium uppercase tracking-[0.12em] text-sand transition-colors hover:bg-[#3b0758] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
          Send an enquiry
          <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>

      <p className="contact-form-status" role="status" aria-live="polite">{status}</p>
    </form>
  )
}
