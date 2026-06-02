import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Dict } from "./i18n"
import { Container } from "./section"
import { CONTACT_EMAIL } from "./site-data"

export function Hero({ t }: { t: Dict["hero"] }) {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-center pb-24 pt-32 sm:pt-36">
      <Container>
        <div className="max-w-4xl">
          <div
            className="fade-up flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brand"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="h-px w-8 bg-brand/60 line-reveal" aria-hidden="true" />
            {t.eyebrow}
          </div>

          <h1
            className="fade-up mt-8 text-balance font-display text-[length:clamp(2.6rem,7vw,5.25rem)] leading-[1.02] tracking-[-0.01em]"
            style={{ animationDelay: "0.12s" }}
          >
            {t.headline}
          </h1>

          <p
            className="fade-up mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "0.2s" }}
          >
            {t.body}
          </p>

          <div
            className="fade-up mt-11 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
            style={{ animationDelay: "0.28s" }}
          >
            <Button asChild size="lg" className="group h-11 px-6 text-sm">
              <a href={`mailto:${CONTACT_EMAIL}`}>
                {t.ctaPrimary}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <a
              href="#what-i-build"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.ctaSecondary}
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
