import { Folder, ArrowUpRight, Mic, Activity } from 'lucide-react'
import { SectionHeading } from './section-heading'

const projects = [
  {
    icon: Mic,
    title: 'Speaker Diarization System',
    meta: 'Final Year Project · 2024–2025',
    description:
      'End-to-end pipeline for "who spoke when" audio segmentation using voice activity detection, speaker-embedding extraction, and unsupervised clustering. Built with Python and deep-learning models, exposed through a React Native app with color-coded speaker timelines and per-speaker transcripts. Evaluated with Diarization Error Rate (DER).',
    tags: ['Python', 'Deep Learning', 'React Native', 'Audio Processing'],
  },
  {
    icon: Activity,
    title: 'AI-Based Tumor Detection App',
    meta: 'React Native · 2024',
    description:
      'Responsive cross-platform app with reusable components and navigation, connected to a RESTful backend for authentication and live data with robust error and loading state handling.',
    tags: ['React Native', 'API Integration', 'Mobile'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 border-y border-border bg-card/20">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading index="04" subtitle="things i've built" title="Projects" />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map(({ icon: Icon, title, meta, description, tags }) => (
            <article
              key={title}
              className="group flex flex-col rounded-xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-background text-primary">
                  <Icon className="size-5" />
                </span>
                <Folder className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>

              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-1 font-mono text-xs text-primary">{meta}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
