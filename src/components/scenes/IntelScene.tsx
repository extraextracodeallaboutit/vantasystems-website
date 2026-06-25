import { useCanvas } from '../../hooks/useCanvas'

// OSINT / HUMINT scene: urban grid + silhouettes + floating data tags
const OPERATORS = [
  { x: 0.18, y: 0.45 },
  { x: 0.42, y: 0.62 },
  { x: 0.70, y: 0.38 },
  { x: 0.55, y: 0.72 },
]

const TAGS = [
  { label: 'SOURCE: VERIFIED', x: 0.24, y: 0.28, op: 0 },
  { label: 'CONFIDENCE: 87%',  x: 0.58, y: 0.22, op: 1 },
  { label: 'SIGNAL: ACTIVE',   x: 0.72, y: 0.55, op: 2 },
  { label: 'ANALYSIS: OPEN',   x: 0.38, y: 0.82, op: 3 },
]

function drawSilhouette(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  // Head
  ctx.beginPath()
  ctx.arc(0, -20, 5, 0, Math.PI * 2)
  ctx.fill()
  // Body
  ctx.beginPath()
  ctx.moveTo(-6, -14); ctx.lineTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(6, -14)
  ctx.closePath(); ctx.fill()
  // Legs
  ctx.beginPath()
  ctx.moveTo(-4, 0); ctx.lineTo(-6, 18); ctx.moveTo(4, 0); ctx.lineTo(6, 18)
  ctx.stroke()
  ctx.restore()
}

export default function IntelScene({ className = '' }: { className?: string }) {
  const canvasRef = useCanvas((ctx, W, H, frame) => {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#08090c'
    ctx.fillRect(0, 0, W, H)

    // Urban grid (street-map style)
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'
    ctx.lineWidth = 1
    const gw = W / 8, gh = H / 6
    for (let xi = 0; xi <= 8; xi++) {
      ctx.beginPath(); ctx.moveTo(xi * gw, 0); ctx.lineTo(xi * gw, H); ctx.stroke()
    }
    for (let yi = 0; yi <= 6; yi++) {
      ctx.beginPath(); ctx.moveTo(0, yi * gh); ctx.lineTo(W, yi * gh); ctx.stroke()
    }

    // City block fills
    ctx.fillStyle = 'rgba(255,255,255,0.015)'
    const blocks = [[1,1,2,1],[3,0,1,2],[5,1,2,1],[0,3,2,1],[4,2,1,2],[6,3,2,2]]
    for (const [bx, by, bw, bh] of blocks) {
      ctx.fillRect(bx*gw+3, by*gh+3, bw*gw-6, bh*gh-6)
    }

    // Pulsing scan circle
    const scanR = 60 + 20 * Math.sin(frame * 0.025)
    const scanAlpha = 0.08 + 0.04 * Math.sin(frame * 0.025)
    const scanGrad = ctx.createRadialGradient(W*0.5, H*0.5, scanR*0.6, W*0.5, H*0.5, scanR)
    scanGrad.addColorStop(0, 'rgba(249,115,22,0)')
    scanGrad.addColorStop(0.9, `rgba(249,115,22,${scanAlpha})`)
    scanGrad.addColorStop(1, 'rgba(249,115,22,0)')
    ctx.fillStyle = scanGrad
    ctx.beginPath(); ctx.arc(W*0.5, H*0.5, scanR, 0, Math.PI*2); ctx.fill()

    // Operator silhouettes
    for (let i = 0; i < OPERATORS.length; i++) {
      const op = OPERATORS[i]
      const ox = op.x * W, oy = op.y * H
      const alpha = 0.6 + 0.3 * Math.sin(frame * 0.02 + i)
      ctx.fillStyle = `rgba(249,115,22,${alpha})`
      ctx.strokeStyle = `rgba(249,115,22,${alpha * 0.6})`
      ctx.lineWidth = 1
      drawSilhouette(ctx, ox, oy, 0.9)

      // Connection dots between operators
      if (i < OPERATORS.length - 1) {
        const next = OPERATORS[(i + 1) % OPERATORS.length]
        const nx = next.x * W, ny = next.y * H
        ctx.strokeStyle = 'rgba(249,115,22,0.12)'
        ctx.lineWidth = 0.8
        ctx.setLineDash([3, 8])
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(nx, ny); ctx.stroke()
        ctx.setLineDash([])

        // Moving dot along connection
        const t = ((frame * 0.008 + i * 0.25) % 1)
        const dx = ox + (nx - ox) * t, dy = oy + (ny - oy) * t
        ctx.fillStyle = 'rgba(249,115,22,0.7)'
        ctx.beginPath(); ctx.arc(dx, dy, 2, 0, Math.PI*2); ctx.fill()
      }
    }

    // Floating data tags
    for (let i = 0; i < TAGS.length; i++) {
      const tag = TAGS[i]
      const tx = tag.x * W
      const ty = tag.y * H + 4 * Math.sin(frame * 0.015 + i * 1.4)
      const alpha = 0.7 + 0.3 * Math.sin(frame * 0.018 + i * 0.9)

      ctx.font = '500 8px "JetBrains Mono", monospace'
      ctx.textAlign = 'left'
      const tw = ctx.measureText(tag.label).width
      ctx.fillStyle = `rgba(8,8,10,0.8)`
      ctx.fillRect(tx - 4, ty - 11, tw + 12, 16)
      ctx.strokeStyle = `rgba(249,115,22,${alpha * 0.4})`
      ctx.lineWidth = 0.5
      ctx.strokeRect(tx - 4, ty - 11, tw + 12, 16)
      ctx.fillStyle = `rgba(249,115,22,${alpha})`
      ctx.fillText(tag.label, tx + 2, ty)
    }

    // Vignette
    const vg = ctx.createRadialGradient(W/2, H/2, H*0.2, W/2, H/2, H*0.85)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.7)')
    ctx.fillStyle = vg
    ctx.fillRect(0, 0, W, H)
  })

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} style={{ display: 'block' }} />
}
