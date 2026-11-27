import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import localFont from "next/font/local"
import { siteConfig } from "@/lib/site-config"
import "./globals.css"

const aileron = localFont({
  variable: "--font-aileron",
  display: "swap",
  src: [
    { path: "./fonts/aileron-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/aileron-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/aileron-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/aileron-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
})
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

const title = "Software de gestión de cuadrillas para ISP y operadores | Phoenix"
const description =
  "Phoenix es la app móvil y aplicación de escritorio para gestionar cuadrillas: órdenes, evidencia con GPS, firmas y ubicación en tiempo real, con o sin señal. Agenda una demo de 20 minutos."

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: "/",
    siteName: siteConfig.name,
    title,
    description,
    images: [{ url: "/pho.fw.png", width: 843, height: 813, alt: "App móvil Phoenix" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/pho.fw.png"] },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#161719",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/phoenix-logo.png`,
      sameAs: siteConfig.linkedinUrl ? [siteConfig.linkedinUrl] : [],
    },
    {
      "@type": "SoftwareApplication",
      name: "Phoenix",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, iOS, Web",
      description,
      publisher: { "@type": "Organization", name: siteConfig.name },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${aileron.variable} ${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
