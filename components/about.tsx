import { GraduationCap, MapPin, Calendar } from 'lucide-react'
import { SectionHeading } from './section-heading'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6">
      <SectionHeading index="01" subtitle="who i am" title="About Me" />

      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p>
            BS Artificial Intelligence graduate with 4+ years&apos; experience building
            AI-powered applications and intelligent software solutions, with strong
            foundations in algorithms, system design, and applied machine learning.
          </p>
          <p>
            Experienced in solving real-world problems, particularly in{' '}
            <span className="text-foreground">audio and speech processing</span>, and
            integrating AI models into end-to-end systems.
          </p>
          <p>
            Passionate about bridging applied AI research with real-world product
            development to create impactful, production-ready systems.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card/50 p-6">
          <div className="mb-4 flex items-center gap-2 font-mono text-sm text-primary">
            <GraduationCap className="size-5" />
            Education
          </div>
          <h3 className="font-semibold text-foreground">
            BS in Artificial Intelligence
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            PMAS-Arid Agriculture University Rawalpindi
          </p>
          <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-4 text-primary" />
              2022 – 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              Rawalpindi, PK
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
