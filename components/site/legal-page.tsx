import Link from "next/link"
import { Background } from "./background"
import { Footer } from "./footer"
import { getDict, type Locale, localePath } from "./i18n"
import { LangSetter } from "./lang-setter"
import { LAST_UPDATED, legalContent, legalPath } from "./legal-content"
import { Logo } from "./logo"
import { Container } from "./section"

export function LegalPage({ locale }: { locale: Locale }) {
  const c = legalContent[locale]
  const dict = getDict(locale)
  const other: Locale = locale === "en" ? "hu" : "en"

  return (
    <>
      <LangSetter lang={locale} />
      <Background />

      <header className="border-b border-border/60">
        <Container className="flex h-16 items-center justify-between">
          <Link
            href={localePath[locale]}
            className="group flex items-center gap-2.5 font-mono text-sm tracking-tight text-foreground"
          >
            <Logo className="size-7 transition-transform group-hover:scale-105" />
            toomhorvath
          </Link>
          <Link
            href={legalPath(other)}
            hrefLang={other}
            className="font-mono text-xs tracking-[0.1em] text-muted-foreground transition-colors hover:text-foreground"
          >
            {other.toUpperCase()}
          </Link>
        </Container>
      </header>

      <main className="relative">
        <Container className="max-w-3xl py-20 sm:py-24">
          <Link
            href={localePath[locale]}
            className="font-mono text-xs text-muted-foreground transition-colors hover:text-brand"
          >
            ← {c.backHome}
          </Link>

          <h1 className="mt-8 text-balance font-display text-4xl leading-[1.06] sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            {c.updatedLabel}: {LAST_UPDATED}
          </p>

          <div className="mt-14 space-y-12">
            {c.sections.map((s) => (
              <section key={s.title}>
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-brand">
                  {s.title}
                </h2>
                {s.intro && (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.intro}</p>
                )}
                {s.rows && (
                  <dl className="mt-5 divide-y divide-border/60 border-y border-border/60">
                    {s.rows.map((r) => (
                      <div key={r.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                        <dt className="w-48 shrink-0 text-sm text-muted-foreground">{r.label}</dt>
                        <dd className="text-sm text-foreground/90">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {s.body && (
                  <div className="mt-4 space-y-4">
                    {s.body.map((p) => (
                      <p
                        key={p}
                        className="text-pretty text-[0.95rem] leading-relaxed text-muted-foreground"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </Container>
      </main>

      <Footer locale={locale} t={dict.footer} />
    </>
  )
}
