import type { Metadata } from 'next'
import HubPage from '@/components/ui/HubPage'
import { CATEGORY_HUB_MAP } from '@/lib/constants'

const hub = CATEGORY_HUB_MAP['games']

export const metadata: Metadata = {
  title: hub.h1,
  description: hub.metaDescription,
  // Kept live for users but noindexed: only coreball was on-niche and it moved to
  // Fun Tests, leaving this hub as thin generic-game clones (Part A).
  robots: { index: false, follow: true },
  alternates: { canonical: `https://toolsbracker.com/${hub.slug}` },
  openGraph: {
    type: 'website',
    url: `https://toolsbracker.com/${hub.slug}`,
    title: hub.h1,
    description: hub.metaDescription,
    siteName: 'ToolsBracker',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: hub.h1, description: hub.metaDescription },
}

export default function MiniGamesPage() {
  return <HubPage categoryId="games" />
}
