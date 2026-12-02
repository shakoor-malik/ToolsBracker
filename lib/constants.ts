import type { Tool, Category, SiteConfig } from './types'

export const TOOLS: Tool[] = [
  // Click Speed
  { id: 'cps-test', name: 'CPS Test', emoji: '🖱️', desc: 'Clicks per second speed test', category: 'click', keywords: ['cps test', 'click speed test', 'clicks per second'] },
  { id: 'spacebar-test', name: 'Spacebar Speed Test', emoji: '⌨️', desc: 'Hit spacebar as fast as you can', category: 'click', keywords: ['spacebar test', 'spacebar speed'] },
  { id: 'double-click-test', name: 'Double Click Test', emoji: '⚡', desc: 'Measure your double click speed', category: 'click', keywords: ['double click test'] },
  { id: 'right-click-test', name: 'Right Click Speed Test', emoji: '🖱️', desc: 'Right click CPS counter', category: 'click', keywords: ['right click test'] },
  { id: 'jitter-click-test', name: 'Jitter Click Test', emoji: '💥', desc: 'Jitter clicking speed test', category: 'click', keywords: ['jitter click test'] },
  { id: 'drag-click-test', name: 'Drag Click Test', emoji: '🎯', desc: 'Drag clicking technique test', category: 'click', keywords: ['drag click test'] },

  // Reaction & Speed
  { id: 'reaction-time', name: 'Reaction Time Test', emoji: '⚡', desc: 'Click when the screen turns green', category: 'reaction', keywords: ['reaction time test', 'reaction test'] },
  { id: 'aim-trainer', name: 'Aim Trainer', emoji: '🎯', desc: 'Click targets to improve accuracy', category: 'reaction', keywords: ['aim trainer', 'aim test'] },
  { id: 'whack-a-mole', name: 'Whack-a-Mole', emoji: '🔨', desc: 'Classic reaction speed game', category: 'reaction', keywords: ['whack a mole'] },
  { id: 'apm-test', name: 'APM Test', emoji: '⏱️', desc: 'Actions per minute counter', category: 'reaction', keywords: ['apm test', 'actions per minute'] },

  // Keyboard
  { id: 'typing-speed', name: 'Typing Speed Test', emoji: '⌨️', desc: 'WPM typing speed and accuracy', category: 'keyboard', keywords: ['typing speed test', 'wpm test', 'typing test'] },
  { id: 'keyboard-test', name: 'Keyboard Test', emoji: '🖥️', desc: 'Check every key works', category: 'keyboard', keywords: ['keyboard test', 'key tester'] },
  { id: 'key-reaction', name: 'Key Reaction Test', emoji: '⚡', desc: 'Keyboard reaction speed', category: 'keyboard', keywords: ['key reaction test'] },

  // Memory & Brain
  { id: 'number-memory', name: 'Number Memory Test', emoji: '🧠', desc: 'Longest number sequence you can recall', category: 'memory', keywords: ['number memory test', 'memory test'] },
  { id: 'sequence-memory', name: 'Sequence Memory', emoji: '🎮', desc: 'Remember and repeat patterns', category: 'memory', keywords: ['sequence memory test'] },
  { id: 'verbal-memory', name: 'Verbal Memory Test', emoji: '📝', desc: 'Remember seen and unseen words', category: 'memory', keywords: ['verbal memory test'] },
  { id: 'chimp-test', name: 'Chimp Test', emoji: '🐒', desc: 'Number memory like a chimp', category: 'memory', keywords: ['chimp test'] },
  { id: 'mental-age-test', name: 'Mental Age Test', emoji: '🧪', desc: 'Estimate your cognitive age', category: 'memory', keywords: ['mental age test'] },

  // Vision
  { id: 'color-blind-test', name: 'Color Blind Test', emoji: '👁️', desc: 'Ishihara color vision test', category: 'vision', keywords: ['color blind test', 'colour blind test'] },
  { id: 'color-hue-test', name: 'Color Hue Test', emoji: '🎨', desc: 'Arrange colors by hue order', category: 'vision', keywords: ['color hue test'] },
  { id: 'peripheral-vision', name: 'Peripheral Vision Test', emoji: '👀', desc: 'Spot objects in periphery', category: 'vision', keywords: ['peripheral vision test'] },

  // Audio
  { id: 'hearing-test', name: 'Hearing Age Test', emoji: '🔊', desc: 'High frequency hearing check', category: 'audio', keywords: ['hearing test', 'hearing age test'] },
  { id: 'headphone-test', name: 'Headphone Test', emoji: '🎧', desc: 'Left/right channel and frequency', category: 'audio', keywords: ['headphone test'] },
  { id: 'microphone-test', name: 'Microphone Test', emoji: '🎤', desc: 'Quick browser microphone check', category: 'audio', keywords: ['microphone test', 'mic test'] },

  // Mini Games
  { id: 'coreball', name: 'Core Ball', emoji: '🎱', desc: 'Throw balls into rotating ring', category: 'fun', keywords: ['coreball', 'core ball game'] },
  { id: 'snake-game', name: 'Snake Game', emoji: '🐍', desc: 'Classic snake, eat and grow', category: 'games', keywords: ['snake game online'] },
  { id: '2048-game', name: '2048', emoji: '🔢', desc: 'Merge tiles to reach 2048', category: 'games', keywords: ['2048 game online'] },
  { id: 'memory-match', name: 'Memory Card Match', emoji: '🃏', desc: 'Find all matching card pairs', category: 'games', keywords: ['memory card game', 'memory match'] },

  // Fun Tests
  { id: 'math-speed-test', name: 'Math Speed Test', emoji: '➕', desc: 'Arithmetic as fast as possible', category: 'fun', keywords: ['math speed test'] },
  { id: 'reading-speed', name: 'Reading Speed Test', emoji: '📖', desc: 'Words per minute reading speed', category: 'fun', keywords: ['reading speed test', 'speed reading test', 'words per minute test', 'reading speed calculator'] },
  { id: 'time-perception', name: 'Time Perception Test', emoji: '⏰', desc: 'Estimate elapsed time accurately', category: 'fun', keywords: ['time perception test'] },
  { id: 'scroll-speed', name: 'Scroll Speed Test', emoji: '📜', desc: 'How fast can you scroll?', category: 'fun', keywords: ['scroll speed test'] },
  { id: 'mouse-accuracy', name: 'Mouse Accuracy Test', emoji: '🎯', desc: 'Click shrinking circles accurately', category: 'fun', keywords: ['mouse accuracy test'] },
]

export const CATEGORIES: Category[] = [
  { id: 'all', label: 'All Tools', emoji: '⚡' },
  { id: 'click', label: 'Click Tests', emoji: '🖱️' },
  { id: 'reaction', label: 'Reaction & Speed', emoji: '⚡' },
  { id: 'keyboard', label: 'Keyboard', emoji: '⌨️' },
  { id: 'memory', label: 'Memory & Brain', emoji: '🧠' },
  { id: 'vision', label: 'Vision', emoji: '👁️' },
  { id: 'audio', label: 'Audio', emoji: '🔊' },
  { id: 'games', label: 'Mini Games', emoji: '🎮' },
  { id: 'fun', label: 'Fun Tests', emoji: '🎉' },
]

export interface CategoryHub {
  id: string
  slug: string
  label: string
  emoji: string
  h1: string
  metaDescription: string
  intro: string
}

export const CATEGORY_HUBS: CategoryHub[] = [
  {
    id: 'click',
    slug: 'click-tests',
    label: 'Click Tests',
    emoji: '🖱️',
    h1: 'Click Speed Tests — Free Online CPS & Clicking Tools',
    metaDescription: 'Free online click speed tests: CPS test, jitter click, butterfly click, drag click, right click and spacebar speed. No download required.',
    intro: `Online click speed tests measure how rapidly you can press your mouse button, expressed in CPS (Clicks Per Second). Whether you are a Minecraft PvP player trying to gain a combat edge, a gamer comparing your performance against benchmarks, or simply testing your hardware, these click speed tests give you precise, reproducible results directly in your browser — no software download required.\n\nEach clicking technique has its own dedicated test. Standard CPS measures your natural index-finger clicking speed. Jitter clicking tests whether you can use forearm muscle tension to generate rapid vibrations. Butterfly clicking (alternating two fingers on one button) achieves the highest CPS for most people. Drag clicking exploits button friction to register multiple inputs per stroke. The double-click test measures timing precision in milliseconds. The right-click test targets ring-finger speed, and the spacebar test measures thumb speed for keyboard-heavy gameplay.\n\nAverage casual users score 6–8 CPS. Competitive Minecraft PvP players aim for 10–14 CPS using advanced techniques. All tests use the browser's performance.now() API for millisecond-level timing accuracy. Results are saved locally so you can track improvement across sessions. Choose a test below, select your preferred duration, and find out exactly where you stand.`,
  },
  {
    id: 'reaction',
    slug: 'reaction-tests',
    label: 'Reaction Tests',
    emoji: '⚡',
    h1: 'Reaction Time Tests — Measure Your Reflexes Online',
    metaDescription: 'Free online reaction time tests: visual reaction, aim trainer, whack-a-mole, key reaction, and APM test. Measure your reflexes in milliseconds.',
    intro: `Reaction time is the gap between a stimulus appearing and your physical response to it, measured in milliseconds. It is a core performance metric in competitive gaming, driving safety, and sport. These free reaction tests measure multiple dimensions of your reflexes — from pure visual response speed to sustained target-tracking accuracy under pressure.\n\nThe average person's visual reaction time is 200–250ms. Athletes and competitive gamers who train consistently typically average 150–200ms. Elite players at the top of their performance range measure 120–150ms. Your reaction speed is influenced by sleep quality, caffeine intake, ambient lighting, monitor refresh rate, and the amount of dedicated reaction training you do — all controllable variables you can optimize.\n\nThe Reaction Time Test gives you a pure baseline in milliseconds. The Aim Trainer measures your accuracy under reactive pressure. Whack-a-Mole tests sustained reactive clicking across a full timed session. The Key Reaction Test translates reaction measurement to keyboard input. The APM Test measures your total input throughput across keyboard and mouse combined.\n\nStart with the Reaction Time Test to establish your baseline. Then use the Aim Trainer for 10–15 minutes daily — most players see measurable improvement within two to four weeks of consistent practice.`,
  },
  {
    id: 'keyboard',
    slug: 'typing-tests',
    label: 'Typing Tests',
    emoji: '⌨️',
    h1: 'Typing & Keyboard Tests — Free WPM and Key Speed Tools',
    metaDescription: 'Free typing speed tests: WPM typing test, keyboard tester, and key reaction test. Measure your words per minute and keyboard performance online.',
    intro: `Keyboard performance is foundational for programmers, writers, gamers, and anyone who spends significant time at a computer. This collection of typing and keyboard tests covers every relevant dimension: raw typing speed in WPM, individual key functionality, and keyboard-based reaction speed.\n\nTyping speed is standardized as WPM — the number of correctly typed characters divided by five (one standard word) per minute. Average office workers type 40–60 WPM. Touch typists who keep their eyes on the screen consistently reach 70–90 WPM. Professional typists, programmers, and competitive typists often exceed 100 WPM. The highest recorded speeds exceed 200 WPM.\n\nThe Keyboard Test lets you verify that every key on your keyboard registers correctly — an essential diagnostic step after hardware changes, liquid spills, drops, or buying second-hand equipment. Keys that fail the test may have debris beneath the keycap, a faulty switch, or a driver issue. The Key Reaction Test measures how quickly you press a specified key in response to a visual cue, which matters for rhythm games and any application requiring time-critical keyboard input.\n\nWhether you are preparing for a typing speed assessment, optimizing your gaming keyboard setup, or simply benchmarking your productivity, these tools deliver reliable instant results with no installation required.`,
  },
  {
    id: 'memory',
    slug: 'memory-tests',
    label: 'Memory Tests',
    emoji: '🧠',
    h1: 'Memory Tests — Free Online Brain & Cognitive Tests',
    metaDescription: 'Free online memory tests: number memory, sequence memory, verbal memory, chimp test, and mental age test. Measure and train your working memory.',
    intro: `Working memory is your brain's ability to hold and actively manipulate information in the short term — the cognitive scratchpad that underpins learning, reasoning, and decision-making. It is one of the strongest predictors of academic performance, professional effectiveness, and general fluid intelligence. These memory tests measure different facets of working memory using paradigms drawn from cognitive psychology research.\n\nThe Number Memory Test measures your digit span — the longest number sequence you can hold in working memory and accurately recall. The average adult scores 7 ± 2 digits, a finding so robust it is known as Miller's Law. The Sequence Memory Test, inspired by the Simon game, measures visuospatial working memory — your ability to remember sequences of positions rather than verbal items. The Verbal Memory Test measures recognition memory for words, testing how many items you can correctly classify before an error occurs.\n\nThe Chimp Test is directly based on the landmark Ayumu study at Kyoto University, which showed chimpanzees outperforming humans in brief-display spatial memory tasks. The Mental Age Test combines multiple cognitive tasks to estimate which age group your performance most closely resembles.\n\nAll tests provide immediate results with benchmark context. Run multiple sessions over days and weeks to track how your working memory responds to training and lifestyle changes.`,
  },
  {
    id: 'vision',
    slug: 'vision-tests',
    label: 'Vision Tests',
    emoji: '👁️',
    h1: 'Vision Tests — Free Online Eye & Color Tests',
    metaDescription: 'Free online vision tests: color blind test, color hue test, and peripheral vision test. Check your color vision and visual field in your browser.',
    intro: `Your visual system processes more information than any other sense, and individuals vary measurably in their color vision, fine color discrimination ability, and peripheral field width. These vision tests screen for common visual differences directly in your browser, without specialist clinic equipment or any download.\n\nThe Color Blind Test uses Ishihara-style plates — circles filled with colored dots that conceal numbers visible only to people with normal color vision. It screens for the most prevalent forms of color vision deficiency: red-green color blindness, which affects approximately 8% of men and 0.5% of women globally. The Color Hue Test challenges your fine color discrimination by asking you to arrange colored tiles in smooth hue order — a variant of the Farnsworth-Munsell 100 Hue Test used in professional color-grading and paint-matching industries. The Peripheral Vision Test measures the usable width of your visual field by detecting your response to stimuli appearing at progressively greater eccentricities from your central fixation point.\n\nThese are screening tools, not clinical assessments. They provide useful preliminary information about your visual system, but any concerns about visual health — sudden field loss, rapid color vision changes, or persistent visual disturbance — should be evaluated promptly by an optometrist or ophthalmologist. For the most accurate results, test in good natural lighting and when your eyes are well-rested.`,
  },
  {
    id: 'audio',
    slug: 'audio-tests',
    label: 'Audio Tests',
    emoji: '🔊',
    h1: 'Audio Tests — Free Online Hearing & Headphone Tests',
    metaDescription: 'Free online audio tests: hearing age test, headphone test, and microphone test. Check your hearing range and audio equipment in your browser.',
    intro: `Hearing naturally changes with age and cumulative noise exposure, while headphone and microphone quality varies enormously across hardware. These audio tests give you measurable data about your hearing range and equipment performance using only your browser and your existing audio setup — no specialist equipment required.\n\nThe Hearing Age Test plays tones at progressively higher frequencies to identify your upper hearing threshold. Human hearing spans 20 Hz to 20,000 Hz in ideal conditions, but the upper limit declines naturally from the late teens onward — most adults in their 30s top out around 15,000–17,000 Hz. Noise exposure from concerts, power tools, and extended headphone use at high volume accelerates this decline permanently, making early awareness and hearing protection important.\n\nThe Headphone Test plays targeted test signals to check for channel balance (left vs right), stereo separation, and frequency coverage — helping you identify whether reduced audio quality is coming from your headphones, your cable, or your source device. The Microphone Test uses the browser's Web Audio API to visualize your microphone's live waveform, instantly confirming whether your microphone is correctly connected, not muted, and picking up sound cleanly.\n\nAll audio tests require headphones or earbuds for accurate results — built-in laptop speakers cannot reproduce high-frequency tones reliably. Use a quiet room and moderate volume for consistent results.`,
  },
  {
    id: 'games',
    slug: 'mini-games',
    label: 'Mini Games',
    emoji: '🎮',
    h1: 'Free Online Mini Games — Browser Games, No Download',
    metaDescription: 'Free online mini games: Core Ball, Snake, 2048, and Memory Card Match. Play instantly in your browser with no download or signup required.',
    intro: `These browser-based mini games are designed for instant play — no download, no account, no installation required. Each game trains a specific cognitive or motor skill while remaining genuinely enjoyable, making them useful as quick mental warm-ups before competitive gaming sessions or as standalone entertainment.\n\nCore Ball challenges your timing and rhythm as you launch balls into a rotating ring without collision, training the pattern recognition and impulse control used in any click-timing game. Snake is the iconic Nokia arcade classic — control a growing snake, collect food to score points, and avoid collisions with walls and your own tail. The challenge scales naturally as the snake lengthens and pathfinding becomes increasingly complex. 2048 is the addictive sliding-tile number puzzle: merge matching tiles to reach the target number and beyond, testing strategic spatial thinking and forward planning. Memory Card Match is the classic concentration game where you find all matching card pairs in the fewest flips, directly training episodic visual memory and spatial recall.\n\nUnlike app-store alternatives, these games have no interstitial ads, no pay-to-continue mechanics, and no background tracking. They load in under a second, respond to keyboard and touch input, and save high scores locally so you can track your improvement. Whether you are warming up before a ranked session or taking a focused cognitive break, these tools offer clean, friction-free gameplay.`,
  },
  {
    id: 'fun',
    slug: 'fun-tests',
    label: 'Fun Tests',
    emoji: '🎉',
    h1: 'Fun Online Tests — Speed, Skill, and Challenge',
    metaDescription: 'Fun online tests: math speed, reading speed, time perception, scroll speed, and mouse accuracy. Discover surprising things about your everyday abilities.',
    intro: `Not every benchmark needs to be serious. These fun tests measure unusual everyday abilities — from the accuracy of your internal clock to your reading speed to your arithmetic fluency — delivering surprising data points about how your brain and body handle ordinary cognitive tasks.\n\nThe Math Speed Test measures arithmetic fluency: how many correct calculations per minute your mental math can produce across addition, subtraction, multiplication, and division. Arithmetic fluency is directly linked to mathematical confidence and reduces the cognitive load required for higher-level problem-solving. The Reading Speed Test times how quickly you read a standardized passage, then checks comprehension to verify you absorbed the content — because speed without understanding is not an advantage. The Time Perception Test reveals how accurately your internal clock runs without counting: whether you consistently over- or under-estimate elapsed time, and by how much. The Scroll Speed Test measures how quickly you navigate through content using your preferred input device.\n\nThese tests are more practically useful than they initially appear: reading speed affects study and research efficiency; arithmetic fluency reduces cognitive friction in financial and analytical tasks; time perception varies measurably with stress, caffeine, and mood; scroll speed directly affects browsing and document-navigation productivity.\n\nEach test takes under two minutes and delivers an instant result with benchmark context so you know where you stand.`,
  },
]

export const CATEGORY_HUB_MAP: Record<string, CategoryHub> = Object.fromEntries(
  CATEGORY_HUBS.map((h) => [h.id, h])
)

// Hubs that are indexed and linked in nav/sitemap. The mini-games (games) hub is
// kept live for users but noindexed, so it is excluded here (Part A: only coreball
// stays indexable and it now lives under Fun Tests).
export const INDEXED_CATEGORY_HUBS: CategoryHub[] = CATEGORY_HUBS.filter((h) => h.id !== 'games')

// Spanish tool pages with full-length translated content. All other /es/ tool
// pages carry only a short summary and are noindexed until they reach parity.
export const ES_INDEXED_TOOLS = new Set([
  'cps-test',
  'reaction-time',
  'typing-speed',
  'aim-trainer',
  'number-memory',
])

// Brazilian Portuguese (pt-BR) launch — Phase 1. Five fully native pt-BR tool
// pages live under /pt/ with pretty Portuguese slugs. The slug map below is the
// single source of truth: pretty slug <-> internal tool id. Only these tools
// have a /pt page, so only these are in the hreflang cluster and sitemap.
export const PT_INDEXED_TOOLS = new Set([
  'cps-test',
  'reaction-time',
  'aim-trainer',
  'typing-speed',
  'spacebar-test',
])

// Pretty pt-BR slug -> internal tool id.
export const PT_SLUG_TO_ID: Record<string, string> = {
  'teste-de-cps': 'cps-test',
  'teste-de-tempo-de-reacao': 'reaction-time',
  'treino-de-mira': 'aim-trainer',
  'teste-de-digitacao': 'typing-speed',
  'teste-de-barra-de-espaco': 'spacebar-test',
}

// Internal tool id -> pretty pt-BR slug (reverse of PT_SLUG_TO_ID).
export const PT_ID_TO_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(PT_SLUG_TO_ID).map(([slug, id]) => [id, slug])
)

// Off-niche game tools kept live for users but noindexed (Phase 2). They are
// excluded from the sitemap and emit robots "noindex, follow" on their page.
export const NOINDEX_TOOLS = new Set([
  '2048-game',
  'snake-game',
  'memory-match',
])

export const SITE_CONFIG: SiteConfig = {
  name: 'ToolsBracker',
  tagline: 'Test Your Skills, Beat Your Records',
  description: 'Free online tools to test click speed, reaction time, typing speed, memory, and more. 33+ browser-based tests with no signup required.',
  url: 'https://toolsbracker.com',
  ogImage: '/og-image.png',
  twitterHandle: '@toolsbracker',
}
