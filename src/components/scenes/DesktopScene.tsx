import { useCanvas } from '../../hooks/useCanvas'

// About page: founder desk — monitor with code, circuit traces, AI cards
const CODE_LINES = [
  'import { VantaSystem } from "@vanta/core"',
  'const agent = new VantaSystem({ mode: "autonomous" })',
  'await agent.initialize()',
  'const result = await agent.run({',
  '  target: env.TARGET,',
  '  confidence: 0.95,',
  '  model: "vanta-v2",',
  '})',
  'console.log("Status:", result.status)',
]

export default function DesktopScene({ className = '' }: { className?: string }) {
  const canvasRef = useCanvas((ctx, W, H, frame) => {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#08080c'
    ctx.fillRect(0, 0, W, H)

    // Subtle circuit grid
    ctx.strokeStyle = 'rgba(249,115,22,0.04)'
    ctx.lineWidth = 0.5
    for (let x = 0; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
    for (let y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }

    // Monitor frame
    const mw = Math.min(W * 0.55, 460), mh = mw * 0.62
    const mx = (W - mw) / 2, my = H * 0.06

    ctx.fillStyle = '#0d0d14'
    ctx.fillRect(mx, my, mw, mh)
    ctx.strokeStyle = 'rgba(249,115,22,0.35)'
    ctx.lineWidth = 1
    ctx.strokeRect(mx, my, mw, mh)

    // Monitor bezel
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'
    ctx.lineWidth = 0.5
    ctx.strokeRect(mx + 6, my + 6, mw - 12, mh - 12)

    // Screen glow
    const sg = ctx.createRadialGradient(mx + mw/2, my + mh/2, 0, mx + mw/2, my + mh/2, mw*0.6)
    sg.addColorStop(0, 'rgba(249,115,22,0.06)')
    sg.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = sg
    ctx.fillRect(mx, my, mw, mh)

    // Code lines (scroll effect)
    const lineH = 15, padX = 14, startY = my + 18
    const scroll = Math.floor(frame / 120) % CODE_LINES.length
    const visibleLines = Math.floor((mh - 24) / lineH)

    ctx.font = '400 8.5px "JetBrains Mono", monospace'
    ctx.textAlign = 'left'
    for (let i = 0; i < visibleLines; i++) {
      const lineIdx = (i + scroll) % CODE_LINES.length
      const y = startY + i * lineH
      // Line number
      ctx.fillStyle = 'rgba(249,115,22,0.25)'
      ctx.fillText(String(lineIdx + 1).padStart(2, ' '), mx + padX, y)
      // Code text
      const isHighlight = lineIdx === (frame % CODE_LINES.length)
      ctx.fillStyle = isHighlight ? 'rgba(249,115,22,0.85)' : 'rgba(240,239,237,0.5)'
      ctx.fillText(CODE_LINES[lineIdx], mx + padX + 22, y)
    }

    // Blinking cursor
    const cursorVisible = Math.floor(frame / 30) % 2 === 0
    if (cursorVisible) {
      const curY = startY + (visibleLines - 1) * lineH
      ctx.fillStyle = 'rgba(249,115,22,0.8)'
      ctx.fillRect(mx + padX + 22, curY - 10, 5, 10)
    }

    // Monitor stand
    const standX = mx + mw * 0.4, standY = my + mh
    ctx.fillStyle = '#0f0f14'
    ctx.fillRect(standX, standY, mw * 0.2, 12)
    ctx.fillRect(standX - mw * 0.06, standY + 12, mw * 0.32, 4)
    ctx.strokeStyle = 'rgba(249,115,22,0.15)'
    ctx.strokeRect(standX, standY, mw * 0.2, 12)

    // Right panel: AI model cards
    const cardX = mx + mw + 20, cardW = W - cardX - (W - mx - mw) * 0.1
    const cards = ['MODEL: vanta-v2', 'STATUS: ACTIVE', 'ACCURACY: 98.4%', 'TASKS: 1 247']
    const ch = (mh - 20) / cards.length
    for (let i = 0; i < cards.length; i++) {
      const cy = my + 10 + i * ch
      const active = i === Math.floor(frame / 60) % cards.length
      ctx.fillStyle = active ? 'rgba(249,115,22,0.06)' : '#0d0d14'
      ctx.fillRect(cardX, cy, cardW, ch - 4)
      ctx.strokeStyle = active ? 'rgba(249,115,22,0.35)' : 'rgba(255,255,255,0.06)'
      ctx.lineWidth = 0.8
      ctx.strokeRect(cardX, cy, cardW, ch - 4)
      ctx.font = '500 7.5px "JetBrains Mono", monospace'
      ctx.fillStyle = active ? 'rgba(249,115,22,0.9)' : 'rgba(240,239,237,0.4)'
      ctx.textAlign = 'left'
      ctx.fillText(cards[i], cardX + 8, cy + ch / 2)
    }

    // Circuit traces bottom
    ctx.strokeStyle = 'rgba(249,115,22,0.12)'
    ctx.lineWidth = 1
    const traceY = H * 0.88
    for (let i = 0; i < 8; i++) {
      const tx = W * 0.1 + i * (W * 0.1)
      const active = ((frame + i * 9) % 60) < 20
      ctx.strokeStyle = active ? 'rgba(249,115,22,0.35)' : 'rgba(249,115,22,0.08)'
      ctx.beginPath()
      ctx.moveTo(tx, traceY)
      ctx.lineTo(tx + W * 0.04, traceY)
      ctx.lineTo(tx + W * 0.04, traceY + 12)
      ctx.lineTo(tx + W * 0.08, traceY + 12)
      ctx.stroke()
      if (active) {
        ctx.fillStyle = 'rgba(249,115,22,0.8)'
        ctx.beginPath(); ctx.arc(tx + W * 0.08, traceY + 12, 2, 0, Math.PI*2); ctx.fill()
      }
    }

    // Vignette
    const vg = ctx.createRadialGradient(W/2, H/2, H*0.2, W/2, H/2, H*0.9)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.7)')
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H)
  })

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} style={{ display: 'block' }} />
}
