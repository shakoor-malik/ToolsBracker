import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'
import '../globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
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
    default: 'ToolsBracker — Free Online Speed & Skill Tests',
    template: '%s | ToolsBracker',
  },
  description:
    'Free browser-based tools to test click speed (CPS), reaction time, typing speed (WPM), memory, aim, and more. 33+ tests, no signup required.',
  keywords: [
    'cps test',
    'click speed test',
    'reaction time test',
    'typing speed test',
    'wpm test',
    'online tools',
    'speed test',
    'memory test',
    'aim trainer',
  ],
  authors: [{ name: 'ToolsBracker' }],
  creator: 'ToolsBracker',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://toolsbracker.com',
    title: 'ToolsBracker — Free Online Speed & Skill Tests',
    description:
      'Test your click speed, reaction time, typing, memory and more. 33+ free browser tools.',
    siteName: 'ToolsBracker',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ToolsBracker — Free Online Speed & Skill Tests' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@toolsbracker',
    title: 'ToolsBracker — Free Online Speed & Skill Tests',
    description: 'Test your click speed, reaction time, typing speed and more. 33+ free tools.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: 'https://toolsbracker.com',
    languages: {
      'en': 'https://toolsbracker.com',
      'es': 'https://toolsbracker.com/es',
      'x-default': 'https://toolsbracker.com',
    },
  },
  verification: {
    google: 'dOTmQ3iI_brDTcydZUSeav1foQb6cL44-a1mKS0LN9A',
  },
  other: {
    'google-adsense-account': 'ca-pub-3049754600765037',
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

// Single site-wide Organization + WebSite graph. Page-level schemas
// (WebApplication, Article, FAQ, etc.) reference these instead of redefining them.
const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://toolsbracker.com/#organization',
      name: 'ToolsBracker',
      url: 'https://toolsbracker.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://toolsbracker.com/favicon-512x512.png',
      },
      sameAs: [
        'https://web.facebook.com/profile.php?id=61589408786057',
        'https://x.com/toolsbracker',
        'https://www.instagram.com/toolsbracker/',
        'https://www.pinterest.com/toolsbracker/',
        'https://www.linkedin.com/company/toolsbracker',
        'https://github.com/shakoor-malik/ToolsBracker',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://toolsbracker.com/#website',
      name: 'ToolsBracker',
      url: 'https://toolsbracker.com',
      description: '33 free browser-based gaming benchmark tools. Test your CPS, reaction time, typing speed, aim, color vision, and more. No signup, no download.',
      publisher: { '@id': 'https://toolsbracker.com/#organization' },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        {/* Journey by Mediavine (Grow) — must be a real script tag in <head> for their verification bot.
            Rendered statically (not via a DOM-injecting loader) so pre-hydration head mutations
            don't cause React hydration mismatches; defer keeps it non-blocking. */}
        <script
          data-grow-initializer=""
          dangerouslySetInnerHTML={{
            __html: `window.growMe||((window.growMe=function(e){window.growMe._.push(e);}),(window.growMe._=[]));`,
          }}
        />
        <script
          src="https://faves.grow.me/main.js"
          defer
          data-grow-faves-site-id="U2l0ZTo2OWRmYTZjNS01Y2RlLTQ5NjktYjE1ZS03MzliMzAzZThlMDQ="
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
        <SpeedInsights />
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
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
