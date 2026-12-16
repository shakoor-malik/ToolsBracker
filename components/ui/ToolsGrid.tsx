import CategoryFilter from './CategoryFilter'
import ToolCard from './ToolCard'
import { TOOLS, NOINDEX_TOOLS } from '@/lib/constants'

// Noindexed tools stay live for direct visitors but must not be promoted on the
// homepage grid. Everything below derives from this listed set, so the card
// count can never drift from the cards actually shown.
const LISTED_TOOLS = TOOLS.filter(t => !NOINDEX_TOOLS.has(t.id))

const CATEGORY_DISPLAY: Record<string, string> = {
  click: 'Click Speed Tests',
  reaction: 'Reaction & Aim Tests',
  keyboard: 'Typing & Keyboard Tests',
  memory: 'Memory & Brain Tests',
  vision: 'Vision Tests',
  audio: 'Audio Tests',
  games: 'Mini Games',
  fun: 'Fun Tests',
}

const CATEGORY_ORDER = ['click', 'reaction', 'keyboard', 'memory', 'vision', 'audio', 'games', 'fun']

const TOOL_INDEX: Record<string, number> = {}
LISTED_TOOLS.forEach((t, i) => { TOOL_INDEX[t.id] = i })

const CATEGORY_COUNTS: Record<string, number> = {}
CATEGORY_ORDER.forEach(cat => {
  CATEGORY_COUNTS[cat] = LISTED_TOOLS.filter(t => t.category === cat).length
})

export default function ToolsGrid() {
  const groups = CATEGORY_ORDER
    .map(cat => ({
      category: cat,
      label: CATEGORY_DISPLAY[cat],
      tools: LISTED_TOOLS.filter(t => t.category === cat),
    }))
    .filter(g => g.tools.length > 0)

  return (
    <section id="tools" className="max-w-[1300px] mx-auto px-6 md:px-8 pb-20">
      <div className="flex items-baseline justify-between flex-wrap gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#4338ca] mb-1.5">
            <span className="w-4 h-[1.5px] bg-[#667eea] rounded" />
            Gaming tools
          </div>
          <h2 className="font-bold text-[28px] text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            All Tests
          </h2>
        </div>
        <div className="text-sm font-medium text-[#4a5568] bg-[#f8f9ff] border border-[#e2e8f0] px-4 py-1.5 rounded-full">
          <span id="tool-count" className="text-[#4338ca] font-bold">{LISTED_TOOLS.length}</span> tests available
        </div>
      </div>

      <CategoryFilter counts={CATEGORY_COUNTS} total={LISTED_TOOLS.length} />

      <div id="tools-grid" className="space-y-10">
        {groups.map(group => (
          <section key={group.category} data-category={group.category} aria-label={group.label}>
            <h2
              className="font-bold text-xl text-[#1a1a2e] mb-4"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {group.label}
            </h2>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {group.tools.map(tool => (
                <ToolCard key={tool.id} tool={tool} index={TOOL_INDEX[tool.id]} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
