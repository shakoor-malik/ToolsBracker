# CLEANUP_PLAN Review — ToolsBracker

Reviewed 2026-11-30. Evidence sources: live HTTP/header checks of every Phase 1–3
URL, homepage + tool + blog JSON-LD inspection, `/geo quick`, and a code-level
read of the routing, sitemap, metadata, hreflang and schema logic.

## Verification status / data gaps

- **Google Search Console MCP is NOT authenticated** (`No token file at
  C:/Users/PC/.gsc/credentials_token.json`). Every GSC-dependent check the brief
  requested could not run: the 16-month performance pull, the "which URL ranks for
  *how to click faster*" lookup, and URL Inspection for Phase 1–3 URLs.
  Run `! mcp-gsc setup` to unblock.
- As a substitute I confirmed live status, canonical and robots meta for all 28
  Phase 1–2 URLs (all return **200, self-canonical, `index, follow`**). This
  proves the pages exist and are currently indexable, but it does **not** tell us
  which one Google actually ranks for a given query — that still needs GSC.

---

## AGREE

Items that are correct and safe to execute as written.

**Phase 1 — merges/redirects (except the two in DISAGREE):**
- `reaction-time-statistics` → `average-reaction-time-by-age`. Same entity, same
  "reaction time numbers by cohort" intent. `reaction-time-statistics` title
  ("Average Reaction Time Is 273ms…") is a subset of the by-age post.
- `does-aim-training-work` → `is-aim-training-worth-it`. Near-identical intent.
- `average-typing-speed` → `average-typing-speed-by-age`. Duplicate head term.
- `is-52-wpm-good` → `what-is-a-good-wpm`. "Is 52 WPM good" is a long-tail of
  "good WPM"; both already compete (the by-age post even carries "Is Yours Above
  52 WPM?" in its title — see Phase 4 note).
- `cps-score-by-age` → `what-is-a-good-cps-score`. Same cluster, tool-adjacent.
- `blog/color-blind-test` → `/color-blind-test` (tool). Query intent is "take the
  test"; the tool page is the correct canonical target.
- `blog/hearing-age-test` → `/hearing-test` (tool). Transactional intent.
- `blog/mental-age-test` → `/mental-age-test` (tool). Textbook cannibalization:
  the blog post and tool both target "mental age test"; tool stays primary per the
  project's own Phase 4 rule and CLAUDE.md.
- "No redirect chains / point straight to final URL" — correct and important.

**Phase 2 — noindex (except red-green, see DISAGREE):**
- `color-blind-test-for-kids`, `color-blind-test-military-pilots`,
  `enchroma-color-blind-test` — genuinely off-niche / branded long-tails with weak
  relevance to a gaming-benchmark brand.
- `normal-hearing-range-by-age` — duplicate of `hearing-frequency-by-age`
  (see DISAGREE for the recommended twist: merge its unique rows in first).
- `average-reading-speed`, `how-to-improve-reading-speed` — reading content sits
  off the core click/reaction/typing niche.
- `2048-game`, `snake-game`, `memory-match` — thin clones of hyper-competitive
  generic game queries; noindexing is defensible post-core-update (but read
  MISSING #H about the `/mini-games` hub that links to them).
- "noindex, **follow**, keep live for users, strip from sitemap + internal links +
  related widgets" is the right pattern.
- "List every page that ALREADY sets noindex and leave it for the owner" — good
  guardrail.

**Phase 3 — Spanish:** the keep-if-fully-Spanish / noindex-if-thin logic, with
reciprocal hreflang only between indexable pairs, is correct. The repo already
noindexes the 28 thin `/es` tool pages and only sitemaps the 5 full ones
(`ES_INDEXED_TOOLS`) + `/es`, which is why GSC sees "more /es pages than the 6 in
the sitemap." (Implementation gap flagged in MISSING #B.)

**Phase 4:** the title/H1/meta uniqueness sweep and the canonical/redirect audit
are correct in direction. Live checks confirm http→https and trailing-slash each
resolve, and canonicals are self-referencing absolute https with no trailing
slash. (Two refinements in MISSING #G.)

**Phase 5:** rebuild sitemap from indexable-200 only, drop `/blog/page/2|3` while
keeping them crawlable + self-canonical, real `lastmod`. All correct. (See
MISSING #I for the tool-page `lastmod` nuance.)

**Phase 6:** `lib/stats.ts` single-source-of-truth and stripping unprovable
claims is the single highest-value change here. The reaction-time numbers quoted
(273/284ms Human Benchmark; 231/213ms Woods 2015) are real and correctly
attributed. Agree strongly.

**Phase 7:** unique title 50–60 / meta <155 / one H1 / FAQ-schema-matches-visible
is correct. (Schema nuances in MISSING #C and #E.)

**Phase 8 & 9 & 10:** internal-linking rules, ads.txt (confirmed present in
`/public`), no ad slot within 150px of a play area, CLS-safe fixed ad heights, and
the final reports + `CONTENT_TODO.md` are all sound.

---

## DISAGREE (with evidence) — skip these in execution, per instructions

### D1. Merge `/blog/how-to-increase-cps` → "the page that ranks for *how to click faster*"
**Skip (redirect).** The plan itself says to "check with Search Console which URL
ranks for it." GSC is unauthenticated, and no page is literally titled/keyworded
"how to click faster" — the only plausible targets are `how-to-increase-cps`
itself, `jitter-vs-butterfly-vs-drag-click`, or the two technique guides
(`how-to-jitter-click`, `how-to-butterfly-click`). Picking a target blind risks
redirecting a ranking page onto the wrong URL or creating the exact redirect chain
Phase 1 forbids. **Evidence:** no code signal identifies the ranking URL; the
decision is defined by the brief as GSC-gated. Resume once GSC is live.

### D2. Noindex `/blog/red-green-color-blind-test`
**Skip (noindex).** This is grouped with off-niche pages, but "red green color
blind test" is the *most-searched* color-vision query — red-green CVD is ~8% of
men / ~0.5% of women, the dominant deficiency the Ishihara test screens for. It is
on-niche and high-intent, not off-niche. **Evidence:** the plan simultaneously
*keeps* `reverse-color-blind-test` (a rarer, lower-intent novelty query) indexable
while killing the higher-value red-green term — inconsistent. Recommend keeping it
indexable and differentiating it from `/color-blind-test` (tool = screening test;
post = "what red-green deficiency is + the test"), or merging it into the tool
rather than noindexing. GSC impressions would confirm, but the keyword-value case
stands on its own.

### D3. Redirect `/blog/hearing-frequency-by-age` → `/hearing-test` (tool)
**Skip (redirect).** "Hearing frequency by age / Hz you can hear by decade" is
*informational* intent that wants a chart and explanation, not a transactional
tool page. Redirecting it onto the tool mismatches intent and throws away the
site's one strong informational hearing asset. **Evidence:** the plan also
noindexes the near-duplicate `normal-hearing-range-by-age`, which would leave the
site with *zero* indexable informational hearing page. Better: keep
`hearing-frequency-by-age` as the informational pillar, merge the unique dB/Hz
rows from `normal-hearing-range-by-age` into it (then noindex that one), and link
it to the `/hearing-test` tool. The transactional `hearing-age-test` → tool
redirect still stands.

> Note: all three DISAGREE items are also listed at the top of the final execution
> report, and were **not** executed.

---

## MISSING (real issues the plan does not cover)

### A. Blog `noIndex` currently emits `follow: false`
`app/(en)/blog/[slug]/page.tsx` sets `robots: { index:false, follow:false }` when
`post.noIndex` is true. Phase 2 explicitly wants **"noindex, follow."** The flag
must be changed to `follow: true` or every Phase 2 noindex will also stop link
equity flowing out of those (still-live) pages. **Fix in Phase 2.**

### B. The `/es/[tool]` template emits hreflang even for noindexed Spanish pages
`app/(es)/es/[tool]/page.tsx` sets `alternates.languages` to en/es/x-default
**unconditionally** (lines ~35-42), so the 28 thin, noindexed `/es` tool pages
still advertise an `es` hreflang back to themselves. The English page already
guards this (`ES_INDEXED_TOOLS.has(toolId)`), but the Spanish template does not.
Phase 3 states the intent ("remove hreflang to it") but doesn't flag that this is
a template bug, not a data change. **Fix the es template in Phase 3.**

### C. Deprecated `HowTo` schema shipped on every tool + /es tool page
Both tool templates emit `@type: HowTo` JSON-LD. Google deprecated HowTo rich
results in 2023 — it produces no SERP feature and just adds payload. Phase 7 says
"validate JSON-LD / no schema for invisible content" but never calls out the
deprecated type. Recommend removing HowTo (keep WebApplication + Breadcrumb +
FAQPage). **Add to Phase 7.**

### D. FAQ rich results were retired by Google (May 7, 2026)
Phase 7 treats FAQ schema as a rich-result asset. FAQPage no longer yields any
Google SERP feature. Keeping it (matched to visible text) is fine for accuracy /
AI parsing, but the plan should not justify FAQ work by rich-result gains, and
should not add *new* FAQPage for SERP benefit. **Expectation correction, not a
code change.**

### E. No `metadataBase`; single shared `/og-image.png` across all pages
There is no `metadataBase` in the root layout, and every tool/blog page points
social/OG at the same `/og-image.png` (blog posts can override via `coverImage`,
most tools don't). Weak social + AI-preview differentiation and relative-URL risk.
Phase 7 mentions image alt/width/height but not OG uniqueness or `metadataBase`.
**Add a `metadataBase` and, at minimum, per-category OG images as a follow-up.**

### F. `llms.txt` does not exist (Phases 2 & 5 assume it does)
`https://toolsbracker.com/llms.txt` returns **404** and no `llms.txt` exists in the
repo. Phase 2 ("remove them from llms.txt") and Phase 5 ("Update llms.txt") act on
a file that isn't there. llms.txt is also ignored by Google Search and is optional.
**Recommendation:** drop the llms.txt sub-instructions, or (lower priority)
generate one from the final indexable list. Either way, don't block on it.

### G. Redirect refinements Phase 4 misses
1. `http://www.toolsbracker.com/...` takes **two hops** (http→https keeps `www`,
   then a second hop strips `www`). Collapse the `next.config` host rule so http +
   www resolves to `https://toolsbracker.com/...` in a **single** redirect.
2. All redirects are **308**, not 301. 308 is SEO-equivalent to 301 for GET, so
   this is fine — but the plan's "must be 301" wording should be read as "permanent
   redirect (308 acceptable)," not a defect to chase.

### H. The `/mini-games` hub is left stranded by the Phase 2 game noindex
Noindexing `2048-game`, `snake-game` and `memory-match` leaves only `coreball`
indexable in the `games` category, yet `/mini-games` (a hub page in the sitemap)
still exists and links to them. The hub becomes a near-empty, mostly-noindexed
listing — itself a thin/low-value page. The plan never decides the hub's fate.
**Decide:** either noindex `/mini-games` too, or fold coreball into `/fun-tests`.
(Flagged for the owner; not auto-executed because it's a judgment call like the
"pages that already set noindex" guardrail.)

### I. Tool-page `lastmod` can't come cleanly from git
Phase 5 wants `lastmod` = "real last content change from git log." Tool page copy
lives in shared files (`lib/tool-content.ts`, `lib/constants.ts`), so a per-tool
git date is ambiguous — one commit touching the shared file would bump every tool.
The existing `REFRESHED_TOOL_DATES` map is actually the more honest source. Keep
the manual map for tools; use real git `lastModified` only for blog posts (which
are one-file-per-post). **Clarify in Phase 5.**

### J. Phase 4 title collision to resolve: "52 WPM"
After merges, both `average-typing-speed-by-age` ("…Is Yours Above 52 WPM?") and
the surviving `what-is-a-good-wpm` touch the "52 WPM" term (the latter absorbing
`is-52-wpm-good`). Rewrite the by-age title to drop "52 WPM" so the two don't
compete. **Add to Phase 4.**

---

## Net

The plan is strong and mostly executable. Three merge/redirect/noindex items are
being skipped (D1–D3). Ten gaps (A–J) are appended to the plan below and will be
executed as part of their phases, except H (owner judgment) and the GSC-gated
parts of D1 and Phase-1/4 ranking confirmations, which wait on `mcp-gsc setup`.
