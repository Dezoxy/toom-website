import Link from "next/link"
import { type Dict, type Locale, localePath } from "./i18n"
import { Logo } from "./logo"
import { Container } from "./section"
import { CONTACT_EMAIL } from "./site-data"

export function Header({ locale, t }: { locale: Locale; t: Dict["nav"] }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-sm tracking-tight text-foreground"
        >
          <Logo className="size-7 transition-transform group-hover:scale-105" />
          toomhorvath
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a
            href="#what-i-build"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.whatIDo}
          </a>
          <a
            href="#architecture"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.approach}
          </a>
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center rounded-md border border-border px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-brand/60 hover:text-brand"
          >
            {t.contact}
          </a>
          <LanguageSelector locale={locale} />
        </div>
      </Container>
    </header>
  )
}

function LanguageSelector({ locale }: { locale: Locale }) {
  return (
    <nav className="flex items-center gap-2 font-mono text-xs" aria-label="Language / Nyelv">
      <LocaleOption label="EN" full="English" href={localePath.en} active={locale === "en"} />
      <span className="text-border" aria-hidden="true">
        /
      </span>
      <LocaleOption label="HU" full="Magyar" href={localePath.hu} active={locale === "hu"} />
    </nav>
  )
}

function LocaleOption({
  label,
  full,
  href,
  active,
}: {
  label: string
  full: string
  href: string
  active: boolean
}) {
  if (active) {
    return (
      <span className="tracking-[0.1em] text-brand" aria-current="true">
        {label}
      </span>
    )
  }
  return (
    <Link
      href={href}
      hrefLang={href === localePath.hu ? "hu" : "en"}
      aria-label={full}
      className="tracking-[0.1em] text-muted-foreground transition-colors hover:text-foreground"
    >
      {label}
    </Link>
  )
}
