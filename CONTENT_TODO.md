# CONTENT_TODO — ToolsBracker writing backlog

What is left after the `cleanup-nov` technical pass: writing. Each entry lists the
approximate current content word count, what is missing, and the exact sections to
write, in priority order. Word counts are approximate (extracted from the content
strings, markup excluded as best as possible).

Rules carry over: gamer-to-gamer voice, no em dashes, short paragraphs, never
invent stats or test results. Where it says **[YOUR SCORE HERE]**, drop in YOUR
own measured result so the page has genuine first-hand data (E-E-A-T).

Pull all numbers from `lib/stats.ts` so nothing conflicts.

---

## TOP PRIORITY (write these 5 first)

### 1. /blog/average-reaction-time-by-age  (~720 words)
Thinnest of the pillar posts. Missing:
- A by-age reaction-time table that reads from `lib/stats.ts` (median 273ms).
- A "how your gear changes the number" section (monitor Hz, wired vs wireless).
- First-hand: **[YOUR SCORE HERE]** — your own reaction-time result + the age
  band it lands in, with a line on how many tries you averaged.
- 3–4 FAQs unique vs `what-is-a-good-reaction-time` (no FAQ overlap).

### 2. /blog/how-to-butterfly-click  (~960 words)
Decent length, missing proof + depth:
- A step-by-step with finger diagram description (two-finger alternation).
- A CPS-range table (butterfly vs normal vs jitter) sourced to `stats.ts`.
- First-hand: **[YOUR SCORE HERE]** — your butterfly CPS vs your normal CPS.
- A "why it gets flagged as cheating on some servers" section.

### 3. /blog/what-is-a-good-reaction-time  (~1340 words)
Length is fine; needs original data + tighter structure:
- First-hand: **[YOUR SCORE HERE]** — your result and percentile vs the 273ms
  median.
- A short "what pros actually test at" section (150–200ms band from `stats.ts`).
- Confirm no FAQ duplicates with average-reaction-time-by-age.

### 4. /blog/what-is-a-good-apm  (~1610 words)
Longest; needs source-of-truth alignment, not more words:
- Replace any loose APM numbers with the `APM` bands from `lib/stats.ts`.
- Per-game table (StarCraft 2 / LoL / Dota 2) with a cited source per row.
- First-hand: **[YOUR SCORE HERE]** — your APM on the /apm-test.

### 5. /blog/jitter-vs-butterfly-vs-drag-click  (~1630 words)
Strong comparison; needs first-hand proof:
- First-hand: **[YOUR SCORE HERE]** — your CPS on each of the three techniques
  in one table, same mouse, same duration.
- A "which is allowed where (Minecraft servers)" note.
- Ensure it links to all three technique guides + the /cps-test tool.

---

## CLICKING & REACTION TOOL PAGES (write next)

For each tool page, the pattern is the same: ensure a score table that reads from
`lib/stats.ts`, a "how to improve" section, an FAQ block matched to visible text,
and a first-hand **[YOUR SCORE HERE]** line.

### /aim-trainer  (~980 words)
- Missing: a target-switching vs flick accuracy breakdown; **[YOUR SCORE HERE]**
  (your accuracy % + targets/min). Link to is-aim-training-worth-it pillar.

### /spacebar-test  (~705 words)
- Missing: spacebar-CPS score table (5–9 typical, from stats); a jump/bhop gaming
  angle; **[YOUR SCORE HERE]** (your spacebar CPS over 10s).

### /reaction-time  (~710 words)
- Missing: the 6-tier table from `stats.ts` rendered on-page; a "273ms median,
  not 200ms" myth-buster; **[YOUR SCORE HERE]** (your average over 5 tries).

### /typing-speed  (~680 words)
- Missing: WPM bands (40/80/100 from stats) table; accuracy-vs-speed note;
  **[YOUR SCORE HERE]** (your WPM + accuracy).

### /jitter-click-test  (~580 words) — thinnest tool
- Missing: technique steps, a safety/RSI note, CPS range table; **[YOUR SCORE
  HERE]** (your jitter CPS vs normal CPS). Link to how-to-jitter-click.

### /double-click-test  (~810 words)
- Missing: double-click interval explanation (ms), a "drag-click vs double-click"
  distinction; **[YOUR SCORE HERE]**.

### /right-click-test  (~680 words)
- Missing: ring-finger speed angle, mouse-switch note; score table; **[YOUR
  SCORE HERE]**.

### /keyboard-test  (~825 words)
- Missing: a "what a dead key means / NKRO" troubleshooting section; it is a
  utility page so no score, but add a short FAQ and a link to /key-reaction.

---

## REMAINING INDEXABLE PAGES (backlog, lower priority)

Everything else indexable (other tools + the remaining 33 indexable blog posts)
is above the thin-content line after the cleanup pass. Standard backlog per page:
confirm a score/benchmark table sourced from `lib/stats.ts`, one unique FAQ set,
and at least one first-hand data point where a score exists. Prioritise any page
GSC shows with impressions but low CTR once `mcp-gsc setup` is run.

> Note: `/blog/hearing-frequency-by-age` (kept per DISAGREE D3) should absorb the
> unique dB/Hz rows from `/blog/normal-hearing-range-by-age` before that one stays
> noindexed, so the informational hearing content is not lost.
