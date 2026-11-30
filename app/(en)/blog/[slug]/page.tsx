import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BLOG_POSTS, getBlogPost, getRelatedPosts } from '@/lib/blog-posts'
import { stripMarkdownLinks } from '@/lib/utils'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import AChampsCTA from '@/components/ui/AChampsCTA'
import BlogToolEmbed from '@/components/ui/BlogToolEmbed'

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    ...(post.keywords && { keywords: post.keywords }),
    authors: [{ name: post.author ?? 'ToolsBracker', url: `https://toolsbracker.com${post.authorUrl ?? '/about/shakoor'}` }],
    alternates: {
      canonical: `https://toolsbracker.com/blog/${slug}`,
    },
    openGraph: {
      type: 'article',
      url: `https://toolsbracker.com/blog/${slug}`,
      title: post.metaTitle,
      description: post.metaDescription,
      siteName: 'ToolsBracker',
      images: [{ url: post.coverImage ?? '/og-image.png', width: 1200, height: 630, alt: post.title }],
      publishedTime: post.publishDate,
      modifiedTime: post.lastModified,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [{ url: post.coverImage ?? '/og-image.png', alt: post.metaTitle }],
    },
    other: {
      'pinterest-rich-pin': 'true',
    },
    ...(post.noIndex && {
      robots: {
        index: false,
        follow: true,
      },
    }),
  }
}

function parseInlineLinks(text: string) {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g
  const parts: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index))
    const [, linkText, href] = match
    if (href.startsWith('http')) {
      parts.push(
        <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className="text-[#667eea] hover:underline">
          {linkText}
        </a>
      )
    } else {
      parts.push(
        <Link key={match.index} href={href} className="text-[#667eea] hover:underline">
          {linkText}
        </Link>
      )
    }
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts.length === 0 ? text : parts.length === 1 ? parts[0] : parts
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const relatedPosts = getRelatedPosts(slug, 3)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    url: `https://toolsbracker.com/blog/${slug}`,
    datePublished: post.publishDate,
    dateModified: post.lastModified,
    author: post.author
      ? { '@type': 'Person', name: post.author, url: `https://toolsbracker.com${post.authorUrl ?? '/about/shakoor'}` }
      : { '@type': 'Organization', name: 'ToolsBracker', url: 'https://toolsbracker.com' },
    publisher: { '@type': 'Organization', name: 'ToolsBracker', url: 'https://toolsbracker.com', logo: { '@type': 'ImageObject', url: 'https://toolsbracker.com/favicon-512x512.png' } },
    isPartOf: { '@type': 'WebSite', name: 'ToolsBracker', url: 'https://toolsbracker.com' },
    ...(post.coverImage && {
      image: {
        '@type': 'ImageObject',
        url: `https://toolsbracker.com${post.coverImage}`,
        width: 860,
        height: 400,
      },
    }),
  }

  const faqJsonLd = post.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: stripMarkdownLinks(faq.a) },
        })),
      }
    : null

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ToolsBracker', item: 'https://toolsbracker.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://toolsbracker.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://toolsbracker.com/blog/${slug}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <Header />
      <main className="min-h-screen">
        {/* Breadcrumb */}
        <nav className="max-w-[860px] mx-auto px-6 md:px-8 pt-6 pb-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-[#718096] flex-wrap">
            <li>
              <Link href="/" className="hover:text-[#667eea] transition-colors">ToolsBracker</Link>
            </li>
            <li aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 2l4 4-4 4" />
              </svg>
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#667eea] transition-colors">Blog</Link>
            </li>
            <li aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 2l4 4-4 4" />
              </svg>
            </li>
            <li className="text-[#1a1a2e] font-medium min-w-0 max-w-full" aria-current="page">
              <span className="block truncate">{post.title}</span>
            </li>
          </ol>
        </nav>

        {/* Article */}
        <article className="rd-prose max-w-[760px] mx-auto px-6 md:px-8 pb-16">
          {/* Header */}
          <div className="pt-8 pb-10 border-b border-[#e2e8f0]">
            <h1 className="rd-h1 text-3xl md:text-4xl font-bold text-[#1a1a2e] leading-tight mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {post.title}
            </h1>
            {post.coverImage && (
              <div className="relative w-full max-h-[400px] overflow-hidden rounded-xl mb-6">
                <Image
                  src={post.coverImage}
                  alt={post.coverImageAlt ?? post.title}
                  width={860}
                  height={400}
                  className="w-full h-auto object-cover rounded-xl"
                  priority
                />
              </div>
            )}
            <p className="text-lg text-[#4a5568] leading-relaxed max-w-[680px]">{parseInlineLinks(post.intro)}</p>
            {post.postIntro && (
              <p className="mt-4 text-[#4a5568] leading-relaxed max-w-[680px]">{parseInlineLinks(post.postIntro)}</p>
            )}
            <div className="mt-5 flex items-center gap-3 text-sm text-[#718096] flex-wrap">
              <time dateTime={post.publishDate}>
                {new Date(post.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
              {post.lastModified && post.lastModified !== post.publishDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated{' '}
                    <time dateTime={post.lastModified}>
                      {new Date(post.lastModified).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                  </span>
                </>
              )}
              {post.author && (
                <>
                  <span aria-hidden="true">·</span>
                  <Link
                    href={post.authorUrl ?? '/about/shakoor'}
                    className="hover:text-[#667eea] transition-colors"
                  >
                    {post.author}
                  </Link>
                </>
              )}
              <span aria-hidden="true">·</span>
              <Link
                href={post.toolLink}
                className="inline-flex items-center gap-1.5 text-[#667eea] font-medium hover:underline"
              >
                Try the {post.toolName}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M2 6h8M6 2l4 4-4 4" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Inline tool embed */}
          {post.showInlineTool && (
            <div className="pt-8 pb-2">
              <BlogToolEmbed toolLink={post.toolLink} />
            </div>
          )}

          {/* Sections */}
          <div className="pt-10 space-y-12">
            {post.sections.map((section, i) => (
              <section key={i}>
                <h2 className="text-xl md:text-2xl font-bold text-[#1a1a2e] mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  {section.heading}
                </h2>

                {section.paragraphs?.map((p, j) => (
                  <p key={j} className="text-[#4a5568] leading-relaxed mb-4">{parseInlineLinks(p)}</p>
                ))}

                {section.table && (
                  <div className="overflow-x-auto my-5 rounded-xl border border-[#e2e8f0]">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white">
                          {section.table.headers.map((h, j) => (
                            <th key={j} className="text-left px-4 py-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, j) => (
                          <tr key={j} className={j % 2 === 0 ? 'bg-white' : 'bg-[#f8f9ff]'}>
                            {row.map((cell, k) => (
                              <td key={k} className="px-4 py-3 text-[#4a5568]">{parseInlineLinks(cell)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.list && (
                  <ul className="space-y-2.5 my-4">
                    {section.list.map((item, j) => (
                      <li key={j} className="flex gap-3 text-[#4a5568]">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#667eea] flex-shrink-0" />
                        <span className="leading-relaxed">{parseInlineLinks(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.trailingParagraphs?.map((p, j) => (
                  <p key={j} className="text-[#4a5568] leading-relaxed mt-4">{parseInlineLinks(p)}</p>
                ))}

                {section.subSections?.map((sub, k) => (
                  <div key={k} className="mt-7">
                    <h3 className="text-base md:text-lg font-bold text-[#1a1a2e] mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                      {sub.heading}
                    </h3>
                    {sub.paragraphs?.map((p, l) => (
                      <p key={l} className="text-[#4a5568] leading-relaxed mb-3">{parseInlineLinks(p)}</p>
                    ))}
                    {sub.list && (
                      <ul className="space-y-2.5 my-4">
                        {sub.list.map((item, l) => (
                          <li key={l} className="flex gap-3 text-[#4a5568]">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#667eea] flex-shrink-0" />
                            <span className="leading-relaxed">{parseInlineLinks(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {sub.trailingParagraphs?.map((p, l) => (
                      <p key={l} className="text-[#4a5568] leading-relaxed mt-3">{parseInlineLinks(p)}</p>
                    ))}
                  </div>
                ))}
              </section>
            ))}

            {/* A-Champs affiliate CTA */}
            {post.showAChampsCTA && (
              <div>
                <AChampsCTA />
              </div>
            )}

            {/* FAQs */}
            {post.faqs.length > 0 && (
              <section>
                <h2 className="text-xl md:text-2xl font-bold text-[#1a1a2e] mb-6" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-5">
                  {post.faqs.map((faq, i) => (
                    <div key={i} className="bg-[#f8f9ff] rounded-xl p-5 border border-[#e2e8f0]">
                      <p className="font-semibold text-[#1a1a2e] mb-2">{faq.q}</p>
                      <p className="text-[#4a5568] leading-relaxed text-sm">{parseInlineLinks(faq.a)}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related reads (internal linking, indexable only) */}
            {relatedPosts.length > 0 && (
              <section>
                <h2 className="text-xl md:text-2xl font-bold text-[#1a1a2e] mb-5" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  Related Reads
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedPosts.map((rp) => (
                    <Link
                      key={rp.slug}
                      href={`/blog/${rp.slug}`}
                      className="block p-4 rounded-xl border border-[#e2e8f0] hover:border-[#667eea] transition-colors bg-white"
                    >
                      <span className="text-sm font-semibold text-[#1a1a2e] leading-snug">{rp.title}</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* CTA */}
            <div className="bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-2xl p-7 text-white">
              <p className="text-lg font-semibold mb-1">{post.ctaText ? stripMarkdownLinks(post.ctaText) : `Ready to test your ${post.toolName.toLowerCase()}?`}</p>
              <p className="text-white/75 text-sm mb-5">Free, no signup, results in seconds.</p>
              <Link
                href={post.toolLink}
                className="inline-flex items-center gap-2 bg-white text-[#667eea] font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors"
              >
                Take the {post.toolName}
                <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 6h8M6 2l4 4-4 4" />
                </svg>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
