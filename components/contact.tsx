'use client'

import { useState } from 'react'
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { LinkedInIcon } from './linkedin-icon'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'danyalahmad3030@gmail.com',
    href: 'mailto:danyalahmad3030@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+92 342 5085152',
    href: 'tel:+923425085152',
  },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/danyal-ahmad-3a409a2a5/',
    href: 'https://www.linkedin.com/in/danyal-ahmad-3a409a2a5/',
  },
]

export function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-16 border-t border-border bg-card/20">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading index="06" subtitle="get in touch" title="Contact" />

        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Have a project in mind or want to collaborate on AI-powered software? My
              inbox is always open — I&apos;ll get back to you as soon as I can.
            </p>

            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={label === 'LinkedIn' ? '_blank' : undefined}
                  rel={label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card/50 p-4 transition-colors hover:border-primary/50"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-mono text-xs text-muted-foreground">
                      {label}
                    </span>
                    <span className="text-sm text-foreground transition-colors group-hover:text-primary">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card/50 p-6 sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="mb-4 size-12 text-primary" />
                <h3 className="font-mono text-lg font-semibold">Message sent!</h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Thanks for reaching out, {form.name || 'there'}. I&apos;ll reply to you
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', email: '', message: '' })
                  }}
                  className="mt-6 font-mono text-sm text-primary underline-offset-4 hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Name"
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    placeholder="Your name"
                  />
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-xs text-muted-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Send Message
                  <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-xs text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
