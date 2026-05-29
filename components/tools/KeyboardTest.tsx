'use client'

import { useState, useEffect } from 'react'
import type { ToolProps } from '@/lib/types'

// [code, displayLabel, widthClass]
type KeyDef = [string, string, string]
const ROWS: KeyDef[][] = [
  [
    ['Backquote','`','w-9'],['Digit1','1','w-9'],['Digit2','2','w-9'],['Digit3','3','w-9'],
    ['Digit4','4','w-9'],['Digit5','5','w-9'],['Digit6','6','w-9'],['Digit7','7','w-9'],
    ['Digit8','8','w-9'],['Digit9','9','w-9'],['Digit0','0','w-9'],['Minus','-','w-9'],
    ['Equal','=','w-9'],['Backspace','⌫','w-16'],
  ],
  [
    ['Tab','Tab','w-14'],['KeyQ','Q','w-9'],['KeyW','W','w-9'],['KeyE','E','w-9'],
    ['KeyR','R','w-9'],['KeyT','T','w-9'],['KeyY','Y','w-9'],['KeyU','U','w-9'],
    ['KeyI','I','w-9'],['KeyO','O','w-9'],['KeyP','P','w-9'],['BracketLeft','[','w-9'],
    ['BracketRight',']','w-9'],['Backslash','\\','w-11'],
  ],
  [
    ['CapsLock','Caps','w-16'],['KeyA','A','w-9'],['KeyS','S','w-9'],['KeyD','D','w-9'],
    ['KeyF','F','w-9'],['KeyG','G','w-9'],['KeyH','H','w-9'],['KeyJ','J','w-9'],
    ['KeyK','K','w-9'],['KeyL','L','w-9'],['Semicolon',';','w-9'],['Quote',"'",'w-9'],
    ['Enter','Enter','w-16'],
  ],
  [
    ['ShiftLeft','Shift','w-20'],['KeyZ','Z','w-9'],['KeyX','X','w-9'],['KeyC','C','w-9'],
    ['KeyV','V','w-9'],['KeyB','B','w-9'],['KeyN','N','w-9'],['KeyM','M','w-9'],
    ['Comma',',','w-9'],['Period','.','w-9'],['Slash','/','w-9'],['ShiftRight','Shift','w-20'],
  ],
  [
    ['Space','Space','w-64'],
  ],
]

const TOTAL_KEYS = ROWS.flat().length

export default function KeyboardTest({ onClose: _onClose }: ToolProps) {
  const [pressed, setPressed] = useState<Set<string>>(new Set())
  const [lastKey, setLastKey] = useState<string | null>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault()
      setLastKey(e.code)
      setPressed((prev) => new Set([...prev, e.code]))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const reset = () => { setPressed(new Set()); setLastKey(null) }

  const uniquePressed = pressed.size

  return (
    <div className="flex flex-col gap-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Keys Pressed', value: uniquePressed },
          { label: 'Total Keys', value: TOTAL_KEYS },
          { label: 'Remaining', value: TOTAL_KEYS - uniquePressed },
        ].map((s) => (
          <div key={s.label} className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-[#1a1a2e] leading-none" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{s.value}</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568] mt-1.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full transition-all"
          style={{ width: `${(uniquePressed / TOTAL_KEYS) * 100}%` }} />
      </div>

      {lastKey && (
        <div className="text-center text-sm text-[#4a5568]">
          Last key: <span className="font-bold text-[#667eea]">{lastKey}</span>
        </div>
      )}

      {/* Keyboard layout */}
      <div className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-2xl p-4 overflow-x-auto">
        <div className="flex flex-col gap-1.5 min-w-max mx-auto" style={{ width: 'fit-content' }}>
          {ROWS.map((row, ri) => (
            <div key={ri} className="flex gap-1.5">
              {row.map(([code, label, wClass]) => {
                const isPressed = pressed.has(code)
                const isLast = code === lastKey
                return (
                  <div
                    key={code}
                    className={[
                      wClass, 'h-9 rounded-lg border flex items-center justify-center text-[11px] font-bold transition-all duration-150 select-none',
                      isLast
                        ? 'bg-[#667eea] text-white border-[#667eea] shadow-[0_2px_8px_rgba(102,126,234,0.5)] scale-95'
                        : isPressed
                          ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                          : 'bg-white text-[#4a5568] border-[#e2e8f0]',
                    ].join(' ')}
                  >
                    {label}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={reset}
          className="px-6 py-2.5 rounded-xl bg-[#667eea] text-white font-semibold hover:bg-[#5a6fd8] transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
