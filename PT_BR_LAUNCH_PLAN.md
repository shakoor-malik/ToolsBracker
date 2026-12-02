# ToolsBracker: Brazilian Portuguese (pt-BR) Launch Plan

Instructions for Claude Code. Read this whole file before writing any code.

## 0. Goal and timing

Launch the 5 strongest ToolsBracker tools as fully native Brazilian Portuguese
tool pages under `/pt/`, so they can rank in Google Brazil, where the search
results for these tools are much weaker than in English.

- Build everything NOW on a new branch called `pt-br`.
- Do NOT merge or deploy before 2026-12-14. The English site is in a 2 week
  no-edit window after the November cleanup. The only change allowed on
  English pages is adding the hreflang link tags in step 4, and that also
  waits for the 14 December deploy.
- Commit after each phase. Run `tsc` and a production build after each phase.

## 1. Why pt-BR first (context, do not put this on the site)

Research on 2026-12-02 of Google results for Portuguese tool keywords:

- "teste de cps": results are mostly generic multi-language tool farms
  (coddy.tech, miniwebtool, wavespeed, wisechecker, orangebot), a few small
  Brazilian calculator sites, and jotform spam pages. At least one ranking CPS
  tool says on its own page that the tool itself is in English.
- "teste de reação", "teste de digitação", "treino de mira": same pattern.
  Auto-translated tool farms (IObit, coddy, poyo, wavespeed, miniwebtool) with
  thin, generic text and no gamer focus.
- "como fazer butterfly click": mostly English pages and old spam pages.
- Brazil is a huge gaming market (Minecraft PvP, CS2, Valorant, Free Fire,
  Roblox) and is mobile heavy.

Our edge: a real gamer site, tools that work great on mouse AND touch, native
Brazilian Portuguese (not machine translation), and a typing test with real
Portuguese text (accents and ç).

## 2. Writing rules for all Portuguese text

- Brazilian Portuguese only (pt-BR), never European Portuguese. Use "você",
  "celular", "mouse", "tela", "clique", "mira". Never "telemóvel", "rato", "ecrã".
- Gamer to gamer voice: casual, direct, short paragraphs. Light gamer words
  Brazilians actually use are fine (PvP, mira, capa, rank, sensi), no forced slang.
- No em dashes. Use commas, parentheses or short sentences.
- Write natively in Portuguese. Do not translate English sentence by sentence.
  Keep the meaning and the facts, rewrite the phrasing so it reads like a
  Brazilian wrote it.
- NEVER invent stats, test counts, studies or quotes. Every number comes from
  `lib/stats.ts` or from a named, linked source that already exists on the
  English page. If a number has no source, leave it out.
- Numbers in Brazilian format on screen: decimal comma and dot for thousands
  (6,6 CPS, 1.200 eDPI, 273 ms). Keep raw numbers in code as normal numbers
  and format with `Intl.NumberFormat('pt-BR')`.
- Units: "ms" for milliseconds, "PPM" (palavras por minuto) instead of WPM,
  "CPS" stays CPS (Brazilians use it), "cliques por segundo" in text.

## 3. Pages to build (phase 1)

Reuse the existing tool components. Do NOT fork tool logic. Add i18n so every
visible string (buttons, labels, timers, results, tier names, errors,
tooltips, share card text) comes from a pt-BR dictionary.

| Route | English twin | Main keyword |
|---|---|---|
| `/pt` | `/` | ferramentas para gamers / testes para gamers |
| `/pt/teste-de-cps` | `/cps-test` | teste de cps |
| `/pt/teste-de-tempo-de-reacao` | `/reaction-time` | teste de reação |
| `/pt/treino-de-mira` | `/aim-trainer` | treino de mira |
| `/pt/teste-de-digitacao` | `/typing-speed` | teste de digitação |
| `/pt/teste-de-barra-de-espaco` | `/spacebar-test` | teste de barra de espaço |

Look at how the existing `(es)` route group and `ES_INDEXED_TOOLS` work and
follow the same pattern for a `(pt)` route group, with a slug map from the
Portuguese slugs above to the internal tool IDs.

### 3.1 Keywords per page

Use these as the targets. Primary keyword goes in the title, H1, first
paragraph and URL. Secondary keywords go naturally into H2s, the intro, the
FAQ and image alt text. Never stuff. Each keyword belongs to ONE page only.

**/pt/teste-de-cps**
- Primary: teste de cps
- Secondary: teste de clique, cliques por segundo, teste de velocidade de
  clique, teste de cps 5 segundos, teste de cps 10 segundos, teste de cps no
  celular, quantos cliques por segundo, kohi click test
- Questions for FAQ: qual é um bom CPS, qual é o CPS médio, como aumentar o
  CPS, qual o CPS ideal para Minecraft PvP, butterfly click é proibido

**/pt/teste-de-tempo-de-reacao**
- Primary: teste de reação
- Secondary: teste de tempo de reação, teste de reflexo, tempo de reação
  médio, teste de reflexo online
- Questions: qual é um bom tempo de reação, qual o tempo de reação médio de
  uma pessoa, 200 ms é um bom tempo de reação, como melhorar o tempo de reação,
  tempo de reação dos pro players

**/pt/treino-de-mira**
- Primary: treino de mira
- Secondary: teste de mira, aim trainer online, treinar mira no navegador,
  treino de mira grátis
- Questions: treino de mira funciona, quanto tempo treinar mira por dia,
  treino de mira ajuda no Valorant e no CS2

**/pt/teste-de-digitacao**
- Primary: teste de digitação
- Secondary: teste de velocidade de digitação, palavras por minuto, teste de
  PPM, teste de digitação em português
- Questions: qual é uma boa velocidade de digitação, quantas PPM uma pessoa
  digita em média, como digitar mais rápido
- IMPORTANT: the test text must be real Brazilian Portuguese with accents and
  ç (á, é, í, ó, ú, â, ê, ô, ã, õ, à, ç). Write at least 30 original
  sentences of everyday Portuguese (gaming, school, daily life). Do not copy
  any text from other sites. Accents must count as correct only when typed
  correctly. Show accuracy and the letters with most errors.

**/pt/teste-de-barra-de-espaco**
- Primary: teste de barra de espaço
- Secondary: spacebar clicker, contador de barra de espaço, teste de espaço,
  quantas vezes consigo apertar espaço
- Questions: qual é uma boa pontuação, como apertar espaço mais rápido

**/pt (hub)**
- Primary: testes para gamers
- Secondary: ferramentas grátis para gamers, testar mouse e teclado online
- Short page: H1, 2 line intro, 5 big tool cards, short "por que usar" block,
  4 FAQs. No long article.

Before writing the final copy, create `reports/pt-keywords.md` listing every
keyword above with an empty column for "Semrush volume (BR)" and "KD". The
owner will fill it from Semrush and may swap a keyword. Do not invent volumes.

### 3.2 How much content per tool page

Target 800 to 1,200 words of Portuguese text per tool page, placed BELOW the
tool. The tool must be the first thing on screen, on mobile too.

Section order for every tool page:

1. **H1** with the primary keyword, plus one line under it that answers the
   main question directly (for example the average CPS from `stats.ts`).
2. **The tool** (big, full width on mobile, everything localized).
3. **Tabela de resultados**: score tiers from `lib/stats.ts`, translated tier
   names, Brazilian number format.
4. **Como funciona o teste** (3 to 5 short steps).
5. **Qual é um bom resultado?** (short, uses the same `stats.ts` numbers).
6. **Como melhorar** (5 to 7 practical tips, gamer focused).
7. **Para quais jogos isso importa** (Minecraft PvP, CS2, Valorant, Free Fire,
   Roblox, only where relevant to that tool, no invented claims).
8. **No celular**: how the test works on touch screens (Brazil is mobile heavy).
9. **Perguntas frequentes**: 6 to 8 questions from the keyword list, each
   answered in 2 to 4 sentences. FAQ schema must match the visible text exactly.
10. **Outros testes**: links to the other 4 pt-BR tools.
11. A small **[SUA PONTUAÇÃO AQUI]** box where the owner will add his own
    real result later. Leave the placeholder visible only in the content file,
    not on the live page (render nothing if empty).

Author byline: Abdul Shakoor, linking to `/about/shakoor` (keep the English
author page, add one Portuguese sentence about the author on each page).

## 4. Technical SEO for the pt-BR pages

- `<html lang="pt-BR">` on all `/pt` pages.
- Self referencing canonical on every `/pt` page.
- hreflang on each pt page AND its English twin, both ways:
  `en` -> English URL, `pt-BR` -> Portuguese URL, `x-default` -> English URL.
  Only for the 6 pairs in section 3. Keep the existing `es` hreflang logic
  working for the 5 indexable Spanish pages.
- Never auto redirect by IP or browser language. Add a small language switcher
  (EN / ES / PT) in the header that links to the twin page if it exists, else
  to that language's hub.
- Localized title (50 to 60 chars), meta description (under 155 chars), OG
  title, OG description and OG locale `pt_BR` for every page.
- JSON-LD: `WebApplication` with `inLanguage: "pt-BR"`, Portuguese name and
  description, `offers.price: 0`; `BreadcrumbList` in Portuguese; `FAQPage`
  from the same array as the visible FAQ. No HowTo schema.
- Add all 6 pt URLs to the sitemap with real lastmod dates. Add them to
  `llms.txt` in a Portuguese section.
- Localized header, footer, cookie/consent text, 404 page for `/pt/*`, and
  share card text ("Meu CPS no ToolsBracker: 9,4. Consegue me superar?").
- Touch support: CPS and spacebar style tests must count taps on touch
  screens (pointer events, multi touch counted correctly, no double counting,
  no page scroll or zoom while tapping in the test area).
- Keep performance: no new heavy libraries, next/font only, reserve space for
  every element (CLS near zero), Lighthouse mobile Performance 90+, A11y 95+.
- No ad slot inside or near any tool click or play area.

## 5. Quality checks before finishing

1. Grep every `/pt` page and the pt dictionary for leftover English words in
   visible text (buttons, labels, alt text, aria labels, meta). Fix all.
2. Check that no European Portuguese words slipped in (telemóvel, rato, ecrã,
   ficheiro, utilizador, registo).
3. Validate hreflang pairs both ways and that every pt page returns 200,
   is indexable, and is in the sitemap.
4. Run Lighthouse (mobile) on `/pt`, `/pt/teste-de-cps` and
   `/pt/teste-de-digitacao` and report the scores.
5. Test CPS, reaction, aim, typing and spacebar on a 375px viewport with touch
   emulation and on desktop with a mouse.
6. Confirm every number on the pt pages matches `lib/stats.ts`.

## 6. Final report

Write `reports/pt-br-launch.md` with:
- every file changed and why,
- the 6 URLs with title, meta description and word count,
- Lighthouse scores,
- anything skipped and why,
- the list of `[SUA PONTUAÇÃO AQUI]` spots for the owner.

Do not deploy. Do not merge into main. The owner merges on or after 2026-12-14.

## 7. Phase 2 (do NOT build now, listed for planning only)

After phase 1 has been live for 4 to 6 weeks and Search Console shows
impressions from Brazil:
- Technique pages in Portuguese with a built in test: `/pt/butterfly-click`
  (como fazer butterfly click), `/pt/jitter-click`, `/pt/drag-click`.
- `/pt/teste-de-cps-minecraft` only if Semrush shows real volume.
- Next language: Indonesian (`/id/`), same blueprint.
