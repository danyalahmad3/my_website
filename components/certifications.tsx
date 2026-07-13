import { Award, BadgeCheck } from 'lucide-react'
import { SectionHeading } from './section-heading'

const certs = [
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Andrew Ng — DeepLearning.AI & Stanford (via Coursera)',
  },
  {
    title: 'Microsoft Office Specialist (MOS) Certified',
    issuer: 'Microsoft',
  },
]

export function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6"
    >
      <SectionHeading index="05" subtitle="credentials" title="Certifications" />

      <div className="grid gap-4 sm:grid-cols-2">
        {certs.map((cert) => (
          <div
            key={cert.title}
            className="flex items-start gap-4 rounded-xl border border-border bg-card/50 p-5 transition-colors hover:border-primary/50"
          >
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-primary">
              <Award className="size-5" />
            </span>
            <div>
              <h3 className="flex items-start gap-1.5 font-medium leading-snug">
                {cert.title}
              </h3>
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <BadgeCheck className="size-3.5 text-primary" />
                {cert.issuer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
