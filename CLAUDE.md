@AGENTS.md

# ToolsBracker — Project Context

## What This Site Is
A Human Benchmark-style gaming tools platform. Free, browser-based tests for click speed, reaction time, typing, memory, vision, audio, and mini-games. 33+ tools, no signup, no download.

**Live site:** https://toolsbracker.com
**Stack:** Next.js 16, React, TypeScript, Tailwind CSS, Vercel

## Architecture

### Routing
- `/` — Homepage with all 33 tools in an inline ActiveZone (single-page experience)
- `/[tool]` — Individual dedicated page for each tool (e.g. `/cps-test`, `/reaction-time`)
  - Static-generated at build time via `generateStaticParams`
  - Full metadata, JSON-LD schemas, content blocks, breadcrumb
  - Client tool rendered by `ToolPageClient`
- `/sitemap.xml` — Auto-generated, includes homepage + all 33 tool pages
- `/robots.txt` — Allows all crawlers, disallows `/api/`

### Key Files
```
app/
  page.tsx              — Homepage (server component, JSON-LD, renders HomepageClient)
  layout.tsx            — Root layout with global metadata + Google verification
  [tool]/page.tsx       — Dynamic tool page (generateStaticParams + generateMetadata)
  sitemap.ts            — Includes homepage + all 33 /[tool] routes
lib/
  constants.ts          — TOOLS array (all 33 tools), CATEGORIES, SITE_CONFIG
  types.ts              — Tool, ToolContent, ToolFaq, ToolProps, Category, SiteConfig
  tool-content.ts       — SEO content for all tools (whatIs, howTo, goodScore, tips, faqs)
  utils.ts              — cn() helper
components/
  HomepageClient.tsx    — 'use client', manages activeToolId state
  ui/ActiveZone.tsx     — Renders active tool inline (homepage only)
  ui/ToolsGrid.tsx      — Grid of all tool cards with category filter
  ui/ToolCard.tsx       — Individual tool card with Play button
  ui/ToolContentBlock.tsx — SEO content section on dedicated tool pages
  tools/ToolPageClient.tsx — 'use client', renders tool on dedicated pages
  tools/CPSTest.tsx     — Built ✅ (has share button)
  tools/SpacebarTest.tsx — Built ✅
  tools/DoubleClickTest.tsx — Built ✅
  tools/RightClickTest.tsx  — Built ✅
  tools/JitterClickTest.tsx — Built ✅
  tools/ToolPlaceholder.tsx — Placeholder for remaining 28 tools
```

## Adding a New Tool — Exact Steps
1. Add entry to `TOOLS` array in `lib/constants.ts` with id, name, emoji, desc, category, keywords
2. Add content to `TOOL_CONTENT` in `lib/tool-content.ts` (metaDescription, whatIs, howTo, goodScore, tips, faqs)
3. Create `components/tools/YourTool.tsx` — must accept `{ onClose: () => void }`
4. Import it with `dynamic()` in BOTH `components/ui/ActiveZone.tsx` AND `components/tools/ToolPageClient.tsx`
5. Add entry to `TOOL_MAP` in both files above
6. Add the tool's real content date to `TOOL_CONTENT_DATES` in `lib/tool-content.ts` (ISO `YYYY-MM-DD`). This is the single source the sitemap reads — the build throws if a tool has no entry. Update this date whenever you meaningfully rewrite that tool's content.

## Content Writing Rules

**Voice:** Write like a gamer talking to another gamer. Not Wikipedia, not a health site. Use "you" and "your" throughout. Every section needs a relatable gaming moment that grounds the facts.

**Style rules (apply to all blog and tool content):**
- No em dashes (—) anywhere. Replace with a comma, colon, or two short sentences. Em dashes are a known AI writing signal.
- No bullet point should start with a noun followed by a definition ("Sleep: being well-rested..."). Rewrite as a full natural sentence.
- Facts need a follow-up that explains what they mean for the reader. Don't drop a number and move on.
- Short punchy sentences mixed with longer ones. Never three long sentences in a row.
- Intro must hook immediately. No "In today's digital age..." warmups.
- Never use: "delve", "robust", "seamless", "leverage", "cutting-edge", "it's worth noting", "in conclusion", "Furthermore", "Additionally"

## SEO Rules (summary — full rules in .claude/seo-agent.md)
- Individual tool pages (`/cps-test` etc.) are the primary ranking targets — NOT the homepage
- Homepage ranks for brand and "all tools" queries
- Each tool page has: unique title, unique meta description, canonical, JSON-LD (WebApp + BreadcrumbList + HowTo + FAQPage), content block
- DO NOT try to rank homepage for individual tool keywords

## Blog Post Inline Tool Rule

When creating a new blog post, decide whether to add `showInlineTool: true` based on search intent:

**ADD `showInlineTool: true` when:**
- Post title contains the tool name directly (e.g. "Hearing Age Test", "Color Blind Test", "Chimp Test Average Score")
- Primary keyword is the tool name itself
- Searcher intent is to TAKE THE TEST first, read content second
- Post types: "X Test: What It Is", "What Is My X", "X Average Score"

**DO NOT add `showInlineTool` (leave false or unset) when:**
- Post title starts with "How to..."
- Post title starts with "Average..." or "What is a Good..." where the answer comes before the tool
- Post is informational about a brand or technique
- Searcher wants the answer or guide first
- Post types: "How to Improve X", "How to X Click", "Average X by Age", "X Statistics", "X for Kids", "X for Military"

**Current posts with `showInlineTool: true`:**
- average-reaction-time-by-age
- chimp-test-average-score
- what-is-a-good-reaction-time
- reverse-color-blind-test
- what-is-a-good-wpm

(Removed: color-blind-test, hearing-age-test, mental-age-test and
red-green-color-blind-test were merged into their tool pages and 301-redirected
in the Nov cleanup, so they no longer exist as posts.)

**Adding a new tool:** Also add the tool to `TOOL_MAP` in `components/ui/BlogToolEmbed.tsx` alongside `components/ui/ActiveZone.tsx` and `components/tools/ToolPageClient.tsx`.

## Content Pipeline Rules (added 2026-06-10)
- Tool pages support pillar content: `ToolContent` has optional `sections` (heading/paragraphs/table/note), `cta`, `hideAChampsTip`. Use for thin-page rewrites (see `reading-speed` in `lib/tool-content.ts`).
- Blog `ctaText` renders as PLAIN TEXT (markdown links stripped). The CTA card has its own tool button, so never put links or "free/no signup" wording there.
- Before publishing any post: run a sentence-level duplicate check against all posts in `lib/blog-posts/` AND `lib/tool-content.ts`. FAQ questions must also be unique across pages (no two pages competing for one FAQ rich result).
- Never add internal links to posts that don't exist yet; omit and note them as pending.
- Cover images: keep original `.jpeg` + convert via `npx sharp-cli --format webp --quality 82`, commit both.
- Refreshed tool pages: add date override to `REFRESHED_TOOL_DATES` in `app/sitemap.ts`.

## Deployment
- Push to `main` → auto-deploys on Vercel
- Run `npm run build` locally before pushing
- See `.claude/deployment-agent.md` for full checklist

## Performance
- Page speed is judged per-URL on mobile field/CrUX data, not the homepage lab score. Tool pages inherit the layout, so fix layout-level issues there.
- Load all third-party scripts (ads, analytics) via `next/script` with `strategy="lazyOnload"` (or `afterInteractive` for ads), NEVER a raw `<script>` in `<head>`. See [[homepage-speed-fix]].
