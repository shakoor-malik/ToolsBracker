import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'
import '../globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://toolsbracker.com'),
  title: {
    default: 'ToolsBracker — Pruebas Gratuitas de Velocidad y Habilidad',
    template: '%s | ToolsBracker',
  },
  description:
    'Herramientas gratuitas en el navegador para probar velocidad de clic, tiempo de reacción, velocidad de escritura, memoria y más. 33+ pruebas, sin registro.',
  authors: [{ name: 'ToolsBracker' }],
  creator: 'ToolsBracker',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://toolsbracker.com/es',
    title: 'ToolsBracker — Pruebas Gratuitas de Velocidad y Habilidad',
    description:
      'Prueba tu velocidad de clic, tiempo de reacción, escritura, memoria y más. 33+ herramientas gratuitas.',
    siteName: 'ToolsBracker',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@toolsbracker',
    title: 'ToolsBracker — Pruebas Gratuitas de Velocidad y Habilidad',
    description: 'Prueba tu velocidad de clic, tiempo de reacción, velocidad de escritura y más. 33+ herramientas gratis.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://toolsbracker.com/es',
    languages: {
      'en': 'https://toolsbracker.com',
      'es': 'https://toolsbracker.com/es',
      'x-default': 'https://toolsbracker.com',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1 },
  },
  verification: {
    google: 'dOTmQ3iI_brDTcydZUSeav1foQb6cL44-a1mKS0LN9A',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/favicon-180x180.png',
    shortcut: '/favicon.ico',
  },
}

export default function SpanishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://quge5.com" />
      </head>
      <body className="min-h-screen flex flex-col bg-white antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
        {/* Google AdSense — deferred so it doesn't contend for bandwidth during LCP */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3049754600765037"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        {/* Monetag Multitag — lazy-loaded after the page is interactive */}
        <Script
          src="https://quge5.com/88/tag.min.js"
          data-zone="251690"
          data-cfasync="false"
          strategy="lazyOnload"
        />
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics-es" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
