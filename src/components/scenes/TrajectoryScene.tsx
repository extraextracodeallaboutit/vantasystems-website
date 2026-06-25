import { useCanvas } from '../../hooks/useCanvas'

// Robotics / payload trajectory: arc over digital grid + telemetry labels
export default function TrajectoryScene({ className = '' }: { className?: string }) {
  const canvasRef = useCanvas((ctx, W, H, frame) => {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#080810'
    ctx.fillRect(0, 0, W, H)

    // Grid
    ctx.strokeStyle = 'rgba(249,115,22,0.06)'
    ctx.lineWidth = 0.5
    const gs = Math.min(W, H) / 10
    for (let x = 0; x < W; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
    for (let y = 0; y < H; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }

    // Ground line
    const groundY = H * 0.82
    ctx.strokeStyle = 'rgba(249,115,22,0.3)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(W * 0.05, groundY); ctx.lineTo(W * 0.95, groundY); ctx.stroke()

    // Origin + target markers
    const ox = W * 0.12, oy = groundY
    const tx = W * 0.88, ty = groundY
    const apexX = (ox + tx) / 2, apexY = H * 0.12

    // Origin indicator
    ctx.strokeStyle = 'rgba(249,115,22,0.5)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(ox - 6, oy); ctx.lineTo(ox + 6, oy); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(ox, oy - 6); ctx.lineTo(ox, oy + 6); ctx.stroke()

    // Target crosshair
    const tr = 10
    ctx.strokeStyle = 'rgba(249,115,22,0.7)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.arc(tx, ty, tr, 0, Math.PI * 2); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(tx - tr - 6, ty); ctx.lineTo(tx - tr, ty); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(tx + tr, ty); ctx.lineTo(tx + tr + 6, ty); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(tx, ty - tr - 6); ctx.lineTo(tx, ty - tr); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(tx, ty + tr); ctx.lineTo(tx, ty + tr + 6); ctx.stroke()

    // Animate the arc drawing
    const drawProgress = Math.min(1, frame / 180)

    // Draw trajectory arc (quadratic bezier)
    if (drawProgress > 0) {
      const steps = Math.floor(drawProgress * 200)
      ctx.strokeStyle = 'rgba(249,115,22,0.8)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      for (let i = 0; i <= steps; i++) {
        const t = i / 200
        const bx = (1-t)*(1-t)*ox + 2*(1-t)*t*apexX + t*t*tx
        const by = (1-t)*(1-t)*oy + 2*(1-t)*t*apexY + t*t*ty
        if (i === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by)
      }
      ctx.stroke()

      // Moving projectile along arc
      const pt = (frame / 180) % 1
      const bx = (1-pt)*(1-pt)*ox + 2*(1-pt)*pt*apexX + pt*pt*tx
      const by = (1-pt)*(1-pt)*oy + 2*(1-pt)*pt*apexY + pt*pt*ty
      const glow = ctx.createRadialGradient(bx, by, 0, bx, by, 10)
      glow.addColorStop(0, 'rgba(249,115,22,0.9)')
      glow.addColorStop(1, 'rgba(249,115,22,0)')
      ctx.fillStyle = glow
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI*2); ctx.fill()
      ctx.fillStyle = '#f97316'
      ctx.beginPath(); ctx.arc(bx, by, 3, 0, Math.PI*2); ctx.fill()
    }

    // Telemetry labels (appear progressively)
    const labels = [
      { x: apexX + 10, y: apexY - 10, text: 'APEX',         sub: 'ALT: 4 200M' },
      { x: (ox + apexX)/2, y: (oy + apexY)/2 - 20, text: 'V: 342 m/s', sub: 'AZ: 218°' },
      { x: (tx + apexX)/2, y: (ty + apexY)/2 - 20, text: 'DESCENT',    sub: 'Δt: 6.2s' },
    ]

    ctx.font = '500 8px "JetBrains Mono", monospace'
    ctx.textAlign = 'left'
    for (const lbl of labels) {
      const alpha = Math.min(1, drawProgress * 2)
      ctx.fillStyle = `rgba(249,115,22,${alpha * 0.9})`
      ctx.fillText(lbl.text, lbl.x, lbl.y)
      ctx.font = '400 7px "JetBrains Mono", monospace'
      ctx.fillStyle = `rgba(240,239,237,${alpha * 0.45})`
      ctx.fillText(lbl.sub, lbl.x, lbl.y + 11)
      ctx.font = '500 8px "JetBrains Mono", monospace'
    }

    // Ground labels
    ctx.font = '400 7.5px "JetBrains Mono", monospace'
    ctx.fillStyle = 'rgba(249,115,22,0.4)'
    ctx.textAlign = 'center'
    ctx.fillText('ORIGIN', ox, groundY + 16)
    ctx.fillText('TARGET ZONE', tx, groundY + 16)
    ctx.fillText('FIG 4.1 — AUTONOMOUS TRAJECTORY PROFILE', W/2, H * 0.96)

    // Vignette
    const vg = ctx.createRadialGradient(W/2, H/2, H*0.25, W/2, H/2, H*0.85)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.65)')
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H)
  })

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} style={{ display: 'block' }} />
}
