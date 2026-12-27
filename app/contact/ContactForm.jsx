'use client'

import { useState } from 'react'

// Same fields, checks and endpoint as before. The server checks everything again.
const SERVICES = [
  ['custom-website', 'Website'],
  ['ecommerce', 'Online store'],
  ['whatsapp-telegram-bot', 'WhatsApp or Telegram bot'],
  ['business-software', 'Software'],
  ['seo', 'SEO and Google'],
  ['videos-posts', 'Videos and posts'],
  ['maintenance', 'Maintenance'],
  ['other', 'Something else'],
]
const EMPTY = { name: '', email: '', phone: '', service: '', message: '', honeypot: '' }

const check = (d) => {
  const e = {}
  const name = d.name.trim(),
    digits = d.phone.replace(/\D/g, '')
  if (name.length < 2) e.name = 'Please type your name'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'Please check this email address'
  if (d.phone.trim() && (digits.length < 10 || d.phone.trim().length > 15)) e.phone = 'Please check this number'
  if (!d.service) e.service = 'Please pick one'
  if (d.message.trim().length < 20) e.message = 'Please write a little more, about one sentence'
  return e
}

export default function ContactForm() {
  const [data, setData] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('ready') // ready, sending, sent
  const [failed, setFailed] = useState('')

  const change = ({ target: { name, value } }) => {
    setData((d) => ({ ...d, [name]: value }))
    setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    if (data.honeypot.trim() || state === 'sending') return
    const wrong = check(data)
    setErrors(wrong)
    const first = Object.keys(wrong)[0]
    if (first) return document.getElementById(first === 'service' ? 'service-0' : first)?.focus()
    setState('sending')
    setFailed('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          service: data.service,
          message: data.message.trim(),
          submittedAt: new Date().toISOString(),
        }),
      })
      const out = await res.json()
      if (!res.ok || !out.success) throw new Error(out.error)
      window.gtag?.('event', 'generate_lead', { method: 'contact_form' })
      setData(EMPTY)
      setState('sent')
    } catch (err) {
      // the typed text stays in the form, so nothing has to be written twice
      setFailed(err.message || 'The message did not go through.')
      setState('ready')
    }
  }

  if (state === 'sent')
    return (
      <div className="est cform done" role="status">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
        <h2>Message sent</h2>
        <p>We&apos;ll contact you within 2 hours, Monday to Saturday, 9am to 6pm.</p>
        <button type="button" className="b" onClick={() => setState('ready')}>
          Send another message
        </button>
      </div>
    )

  const field = (name, label, props, Tag = 'input') => (
    <div className={`fld f-${name}`}>
      <label htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        value={data[name]}
        onChange={change}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-e` : undefined}
        {...props}
      />
      {errors[name] && (
        <p className="err" id={`${name}-e`}>
          {errors[name]}
        </p>
      )}
    </div>
  )

  return (
    <form className="est cform" onSubmit={submit} noValidate id="form-contact">
      <h2>Send us a message</h2>
      <input
        type="text"
        name="honeypot"
        value={data.honeypot}
        onChange={change}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hp"
      />
      <fieldset aria-describedby={errors.service ? 'service-e' : undefined}>
        <legend>I need</legend>
        {SERVICES.map(([value, label], i) => (
          <label key={value}>
            <input
              type="radio"
              id={`service-${i}`}
              name="service"
              value={value}
              checked={data.service === value}
              onChange={change}
            />
            {label}
          </label>
        ))}
        {errors.service && (
          <p className="err" id="service-e">
            {errors.service}
          </p>
        )}
      </fieldset>
      {field('name', 'Your name', { type: 'text', autoComplete: 'name', maxLength: 100, required: true })}
      {field('phone', 'WhatsApp number', {
        type: 'tel',
        autoComplete: 'tel',
        inputMode: 'tel',
        maxLength: 15,
        placeholder: 'Optional',
      })}
      {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 200, required: true })}
      {field(
        'message',
        'What do you need?',
        { maxLength: 1000, required: true, placeholder: 'What your business does, and what you want the site to do' },
        'textarea',
      )}
      {failed && (
        <p className="err all" role="alert">
          {failed} You can also{' '}
          <a
            href={`https://wa.me/916283380110?text=${encodeURIComponent(data.message || 'Hi EaseBuilds')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            send it on WhatsApp
          </a>
          .
        </p>
      )}
      <button className="b" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="small">We never share your details.</p>
    </form>
  )
}
