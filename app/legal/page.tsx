import type { Metadata } from "next"
import { legalContent } from "@/components/site/legal-content"
import { LegalPage } from "@/components/site/legal-page"

export const metadata: Metadata = {
  title: `${legalContent.en.title} — toomhorvath`,
  alternates: {
    canonical: "/legal",
    languages: { en: "/legal", hu: "/hu/legal" },
  },
}

export default function Legal() {
  return <LegalPage locale="en" />
}
