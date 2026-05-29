import type { Metadata } from 'next'
import HubPage from '@/components/ui/HubPage'
import { CATEGORY_HUB_MAP } from '@/lib/constants'

const hub = CATEGORY_HUB_MAP['reaction']

export const metadata: Metadata = {
  title: hub.h1,
  description: hub.metaDescription,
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

export default function ReactionTestsPage() {
  return <HubPage categoryId="reaction" />
}
