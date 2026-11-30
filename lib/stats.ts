// Single source of truth for the benchmark numbers used across tool pages, blog
// posts and result components. Do NOT hardcode competing numbers elsewhere —
// import from here so every page agrees (Phase 6).
//
// Every number here must trace to a real, citable source. Never add a figure we
// cannot attribute. If a claim has no source, it does not belong in this file.

export interface Tier {
  label: string
  /** Upper bound, exclusive. null = open-ended top tier. */
  maxExclusive: number | null
}

/**
 * Visual simple reaction time, milliseconds.
 * Distribution: Human Benchmark, 81M+ tests — median 273ms, mean 284ms.
 * Lab baseline: Woods et al. 2015, Frontiers in Human Neuroscience —
 * 231ms measured, 213ms corrected for hardware/display latency.
 */
export const REACTION_TIME = {
  medianMs: 273,
  meanMs: 284,
  labMeasuredMs: 231,
  labCorrectedMs: 213,
  sources: {
    humanBenchmark: 'https://humanbenchmark.com/tests/reactiontime/statistics',
    woods2015: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4374455/',
  },
  /** Gamer-facing tiers in ms. Upper bound exclusive. */
  tiers: [
    { label: 'Elite', maxExclusive: 150 },
    { label: 'Pro level', maxExclusive: 200 },
    { label: 'Good', maxExclusive: 250 },
    { label: 'Average', maxExclusive: 300 },
    { label: 'Below average', maxExclusive: 350 },
    { label: 'Slow', maxExclusive: null },
  ] as Tier[],
} as const

/** Label the plan's canonical reaction-time tier for a given ms result. */
export function reactionTier(ms: number): string {
  for (const t of REACTION_TIME.tiers) {
    if (t.maxExclusive === null || ms < t.maxExclusive) return t.label
  }
  return 'Slow'
}

/**
 * Clicks per second (10s test).
 * Casual and competitive ranges match the click-tests hub copy.
 * Record: Guinness "most mouse clicks in 60 seconds" — 760 clicks / 12.67 CPS
 * by Yiğit "Yigox" Arslan, Istanbul, 2026-02-10 (sponsored by Logitech G).
 */
export const CPS = {
  casualMin: 6,
  casualMax: 8,
  competitiveMin: 10,
  competitiveMax: 14,
  guinnessRecordCps: 12.67,
  guinnessRecordClicks: 760,
  guinnessRecordHolder: 'Yiğit "Yigox" Arslan',
  guinnessRecordDate: '2026-02-10',
  source: 'https://www.guinnessworldrecords.com',
} as const

/**
 * Typing speed, words per minute (one word = 5 characters).
 * Average / fast / pro bands match the what-is-a-good-wpm pillar.
 * Record: 317.79 WPM by "przewodowy" on Monkeytype, 2026-01-26 (no active
 * Guinness category — dropped in 1987).
 */
export const WPM = {
  average: 40,
  fast: 80,
  pro: 100,
  verifiedRecord: 317.79,
  recordHolder: 'przewodowy',
  recordPlatform: 'Monkeytype',
  recordDate: '2026-01-26',
} as const

/**
 * Actions per minute. APM is highly game-dependent; these are the broad bands
 * used in the what-is-a-good-apm pillar. See that post for per-game detail.
 */
export const APM = {
  casualMin: 50,
  casualMax: 100,
  competitiveMin: 100,
  competitiveMax: 200,
  proMin: 250,
  proMax: 350,
  pillar: '/blog/what-is-a-good-apm',
} as const
