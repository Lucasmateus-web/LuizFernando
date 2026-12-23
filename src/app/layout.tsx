import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "@/styles/index.css"
import "@/styles/interactions.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://constrein.vercel.app"),
  title: "Luiz Fernando | Bombeiro Civil & Instrutor de Segurança",
  description:
    "Bombeiro Civil especialista em treinamentos, consultoria e segurança do trabalho. Serviços de primeiros socorros, treinamentos NR, brigada de incêndio e mais.",
  generator: "v0.app",
  keywords: [
    "bombeiro civil",
    "treinamento NR",
    "brigada de incêndio",
    "segurança do trabalho",
    "primeiros socorros",
  ],
  openGraph: {
    title: "Luiz Fernando | Bombeiro Civil & Instrutor de Segurança",
    description:
      "Treinamentos NR, brigada de incêndio, primeiros socorros e resgate para empresas.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-dark-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;d.dataset.welcome=matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("constrein-welcome-seen")?"skip":"pending"}catch(e){}`,
          }}
        />
        <link
          rel="preload"
          href="/fonts/manrope-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
