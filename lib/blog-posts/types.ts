export interface BlogTable {
  headers: string[]
  rows: string[][]
}

export interface BlogSubSection {
  heading: string
  paragraphs?: string[]
  list?: string[]
  trailingParagraphs?: string[]
}

export interface BlogSection {
  heading: string
  paragraphs?: string[]
  table?: BlogTable
  list?: string[]
  trailingParagraphs?: string[]
  subSections?: BlogSubSection[]
}

export interface BlogFaq {
  q: string
  a: string
}

export interface BlogPost {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  publishDate: string
  lastModified: string
  toolLink: string
  toolName: string
  intro: string
  postIntro?: string
  sections: BlogSection[]
  faqs: BlogFaq[]
  ctaText?: string
  coverImage?: string
  coverImageAlt?: string
  keywords?: string
  author?: string
  authorUrl?: string
  noIndex?: boolean
  showAChampsCTA?: boolean
  showInlineTool?: boolean
}
