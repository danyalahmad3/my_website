import { Brain, Terminal, Smartphone } from 'lucide-react'
import { SectionHeading } from './section-heading'

const groups = [
  {
    icon: Brain,
    title: 'AI / ML',
    skills: [
      'Deep Learning',
      'Machine Learning',
      'Neural Networks',
      'Natural Language Processing',
      'Computer Vision (basic)',
      'Audio & Speech Processing',
    ],
  },
  {
    icon: Terminal,
    title: 'Languages',
    skills: ['Python', 'C / C++'],
  },
  {
    icon: Smartphone,
    title: 'Mobile & Web',
    skills: [
      'React Native',
      'Git',
      'AI Model Deployment',
      'Data Preprocessing',
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-y border-border bg-card/20">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading index="02" subtitle="what i use" title="Skills" />

        <div className="grid gap-6 md:grid-cols-3">
          {groups.map(({ icon: Icon, title, skills }) => (
            <div
              key={title}
              className="group rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/50"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-primary transition-colors group-hover:border-primary/50">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-mono text-lg font-semibold">{title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
