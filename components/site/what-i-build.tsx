import { ArrowUpRight } from "lucide-react"
import type { Dict } from "./i18n"
import { Section } from "./section"

export function WhatIBuild({ t }: { t: Dict["whatIBuild"] }) {
  return (
    <Section id="what-i-build" index="02" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <div className="reveal mt-12 grid grid-cols-1 gap-x-14 sm:grid-cols-2">
        {t.services.map((service, i) => (
          <div
            key={service}
            className="group flex items-baseline gap-5 border-t border-border/60 py-5"
          >
            <span className="pt-1 font-mono text-xs tabular-nums text-brand/80">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-lg text-foreground/90 transition-colors group-hover:text-foreground sm:text-xl">
              {service}
            </span>
            <ArrowUpRight
              className="ml-auto size-4 shrink-0 self-center text-muted-foreground opacity-0 transition-all group-hover:text-brand group-hover:opacity-100"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </Section>
  )
}
