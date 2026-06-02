// All user-facing copy for both locales. Edit content here.

export type Locale = "en" | "hu"
export const locales: Locale[] = ["en", "hu"]
export const defaultLocale: Locale = "en"

// Path for each locale's home (English is the root).
export const localePath: Record<Locale, string> = {
  en: "/",
  hu: "/hu",
}

export interface Dict {
  meta: { title: string; description: string }
  nav: { whatIDo: string; approach: string; contact: string }
  hero: {
    eyebrow: string
    headline: string
    body: string
    ctaPrimary: string
    ctaSecondary: string
  }
  pipeline: {
    eyebrow: string
    title: string
    intro: string
    tags: string[]
    connect: string
  }
  whatIBuild: {
    eyebrow: string
    title: string
    intro: string
    services: string[]
  }
  architecture: {
    eyebrow: string
    title: string
    intro: string
    principles: string[]
  }
  goodFit: {
    eyebrow: string
    title: string
    intro: string
    needs: string[]
  }
  footer: { role: string; location: string; legal: string }
}

const en: Dict = {
  meta: {
    title: "toomhorvath — Independent IT systems builder",
    description:
      "I build practical IT systems for real businesses — from websites and internal tools to cloud infrastructure, automation, authentication, deployment, monitoring, and long-term operations.",
  },
  nav: { whatIDo: "What I do", approach: "Approach", contact: "Contact" },
  hero: {
    eyebrow: "Independent IT systems builder",
    headline: "I build practical IT systems for real businesses.",
    body: "From websites and internal tools to cloud infrastructure, automation, authentication, deployment, monitoring, and long-term operations — I help businesses turn messy technical needs into working systems.",
    ctaPrimary: "Discuss a project",
    ctaSecondary: "See what I do",
  },
  pipeline: {
    eyebrow: "Full pipeline",
    title: "Full-pipeline IT thinking",
    intro:
      "Most businesses do not only need a website or an app. They need a working system: authentication, data, hosting, security, backups, monitoring, workflows, documentation, and someone who understands how the pieces connect.",
    tags: [
      "authentication",
      "data",
      "hosting",
      "security",
      "backups",
      "monitoring",
      "workflows",
      "documentation",
    ],
    connect: "+ how they connect",
  },
  whatIBuild: {
    eyebrow: "Services",
    title: "What I build",
    intro: "Concrete systems, built end to end — not a menu of disconnected deliverables.",
    services: [
      "Business websites and landing pages",
      "Internal dashboards and admin systems",
      "CRM / ERP-like lightweight tools",
      "Customer portals",
      "Cloud infrastructure and deployment pipelines",
      "Authentication, roles, and access control",
      "Automation between business tools",
      "Network and infrastructure consulting",
      "Monitoring, backups, and operational setup",
    ],
  },
  architecture: {
    eyebrow: "Principles",
    title: "Architecture before code",
    intro: "How I approach a system before writing any of it.",
    principles: [
      "Understand the business process first",
      "Keep the system simple where possible",
      "Build with security and maintainability in mind",
      "Choose boring, reliable technology when it makes sense",
      "Design for operation, not only launch",
      "Document what matters",
    ],
  },
  goodFit: {
    eyebrow: "Who it's for",
    title: "Good fit",
    intro:
      "I am a good fit for businesses that need a technical partner who can understand the business problem, design the system, and help deliver the full technical pipeline.",
    needs: [
      "We need an internal system instead of spreadsheets.",
      "We need a secure customer portal.",
      "We need automation between our tools.",
      "We need better hosting, deployment, and monitoring.",
      "We need someone technical who sees the whole picture.",
    ],
  },
  footer: {
    role: "Independent IT systems builder",
    location: "Hungary · EU",
    legal: "Legal & privacy",
  },
}

const hu: Dict = {
  meta: {
    title: "toomhorvath — Független IT-rendszerépítő",
    description:
      "Gyakorlati IT-rendszereket építek valódi vállalkozásoknak — weboldalaktól és belső eszközöktől a felhőinfrastruktúráig, automatizálásig, hitelesítésig, telepítésig, monitorozásig és hosszú távú működtetésig.",
  },
  nav: { whatIDo: "Amit csinálok", approach: "Megközelítés", contact: "Kapcsolat" },
  hero: {
    eyebrow: "Független IT-rendszerépítő",
    headline: "Gyakorlati IT-rendszereket építek valódi vállalkozásoknak.",
    body: "Weboldalaktól és belső eszközöktől a felhőinfrastruktúráig, automatizálásig, hitelesítésig, telepítésig, monitorozásig és hosszú távú működtetésig — segítek a vállalkozásoknak a kusza technikai igényeket működő rendszerekké alakítani.",
    ctaPrimary: "Beszéljünk a projektről",
    ctaSecondary: "Nézd meg, mit csinálok",
  },
  pipeline: {
    eyebrow: "Teljes folyamat",
    title: "A teljes folyamatot átlátó IT-szemlélet",
    intro:
      "A legtöbb vállalkozásnak nem csak egy weboldalra vagy alkalmazásra van szüksége. Működő rendszerre van szükségük: hitelesítés, adatok, tárhely, biztonság, mentések, monitorozás, munkafolyamatok, dokumentáció — és valakire, aki érti, hogyan kapcsolódnak össze a részek.",
    tags: [
      "hitelesítés",
      "adatok",
      "tárhely",
      "biztonság",
      "mentések",
      "monitorozás",
      "munkafolyamatok",
      "dokumentáció",
    ],
    connect: "+ hogyan kapcsolódnak",
  },
  whatIBuild: {
    eyebrow: "Szolgáltatások",
    title: "Amit építek",
    intro:
      "Konkrét rendszerek, végponttól végpontig megépítve — nem különálló résztermékek listája.",
    services: [
      "Üzleti weboldalak és landing oldalak",
      "Belső irányítópultok és adminisztrációs rendszerek",
      "Könnyűsúlyú CRM / ERP-jellegű eszközök",
      "Ügyfélportálok",
      "Felhőinfrastruktúra és telepítési folyamatok",
      "Hitelesítés, szerepkörök és hozzáférés-kezelés",
      "Automatizálás az üzleti eszközök között",
      "Hálózati és infrastruktúra-tanácsadás",
      "Monitorozás, mentések és üzemeltetési beállítás",
    ],
  },
  architecture: {
    eyebrow: "Alapelvek",
    title: "Architektúra a kód előtt",
    intro: "Így állok neki egy rendszernek, mielőtt egyetlen sort is írnék belőle.",
    principles: [
      "Először az üzleti folyamatot értem meg",
      "A rendszert ott tartom egyszerűen, ahol lehet",
      "Biztonságot és karbantarthatóságot szem előtt tartva építek",
      "Unalmas, megbízható technológiát választok, ahol ennek értelme van",
      "A működtetésre tervezek, nem csak az indulásra",
      "Azt dokumentálom, ami számít",
    ],
  },
  goodFit: {
    eyebrow: "Kinek szól",
    title: "Mikor vagyok jó választás",
    intro:
      "Azoknak a vállalkozásoknak vagyok jó választás, amelyeknek olyan technikai partnerre van szükségük, aki megérti az üzleti problémát, megtervezi a rendszert, és segít végigvinni a teljes technikai folyamatot.",
    needs: [
      "Táblázatok helyett belső rendszerre van szükségünk.",
      "Biztonságos ügyfélportálra van szükségünk.",
      "Automatizálásra van szükségünk az eszközeink között.",
      "Jobb tárhelyre, telepítésre és monitorozásra van szükségünk.",
      "Olyan technikai emberre van szükségünk, aki átlátja az egészet.",
    ],
  },
  footer: {
    role: "Független IT-rendszerépítő",
    location: "Magyarország · EU",
    legal: "Jogi tudnivalók",
  },
}

export const dictionaries: Record<Locale, Dict> = { en, hu }

export function getDict(locale: Locale): Dict {
  return dictionaries[locale]
}
