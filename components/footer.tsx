import { Mail, Phone, Terminal } from 'lucide-react'
import { LinkedInIcon } from './linkedin-icon'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 font-mono text-sm">
          <Terminal className="size-5 text-primary" aria-hidden="true" />
          <span>
            danyal<span className="text-primary">.dev</span>
          </span>
        </div>

        <p className="text-center font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Danyal Ahmad. Built with Next.js &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-2">
          <a
            href="https://linkedin.com/in/danyalahmad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href="mailto:danyalahmad3030@gmail.com"
            aria-label="Send an email"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="size-4" />
          </a>
          <a
            href="tel:+923425085152"
            aria-label="Call phone number"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Phone className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
