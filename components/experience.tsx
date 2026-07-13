import { Briefcase } from 'lucide-react'
import { SectionHeading } from './section-heading'

const roles = [
  {
    title: 'React Native Developer',
    company: 'Predictive Analytics Lab',
    location: 'Rawalpindi',
    period: 'Sep 2024 – Mar 2025',
    points: [
      'Developed cross-platform mobile apps in React Native with near-native performance.',
      'Built reusable UI components and state management for scalable interfaces.',
      'Integrated RESTful APIs for authentication and real-time data sync.',
      'Collaborated with the ML team to embed AI-driven audio/speech features into mobile apps.',
      'Improved performance via memoization and lazy loading.',
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6">
      <SectionHeading index="03" subtitle="where i've worked" title="Experience" />

      <div className="relative border-l border-border pl-8">
        {roles.map((role) => (
          <div key={role.title} className="relative">
            <span className="absolute -left-[41px] flex size-5 items-center justify-center rounded-full border border-primary/50 bg-background">
              <span className="size-2 rounded-full bg-primary" />
            </span>

            <div className="rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/50">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-semibold">
                    <Briefcase className="size-4 text-primary" />
                    {role.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-primary">
                    {role.company} · {role.location}
                  </p>
                </div>
                <span className="rounded-md border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
                  {role.period}
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
