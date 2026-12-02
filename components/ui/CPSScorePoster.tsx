'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

interface Props {
  cps: string
  clicks: number
  duration: number
  ratingKey?: string
  ratingLabel: string
  lang?: 'en' | 'pt'
  onClose: () => void
}

// Keyed by a stable English style key so the colours work regardless of the
// display language of the badge label.
const RATING_STYLES: Record<string, { bg: string; text: string; glow: string }> = {
  'godlike':  { bg: 'rgba(168, 85, 247, 0.35)',  text: '#e879f9', glow: '#a855f7' },
  'amazing':  { bg: 'rgba(59, 130, 246, 0.35)',  text: '#60a5fa', glow: '#3b82f6' },
  'good':     { bg: 'rgba(16, 185, 129, 0.35)', text: '#34d399', glow: '#10b981' },
  'average':  { bg: 'rgba(234, 179, 8, 0.35)',   text: '#fbbf24', glow: '#d97706' },
  'practice': { bg: 'rgba(100, 116, 139, 0.3)', text: '#94a3b8', glow: '#64748b' },
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function drawPoster(
  canvas: HTMLCanvasElement,
  cps: string,
  clicks: number,
  duration: number,
  ratingKey: string,
  ratingLabel: string,
  clicksLine: string
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const W = 1080, H = 1080
  canvas.width = W
  canvas.height = H

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#07071a')
  bg.addColorStop(1, '#0d0820')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Grid lines
  ctx.strokeStyle = 'rgba(102, 126, 234, 0.07)'
  ctx.lineWidth = 1
  for (let x = 0; x <= W; x += 60) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
  }
  for (let y = 0; y <= H; y += 60) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
  }

  // Central glow behind score
  const cx = W / 2, gcy = 390
  const grd = ctx.createRadialGradient(cx, gcy, 0, cx, gcy, 440)
  grd.addColorStop(0, 'rgba(102, 126, 234, 0.2)')
  grd.addColorStop(0.55, 'rgba(118, 75, 162, 0.07)')
  grd.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = grd
  ctx.fillRect(0, 0, W, H)

  // Ripple rings
  for (let i = 0; i < 5; i++) {
    const r = 140 + i * 90
    ctx.beginPath()
    ctx.arc(cx, gcy, r, 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(102, 126, 234, ${Math.max(0, 0.07 - i * 0.012)})`
    ctx.lineWidth = 1.5
    ctx.stroke()
  }

  // Cursor icon (top-right decorative)
  ctx.save()
  ctx.shadowColor = '#a855f7'
  ctx.shadowBlur = 30
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)'
  const S = 3.8
  const ox = 900, oy = 110
  ctx.beginPath()
  ctx.moveTo(ox + 4 * S, oy + 2 * S)
  ctx.lineTo(ox + 4 * S, oy + 20 * S)
  ctx.lineTo(ox + 8 * S, oy + 15 * S)
  ctx.lineTo(ox + 11 * S, oy + 22 * S)
  ctx.lineTo(ox + 13.5 * S, oy + 21 * S)
  ctx.lineTo(ox + 10.5 * S, oy + 14 * S)
  ctx.lineTo(ox + 16 * S, oy + 14 * S)
  ctx.closePath()
  ctx.fill()
  ctx.restore()

  // Brand top
  ctx.font = '600 36px system-ui, Arial, sans-serif'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)'
  ctx.textAlign = 'center'
  ctx.fillText('TOOLSBRACKER', cx, 78)

  // Top divider
  ctx.strokeStyle = 'rgba(102, 126, 234, 0.25)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(cx - 220, 108)
  ctx.lineTo(cx + 220, 108)
  ctx.stroke()

  // Score number (huge, glowing)
  ctx.save()
  ctx.shadowColor = '#667eea'
  ctx.shadowBlur = 70
  ctx.font = 'bold 210px system-ui, Arial, sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.fillText(cps, cx, 390)
  ctx.restore()

  // CPS label
  ctx.save()
  ctx.shadowColor = '#667eea'
  ctx.shadowBlur = 20
  ctx.font = 'bold 60px system-ui, Arial, sans-serif'
  ctx.fillStyle = '#667eea'
  ctx.textAlign = 'center'
  ctx.fillText('CPS', cx, 472)
  ctx.restore()

  // Rating badge
  const rs = RATING_STYLES[ratingKey] ?? RATING_STYLES['average']
  const badgeText = ratingLabel.toUpperCase()
  ctx.font = 'bold 42px system-ui, Arial, sans-serif'
  const bw = ctx.measureText(badgeText).width + 80
  const bh = 68, bx = cx - bw / 2, by = 514

  ctx.save()
  ctx.shadowColor = rs.glow
  ctx.shadowBlur = 22
  ctx.fillStyle = rs.bg
  roundRectPath(ctx, bx, by, bw, bh, 34)
  ctx.fill()
  ctx.strokeStyle = rs.text
  ctx.lineWidth = 1.5
  ctx.globalAlpha = 0.55
  roundRectPath(ctx, bx, by, bw, bh, 34)
  ctx.stroke()
  ctx.globalAlpha = 1
  ctx.fillStyle = rs.text
  ctx.textAlign = 'center'
  ctx.fillText(badgeText, cx, by + 47)
  ctx.restore()

  // Clicks / duration line
  ctx.font = '500 52px system-ui, Arial, sans-serif'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.58)'
  ctx.textAlign = 'center'
  ctx.fillText(clicksLine, cx, 668)

  // Bottom divider
  ctx.strokeStyle = 'rgba(102, 126, 234, 0.18)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(cx - 320, 950)
  ctx.lineTo(cx + 320, 950)
  ctx.stroke()

  // Website footer
  ctx.font = '400 34px system-ui, Arial, sans-serif'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)'
  ctx.textAlign = 'center'
  ctx.fillText('toolsbracker.com', cx, 1012)
}

export default function CPSScorePoster({ cps, clicks, duration, ratingKey = 'average', ratingLabel, lang = 'en', onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [imageUrl, setImageUrl] = useState('')
  const [copied, setCopied] = useState(false)

  const isPt = lang === 'pt'
  const ui = isPt
    ? { download: 'Baixar', copy: 'Copiar imagem', copied: 'Copiado!', shareX: 'Compartilhar no X', close: 'Fechar', alt: 'Pôster da pontuação de CPS' }
    : { download: 'Download', copy: 'Copy Image', copied: 'Copied!', shareX: 'Share on X', close: 'Close', alt: 'CPS score poster' }
  const toolUrl = isPt ? 'toolsbracker.com/pt/teste-de-cps' : 'toolsbracker.com/cps-test'
  const shareMsg = isPt
    ? `Meu CPS no ToolsBracker: ${cps}. Consegue me superar? 🖱️ ${toolUrl}`
    : `I just scored ${cps} CPS on the Click Speed Test! Can you beat me? 🖱️ ${toolUrl}`
  const clicksLine = isPt ? `${clicks} cliques  ·  ${duration}s` : `${clicks} clicks  ·  ${duration}s`

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    drawPoster(canvas, cps, clicks, duration, ratingKey, ratingLabel, clicksLine)
    setImageUrl(canvas.toDataURL('image/png'))
  }, [cps, clicks, duration, ratingKey, ratingLabel, clicksLine])

  const download = useCallback(() => {
    const a = document.createElement('a')
    a.href = imageUrl
    a.download = `cps-${cps}.png`
    a.click()
  }, [imageUrl, cps])

  const copyImage = useCallback(async () => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.toBlob(async (blob) => {
      if (!blob) return
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        setCopied(true)
        setTimeout(() => setCopied(false), 2200)
      } catch {
        download()
      }
    })
  }, [download])

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMsg)}`
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    shareMsg.replace(toolUrl, `https://${toolUrl}`)
  )}`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 overflow-y-auto"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-[#0d0d1a] rounded-3xl shadow-2xl w-full max-w-sm flex flex-col gap-4 border border-[#667eea]/20 p-5 my-auto">
        {/* Hidden full-res canvas */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Poster preview */}
        <div className="w-full aspect-square rounded-2xl overflow-hidden border border-[#667eea]/20 bg-[#07071a]">
          {imageUrl && (
            <img src={imageUrl} alt={ui.alt} className="w-full h-full object-cover" />
          )}
        </div>

        {/* Download + Copy */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={download}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#667eea] text-white text-sm font-bold hover:bg-[#5a6fd8] transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            {ui.download}
          </button>
          <button
            onClick={copyImage}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1a1a30] border border-[#667eea]/30 text-white text-sm font-bold hover:bg-[#22223a] transition-colors"
          >
            {copied ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                {ui.copied}
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
                {ui.copy}
              </>
            )}
          </button>
        </div>

        {/* Social share */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-black text-white text-sm font-bold hover:bg-[#111] transition-colors border border-white/10"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            {ui.shareX}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25d366] text-white text-sm font-bold hover:bg-[#22c35e] transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>

        <button
          onClick={onClose}
          className="text-sm text-white/30 hover:text-white/50 transition-colors text-center mt-1"
        >
          {ui.close}
        </button>
      </div>
    </div>
  )
}
