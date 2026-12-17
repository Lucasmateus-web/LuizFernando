import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import "@/styles/globals.css"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://constrein.vercel.app"
const title = "CONS.TREIN | Treinamentos de segurança, brigada e resgate — Luiz Fernando"
const description =
  "Luiz Fernando, bombeiro civil e instrutor de segurança em Recife (PE). Treinamentos de NR-20, NR-23, NR-33 e NR-35, brigada de incêndio, APH, resgate técnico e consultoria para empresas."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "CONS.TREIN",
  alternates: { canonical: "/" },
  keywords: [
    "bombeiro civil",
    "treinamento NR",
    "brigada de incêndio",
    "segurança do trabalho",
    "primeiros socorros",
    "resgate técnico",
    "Recife",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "CONS.TREIN",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "CONS.TREIN — treinamentos de segurança" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  icons: {
    icon: [
      { url: "/branding/favicon.svg", type: "image/svg+xml" },
      { url: "/branding/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/branding/apple-touch-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#090b0d",
  colorScheme: "dark",
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CONS.TREIN",
  url: siteUrl,
  logo: `${siteUrl}/branding/logo-primary.png`,
  email: "fernandoconstrein@gmail.com",
  telephone: "+55 81 99732-6825",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Recife",
    addressRegion: "PE",
    addressCountry: "BR",
  },
  founder: { "@type": "Person", name: "Luiz Fernando" },
}

// Enables scroll-reveal styles before first paint; skipped entirely for reduced motion.
const motionFlag = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/manrope.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/dm-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
