import { ArrowUpRight, Mail, Cpu, Code2, Waves } from 'lucide-react'
import { LinkedInIcon } from './linkedin-icon'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent,var(--background)_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            available for opportunities
          </p>

          <p className="mb-3 font-mono text-sm text-primary">
            <span className="text-muted-foreground">const</span> developer ={' '}
            <span className="text-muted-foreground">{'{'}</span>
          </p>

          <h1 className="text-balance font-mono text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Danyal Ahmad
          </h1>

          <p className="mt-4 text-pretty font-mono text-lg text-primary sm:text-xl">
            AI Engineer &amp; React Native Developer
          </p>

          <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Building AI-powered applications and intelligent software solutions.
          </p>

          <p className="mt-3 font-mono text-sm text-muted-foreground">
            <span className="text-primary">{'}'}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Contact Me
            </a>

            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/danyal-ahmad-3a409a2a5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex size-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <LinkedInIcon className="size-5" />
              </a>
              <a
                href="mailto:danyalahmad3030@gmail.com"
                aria-label="Send an email"
                className="inline-flex size-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="size-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Code-editor style card */}
        <div className="relative hidden md:block">
          <div className="rounded-xl border border-border bg-card/60 shadow-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="size-3 rounded-full bg-destructive/70" />
              <span className="size-3 rounded-full bg-chart-2/70" />
              <span className="size-3 rounded-full bg-primary/70" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                profile.py
              </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-muted-foreground">
              <code>
                <span className="text-primary">class</span> Engineer:{'\n'}
                {'  '}role = <span className="text-primary">&quot;AI + Mobile&quot;</span>
                {'\n'}
                {'  '}years = <span className="text-primary">4</span>
                {'\n'}
                {'  '}focus = [{'\n'}
                {'    '}<span className="text-primary">&quot;speech&quot;</span>,{'\n'}
                {'    '}<span className="text-primary">&quot;deep_learning&quot;</span>,{'\n'}
                {'    '}<span className="text-primary">&quot;react_native&quot;</span>,{'\n'}
                {'  '}]{'\n'}
                {'\n'}
                {'  '}<span className="text-primary">def</span> ship(self):{'\n'}
                {'    '}<span className="text-primary">return</span> production_ready
              </code>
            </pre>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { icon: Cpu, label: 'AI/ML' },
              { icon: Waves, label: 'Speech' },
              { icon: Code2, label: 'Mobile' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card/40 py-4"
              >
                <Icon className="size-5 text-primary" />
                <span className="font-mono text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
