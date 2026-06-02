import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google"
import type React from "react"
import "./globals.css"

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

const siteUrl = "https://toomhorvath.com"
const title = "toomhorvath — Independent IT systems builder"
const description =
  "I build practical IT systems for real businesses — from websites and internal tools to cloud infrastructure, automation, authentication, deployment, monitoring, and long-term operations."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "toomhorvath",
  authors: [{ name: "toomhorvath" }],
  keywords: [
    "IT systems",
    "technical architect",
    "cloud infrastructure",
    "automation",
    "authentication",
    "deployment",
    "monitoring",
    "internal tools",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "toomhorvath",
    title,
    description,
    locale: "en",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#f7f5f1",
  colorScheme: "light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
