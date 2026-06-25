import { useCanvas } from '../../hooks/useCanvas'

// Operations command centre: wall screens + world map + live feeds
export default function OpsScene({ className = '' }: { className?: string }) {
  const alerts = [
    'SYSTEM NOMINAL',
    'SIGNAL ACTIVE — CH3',
    'UPTIME: 99.97%',
    'LATENCY: 12ms',
    'NODES: 48/48',
    'ALERT: NONE',
  ]

  const canvasRef = useCanvas((ctx, W, H, frame) => {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#08090c'
    ctx.fillRect(0, 0, W, H)

    const screenX = W * 0.04, screenY = H * 0.08
    const screenW = W * 0.54, screenH = H * 0.66

    // ── Main world map screen ──
    ctx.fillStyle = '#0c0e14'
    ctx.fillRect(screenX, screenY, screenW, screenH)
    ctx.strokeStyle = 'rgba(249,115,22,0.3)'
    ctx.lineWidth = 1
    ctx.strokeRect(screenX, screenY, screenW, screenH)

    // Lat/lon grid on map
    ctx.strokeStyle = 'rgba(249,115,22,0.06)'
    ctx.lineWidth = 0.5
    for (let i = 1; i < 6; i++) {
      const lx = screenX + (screenW / 6) * i
      ctx.beginPath(); ctx.moveTo(lx, screenY); ctx.lineTo(lx, screenY + screenH); ctx.stroke()
    }
    for (let i = 1; i < 4; i++) {
      const ly = screenY + (screenH / 4) * i
      ctx.beginPath(); ctx.moveTo(screenX, ly); ctx.lineTo(screenX + screenW, ly); ctx.stroke()
    }

    // Blip dots on map
    const blips = [
      { x: 0.22, y: 0.38 }, { x: 0.45, y: 0.28 }, { x: 0.61, y: 0.55 },
      { x: 0.78, y: 0.42 }, { x: 0.35, y: 0.65 },
    ]
    for (let i = 0; i < blips.length; i++) {
      const bx = screenX + blips[i].x * screenW
      const by = screenY + blips[i].y * screenH
      const pulse = 3 + 2 * Math.abs(Math.sin(frame * 0.04 + i))
      ctx.strokeStyle = 'rgba(249,115,22,0.5)'
      ctx.lineWidth = 0.8
      ctx.beginPath(); ctx.arc(bx, by, pulse, 0, Math.PI*2); ctx.stroke()
      ctx.fillStyle = 'rgba(249,115,22,0.9)'
      ctx.beginPath(); ctx.arc(bx, by, 2, 0, Math.PI*2); ctx.fill()
    }

    // Map screen label
    ctx.font = '500 8px "JetBrains Mono", monospace'
    ctx.fillStyle = 'rgba(249,115,22,0.6)'
    ctx.textAlign = 'left'
    ctx.fillText('OPS-MAP — LIVE', screenX + 8, screenY + 14)

    // Scan cursor on map
    const scanX = screenX + ((frame * 1.2) % screenW)
    ctx.strokeStyle = 'rgba(249,115,22,0.07)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(scanX, screenY); ctx.lineTo(scanX, screenY + screenH); ctx.stroke()

    // ── Right panel: live feed cards ──
    const panelX = W * 0.62, panelY = H * 0.08
    const panelW = W * 0.34, panelH = H * 0.66
    ctx.fillStyle = '#0c0e14'
    ctx.fillRect(panelX, panelY, panelW, panelH)
    ctx.strokeStyle = 'rgba(249,115,22,0.2)'
    ctx.lineWidth = 0.8
    ctx.strokeRect(panelX, panelY, panelW, panelH)

    ctx.font = '500 8px "JetBrains Mono", monospace'
    ctx.fillStyle = 'rgba(249,115,22,0.6)'
    ctx.fillText('LIVE FEED', panelX + 8, panelY + 14)

    const cardH = (panelH - 24) / alerts.length
    for (let i = 0; i < alerts.length; i++) {
      const cy = panelY + 20 + i * cardH
      const isFresh = ((frame + i * 20) % 120) < 20
      ctx.strokeStyle = isFresh ? 'rgba(249,115,22,0.3)' : 'rgba(255,255,255,0.05)'
      ctx.lineWidth = 0.5
      ctx.strokeRect(panelX + 6, cy + 2, panelW - 12, cardH - 4)

      // Status indicator
      ctx.fillStyle = i % 5 === 4 ? 'rgba(100,200,100,0.9)' : isFresh ? 'rgba(249,115,22,0.9)' : 'rgba(249,115,22,0.4)'
      ctx.beginPath(); ctx.arc(panelX + 14, cy + cardH / 2, 2, 0, Math.PI * 2); ctx.fill()

      ctx.font = '400 7.5px "JetBrains Mono", monospace'
      ctx.fillStyle = isFresh ? 'rgba(240,239,237,0.9)' : 'rgba(240,239,237,0.45)'
      ctx.textAlign = 'left'
      ctx.fillText(alerts[i], panelX + 22, cy + cardH / 2 + 3)
    }

    // ── Bottom timeline ──
    const tlY = H * 0.80
    ctx.fillStyle = '#0c0e14'
    ctx.fillRect(W * 0.04, tlY, W * 0.92, H * 0.12)
    ctx.strokeStyle = 'rgba(249,115,22,0.18)'
    ctx.lineWidth = 0.8
    ctx.strokeRect(W * 0.04, tlY, W * 0.92, H * 0.12)

    // Timeline ticks
    const tlW = W * 0.92
    for (let t = 0; t <= 24; t++) {
      const tx = W * 0.04 + (t / 24) * tlW
      ctx.strokeStyle = 'rgba(249,115,22,0.15)'
      ctx.lineWidth = 0.5
      ctx.beginPath(); ctx.moveTo(tx, tlY + 4); ctx.lineTo(tx, tlY + (t % 6 === 0 ? 14 : 8)); ctx.stroke()
      if (t % 6 === 0) {
        ctx.font = '400 7px "JetBrains Mono", monospace'
        ctx.fillStyle = 'rgba(249,115,22,0.45)'
        ctx.textAlign = 'center'
        ctx.fillText(`${String(t).padStart(2,'0')}:00`, tx, tlY + H * 0.09)
      }
    }
    // Playhead
    const ph = W * 0.04 + ((frame * 0.5) % tlW)
    ctx.strokeStyle = 'rgba(249,115,22,0.7)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(ph, tlY); ctx.lineTo(ph, tlY + H * 0.12); ctx.stroke()

    // Vignette
    const vg = ctx.createRadialGradient(W/2, H/2, H*0.2, W/2, H/2, H)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.6)')
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H)
  })

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} style={{ display: 'block' }} />
}
