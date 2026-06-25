import { Link } from 'react-router-dom'
import SystemArchScene from '../components/scenes/SystemArchScene'
import ScrollReveal from '../components/animations/ScrollReveal'
import MaskedText from '../components/animations/MaskedText'
import SectionLabel from '../components/ui/SectionLabel'
import Card from '../components/ui/Card'

const services = [
  { title: 'AI Workflows', body: 'Automated reasoning pipelines, LLM orchestration, multi-agent coordination, and intelligent decision trees.' },
  { title: 'Software Architecture', body: 'Full-stack systems, API design, microservice networks, and scalable data infrastructure.' },
  { title: 'Automation Tools', body: 'Task automation, workflow orchestration, RPA integration, and zero-touch operational pipelines.' },
  { title: 'Data Dashboards', body: 'Real-time monitoring interfaces, analytics platforms, and operational control panels.' },
  { title: 'Digital Infrastructure', body: 'Cloud-native deployment, edge compute systems, air-gapped environments, and secure networking.' },
  { title: 'Integration Layer', body: 'Third-party API fusion, sensor data ingestion, IoT connectivity, and cross-system bridging.' },
]

const specs = [
  { key: 'Stack', val: 'Python · TypeScript · Rust' },
  { key: 'Deploy', val: 'Cloud · Edge · Air-gapped' },
  { key: 'Models', val: 'Proprietary + Open-source' },
  { key: 'Latency', val: 'Sub-100ms target' },
]

export default function Systems() {
  return (
    <div className="grain pt-[68px]">
      {/* Hero split */}
      <section className="min-h-[90vh] grid md:grid-cols-2">
        {/* Left: text */}
        <div className="flex flex-col justify-center px-6 md:px-12 py-20 border-r border-border">
          <MaskedText delay={0.05}>
            <SectionLabel index="01" label="Systems" />
          </MaskedText>
          <MaskedText
            as="h1"
            className="text-4xl md:text-6xl font-light leading-[1.0] tracking-[-0.025em] text-chalk mt-4 mb-8"
            delay={0.12}
          >
            Infrastructure<br />
            <span className="text-muted">for the future.</span>
          </MaskedText>
          <MaskedText
            className="text-sm text-light leading-relaxed max-w-md mb-10"
            delay={0.22}
          >
            We design and develop the software systems, automation tools, AI workflows,
            and digital infrastructure that modern organisations need to operate at machine speed.
          </MaskedText>
          <div className="space-y-3 mb-10">
            {specs.map(s => (
              <div key={s.key} className="flex items-center gap-3 text-[10px]">
                <span className="font-mono text-grey tracking-[0.12em] min-w-[80px]">{s.key}</span>
                <span className="flex-1 h-px bg-border max-w-[32px]" />
                <span className="text-light tracking-[0.1em]">{s.val}</span>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="self-start inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase
              px-5 py-3 border border-orange/50 text-orange hover:bg-orange hover:text-black transition-all duration-200"
          >
            Build with Us
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
          </Link>
        </div>

        {/* Right: scene */}
        <div className="h-[50vh] md:h-auto bg-surface relative">
          <SystemArchScene className="absolute inset-0" />
        </div>
      </section>

      {/* Services grid */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-24">
        <ScrollReveal className="mb-14">
          <SectionLabel index="01.1" label="Capabilities" />
          <h2 className="text-3xl font-light tracking-[-0.02em] text-chalk">
            What we build
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.06}>
              <Card className="h-full" glow>
                <h3 className="text-base font-medium text-chalk mb-3">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.body}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-border bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-20">
          <ScrollReveal className="mb-12">
            <SectionLabel index="01.2" label="Process" />
          </ScrollReveal>
          <div className="grid md:grid-cols-4 gap-8">
            {['Discovery', 'Architecture', 'Build', 'Deploy'].map((step, i) => (
              <ScrollReveal key={step} delay={i * 0.08}>
                <div className="relative">
                  <div className="text-[9px] font-mono text-orange mb-3 tracking-[0.16em]">
                    0{i + 1}
                  </div>
                  <h3 className="text-sm font-medium text-chalk mb-2">{step}</h3>
                  <div className="h-px bg-border w-full mt-4" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
