export interface Tool {
  id: string
  name: string
  emoji: string
  desc: string
  category: string
  keywords: string[]
}

export interface Category {
  id: string
  label: string
  emoji: string
}

export interface SiteConfig {
  name: string
  tagline: string
  description: string
  url: string
  ogImage: string
  twitterHandle: string
}

export interface ToolProps {
  onClose: () => void
  onScore?: (score: number, durationMs?: number) => void
}

export interface ToolFaq {
  q: string
  a: string
}

export interface ToolContent {
  metaDescription: string
  pageTitle?: string   // overrides the auto-generated meta title
  h1?: string          // overrides tool.name as the page H1
  whatIs: string
  howTo: string[]
  goodScore: string
  tips: string[]
  faqs: ToolFaq[]
  relatedTools?: string[]
}
