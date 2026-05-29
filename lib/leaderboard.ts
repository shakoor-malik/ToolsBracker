// ---------------------------------------------------------------------------
// Score config for all 33 tools
// ---------------------------------------------------------------------------
export interface ScoreConfig {
  unit: string          // display label e.g. "CPS", "ms", "WPM"
  direction: 'higher' | 'lower'  // which direction is better
  min: number           // anti-cheat: reject below this
  max: number           // anti-cheat: reject above this
  label: string         // short human label for leaderboard column header
}

export const SCORE_CONFIG: Record<string, ScoreConfig> = {
  'cps-test':          { unit: 'CPS',     direction: 'higher', min: 1,   max: 30,    label: 'CPS' },
  'spacebar-test':     { unit: 'CPS',     direction: 'higher', min: 1,   max: 30,    label: 'CPS' },
  'double-click-test': { unit: 'ms',      direction: 'lower',  min: 30,  max: 800,   label: 'Avg ms' },
  'right-click-test':  { unit: 'CPS',     direction: 'higher', min: 1,   max: 25,    label: 'CPS' },
  'jitter-click-test': { unit: 'CPS',     direction: 'higher', min: 1,   max: 30,    label: 'CPS' },
  'drag-click-test':   { unit: 'DPS',     direction: 'higher', min: 1,   max: 40,    label: 'DPS' },
  'reaction-time':     { unit: 'ms',      direction: 'lower',  min: 80,  max: 1500,  label: 'ms' },
  'aim-trainer':       { unit: '%',       direction: 'higher', min: 0,   max: 100,   label: 'Accuracy' },
  'whack-a-mole':      { unit: 'pts',     direction: 'higher', min: 0,   max: 200,   label: 'Score' },
  'apm-test':          { unit: 'APM',     direction: 'higher', min: 10,  max: 800,   label: 'APM' },
  'typing-speed':      { unit: 'WPM',     direction: 'higher', min: 5,   max: 250,   label: 'WPM' },
  'keyboard-test':     { unit: 'keys',    direction: 'higher', min: 1,   max: 110,   label: 'Keys' },
  'key-reaction':      { unit: 'ms',      direction: 'lower',  min: 80,  max: 1500,  label: 'ms' },
  'number-memory':     { unit: 'digits',  direction: 'higher', min: 1,   max: 20,    label: 'Digits' },
  'sequence-memory':   { unit: 'level',   direction: 'higher', min: 1,   max: 30,    label: 'Level' },
  'verbal-memory':     { unit: 'words',   direction: 'higher', min: 0,   max: 200,   label: 'Words' },
  'chimp-test':        { unit: 'level',   direction: 'higher', min: 1,   max: 20,    label: 'Level' },
  'mental-age-test':   { unit: 'yrs',     direction: 'lower',  min: 5,   max: 80,    label: 'Mental Age' },
  'color-blind-test':  { unit: 'pts',     direction: 'higher', min: 0,   max: 38,    label: 'Score' },
  'color-hue-test':    { unit: 'err',     direction: 'lower',  min: 0,   max: 200,   label: 'Error' },
  'peripheral-vision': { unit: '%',       direction: 'higher', min: 0,   max: 100,   label: 'Accuracy' },
  'hearing-test':      { unit: 'Hz',      direction: 'higher', min: 4000,max: 22000, label: 'Max Hz' },
  'headphone-test':    { unit: 'pts',     direction: 'higher', min: 0,   max: 10,    label: 'Score' },
  'microphone-test':   { unit: 'dB',      direction: 'higher', min: -80, max: 0,     label: 'Peak dB' },
  'coreball':          { unit: 'balls',   direction: 'higher', min: 1,   max: 200,   label: 'Balls' },
  'snake-game':        { unit: 'pts',     direction: 'higher', min: 0,   max: 5000,  label: 'Score' },
  '2048-game':         { unit: 'pts',     direction: 'higher', min: 0,   max: 200000,label: 'Score' },
  'memory-match':      { unit: 's',       direction: 'lower',  min: 5,   max: 300,   label: 'Time' },
  'math-speed-test':   { unit: 'correct', direction: 'higher', min: 0,   max: 100,   label: 'Correct' },
  'reading-speed':     { unit: 'WPM',     direction: 'higher', min: 50,  max: 1500,  label: 'WPM' },
  'time-perception':   { unit: 's err',   direction: 'lower',  min: 0,   max: 30,    label: 'Avg Error' },
  'scroll-speed':      { unit: 'px/s',    direction: 'higher', min: 100, max: 20000, label: 'px/s' },
  'mouse-accuracy':    { unit: '%',       direction: 'higher', min: 0,   max: 100,   label: 'Accuracy' },
}

// ---------------------------------------------------------------------------
// Session identity — stable UUID stored in localStorage
// ---------------------------------------------------------------------------
export function getSessionId(): string {
  if (typeof window === 'undefined') return ''
  const key = 'tb_session_id'
  let id = localStorage.getItem(key)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(key, id)
  }
  return id
}

// ---------------------------------------------------------------------------
// Personal best — stored per tool in localStorage
// ---------------------------------------------------------------------------
function pbKey(toolId: string) { return `tb_pb_${toolId}` }

export function getPersonalBest(toolId: string): number | null {
  if (typeof window === 'undefined') return null
  const v = localStorage.getItem(pbKey(toolId))
  return v ? parseFloat(v) : null
}

export function setPersonalBest(toolId: string, score: number): void {
  if (typeof window === 'undefined') return
  const cfg = SCORE_CONFIG[toolId]
  if (!cfg) return
  const current = getPersonalBest(toolId)
  const isBetter =
    current === null ||
    (cfg.direction === 'higher' ? score > current : score < current)
  if (isBetter) localStorage.setItem(pbKey(toolId), String(score))
}

// ---------------------------------------------------------------------------
// Country flag emoji from 2-letter ISO code
// ---------------------------------------------------------------------------
export function countryToFlag(code: string): string {
  if (!code || code.length !== 2) return '🌐'
  return [...code.toUpperCase()].map(c => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65)).join('')
}

// ---------------------------------------------------------------------------
// Country names map (top ~50 countries by internet traffic)
// ---------------------------------------------------------------------------
export const COUNTRY_NAMES: Record<string, string> = {
  AF: 'Afghanistan', AL: 'Albania', DZ: 'Algeria', AR: 'Argentina',
  AU: 'Australia', AT: 'Austria', BD: 'Bangladesh', BE: 'Belgium',
  BR: 'Brazil', BG: 'Bulgaria', CA: 'Canada', CL: 'Chile',
  CN: 'China', CO: 'Colombia', HR: 'Croatia', CZ: 'Czechia',
  DK: 'Denmark', EG: 'Egypt', FI: 'Finland', FR: 'France',
  DE: 'Germany', GH: 'Ghana', GR: 'Greece', HK: 'Hong Kong',
  HU: 'Hungary', IN: 'India', ID: 'Indonesia', IQ: 'Iraq',
  IE: 'Ireland', IL: 'Israel', IT: 'Italy', JP: 'Japan',
  KZ: 'Kazakhstan', KE: 'Kenya', KR: 'South Korea', MY: 'Malaysia',
  MX: 'Mexico', MA: 'Morocco', NL: 'Netherlands', NZ: 'New Zealand',
  NG: 'Nigeria', NO: 'Norway', PK: 'Pakistan', PH: 'Philippines',
  PL: 'Poland', PT: 'Portugal', RO: 'Romania', RU: 'Russia',
  SA: 'Saudi Arabia', RS: 'Serbia', SG: 'Singapore', ZA: 'South Africa',
  ES: 'Spain', SE: 'Sweden', CH: 'Switzerland', TW: 'Taiwan',
  TH: 'Thailand', TR: 'Turkey', UA: 'Ukraine', AE: 'UAE',
  GB: 'UK', US: 'USA', UZ: 'Uzbekistan', VN: 'Vietnam',
}
