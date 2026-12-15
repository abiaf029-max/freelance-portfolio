import { useState } from 'react'
import Section from './Section.jsx'
import { profile } from '../data.js'

export default function Contact({ topic }) {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form))
    const err = {}
    if (d.name.trim().length < 2) err.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) err.email = 'Enter a valid email address.'
    if (d.message.trim().length < 20) err.message = 'Describe your project in at least 20 characters.'
    setErrors(err)
    if (Object.keys(err).length) return setStatus({ text: 'Please fix the highlighted fields.' })

    if (!profile.formEndpoint) {
      const body = encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}`)
      return setStatus({
        text: 'Demo form: your message has not been sent.',
        mail: `mailto:${profile.email}?subject=${encodeURIComponent(d.subject || 'Project enquiry')}&body=${body}`
      })
    }
    setSending(true)
    try {
      const res = await fetch(profile.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      if (!res.ok) throw new Error()
      form.reset()
      setStatus({ text: 'Message sent. Thank you, I will reply by email.' })
    } catch {
      setStatus({ text: `Message not sent. Please email ${profile.email} instead.` })
    } finally {
      setSending(false)
    }
  }

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <label className="block text-sm">{label}
        <Tag name={name} className="field" aria-invalid={!!errors[name]} {...props} />
        {errors[name] && <span className="text-accent">{errors[name]}</span>}
      </label>
    )
  }

  const contacts = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['WhatsApp', `+${profile.whatsapp}`, `https://wa.me/${profile.whatsapp}`],
    ['GitHub', 'View my code', profile.github],
    ['LinkedIn', 'Connect with me', profile.linkedin]
  ]

  return (
    <Section id="contact" title="Have a problem that needs a software solution?" intro="Let's discuss your idea and turn it into something useful.">
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-5">
          {contacts.map(([k, v, href]) => (
            <li key={k}>
              <p className="text-sm text-muted">{k}</p>
              <a href={href} target="_blank" rel="noreferrer" className="break-all text-lg hover:text-accent">{v}</a>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} noValidate className="space-y-4 rounded-xl bg-panel p-6">
          {!profile.formEndpoint && <p className="text-sm text-sage">Frontend demo: this form does not deliver messages yet.</p>}
          {field('name', 'Name', { autoComplete: 'name' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {field('subject', 'Project type', { key: topic, defaultValue: topic })}
          {field('message', 'What do you need?', { rows: 5 })}
          <button disabled={sending} className="btn btn-main w-full">{sending ? 'Sending…' : 'Send message'}</button>
          <div role="status" className="text-sm">
            {status?.text} {status?.mail && <a href={status.mail} className="text-accent underline">Open it in your email app</a>}
          </div>
        </form>
      </div>
    </Section>
  )
}
