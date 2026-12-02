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
  /** Widget UI language. Only the 5 pt-BR launch tools read this; defaults to English. */
  lang?: 'en' | 'pt'
}

export interface ToolFaq {
  q: string
  a: string
}

export interface ToolTable {
  caption?: string
  headers: string[]
  rows: string[][]
}

export interface ToolSection {
  heading: string
  paragraphs?: string[]  // supports [text](href) markdown links
  table?: ToolTable
  note?: string          // small print below the table, supports markdown links
}

export interface ToolContent {
  metaDescription: string
  pageTitle?: string   // overrides the auto-generated meta title
  h1?: string          // overrides tool.name as the page H1
  whatIs: string
  howTo: string[]
  sections?: ToolSection[]  // long-form pillar sections rendered after How to Use
  goodScore: string
  tips: string[]
  faqs: ToolFaq[]
  cta?: string              // closing call-to-action, supports markdown links
  hideAChampsTip?: boolean  // hide the A-Champs hardware tip where it is off-topic
  relatedTools?: string[]
}
