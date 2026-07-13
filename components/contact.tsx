'use client'

import { Mail, Phone } from 'lucide-react'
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
    value: 'linkedin.com/in/danyal-ahmad-3a409a2a5',
    href: 'https://www.linkedin.com/in/danyal-ahmad-3a409a2a5/',
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-border bg-card/20"
    >
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          index="06"
          subtitle="get in touch"
          title="Contact"
        />

        <div className="mx-auto max-w-2xl">
          <p className="mb-8 text-center text-pretty leading-relaxed text-muted-foreground">
            Have a project in mind or want to collaborate on AI-powered software?
            Feel free to reach out through any of the contact methods below.
            I'll get back to you as soon as possible.
          </p>

          <div className="space-y-4">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={label === 'LinkedIn' ? '_blank' : undefined}
                rel={label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card/50 p-5 transition-all hover:border-primary/50 hover:bg-card"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-primary">
                  <Icon className="size-5" />
                </span>

                <div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {label}
                  </p>
                  <p className="text-sm text-foreground transition-colors group-hover:text-primary">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}