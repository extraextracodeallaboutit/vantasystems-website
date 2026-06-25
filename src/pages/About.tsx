import { Link } from 'react-router-dom'
import DesktopScene from '../components/scenes/DesktopScene'
import ScrollReveal from '../components/animations/ScrollReveal'
import MaskedText from '../components/animations/MaskedText'
import SectionLabel from '../components/ui/SectionLabel'

const values = [
  { title: 'Build first', body: 'Ideas mean nothing without execution. We bias toward action, ship early, and iterate fast.' },
  { title: 'Precision over noise', body: 'Every system we build has a clear purpose. No bloat, no theatre — just outcomes that matter.' },
  { title: 'Operator-centric', body: 'The people using the tools are always the priority. Complexity lives in the code, not the interface.' },
  { title: 'Long-term thinking', body: 'We build for durability. Systems designed to be maintained, extended, and trusted for years.' },
]

export default function About() {
  return (
    <div className="grain pt-[68px]">
      {/* Hero */}
      <section className="min-h-[90vh] grid md:grid-cols-2">
        {/* Scene */}
        <div className="order-2 md:order-1 h-[50vh] md:h-auto bg-surface border-r border-border relative">
          <DesktopScene className="absolute inset-0" />
        </div>
        {/* Text */}
        <div className="order-1 md:order-2 flex flex-col justify-center px-6 md:px-12 py-20">
          <MaskedText delay={0.05}>
            <SectionLabel index="04" label="About" />
          </MaskedText>
          <MaskedText
            as="h1"
            className="text-4xl md:text-6xl font-light leading-[1.0] tracking-[-0.025em] text-chalk mt-4 mb-8"
            delay={0.12}
          >
            Building<br />
            <span className="text-muted">Autonomous<br />Futures.</span>
          </MaskedText>
          <MaskedText
            className="text-sm text-light leading-relaxed max-w-md"
            delay={0.22}
          >
            Vanta Systems is a technology development company founded in Adelaide, Australia.
            We build software, AI systems, robotics, and automation tools for the organisations
            and environments where reliability is non-negotiable.
          </MaskedText>
        </div>
      </section>

      {/* Mission */}
      <section className="border-y border-border bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-20">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <SectionLabel index="04.1" label="Mission" />
              <h2 className="text-3xl font-light tracking-[-0.02em] text-chalk mb-6">
                Technology should solve<br />real problems.
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Not create the appearance of progress — but build systems that actually work.
                Every line of code we write is aimed at one outcome: measurable capability
                improvement for the people and organisations that trust us.
              </p>
            </ScrollReveal>

            <div className="space-y-5">
              {[
                { label: 'Headquarters', val: 'Adelaide, South Australia' },
                { label: 'Founded',       val: '2025' },
                { label: 'Focus',         val: 'Software · AI · Robotics · Automation' },
                { label: 'Model',         val: 'Project-based · Long-term partnerships' },
              ].map((row, i) => (
                <ScrollReveal key={row.label} delay={i * 0.06}>
                  <div className="flex items-start gap-4 py-3 border-b border-border/50">
                    <span className="text-[9px] font-mono text-grey min-w-[110px] tracking-[0.12em] mt-0.5 uppercase">{row.label}</span>
                    <span className="text-sm text-light">{row.val}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-24">
        <ScrollReveal className="mb-14">
          <SectionLabel index="04.2" label="Values" />
          <h2 className="text-3xl font-light tracking-[-0.02em] text-chalk">How we think</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.07}>
              <div className="bg-surface p-8 h-full">
                <div className="text-[9px] font-mono text-orange mb-4 tracking-[0.16em]">0{i + 1}</div>
                <h3 className="text-base font-medium text-chalk mb-3">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-surface">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
          <ScrollReveal>
            <p className="text-sm text-muted mb-2 uppercase tracking-[0.18em]">Est. 2025 · Adelaide</p>
            <h2 className="text-3xl md:text-4xl font-light tracking-[-0.02em] text-chalk mb-8">
              Everything we build is guided<br />
              by a simple question.
            </h2>
            <p className="text-2xl md:text-3xl font-light text-orange tracking-[-0.02em] mb-10">
              Will this create meaningful value?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase
                px-8 py-4 border border-orange/50 text-orange hover:bg-orange hover:text-black transition-all duration-200"
            >
              Get in touch
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
