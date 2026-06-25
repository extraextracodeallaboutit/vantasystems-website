import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import DataCenterScene from '../components/scenes/DataCenterScene'
import ScrollReveal from '../components/animations/ScrollReveal'
import MaskedText from '../components/animations/MaskedText'
import SectionLabel from '../components/ui/SectionLabel'
import Card from '../components/ui/Card'

const capabilities = [
  {
    num: '01', title: 'Systems', href: '/systems',
    body: 'Software architecture, AI workflows, automation tooling, and digital infrastructure built for scale.',
  },
  {
    num: '02', title: 'Intelligence', href: '/intelligence',
    body: 'Ethical OSINT, signal analysis, decision support, and intelligence brief automation.',
  },
  {
    num: '03', title: 'Operations', href: '/operations',
    body: 'Command dashboards, situational awareness feeds, monitoring pipelines, and coordination systems.',
  },
]

export default function Home() {
  return (
    <div className="grain">
      {/* ── Hero ── */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <DataCenterScene />
        </div>

        {/* Gradient overlay: bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pb-20 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[9px] font-mono text-orange tracking-[0.2em]">VS-001</span>
              <span className="h-px w-8 bg-orange/40" />
              <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-muted">Adelaide, AU · Est. 2025</span>
            </div>

            <MaskedText
              as="h1"
              className="text-5xl md:text-7xl font-light leading-[1.0] tracking-[-0.025em] text-chalk mb-6"
              delay={0.1}
            >
              Vanta Systems
            </MaskedText>

            <MaskedText
              className="text-base md:text-lg font-light text-light leading-relaxed max-w-xl"
              delay={0.25}
            >
              Software, AI systems, robotics, and automation built for the edge.
            </MaskedText>

            <motion.div
              className="flex flex-wrap gap-3 mt-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <Link
                to="/systems"
                className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase
                  px-5 py-3 bg-orange text-black hover:bg-orange-400 transition-colors duration-200"
              >
                Explore Platform
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase
                  px-5 py-3 border border-border text-chalk hover:border-muted hover:bg-dim transition-all duration-200"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* HUD corners */}
        <div className="absolute top-[72px] left-6 text-[8px] font-mono text-muted/60 leading-5">
          <div>SYS — ACTIVE</div>
          <div>NODE / 48 ONLINE</div>
        </div>
        <div className="absolute top-[72px] right-6 text-right text-[8px] font-mono text-muted/60 leading-5">
          <div>VANTASYSTEMS.COM.AU</div>
          <div>PRE-OPERATIONAL</div>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-28">
        <ScrollReveal className="mb-16">
          <SectionLabel index="00" label="Capabilities" />
          <h2 className="text-3xl md:text-4xl font-light tracking-[-0.02em] text-chalk">
            One platform.<br />
            <span className="text-muted">Three disciplines.</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {capabilities.map((cap, i) => (
            <ScrollReveal key={cap.num} delay={i * 0.08}>
              <Link to={cap.href}>
                <Card className="h-full group cursor-pointer" glow>
                  <div className="text-[9px] font-mono text-orange mb-6 tracking-[0.16em]">{cap.num}</div>
                  <h3 className="text-xl font-light text-chalk mb-3 group-hover:text-orange transition-colors duration-200">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-8">{cap.body}</p>
                  <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.16em] uppercase text-orange/60 group-hover:text-orange transition-colors duration-200">
                    View
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                  </div>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="border-y border-border bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: '2025', label: 'Founded' },
              { val: 'Adelaide', label: 'Headquarters' },
              { val: '4+', label: 'Active Projects' },
              { val: '100%', label: 'Australian-Built' },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.06}>
                <div className="text-center md:text-left">
                  <div className="text-2xl md:text-3xl font-light text-orange mb-1 tracking-[-0.02em]">{s.val}</div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">{s.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-28 text-center">
        <ScrollReveal>
          <SectionLabel index="99" label="Get Started" />
          <h2 className="text-3xl md:text-5xl font-light tracking-[-0.03em] text-chalk mb-6">
            Build with us.
          </h2>
          <p className="text-base text-muted max-w-lg mx-auto mb-10 leading-relaxed">
            Whether you need a software system, automation pipeline, or AI workflow — we build it.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase
              px-8 py-4 border border-orange/50 text-orange hover:bg-orange hover:text-black transition-all duration-200"
          >
            Start a Project
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
          </Link>
        </ScrollReveal>
      </section>
    </div>
  )
}
