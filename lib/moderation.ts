// ---------------------------------------------------------------------------
// Display-name moderation for public leaderboards.
//
// Leaderboard names render on ad-supported pages, so anything hateful or
// obscene is a policy problem we own. Strategy: normalize the name (lowercase,
// undo common leetspeak, strip separators), then check two lists:
//   - SUBSTRING_BLOCKLIST: unambiguous terms blocked anywhere in the name
//   - WORD_BLOCKLIST: short/ambiguous terms blocked only as whole tokens,
//     to avoid rejecting names like "bassline" or "class"
// False positives just mean the player picks another name — that trade-off is
// intentional.
// ---------------------------------------------------------------------------

const LEET_MAP: Record<string, string> = {
  '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '6': 'g', '7': 't',
  '8': 'b', '9': 'g', '@': 'a', '$': 's', '!': 'i', '+': 't',
}

const SUBSTRING_BLOCKLIST = [
  'asshole', 'arsehole',
  'fuck', 'fuk', 'fck', 'phuck',
  'shit', 'sh1t',
  'bitch', 'b1tch', 'bicth',
  'cunt', 'kunt',
  'nigger', 'nigga', 'niger', 'n1gg',
  'faggot', 'fagot', 'f4g',
  'retard', 'r3tard',
  'whore', 'slut',
  'penis', 'vagina', 'dildo', 'cumshot', 'blowjob', 'handjob',
  'porn', 'pr0n', 'hentai',
  'rapist', 'raping',
  'hitler', 'nazi', 'swastika', 'holocaust',
  'chink', 'wetback', 'kike', 'raghead',
  'tranny', 'shemale',
  'pedo', 'paedo',
  'kys', 'killyourself',
]

const WORD_BLOCKLIST = [
  'ass', 'arse', 'anal', 'anus',
  'cock', 'dick', 'cum', 'jizz',
  'tit', 'tits', 'boob', 'boobs',
  'fag', 'hoe', 'twat', 'wank',
  'rape', 'sex', 'jew', 'gook',
  // 'spic' is word-level, not substring: it sits inside "spice"/"spicy",
  // which are common in gamer names
  'spic',
]

function normalize(name: string): string {
  return name
    .toLowerCase()
    .split('')
    .map((c) => LEET_MAP[c] ?? c)
    .join('')
}

export function isNameAllowed(name: string): boolean {
  const normalized = normalize(name)
  // collapse separators so "f.u.c.k" and "f_u_c_k" are caught
  const collapsed = normalized.replace(/[^a-z]/g, '')

  for (const term of SUBSTRING_BLOCKLIST) {
    if (collapsed.includes(term)) return false
  }

  const tokens = normalized.split(/[^a-z]+/).filter(Boolean)
  for (const token of tokens) {
    if (WORD_BLOCKLIST.includes(token)) return false
  }

  return true
}
