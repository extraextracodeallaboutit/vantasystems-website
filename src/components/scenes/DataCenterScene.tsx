import { useCanvas } from '../../hooks/useCanvas'

// Hero scene: dark data centre with glowing server racks + orange data streams
export default function DataCenterScene({ className = '' }: { className?: string }) {
  const canvasRef = useCanvas((ctx, W, H, frame) => {
    ctx.clearRect(0, 0, W, H)

    // Background
    ctx.fillStyle = '#08080a'
    ctx.fillRect(0, 0, W, H)

    // Subtle grid
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'
    ctx.lineWidth = 0.5
    const gs = 56
    for (let x = 0; x < W; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
    for (let y = 0; y < H; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }

    // Server racks
    const rackW = Math.max(42, W * 0.04)
    const rackH = Math.max(120, H * 0.32)
    const rows = 2
    const cols = Math.max(3, Math.floor(W / 160))
    const startX = (W - cols * (rackW + 60)) / 2
    const rowY = [H * 0.28, H * 0.58]

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const rx = startX + col * (rackW + 60)
        const ry = rowY[row]

        // Glow behind rack
        const grad = ctx.createRadialGradient(rx + rackW / 2, ry + rackH / 2, 0, rx + rackW / 2, ry + rackH / 2, rackW * 2.5)
        grad.addColorStop(0, 'rgba(249,115,22,0.10)')
        grad.addColorStop(1, 'rgba(249,115,22,0)')
        ctx.fillStyle = grad
        ctx.fillRect(rx - rackW * 1.5, ry - rackH * 0.5, rackW * 4, rackH * 2)

        // Rack body
        ctx.fillStyle = '#0f0f14'
        ctx.fillRect(rx, ry, rackW, rackH)
        ctx.strokeStyle = 'rgba(249,115,22,0.25)'
        ctx.lineWidth = 0.8
        ctx.strokeRect(rx, ry, rackW, rackH)

        // LED strips
        const ledCount = Math.floor(rackH / 12)
        for (let l = 0; l < ledCount; l++) {
          const ly = ry + 8 + l * 12
          const blink = ((frame + row * 7 + col * 13 + l * 3) % 60) < 45
          const active = ((frame + row * 5 + col * 11 + l * 7) % 90) < 60
          if (blink) {
            ctx.fillStyle = active ? 'rgba(249,115,22,0.9)' : 'rgba(100,180,100,0.7)'
            ctx.fillRect(rx + 4, ly, 4, 3)
          }
        }

        // Rack top vent lines
        for (let v = 0; v < 5; v++) {
          ctx.strokeStyle = 'rgba(255,255,255,0.06)'
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(rx + 4, ry + 6 + v * 3)
          ctx.lineTo(rx + rackW - 4, ry + 6 + v * 3)
          ctx.stroke()
        }
      }
    }

    // Data stream particles between racks
    const streamCount = 8
    for (let s = 0; s < streamCount; s++) {
      const speed = 0.6 + (s % 3) * 0.4
      const t = ((frame * speed + s * 137) % (W + 60)) / (W + 60)
      const sx = -30 + t * (W + 60)
      const sy = H * (0.2 + (s / streamCount) * 0.65)
      const alpha = 0.3 + 0.5 * Math.sin(t * Math.PI)

      // Stream line segment
      ctx.strokeStyle = `rgba(249,115,22,${alpha * 0.3})`
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.moveTo(sx - 40, sy)
      ctx.lineTo(sx, sy)
      ctx.stroke()

      // Particle head
      ctx.fillStyle = `rgba(249,115,22,${alpha})`
      ctx.beginPath()
      ctx.arc(sx, sy, 1.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // Horizontal scan line sweep
    const scanY = (frame * 0.8) % H
    const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 2)
    scanGrad.addColorStop(0, 'rgba(249,115,22,0)')
    scanGrad.addColorStop(1, 'rgba(249,115,22,0.04)')
    ctx.fillStyle = scanGrad
    ctx.fillRect(0, scanY - 40, W, 42)

    // Vignette
    const vgGrad = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H)
    vgGrad.addColorStop(0, 'rgba(0,0,0,0)')
    vgGrad.addColorStop(1, 'rgba(0,0,0,0.65)')
    ctx.fillStyle = vgGrad
    ctx.fillRect(0, 0, W, H)
  })

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      style={{ display: 'block' }}
    />
  )
}
