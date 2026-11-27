import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Geist_Mono, Roboto } from "next/font/google"
import { siteConfig } from "@/lib/site-config"
import "./globals.css"

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
})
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
      legalName: siteConfig.legalName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/phoenix-logo.png`,
      email: siteConfig.contactEmail,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
      areaServed: "Latinoamérica",
      sameAs: siteConfig.linkedinUrl && siteConfig.linkedinUrl !== "https://www.linkedin.com/" ? [siteConfig.linkedinUrl] : [],
    },
    {
      "@type": "SoftwareApplication",
      name: "Phoenix",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android 9.0 o superior, iOS, Web",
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
    <html lang="es" className={`${roboto.variable} ${geistMono.variable} bg-background`}>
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
