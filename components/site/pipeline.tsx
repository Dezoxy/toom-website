import type { Dict } from "./i18n"
import { Section } from "./section"

export function Pipeline({ t }: { t: Dict["pipeline"] }) {
  return (
    <Section id="pipeline" index="01" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <div className="reveal mt-12 flex flex-wrap gap-2.5">
        {t.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-border bg-card/40 px-3 py-1.5 font-mono text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
        <span className="rounded-md border border-brand/40 bg-brand/5 px-3 py-1.5 font-mono text-xs text-brand">
          {t.connect}
        </span>
      </div>
    </Section>
  )
}
