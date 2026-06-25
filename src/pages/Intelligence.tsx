import { Link } from 'react-router-dom'
import IntelScene from '../components/scenes/IntelScene'
import ScrollReveal from '../components/animations/ScrollReveal'
import MaskedText from '../components/animations/MaskedText'
import SectionLabel from '../components/ui/SectionLabel'
import Card from '../components/ui/Card'

const methods = [
  { title: 'OSINT Collection', body: 'Open-source intelligence gathering from public data sources, social signals, and domain analysis.' },
  { title: 'Signal Analysis', body: 'Pattern recognition across structured and unstructured data streams to surface actionable insight.' },
  { title: 'Source Verification', body: 'Multi-layer authenticity scoring, cross-referencing, and confidence weighting for every intelligence brief.' },
  { title: 'Decision Support', body: 'AI-assisted summaries, risk assessments, and recommended actions delivered in structured formats.' },
]

const principles = [
  'Ethical sourcing — only public or authorised data',
  'Confidence-weighted outputs — no false certainty',
  'Operator-in-the-loop — humans review all critical findings',
  'Minimal data retention — information is processed and purged',
]

export default function Intelligence() {
  return (
    <div className="grain pt-[68px]">
      {/* Hero */}
      <section className="min-h-[90vh] grid md:grid-cols-2">
        {/* Right: scene first on desktop */}
        <div className="order-2 md:order-1 h-[50vh] md:h-auto bg-surface border-r border-border relative">
          <IntelScene className="absolute inset-0" />
        </div>

        {/* Left: text */}
        <div className="order-1 md:order-2 flex flex-col justify-center px-6 md:px-12 py-20">
          <MaskedText delay={0.05}>
            <SectionLabel index="02" label="Intelligence" />
          </MaskedText>
          <MaskedText
            as="h1"
            className="text-4xl md:text-6xl font-light leading-[1.0] tracking-[-0.025em] text-chalk mt-4 mb-8"
            delay={0.12}
          >
            Signal.<br />
            <span className="text-muted">Analysis.<br />Action.</span>
          </MaskedText>
          <MaskedText
            className="text-sm text-light leading-relaxed max-w-md mb-10"
            delay={0.22}
          >
            Ethical research and intelligence tooling for organisations that need to understand their
            environment. We build systems that collect, verify, and synthesise information — turning
            raw signal into structured decision support.
          </MaskedText>
          <Link
            to="/contact"
            className="self-start inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase
              px-5 py-3 border border-orange/50 text-orange hover:bg-orange hover:text-black transition-all duration-200"
          >
            Discuss Requirements
          </Link>
        </div>
      </section>

      {/* Methods */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-24">
        <ScrollReveal className="mb-14">
          <SectionLabel index="02.1" label="Methods" />
          <h2 className="text-3xl font-light tracking-[-0.02em] text-chalk">Intelligence workflow</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {methods.map((m, i) => (
            <ScrollReveal key={m.title} delay={i * 0.07}>
              <Card className="h-full" glow>
                <h3 className="text-base font-medium text-chalk mb-3">{m.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{m.body}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Ethics bar */}
      <section className="border-y border-border bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16">
          <ScrollReveal className="mb-10">
            <SectionLabel index="02.2" label="Ethics" />
            <h2 className="text-2xl font-light text-chalk">Our operating principles</h2>
          </ScrollReveal>
          <div className="space-y-4">
            {principles.map((p, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="flex items-start gap-4 py-4 border-b border-border/50">
                  <span className="text-[9px] font-mono text-orange mt-0.5 shrink-0">0{i + 1}</span>
                  <span className="text-sm text-light leading-relaxed">{p}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
