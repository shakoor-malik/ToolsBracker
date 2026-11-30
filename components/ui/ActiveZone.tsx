'use client'

import { AnimatePresence, motion } from 'framer-motion'
import type { Tool } from '@/lib/types'
import dynamic from 'next/dynamic'

// Lazy-load all tool components
const CPSTest = dynamic(() => import('@/components/tools/CPSTest'), { ssr: false })
const SpacebarTest = dynamic(() => import('@/components/tools/SpacebarTest'), { ssr: false })
const DoubleClickTest = dynamic(() => import('@/components/tools/DoubleClickTest'), { ssr: false })
const RightClickTest = dynamic(() => import('@/components/tools/RightClickTest'), { ssr: false })
const JitterClickTest = dynamic(() => import('@/components/tools/JitterClickTest'), { ssr: false })
const DragClickTest = dynamic(() => import('@/components/tools/DragClickTest'), { ssr: false })
const ReactionTimeTest = dynamic(() => import('@/components/tools/ReactionTimeTest'), { ssr: false })
const AimTrainer = dynamic(() => import('@/components/tools/AimTrainer'), { ssr: false })
const WhackAMole = dynamic(() => import('@/components/tools/WhackAMole'), { ssr: false })
const APMTest = dynamic(() => import('@/components/tools/APMTest'), { ssr: false })
const TypingSpeedTest = dynamic(() => import('@/components/tools/TypingSpeedTest'), { ssr: false })
const KeyboardTest = dynamic(() => import('@/components/tools/KeyboardTest'), { ssr: false })
const KeyReactionTest = dynamic(() => import('@/components/tools/KeyReactionTest'), { ssr: false })
const NumberMemoryTest = dynamic(() => import('@/components/tools/NumberMemoryTest'), { ssr: false })
const SequenceMemory = dynamic(() => import('@/components/tools/SequenceMemory'), { ssr: false })
const VerbalMemoryTest = dynamic(() => import('@/components/tools/VerbalMemoryTest'), { ssr: false })
const ChimpTest = dynamic(() => import('@/components/tools/ChimpTest'), { ssr: false })
const MentalAgeTest = dynamic(() => import('@/components/tools/MentalAgeTest'), { ssr: false })
const ColorBlindTest = dynamic(() => import('@/components/tools/ColorBlindTest'), { ssr: false })
const ColorHueTest = dynamic(() => import('@/components/tools/ColorHueTest'), { ssr: false })
const PeripheralVisionTest = dynamic(() => import('@/components/tools/PeripheralVisionTest'), { ssr: false })
const HearingTest = dynamic(() => import('@/components/tools/HearingTest'), { ssr: false })
const HeadphoneTest = dynamic(() => import('@/components/tools/HeadphoneTest'), { ssr: false })
const MicrophoneTest = dynamic(() => import('@/components/tools/MicrophoneTest'), { ssr: false })
const SnakeGame = dynamic(() => import('@/components/tools/SnakeGame'), { ssr: false })
const Game2048 = dynamic(() => import('@/components/tools/Game2048'), { ssr: false })
const CoreBall = dynamic(() => import('@/components/tools/CoreBall'), { ssr: false })
const MemoryMatch = dynamic(() => import('@/components/tools/MemoryMatch'), { ssr: false })
const MathSpeedTest = dynamic(() => import('@/components/tools/MathSpeedTest'), { ssr: false })
const ReadingSpeedTest = dynamic(() => import('@/components/tools/ReadingSpeedTest'), { ssr: false })
const TimePerceptionTest = dynamic(() => import('@/components/tools/TimePerceptionTest'), { ssr: false })
const ScrollSpeedTest = dynamic(() => import('@/components/tools/ScrollSpeedTest'), { ssr: false })
const MouseAccuracyTest = dynamic(() => import('@/components/tools/MouseAccuracyTest'), { ssr: false })
const ToolPlaceholder = dynamic(() => import('@/components/tools/ToolPlaceholder'), { ssr: false })

const TOOL_MAP: Record<string, React.ComponentType<{ onClose: () => void }>> = {
  'cps-test': CPSTest,
  'spacebar-test': SpacebarTest,
  'double-click-test': DoubleClickTest,
  'right-click-test': RightClickTest,
  'jitter-click-test': JitterClickTest,
  'drag-click-test': DragClickTest,
  'reaction-time': ReactionTimeTest,
  'aim-trainer': AimTrainer,
  'whack-a-mole': WhackAMole,
  'apm-test': APMTest,
  'typing-speed': TypingSpeedTest,
  'keyboard-test': KeyboardTest,
  'key-reaction': KeyReactionTest,
  'number-memory': NumberMemoryTest,
  'sequence-memory': SequenceMemory,
  'verbal-memory': VerbalMemoryTest,
  'chimp-test': ChimpTest,
  'mental-age-test': MentalAgeTest,
  'color-blind-test': ColorBlindTest,
  'color-hue-test': ColorHueTest,
  'peripheral-vision': PeripheralVisionTest,
  'hearing-test': HearingTest,
  'headphone-test': HeadphoneTest,
  'microphone-test': MicrophoneTest,
  'snake-game': SnakeGame,
  '2048-game': Game2048,
  'coreball': CoreBall,
  'memory-match': MemoryMatch,
  'math-speed-test': MathSpeedTest,
  'reading-speed': ReadingSpeedTest,
  'time-perception': TimePerceptionTest,
  'scroll-speed': ScrollSpeedTest,
  'mouse-accuracy': MouseAccuracyTest,
}

function getToolComponent(id: string): React.ComponentType<{ onClose: () => void }> {
  return TOOL_MAP[id] ?? ToolPlaceholder
}

interface ActiveZoneProps {
  activeTool: Tool | null
  onClose: () => void
}

export default function ActiveZone({ activeTool, onClose }: ActiveZoneProps) {
  return (
    <div id="active-zone" className="max-w-[1300px] mx-auto px-6 md:px-8 mb-14">
      <div
        className={
          activeTool
            ? 'active-zone-wrapper'
            : 'border-2 border-dashed border-[#cbd5e0] rounded-[20px]'
        }
      >
        <div className={activeTool ? 'active-zone-inner' : 'rounded-[18px] overflow-hidden bg-white'}>
          <AnimatePresence mode="wait">
            {activeTool ? (
              <motion.div
                key={activeTool.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="min-h-[480px] flex flex-col"
              >
                {/* Top bar */}
                <div className="flex items-center justify-between px-7 pt-5 pb-4 border-b border-[#e2e8f0]">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#4a5568]">
                      Test Zone
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase bg-[#f0f4ff] text-[#667eea] border border-[#667eea]/30 px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#667eea] animate-pulse" />
                      Live
                    </span>
                  </div>
                  <button
                    onClick={onClose}
                    className="flex items-center gap-2 text-sm font-medium text-[#4a5568] bg-[#f8f9ff] border border-[#e2e8f0] px-4 py-2 rounded-xl hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                    aria-label="Close tool"
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <line x1="1" y1="1" x2="9" y2="9" />
                      <line x1="9" y1="1" x2="1" y2="9" />
                    </svg>
                    Close
                  </button>
                </div>

                {/* Tool header */}
                <div className="flex items-center gap-4 px-7 py-5 border-b border-[#f0f4ff]">
                  <div className="w-14 h-14 rounded-xl bg-[#f0f4ff] border border-[#667eea]/20 flex items-center justify-center text-3xl flex-shrink-0">
                    {activeTool.emoji}
                  </div>
                  <div>
                    <h2 className="font-bold text-2xl text-[#1a1a2e]" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                      {activeTool.name}
                    </h2>
                    <p className="text-sm text-[#4a5568] mt-0.5">{activeTool.desc}</p>
                  </div>
                </div>

                {/* Tool content */}
                <div className="rd-tool flex-1 p-7">
                  {(() => {
                    const ToolComponent = getToolComponent(activeTool.id)
                    return <ToolComponent onClose={onClose} />
                  })()}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="welcome"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="min-h-[420px] flex flex-col items-center justify-center gap-4 text-center px-6 py-12"
              >
                <div className="text-6xl animate-float" aria-hidden="true">🎮</div>
                <div>
                  <h2 className="font-bold text-2xl text-[#1a1a2e] mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                    <span className="text-[#667eea]">↓</span> Pick a tool below to start
                  </h2>
                  <p className="text-sm text-[#4a5568] max-w-md mx-auto leading-relaxed">
                    Choose any of the 33 tests — it loads right here with no page reload. Beat your record, then screenshot it.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center mt-2">
                  {['⌨️ Keyboard-ready', '🖱️ Mouse-ready', '⚡ Instant load', '📊 Live results'].map((chip) => (
                    <span
                      key={chip}
                      className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#f8f9ff] border border-[#e2e8f0] text-[#4a5568]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
