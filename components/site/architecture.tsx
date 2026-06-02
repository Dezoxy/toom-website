import type { Dict } from "./i18n"
import { Section } from "./section"

export function Architecture({ t }: { t: Dict["architecture"] }) {
  return (
    <Section id="architecture" index="03" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <div className="reveal mt-12 grid grid-cols-1 gap-x-14 md:grid-cols-2">
        {t.principles.map((principle, i) => (
          <div key={principle} className="flex gap-5 border-t border-border/60 py-6">
            <span className="pt-1.5 font-mono text-xs tabular-nums text-brand/80">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-balance text-lg leading-snug text-foreground/90">{principle}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
