import Link from "next/link"
import type { Dict, Locale } from "./i18n"
import { legalPath } from "./legal-content"
import { Logo } from "./logo"
import { Container } from "./section"

export function Footer({ locale, t }: { locale: Locale; t: Dict["footer"] }) {
  // Evaluated at build time (static export); rebuilds refresh the year.
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/60 py-12">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 font-mono text-sm text-foreground">
            <Logo className="size-6" />
            toomhorvath
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
            <Link href={legalPath(locale)} className="transition-colors hover:text-foreground">
              {t.legal}
            </Link>
            <span aria-hidden="true">{t.location}</span>
          </nav>
        </div>
        <p className="mt-8 font-mono text-xs text-muted-foreground/70">
          © {year} toomhorvath · {t.role}
        </p>
      </Container>
    </footer>
  )
}
