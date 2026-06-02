"use client"

import { useEffect } from "react"

// The static root layout emits <html lang="en">. On non-default-locale routes
// this corrects document.documentElement.lang for screen readers after hydration.
export function LangSetter({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return null
}
