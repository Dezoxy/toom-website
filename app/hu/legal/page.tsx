import type { Metadata } from "next"
import { legalContent } from "@/components/site/legal-content"
import { LegalPage } from "@/components/site/legal-page"

export const metadata: Metadata = {
  title: `${legalContent.hu.title} — toomhorvath`,
  alternates: {
    canonical: "/hu/legal",
    languages: { en: "/legal", hu: "/hu/legal" },
  },
}

export default function LegalHu() {
  return <LegalPage locale="hu" />
}
