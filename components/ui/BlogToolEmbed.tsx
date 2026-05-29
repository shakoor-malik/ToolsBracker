'use client'

import dynamic from 'next/dynamic'
import type { ComponentType } from 'react'

type ToolProps = { onClose: () => void; onScore?: (score: number, durationMs?: number) => void }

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

const TOOL_MAP: Record<string, ComponentType<ToolProps>> = {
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

const noop = () => {}

export default function BlogToolEmbed({ toolLink }: { toolLink: string }) {
  const toolId = toolLink.startsWith('/') ? toolLink.slice(1) : toolLink
  const ToolComponent = TOOL_MAP[toolId]

  if (!ToolComponent) return null

  return (
    <div className="rounded-2xl overflow-hidden border border-[#e2e8f0] bg-white shadow-sm">
      <ToolComponent onClose={noop} />
    </div>
  )
}
