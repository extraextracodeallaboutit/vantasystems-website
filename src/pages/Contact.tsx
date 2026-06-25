import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/animations/ScrollReveal'
import MaskedText from '../components/animations/MaskedText'
import SectionLabel from '../components/ui/SectionLabel'
import { useCanvas } from '../hooks/useCanvas'

// Animated contact background: glowing grid + crosshair
function ContactBg() {
  const ref = useCanvas((ctx, W, H, frame) => {
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#08080a'
    ctx.fillRect(0, 0, W, H)
    ctx.strokeStyle = 'rgba(249,115,22,0.05)'
    ctx.lineWidth = 0.5
    const gs = 44
    for (let x = 0; x < W; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
    for (let y = 0; y < H; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }
    // Pulsing crosshair at center
    const cx = W / 2, cy = H / 2
    const pulse = 30 + 15 * Math.sin(frame * 0.025)
    ctx.strokeStyle = `rgba(249,115,22,${0.15 + 0.08 * Math.sin(frame * 0.025)})`
    ctx.lineWidth = 0.8
    ctx.beginPath(); ctx.arc(cx, cy, pulse, 0, Math.PI * 2); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(cx - pulse - 12, cy); ctx.lineTo(cx - pulse, cy); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(cx + pulse, cy); ctx.lineTo(cx + pulse + 12, cy); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(cx, cy - pulse - 12); ctx.lineTo(cx, cy - pulse); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(cx, cy + pulse); ctx.lineTo(cx, cy + pulse + 12); ctx.stroke()
    ctx.fillStyle = 'rgba(249,115,22,0.5)'
    ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, Math.PI * 2); ctx.fill()
    // Vignette
    const vg = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, H)
    vg.addColorStop(0, 'rgba(0,0,0,0)')
    vg.addColorStop(1, 'rgba(0,0,0,0.85)')
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H)
  })
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" style={{ display: 'block' }} />
}

const inputCls = `w-full bg-surface border border-border px-4 py-3 text-sm text-chalk placeholder-grey
  focus:outline-none focus:border-orange/50 focus:bg-card transition-all duration-200
  font-mono text-[13px] tracking-[0.04em]`

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // Simulate send (wire to backend when ready)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="grain pt-[68px] min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <ContactBg />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 py-24">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <MaskedText delay={0.05}>
            <SectionLabel index="05" label="Contact" />
          </MaskedText>
          <MaskedText
            as="h1"
            className="text-4xl md:text-6xl font-light leading-[1.0] tracking-[-0.025em] text-chalk mt-4 mb-6"
            delay={0.12}
          >
            Start a<br />
            <span className="text-muted">conversation.</span>
          </MaskedText>
          <MaskedText
            className="text-sm text-muted leading-relaxed"
            delay={0.22}
          >
            Tell us what you're building. We'll find the fastest path from concept to capability.
          </MaskedText>
        </div>

        <div className="grid md:grid-cols-[1fr_340px] gap-12 items-start">
          {/* Form */}
          <ScrollReveal>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-orange/30 bg-orange/5 p-10 text-center"
              >
                <div className="text-orange text-2xl font-light mb-3">Transmission received.</div>
                <p className="text-sm text-muted">We'll respond within 24 hours. Check your inbox.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="label block mb-1.5">Name</label>
                    <input type="text" name="name" placeholder="Your name" required className={inputCls} />
                  </div>
                  <div>
                    <label className="label block mb-1.5">Email</label>
                    <input type="email" name="email" placeholder="your@email.com" required className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="label block mb-1.5">Organisation</label>
                  <input type="text" name="org" placeholder="Company or project name" className={inputCls} />
                </div>
                <div>
                  <label className="label block mb-1.5">Subject</label>
                  <select name="subject" className={inputCls} defaultValue="">
                    <option value="" disabled>Select a topic</option>
                    <option>Systems & Software</option>
                    <option>Intelligence Tooling</option>
                    <option>Operations Platform</option>
                    <option>Robotics & Simulation</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="label block mb-1.5">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Describe your project or question..."
                    className={`${inputCls} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2.5
                    text-[10px] font-medium tracking-[0.18em] uppercase px-8 py-4
                    bg-orange text-black hover:bg-orange-400 disabled:opacity-50 transition-all duration-200"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                  {!loading && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                  )}
                </button>
              </form>
            )}
          </ScrollReveal>

          {/* Sidebar info */}
          <ScrollReveal delay={0.15}>
            <div className="space-y-6">
              {[
                { label: 'Email',    val: 'engineering@vantasystems.com.au' },
                { label: 'Location', val: 'Adelaide, South Australia' },
                { label: 'Founded',  val: '2025' },
              ].map(item => (
                <div key={item.label} className="border-b border-border pb-5">
                  <div className="label mb-1.5">{item.label}</div>
                  <div className="text-sm text-light">{item.val}</div>
                </div>
              ))}

              <div className="pt-2">
                <div className="label mb-3">Response time</div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" />
                  <span className="text-sm text-light">Within 24 hours</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
