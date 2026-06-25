import { useCanvas } from '../../hooks/useCanvas'

// Network architecture: nodes + animated data packets + labels
const NODES = [
  { id: 'core',     label: 'CORE AI',     x: 0.5,  y: 0.5,  r: 18 },
  { id: 'api',      label: 'API',         x: 0.25, y: 0.25, r: 11 },
  { id: 'db',       label: 'DATABASE',    x: 0.75, y: 0.25, r: 11 },
  { id: 'ml',       label: 'ML MODEL',    x: 0.8,  y: 0.62, r: 11 },
  { id: 'auth',     label: 'AUTH',        x: 0.2,  y: 0.68, r: 11 },
  { id: 'cdn',      label: 'CDN',         x: 0.5,  y: 0.18, r: 9  },
  { id: 'queue',    label: 'QUEUE',       x: 0.15, y: 0.45, r: 9  },
]

const EDGES = [
  ['core','api'], ['core','db'], ['core','ml'], ['core','auth'],
  ['api','cdn'], ['api','queue'], ['db','ml'],
]

interface Packet { edge: number; t: number; speed: number }

export default function SystemArchScene({ className = '' }: { className?: string }) {
  const packets: Packet[] = Array.from({ length: 14 }, (_, i) => ({
    edge: i % EDGES.length,
    t: i / 14,
    speed: 0.004 + (i % 3) * 0.002,
  }))

  const canvasRef = useCanvas((ctx, W, H, frame) => {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#0a0a0c'
    ctx.fillRect(0, 0, W, H)

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.025)'
    ctx.lineWidth = 0.5
    for (let x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
    for (let y = 0; y < H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }

    const pos = (n: typeof NODES[0]) => ({ x: n.x * W, y: n.y * H })

    // Draw edges
    for (const [a, b] of EDGES) {
      const na = NODES.find(n => n.id === a)!
      const nb = NODES.find(n => n.id === b)!
      const pa = pos(na), pb = pos(nb)
      ctx.strokeStyle = 'rgba(249,115,22,0.12)'
      ctx.lineWidth = 1
      ctx.setLineDash([4, 6])
      ctx.beginPath()
      ctx.moveTo(pa.x, pa.y)
      ctx.lineTo(pb.x, pb.y)
      ctx.stroke()
      ctx.setLineDash([])
    }

    // Animate packets
    for (const pkt of packets) {
      pkt.t = (pkt.t + pkt.speed) % 1
      const [a, b] = EDGES[pkt.edge]
      const na = NODES.find(n => n.id === a)!
      const nb = NODES.find(n => n.id === b)!
      const pa = pos(na), pb = pos(nb)
      const px = pa.x + (pb.x - pa.x) * pkt.t
      const py = pa.y + (pb.y - pa.y) * pkt.t
      ctx.fillStyle = 'rgba(249,115,22,0.9)'
      ctx.beginPath()
      ctx.arc(px, py, 2.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // Draw nodes
    for (const node of NODES) {
      const { x, y } = pos(node)
      const pulse = 1 + 0.08 * Math.sin(frame * 0.03 + node.x * 10)

      // Outer glow
      const glow = ctx.createRadialGradient(x, y, 0, x, y, node.r * 3 * pulse)
      glow.addColorStop(0, node.id === 'core' ? 'rgba(249,115,22,0.25)' : 'rgba(249,115,22,0.10)')
      glow.addColorStop(1, 'rgba(249,115,22,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(x, y, node.r * 3 * pulse, 0, Math.PI * 2)
      ctx.fill()

      // Node circle
      ctx.fillStyle = node.id === 'core' ? '#1a100a' : '#0f0f14'
      ctx.strokeStyle = node.id === 'core' ? 'rgba(249,115,22,0.8)' : 'rgba(249,115,22,0.35)'
      ctx.lineWidth = node.id === 'core' ? 1.5 : 1
      ctx.beginPath()
      ctx.arc(x, y, node.r * pulse, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()

      // Label
      ctx.font = `500 ${node.id === 'core' ? 9 : 8}px "JetBrains Mono", monospace`
      ctx.fillStyle = node.id === 'core' ? 'rgba(249,115,22,0.9)' : 'rgba(240,239,237,0.5)'
      ctx.textAlign = 'center'
      ctx.fillText(node.label, x, y + node.r + 14)
    }

    // Vignette
    const vg = ctx.createRadialGradient(W/2, H/2, H*0.25, W/2, H/2, H*0.8)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.6)')
    ctx.fillStyle = vg
    ctx.fillRect(0, 0, W, H)
  })

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} style={{ display: 'block' }} />
}
