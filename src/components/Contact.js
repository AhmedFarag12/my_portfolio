import React, { useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN, PHONE } from '../data/profile'

const ENDPOINT = 'https://getform.io/f/a2d979c6-5974-41d0-8cb2-760b3a004730'
const EMPTY = { name: '', email: '', message: '' }

const CHANNELS = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: PHONE.label, href: PHONE.href },
  { label: 'LinkedIn', href: LINKEDIN },
  { label: 'GitHub', href: GITHUB },
]

const Contact = () => {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const bind = (key) => ({
    id: key,
    name: key,
    value: form[key],
    onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })),
    required: true,
    className: 'field',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const body = new FormData()
      Object.entries(form).forEach(([key, value]) => body.append(key, value))
      const res = await fetch(ENDPOINT, { method: 'POST', body, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(`Request failed with ${res.status}`)
      setStatus('sent')
      setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="on-dark bg-terminus py-20 text-white sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Get in touch</h2>
          <p className="mt-5 max-w-[30rem] text-lg">
            I&apos;m open to new roles and projects. Send a message here, or reach me directly.
          </p>
          <ul className="mt-6">
            {CHANNELS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                  className="text-link text-lg"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {status === 'sent' ? (
          <div role="status" className="panel self-start bg-paper text-ink p-8">
            <h3 className="text-4xl">Message sent</h3>
            <p className="mt-2">Thanks for writing. I&apos;ll reply by email.</p>
            <button type="button" onClick={() => setStatus('idle')} className="btn-line mt-6">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} method="POST" action={ENDPOINT} className="panel space-y-5 bg-paper text-ink p-6 sm:p-8">
            <div>
              <label htmlFor="name" className="font-semibold">Your name</label>
              <input type="text" autoComplete="name" {...bind('name')} />
            </div>
            <div>
              <label htmlFor="email" className="font-semibold">Your email</label>
              <input type="email" autoComplete="email" {...bind('email')} />
            </div>
            <div>
              <label htmlFor="message" className="font-semibold">Message</label>
              <textarea rows="5" maxLength={600} {...bind('message')} />
            </div>
            {status === 'error' && (
              <p role="alert" className="font-semibold text-laravel">
                The message didn&apos;t send. Try again, or email me directly.
              </p>
            )}
            <button type="submit" disabled={status === 'sending'} className="btn-solid w-full disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Contact
