// Legal notice (Impressum) + privacy notice content, per locale.
//
// Note: standard templates, not legal advice — sanity-check before relying on
// them, and update LAST_UPDATED whenever the content changes.

import type { Locale } from "./i18n"

export const LAST_UPDATED = "2026-06-02"

const EMAIL = "me@toomhorvath.com"

export interface LegalRow {
  label: string
  value: string
}
export interface LegalSection {
  title: string
  intro?: string
  rows?: LegalRow[]
  body?: string[]
}
export interface LegalPageContent {
  title: string
  updatedLabel: string
  backHome: string
  sections: LegalSection[]
}

export function legalPath(locale: Locale): string {
  return locale === "hu" ? "/hu/legal" : "/legal"
}

const en: LegalPageContent = {
  title: "Legal notice & privacy",
  updatedLabel: "Last updated",
  backHome: "Back to home",
  sections: [
    {
      title: "Contact",
      rows: [{ label: "Email", value: EMAIL }],
    },
    {
      title: "Hosting",
      body: [
        "This website is hosted by Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, USA) on Cloudflare Pages. Cloudflare operates a global content delivery network and processes technical data, including IP addresses, to deliver the site and ensure its security.",
      ],
    },
    {
      title: "Privacy",
      body: [
        "This site uses no cookies, analytics, advertising, or third-party tracking. Fonts are served from this domain.",
        "Server logs: when you visit, the hosting provider (Cloudflare) automatically processes technical data such as your IP address, browser type, and request time, in order to deliver the site and protect it against abuse. Legal basis: legitimate interest (Art. 6(1)(f) GDPR).",
        "Email enquiries: if you contact me by email, I process the details you provide — such as your name, email address, company, and message — solely to respond to and handle your enquiry. Legal basis: steps prior to entering a contract and legitimate interest (Art. 6(1)(b) and (f) GDPR). I keep this correspondence only as long as necessary for that purpose.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "You have the right to access, rectify, erase, or restrict the processing of your personal data, to object to processing, and to data portability, where applicable.",
        `To exercise these rights, contact me at ${EMAIL}.`,
        "You also have the right to lodge a complaint with the Hungarian National Authority for Data Protection and Freedom of Information (NAIH, naih.hu).",
      ],
    },
  ],
}

const hu: LegalPageContent = {
  title: "Jogi nyilatkozat és adatkezelés",
  updatedLabel: "Utolsó frissítés",
  backHome: "Vissza a főoldalra",
  sections: [
    {
      title: "Kapcsolat",
      rows: [{ label: "E-mail", value: EMAIL }],
    },
    {
      title: "Tárhelyszolgáltató",
      body: [
        "A weboldalt a Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, USA) üzemelteti a Cloudflare Pages szolgáltatáson. A Cloudflare globális tartalomkézbesítő hálózatot működtet, és technikai adatokat — köztük IP-címet — kezel a weboldal kiszolgálása és biztonsága érdekében.",
      ],
    },
    {
      title: "Adatkezelés",
      body: [
        "Ez az oldal nem használ sütiket, analitikát, hirdetést vagy harmadik féltől származó nyomkövetést. A betűtípusok erről a domainről töltődnek be.",
        "Szerveroldali naplók: látogatáskor a tárhelyszolgáltató (Cloudflare) automatikusan kezel bizonyos technikai adatokat, például az IP-címét, a böngésző típusát és a kérés idejét, a weboldal kiszolgálása és a visszaélések elleni védelem céljából. Jogalap: jogos érdek (GDPR 6. cikk (1) bek. f) pont).",
        "E-mailes megkeresés: ha e-mailben veszi fel velem a kapcsolatot, az Ön által megadott adatokat — például név, e-mail-cím, cég, üzenet — kizárólag a megkeresés megválaszolása és kezelése céljából kezelem. Jogalap: a szerződéskötést megelőző lépések és jogos érdek (GDPR 6. cikk (1) bek. b) és f) pont). A levelezést csak a cél eléréséhez szükséges ideig őrzöm meg.",
      ],
    },
    {
      title: "Az Ön jogai",
      body: [
        "Önt megilleti a személyes adataihoz való hozzáférés, azok helyesbítésének, törlésének és kezelésük korlátozásának kérése, a kezelés elleni tiltakozás, valamint — ahol alkalmazható — az adathordozhatóság joga.",
        `E jogai gyakorlásához írjon a ${EMAIL} címre.`,
        "Panasszal a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH, naih.hu) is fordulhat.",
      ],
    },
  ],
}

export const legalContent: Record<Locale, LegalPageContent> = { en, hu }
