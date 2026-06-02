import { Architecture } from "./architecture"
import { Background } from "./background"
import { Footer } from "./footer"
import { GoodFit } from "./good-fit"
import { Header } from "./header"
import { Hero } from "./hero"
import type { Dict, Locale } from "./i18n"
import { LangSetter } from "./lang-setter"
import { Pipeline } from "./pipeline"
import { WhatIBuild } from "./what-i-build"

export function Landing({ locale, dict }: { locale: Locale; dict: Dict }) {
  return (
    <>
      <LangSetter lang={locale} />
      <Background />
      <Header locale={locale} t={dict.nav} />
      <main className="noise-overlay relative overflow-x-hidden">
        <Hero t={dict.hero} />
        <Pipeline t={dict.pipeline} />
        <WhatIBuild t={dict.whatIBuild} />
        <Architecture t={dict.architecture} />
        <GoodFit t={dict.goodFit} />
      </main>
      <Footer locale={locale} t={dict.footer} />
    </>
  )
}
