import type { Metadata } from "next"
import { dictionaries } from "@/components/site/i18n"
import { Landing } from "@/components/site/landing"

export const metadata: Metadata = {
  title: dictionaries.hu.meta.title,
  description: dictionaries.hu.meta.description,
  alternates: {
    canonical: "/hu",
    languages: { en: "/", hu: "/hu", "x-default": "/" },
  },
  openGraph: {
    title: dictionaries.hu.meta.title,
    description: dictionaries.hu.meta.description,
    url: "/hu",
    locale: "hu",
  },
}

export default function HomeHu() {
  return <Landing locale="hu" dict={dictionaries.hu} />
}
