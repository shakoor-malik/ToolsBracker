# ToolsBracker Cleanup — Execution Report (branch `cleanup-nov`)

Generated 2026-11-30. Not deployed. All phases ran on branch `cleanup-nov`, one
commit per phase, with `tsc --noEmit` + `npm run build` green after each.

---

## ⚠️ SKIPPED — items in the DISAGREE list (your decision)

These three merge/redirect/noindex items were **NOT executed**. Evidence is in
`reports/plan-review.md`.

| # | Plan item | Type | Why skipped |
|---|-----------|------|-------------|
| D1 | `/blog/how-to-increase-cps` → "page that ranks for *how to click faster*" | redirect/merge | Target is GSC-gated and GSC is unauthenticated. No page is keyworded "how to click faster"; redirecting blind risks the wrong target / a redirect chain. Resume after `mcp-gsc setup`. |
| D2 | noindex `/blog/red-green-color-blind-test` | noindex | "Red green color blind test" is the highest-intent, on-niche color-vision query (red-green CVD ≈ 8% of men). Plan keeps the rarer `reverse-color-blind-test` but kills this — inconsistent. Kept indexable. |
| D3 | `/blog/hearing-frequency-by-age` → `/hearing-test` | redirect | Informational "Hz by decade" intent, not transactional. With `normal-hearing-range-by-age` also noindexed, redirecting this would leave zero indexable informational hearing page. Kept as the informational pillar. |

**Phase 1 is now executed** (8 of the 10 listed merges; D1 and D3 skipped). The
only thing still blocked on GSC is the ranking-confirmation data for D1 and the
Phase 4 traffic-direction checks, neither of which changes any executed merge.

---

## What was executed

### Summary of changes by phase

| Phase | Change | Files | Why |
|-------|--------|-------|-----|
| Review | Plan review (AGREE/DISAGREE/MISSING) + 10 MISSING items appended as Phase 11 | `reports/plan-review.md`, `CLEANUP_PLAN.md` | Verify plan before acting |
| 1 | Merge 8 duplicate posts into their target + 301 redirect each; delete sources; repoint inbound links | 5 merged targets, `lib/tool-content.ts`, `lib/blog-posts/index.ts`, `next.config.ts`, ~12 posts, 8 deleted files | Kill cannibalization, consolidate equity |
| 2 | `noIndex:true` on 6 off-niche/weak posts (not red-green) | 6 `lib/blog-posts/*.ts` | De-index thin/off-niche, keep live |
| 2 | `NOINDEX_TOOLS` set + robots noindex,follow on 3 games; kept in user grid | `lib/constants.ts`, `app/(en)/[tool]/page.tsx` | De-index off-niche games |
| 2 | Blog `noIndex` now emits `follow:true` (was `follow:false`) | `app/(en)/blog/[slug]/page.tsx` | Plan review A: "noindex, follow" |
| 2 | Exclude noindexed posts+tools from sitemap and blog listing/pagination | `app/sitemap.ts`, `lib/blog-pagination.ts` | Keep index signals clean |
| 2 | Strip internal links from indexable pages into newly-noindexed posts | `lib/tool-content.ts` (×5), `hearing-frequency-by-age`, `reverse-`/`red-green-color-blind-test` | No equity into noindexed URLs |
| 3 | Gate `es` hreflang on `ES_INDEXED_TOOLS` | `app/(es)/es/[tool]/page.tsx` | Plan review B: thin /es out of hreflang cluster |
| 3 | ES homepage links thin tools to their English page | `app/(es)/es/page.tsx` | Indexed ES home links only to indexable |
| 4 | `average-typing-speed-by-age` title drops "52 WPM" (+ em dash) | `lib/blog-posts/average-typing-speed-by-age.ts` | Plan review J: de-conflict with what-is-a-good-wpm |
| 4 | Number Memory tool title drops "Digit Span Test" | `lib/tool-content.ts` | De-conflict with digit-span-test post |
| 5 | Drop `/blog/page/N` from sitemap (kept crawlable, self-canonical) | `app/sitemap.ts` | Plan Phase 5 |
| 6 | New `lib/stats.ts` single source of truth (reaction/CPS/WPM/APM) | `lib/stats.ts` | Plan Phase 6 |
| 6 | Wire reaction result tiers to `stats.ts` | `components/tools/ReactionTimeTest.tsx` | Kill tier/label conflicts |
| 6 | Remove/rewrite 4 unprovable or conflicting claims | `lib/tool-content.ts`, `how-long-to-aim-train.ts` | "don't invent"; fix 273 vs 200-260 and 14-16 vs 12.67 |
| 6 | Remove 1 dead DOI link (Murdock 1962, 404), keep text | `lib/blog-posts/verbal-memory-test.ts` | External link must resolve |
| 7 | Remove deprecated HowTo JSON-LD (en + es tool pages) | both `[tool]/page.tsx` | Plan review C |
| 7 | `what-is-a-good-cps-score` title set to plan's exact string | `lib/blog-posts/what-is-a-good-cps-score.ts` | Plan Phase 7 |
| 7 | Remove em dashes from titles sitewide | `lib/tool-content.ts` (×4), both layouts, blog pagination | Voice rule |
| 8 | `getRelatedPosts()` + "Related Reads" (3 indexable links) on posts | `lib/blog-posts/index.ts`, `blog/[slug]/page.tsx` | Plan Phase 8, orphan fix |

### Verified already-correct (no change needed)
- `metadataBase` present in both layouts; Organization + WebSite JSON-LD with
  `sameAs` + logo already on every page (strong entity schema).
- All 39 blog posts set `author: 'Abdul Shakoor'` → `/about/shakoor`.
- FAQ JSON-LD renders from the same array as the visible FAQ (matches exactly).
- `ads.txt` correct: `pub-3049754600765037` matches the AdSense meta.
- Blog cover images carry `alt` + explicit `width`/`height`.
- All blog `publishDate`/`lastModified` are within 2026-04-28 .. today.

### Owner / dashboard actions flagged (not code)
- **Ads placement & CLS (Phase 9):** no manual `<ins adsbygoogle>` slots exist.
  Ad placement and fixed-height CLS reservation are controlled in the ad
  provider's settings, not in code. (The third-party engagement script that was
  here has since been removed; see the Part B commit.)
- **`https://www` → apex is 307 (temporary):** a Vercel domain-level redirect is
  shadowing the `next.config` permanent rule. Set the www→apex redirect to
  permanent in Vercel domain settings. (`https` non-www and trailing-slash are
  already single permanent hops.)
- **`/mini-games` hub (Plan review H):** after noindexing 3 of 4 games only
  `coreball` stays indexable. Decide whether to noindex the hub or fold coreball
  into `/fun-tests`. Left for you.
- **llms.txt (Plan review F):** does not exist (404). Plan's llms.txt steps are
  moot; optional to generate, ignored by Google Search.
- **Pre-existing `.claude/*.md` deletions** were swept into the Phase 2 commit by
  a `git add -A`; later phases used explicit paths. Pull them back out if unwanted.

---

## Every URL and its final status

### Redirected (permanent 308, straight to final URL, no chains)
- `/blog/reaction-time-statistics` → `/blog/average-reaction-time-by-age`
- `/blog/does-aim-training-work` → `/blog/is-aim-training-worth-it`
- `/blog/average-typing-speed` → `/blog/average-typing-speed-by-age`
- `/blog/is-52-wpm-good` → `/blog/what-is-a-good-wpm`
- `/blog/cps-score-by-age` → `/blog/what-is-a-good-cps-score`
- `/blog/color-blind-test` → `/color-blind-test`
- `/blog/hearing-age-test` → `/hearing-test`
- `/blog/mental-age-test` → `/mental-age-test`

D1 (`how-to-increase-cps`) and D3 (`hearing-frequency-by-age`) redirects are
cancelled (see top). All inbound internal links to the 8 redirected URLs were
repointed to the live destinations, so no internal link hits a redirect.

### Noindex (noindex, follow — live for users, out of sitemap)
Blog posts:
- `/blog/enchroma-color-blind-test`
- `/blog/color-blind-test-military-pilots`
- `/blog/color-blind-test-for-kids`
- `/blog/normal-hearing-range-by-age`
- `/blog/average-reading-speed`
- `/blog/how-to-improve-reading-speed`

Tools:
- `/2048-game`, `/snake-game`, `/memory-match`

Spanish tool pages (28 — all `/es/<tool>` except the 5 indexable below):
spacebar-test, double-click-test, right-click-test, jitter-click-test,
drag-click-test, whack-a-mole, apm-test, keyboard-test, key-reaction,
sequence-memory, verbal-memory, chimp-test, mental-age-test, color-blind-test,
color-hue-test, peripheral-vision, hearing-test, headphone-test, microphone-test,
coreball, snake-game, 2048-game, memory-match, math-speed-test, reading-speed,
time-perception, scroll-speed, mouse-accuracy.

> Pre-existing noindex (left untouched for your decision, per Phase 2): the 28
> `/es` pages above were already noindexed via `ES_INDEXED_TOOLS`; no blog post
> set noindex before this run.

### Indexable
- `/` , `/es`, `/blog`
- 8 hubs: `/click-tests`, `/reaction-tests`, `/typing-tests`, `/memory-tests`,
  `/vision-tests`, `/audio-tests`, `/mini-games`, `/fun-tests`
- 30 tools (all in `lib/constants.ts` except the 3 noindexed games)
- 5 Spanish tools: `/es/cps-test`, `/es/reaction-time`, `/es/typing-speed`,
  `/es/aim-trainer`, `/es/number-memory`
- 25 indexable blog posts (39 total − 8 merged/deleted in Phase 1 − 6 noindexed)
- 5 static: `/about`, `/about/shakoor`, `/contact`, `/privacy-policy`,
  `/terms-of-service`
- `/blog/page/2` — crawlable, self-canonical, intentionally not in sitemap

See `CONTENT_TODO.md` for the per-page writing backlog.

---

## Minor follow-ups (noted, not changed)

- **Pre-existing duplicate FAQ questions** between a few blog posts and their
  matching tool page (chimp, APM, CPS, butterfly/drag click): 6 exact-match
  questions. Not introduced by the merges, and low-severity now that Google
  retired FAQ rich results (2026-05-07). Worth de-duping during the content pass.
- **CLAUDE.md `showInlineTool` list** still names `color-blind-test`,
  `hearing-age-test` and `mental-age-test` as blog posts; those were merged into
  their tool pages in Phase 1, so those three entries are now stale documentation.
- **Full section-level porting** for the 3 blog→tool merges was limited to each
  blog's unique FAQs (the tool pages already rank and cover the topic). The blogs'
  longer guide prose is a candidate for the tool pages in `CONTENT_TODO.md`.
