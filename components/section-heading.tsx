export function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-sm text-primary">{index}.</span>
        <span className="h-px w-12 bg-primary/40" />
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {subtitle}
        </span>
      </div>
      <h2 className="font-mono text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  )
}
