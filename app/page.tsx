import type { Metadata } from "next"
import { dictionaries } from "@/components/site/i18n"
import { Landing } from "@/components/site/landing"

export const metadata: Metadata = {
  title: dictionaries.en.meta.title,
  description: dictionaries.en.meta.description,
  alternates: {
    canonical: "/",
    languages: { en: "/", hu: "/hu", "x-default": "/" },
  },
  openGraph: {
    title: dictionaries.en.meta.title,
    description: dictionaries.en.meta.description,
    url: "/",
    locale: "en",
  },
}

export default function Home() {
  return <Landing locale="en" dict={dictionaries.en} />
}
