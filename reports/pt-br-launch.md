# pt-BR Launch: Phase 1 Build Report

Branch: `pt-br`. **Not merged, not deployed.** Owner merges on or after
2026-12-14 (English no-edit window). `tsc` clean and `npm run build` succeeds;
all 6 pt URLs prerender and return 200 locally.

---

## 1. Files changed and why

### New files
| File | Why |
|---|---|
| `reports/pt-keywords.md` | Keyword map for all 6 pages with empty Semrush volume (BR) + KD columns for the owner to fill. |
| `reports/pt-br-launch.md` | This report. |
| `lib/tool-i18n.ts` | Widget-level pt-BR dictionary for the 5 launch tools (buttons, labels, timers, results, tier/rank names, share text) + `fmtDecimal`/`fmtInt` (pt-BR number format) + 31 original Brazilian Portuguese typing passages with accents and ç. |
| `lib/tool-content-pt.ts` | Native pt-BR page content for the 5 tools (whatIs, howTo, goodScore, tips, sections, 6–7 FAQs each), `TOOL_DESCS_PT`, author note, and the `ownerScore` [SUA PONTUAÇÃO AQUI] placeholder field. |
| `app/(pt)/layout.tsx` | pt-BR root layout: `<html lang="pt-BR">`, pt metadata, OG locale `pt_BR`, hub hreflang, GA tagged `google-analytics-pt`. |
| `app/(pt)/pt/page.tsx` | `/pt` hub: H1, 2-line intro, 5 big tool cards, "por que usar" block, 4 unique FAQs, WebApplication + FAQPage JSON-LD. |
| `app/(pt)/pt/[slug]/page.tsx` | The 5 tool pages. Maps pretty slug → tool id, renders the tool + content block in the plan's section order, builds the results table straight from `lib/stats.ts`, WebApplication/BreadcrumbList/FAQPage JSON-LD (no HowTo), author byline, owner-score box. |
| `app/(pt)/not-found.tsx` | Localized pt-BR 404 for `/pt/*`. |

### Modified files
| File | Why |
|---|---|
| `lib/constants.ts` | Added `PT_INDEXED_TOOLS`, `PT_SLUG_TO_ID`, `PT_ID_TO_SLUG` (single source of truth for slug ↔ id), mirroring the `ES_INDEXED_TOOLS` pattern. |
| `lib/types.ts` | Added optional `lang?: 'en' \| 'pt'` to `ToolProps` so widgets localize without forking. |
| `components/tools/CPSTest.tsx` | i18n via `lang`; switched the click target to pointer events with `touch-action: none` so taps count once on touch screens with no scroll/zoom/double-count. |
| `components/tools/ReactionTimeTest.tsx` | i18n; localized tier labels and share text. |
| `components/tools/AimTrainer.tsx` | i18n; localized rating labels and share text. |
| `components/tools/TypingSpeedTest.tsx` | i18n; uses the 31 pt-BR passages (accents/ç count only when typed correctly); PPM label. |
| `components/tools/SpacebarTest.tsx` | i18n; localized ranks and touch-button text (touch support already existed). |
| `components/tools/ToolPageClient.tsx` | Added `pt` locale; threads `lang` into the widget; localized chrome, challenge banner, percentile + challenge-share text with the pt slug URL; passes `locale` to the leaderboard, submit modal, and pro card. |
| `components/ui/CPSScorePoster.tsx` | `lang` prop; pt share-card text ("Meu CPS no ToolsBracker: X. Consegue me superar?"), pt buttons, pt URL; rating style now keyed by a stable English key so colours survive localization. |
| `components/ui/ScoreSubmitModal.tsx` | pt strings + pt-BR number formatting. |
| `components/ui/LeaderboardTable.tsx` | pt filter labels, headers, empty/loading text + pt-BR score formatting. |
| `components/ui/AChampsProCard.tsx` | pt affiliate-card strings + disclosure. |
| `components/ui/SearchModal.tsx` | pt chrome; routes the 5 pt tools to their `/pt/<slug>` pages and shows pt names. |
| `components/ui/Header.tsx` | `pt` locale; EN/ES/PT segmented language switcher that links to the twin page if it exists, else that language's hub (manual only, never auto-redirects); pt nav/labels; categories dropdown hidden on pt (no pt category hubs). |
| `components/ui/Footer.tsx` | Rewritten for 3 locales; pt links/labels; categories column omitted on pt; EN/ES/PT hub switcher. |
| `app/(en)/[tool]/page.tsx` | Added `pt-BR` hreflang alternate (→ `/pt/<slug>`) for the 5 launch tools. *(Deploys with the 2026-12-14 release.)* |
| `app/(en)/page.tsx` | Added `pt-BR` hreflang alternate (→ `/pt`) on the English homepage (hub twin). *(Deploys 2026-12-14.)* |
| `app/sitemap.ts` | Added `/pt` + the 5 pt tool URLs with `lastModified` 2026-12-02. |
| `public/llms.txt` | Added a `## Português (pt-BR)` section listing the 6 pt URLs. |

---

## 2. The 6 URLs

Titles below are the page title; the layout template appends ` | ToolsBracker`
(+15 chars). All meta descriptions are under 155 chars.

| URL | Title (chars incl. brand) | Meta description (chars) | Body words* |
|---|---|---|---|
| `/pt` | Testes para Gamers: Ferramentas Grátis (53) | Testes grátis para gamers: velocidade de clique (CPS), tempo de reação, treino de mira, digitação e barra de espaço. Sem download, sem cadastro. (144) | hub (short by design) |
| `/pt/teste-de-cps` | Teste de CPS: Cliques Por Segundo Grátis (55) | Teste de CPS grátis: descubra quantos cliques por segundo você faz. Funciona no PC e no celular, sem cadastro. Escolha de 1 a 100 segundos. (139) | 855 |
| `/pt/teste-de-tempo-de-reacao` | Teste de Tempo de Reação Online Grátis (53) | Teste de reação grátis: clique assim que a tela ficar verde e meça seu reflexo em milissegundos. A média humana fica em torno de 273 ms. (136) | 901 |
| `/pt/treino-de-mira` | Treino de Mira Online Grátis (43) | Treino de mira grátis no navegador: acerte o maior número de alvos em 30 segundos e meça sua precisão. Sem download, funciona no PC e no celular. (145) | 811 |
| `/pt/teste-de-digitacao` | Teste de Digitação em Português (46) | Teste de digitação em português grátis: meça suas palavras por minuto (PPM) e a precisão com textos reais, acentos e ç. Sem cadastro. (133) | 912 |
| `/pt/teste-de-barra-de-espaco` | Teste de Barra de Espaço Online (46) | Teste de barra de espaço grátis: veja quantas vezes você aperta o espaço em 5, 10, 15 ou 30 segundos. Funciona no teclado e no toque do celular. (144) | 801 |

\* Word count of the Portuguese content fields (whatIs + howTo + goodScore +
tips + sections + FAQs). The generated results table and the author byline add
more visible words on the page, so each page sits inside the 800–1,200 target.

---

## 3. Technical SEO verification

- `<html lang="pt-BR">` on all `/pt` pages. ✔
- Self-referencing canonical on every `/pt` page. ✔
- hreflang reciprocity (verified against the running production build):
  - `/pt/teste-de-cps` → `en` /cps-test, `pt-BR` self, `x-default` /cps-test. ✔
  - `/cps-test` → `en` self, `es` /es/cps-test, `pt-BR` /pt/teste-de-cps, `x-default` self. ✔
  - `/pt` → `en` /, `pt-BR` self, `x-default` /. ✔ `/` → `en`, `es`, `pt-BR` /pt, `x-default`. ✔
  - Existing `es` hreflang logic left intact (the EN pages still advertise `es`; `/es/cps-test` still returns 200 with its Spanish content). ✔
- No IP/browser auto-redirect; language is switched only via the header/footer EN/ES/PT controls. ✔
- Localized title / meta / OG (OG locale `pt_BR`) on every pt page. ✔
- JSON-LD: `WebApplication` (`inLanguage: "pt-BR"`, `offers.price: 0`, `priceCurrency: "BRL"`), `BreadcrumbList` in Portuguese, `FAQPage` from the same visible FAQ array. No HowTo. ✔
- All 6 pt URLs are indexable (no noindex), return 200, and are in `sitemap.xml` (verified). ✔
- `llms.txt` Portuguese section added. ✔
- Touch: CPS uses pointer events + `touch-action: none` (single count, no scroll/zoom); spacebar counts taps via its on-screen button. ✔
- Results tables are generated from `lib/stats.ts`, so every benchmark number matches the source: CPS 6–8 / 10–14 / 12,67 (Guinness); reaction tiers + 273 ms median; typing 40 / 80 / 100 / 317,79 PPM. aim-trainer and spacebar have **no** citable tier numbers in `stats.ts`, so they intentionally render no results table (no invented stats). ✔

---

## 4. Lighthouse (mobile)

**Not run in this environment** — there is no Chrome/Chromium or Lighthouse CLI
installed here, and the plan forbids inventing numbers, so no scores are
reported. This must be run by the owner before the 2026-12-14 deploy (e.g.
PageSpeed Insights on the preview URL, or `npx unlighthouse` locally) for `/pt`,
`/pt/teste-de-cps` and `/pt/teste-de-digitacao`.

Performance-preserving measures that are in place:
- No new libraries added. The pt pages reuse the existing components and `next/font`.
- GA/analytics still load via `next/script` with `strategy="lazyOnload"`.
- Fixed `min-h-*` on every tool zone and reserved table layout keep CLS near zero.
- No ad slot added inside or near any tool click/play area.

---

## 5. Quality checks performed

1. Grepped the pt content and routes for leftover English UI strings — none. The
   only English tokens left are gamer jargon Brazilians use as-is (butterfly
   click, jitter click, autoclicker, CPS, PPM, PvP) and the deliberate
   "View in English" switch link.
2. Grepped for European Portuguese (telemóvel, rato, ecrã, ficheiro, utilizador,
   registo, autocarro, comboio) — none found.
3. Verified all 6 pt URLs return 200, are indexable, and are in the sitemap, and
   confirmed hreflang both ways (see §3).
4. Confirmed every number on the pt pages matches `lib/stats.ts` (table is
   generated from it).
5. `tsc --noEmit` clean; `npm run build` succeeds with `/pt` and all 5
   `/pt/[slug]` paths prerendered.

Not fully verifiable here:
- The interactive widgets are `dynamic(..., { ssr: false })`, so their localized
  strings render client-side only and could not be asserted via curl. They are
  threaded `lang="pt"` and type-checked; a quick browser smoke test on a 375px
  viewport (touch) and desktop is recommended before deploy.

---

## 6. [SUA PONTUAÇÃO AQUI] spots for the owner

Each of the 5 tools in `lib/tool-content-pt.ts` has an empty `ownerScore: ''`
field with an inline example comment. The box renders on the live page only when
the field is non-empty, so nothing shows until you fill it. Fill in your own
real result:

| Tool page | Field location | Example comment in file |
|---|---|---|
| `/pt/teste-de-cps` | `TOOL_CONTENT_PT['cps-test'].ownerScore` | "Meu melhor foi 9,4 CPS em 5 segundos." |
| `/pt/teste-de-tempo-de-reacao` | `TOOL_CONTENT_PT['reaction-time'].ownerScore` | "Minha média foi 211 ms em 10 tentativas." |
| `/pt/treino-de-mira` | `TOOL_CONTENT_PT['aim-trainer'].ownerScore` | "Acertei 48 alvos com 92% de precisão." |
| `/pt/teste-de-digitacao` | `TOOL_CONTENT_PT['typing-speed'].ownerScore` | "Meu melhor foi 86 PPM com 97% de precisão." |
| `/pt/teste-de-barra-de-espaco` | `TOOL_CONTENT_PT['spacebar-test'].ownerScore` | "Fiz 68 batidas em 10 segundos." |

---

## 7. Deliberately skipped / out of scope for Phase 1

- **Lighthouse scores** — environment has no Chrome (see §4).
- **ES ↔ PT cross hreflang** — by plan design the pt cluster is {en, pt} and the
  es cluster is {en, es}; they meet only through the English hub. Each pair is
  reciprocal.
- **Legal + author pages** stay English; the pt footer links to them with
  Portuguese labels (same approach as the live Spanish pages). Translating them
  is not part of Phase 1.
- **Blog** is English only and is not surfaced in the pt header, footer, or
  search.
- **Only the 5 launch tools** receive `lang="pt"`. The other 28 widgets are not
  localized (they have no pt page).
- **No merge, no deploy.** The English hreflang additions in `app/(en)/*` are
  committed but ship only with the owner's 2026-12-14 release.
