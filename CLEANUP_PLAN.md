# ToolsBracker Cleanup Plan

Full technical + on-page cleanup after the May 2026 core update.
Goal: fix every technical and on-page issue so that only writing new content
is left for me. Work on a new branch called cleanup-nov. Commit after each
phase with a clear message. Run tsc and a production build after each phase.
Do NOT deploy. Do NOT invent any stats, test results or quotes, ever.
Keep the voice rules: gamer to gamer, no em dashes, short paragraphs.
Keep the existing showInlineTool rules as they are.

## PHASE 1: MERGE DUPLICATE POSTS + 301 REDIRECTS

For each pair, merge the old post INTO the target. Rewrite into one clean
article: keep the target URL, update its title/H1/meta to cover both search
intents, keep only the best non-duplicate sections from both, combine and
dedupe the FAQs, merge FAQ schema to match. Then delete the old post file and
add a permanent redirect in next.config.

    /blog/reaction-time-statistics    -> /blog/average-reaction-time-by-age
    /blog/does-aim-training-work      -> /blog/is-aim-training-worth-it
    /blog/average-typing-speed        -> /blog/average-typing-speed-by-age
    /blog/is-52-wpm-good              -> /blog/what-is-a-good-wpm
    /blog/cps-score-by-age            -> /blog/what-is-a-good-cps-score
    /blog/how-to-increase-cps         -> the existing page that targets
                                         "how to click faster" (check with
                                         Search Console which URL ranks for it)
    /blog/color-blind-test            -> /color-blind-test  (move the guide
                                         content below the tool)
    /blog/hearing-age-test            -> /hearing-test       (same)
    /blog/hearing-frequency-by-age    -> /hearing-test       (same)
    /blog/mental-age-test             -> /mental-age-test    (same)

No redirect chains: every redirect must point straight to the final URL.

## PHASE 2: NOINDEX OFF-NICHE AND WEAK PAGES

Set robots "noindex, follow" (keep pages live for users), remove them from
the sitemap, llms.txt and all internal links, nav and related-posts widgets:

    /blog/red-green-color-blind-test
    /blog/color-blind-test-military-pilots
    /blog/color-blind-test-for-kids
    /blog/enchroma-color-blind-test
    /blog/normal-hearing-range-by-age
    /blog/average-reading-speed
    /blog/how-to-improve-reading-speed
    /2048-game
    /snake-game
    /memory-match

Also: search the repo for every page that ALREADY sets noindex. List each one
with the reason in the final report. Do not change those, I decide.

## PHASE 3: SPANISH PAGES (/es)

Find every /es route (Search Console shows more /es pages than the 6 in the
sitemap). For each one, check if the main body text is fully and properly
Spanish, not English or half translated.

- If fully Spanish: keep it, add correct hreflang pairs both ways (en, es,
  x-default pointing to English), self canonical, add to sitemap.
- If English or half translated: set "noindex, follow", remove hreflang to
  it, remove it from the sitemap.

Make sure the Spanish homepage links only to indexable Spanish pages.
List every /es page and the decision in the final report.

## PHASE 4: DUPLICATE AND CANNIBALIZATION CHECK

Compare every indexable page's title, H1 and meta description. No two pages
may share the same main keyword. Where a blog post and a tool page target the
same keyword, keep the tool page as the main one and change the blog post's
title/H1 to a different intent. Report every change.

Search Console shows 4 "Alternate page with proper canonical tag" and 3
"Page with redirect". Check every canonical tag is self referencing,
absolute, https, no trailing slash mismatch, and http and www both 301 to
https://toolsbracker.com.

## PHASE 5: SITEMAP AND DATES

Rebuild the sitemap from the real route list: only indexable 200 pages.
lastmod must be each page's real last content change from git log, never a
fixed or future date, never earlier than the 2026-04-28 launch.
Blog posts: datePublished and dateModified in Article schema and the visible
"Updated" date must match the same real dates.
Remove /blog/page/2 and /blog/page/3 from the sitemap but keep them crawlable
with self canonical.
Update llms.txt to match the final indexable page list.

## PHASE 6: STATS SOURCE OF TRUTH + REMOVE UNPROVABLE CLAIMS

Create lib/stats.ts (if not already there) with:

- Reaction time median 273ms, mean 284ms (Human Benchmark, 81 million tests,
  link humanbenchmark.com/tests/reactiontime/statistics).
- Lab baseline 231ms measured, 213ms corrected (Woods et al. 2015,
  "Factors influencing the latency of simple reaction time", Frontiers in
  Human Neuroscience, link the PMC or Frontiers page).
- Tiers: under 150 Elite, 150 to 199 Pro level, 200 to 249 Good,
  250 to 299 Average, 300 to 349 Below average, 350+ Slow.
- Pros usually test 150 to 200ms. Good = under 250ms.

For CPS, WPM, APM and other tests: collect the numbers the site already uses
most, put them in stats.ts, and make every page read from it.
Sweep every page so no numbers conflict.

Remove or rewrite unprovable claims, for example "based on data from
thousands of tests on ToolsBracker", "10 hours per week cap" with no source,
and unsourced "unofficial world record" lines. If a claim has no source,
delete it. Do not replace it with a made up number.
Every external link must return 200. Fix or remove 403, 404 and 301 links.

## PHASE 7: META, HEADINGS, SCHEMA

Every indexable page: unique title 50 to 60 chars, unique meta description
under 155 chars, one H1, logical H2/H3 order.

/blog/what-is-a-good-cps-score title:
"Is 8, 10 or 12 CPS Good? CPS Chart and Averages | ToolsBracker"

Validate JSON LD on every page type (homepage, tool, blog, author, category):
no schema for content that is not visible, FAQ schema must match visible FAQ
text exactly, Article author = Abdul Shakoor with url /about/shakoor,
dateModified real. Remove noindexed pages from related lists.
Every image: descriptive alt text, width and height set.

## PHASE 8: INTERNAL LINKING

Every indexable blog post links to its matching tool near the top and to 3
related indexable posts in the same topic. Every tool page links to its
pillar post and 3 related tools. Fix all links to redirected or noindexed
URLs. No orphan pages: every indexable page must get at least 2 internal
links. Report any orphan you fixed.

## PHASE 9: ADS AND ADSENSE READINESS

Check ads.txt exists in /public with the correct publisher ID from the
existing AdSense meta tag. Make sure no ad slot can appear inside or within
150px of any tool's click or play area (CPS, jitter, double click, spacebar,
reaction time, aim trainer, whack a mole, coreball). Ads only below the tool,
inside the article text. Make sure ad slots reserve fixed height so CLS stays
near zero.

## PHASE 10: FINAL REPORTS

1. A summary table: every change, file, and why.
2. A list of every URL with its final status: indexable, noindex, redirected.
3. Create CONTENT_TODO.md in the repo root. For every indexable tool page and
   blog post, list: current word count, what is missing (score table, FAQ,
   sources, first hand test result, how to improve section), and the exact
   sections I need to write, in priority order. Put these 5 at the top:
   /blog/average-reaction-time-by-age, /blog/how-to-butterfly-click,
   /blog/what-is-a-good-reaction-time, /blog/what-is-a-good-apm,
   /blog/jitter-vs-butterfly-vs-drag-click.
   Then the clicking and reaction tools: /aim-trainer, /spacebar-test,
   /reaction-time, /typing-speed, /jitter-click-test, /double-click-test,
   /right-click-test, /keyboard-test.
   For each one, mark where MY OWN test data must go with
   [YOUR SCORE HERE] so I can fill it in.

---

## PHASE 11: MISSING ITEMS ADDED FROM PLAN REVIEW (2026-11-30)

Found during verification (see reports/plan-review.md). Fold each into its phase.

A. (Phase 2) Blog `noIndex` currently emits `index:false, follow:false` in
   app/(en)/blog/[slug]/page.tsx. Change to `follow:true` so Phase 2 pages are
   truly "noindex, follow".
B. (Phase 3) app/(es)/es/[tool]/page.tsx emits hreflang (en/es/x-default) for ALL
   tools including noindexed thin ones. Gate the `es` alternate on
   ES_INDEXED_TOOLS like the English template already does.
C. (Phase 7) Remove deprecated `HowTo` JSON-LD from both tool templates (en + es).
   No rich result since 2023; keep WebApplication + Breadcrumb + FAQPage.
D. (Phase 7) FAQ rich results retired by Google 2026-05-07. Keep FAQPage matched
   to visible text for accuracy/AI, but do not justify it by SERP rich results and
   do not add new FAQPage for SERP benefit.
E. (Phase 7) Add `metadataBase` to the root layout; plan per-category OG images
   (most tool pages currently share one /og-image.png).
F. (Phases 2 & 5) llms.txt does NOT exist (404). Drop the llms.txt sub-steps, or
   optionally generate one from the final indexable list. Do not block on it.
G. (Phase 4) Collapse the next.config host redirect so http+www resolves to
   https://toolsbracker.com in ONE hop (currently two). 308s are acceptable as
   permanent redirects; "301" in the plan means "permanent".
H. (Phase 2 — OWNER DECISION) Noindexing 3 of 4 games strands the /mini-games hub
   (only coreball left). Decide: noindex the hub too, or fold coreball into
   /fun-tests. Not auto-executed.
I. (Phase 5) Tool-page lastmod cannot come cleanly from git (shared content
   files). Keep the manual REFRESHED_TOOL_DATES map for tools; use real git dates
   only for one-file-per-post blog posts.
J. (Phase 4) Rewrite `average-typing-speed-by-age` title to drop "52 WPM" so it
   does not compete with `what-is-a-good-wpm` (which absorbs is-52-wpm-good).

### SKIPPED THIS RUN (in DISAGREE list — see plan-review.md):
- Merge /blog/how-to-increase-cps -> "how to click faster" page (GSC-gated target)
- Noindex /blog/red-green-color-blind-test (on-niche, high-intent)
- Redirect /blog/hearing-frequency-by-age -> /hearing-test (informational intent)
