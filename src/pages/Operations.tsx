import { Link } from 'react-router-dom'
import OpsScene from '../components/scenes/OpsScene'
import TrajectoryScene from '../components/scenes/TrajectoryScene'
import ScrollReveal from '../components/animations/ScrollReveal'
import MaskedText from '../components/animations/MaskedText'
import SectionLabel from '../components/ui/SectionLabel'
import Card from '../components/ui/Card'

const features = [
  { title: 'Live Dashboards', body: 'Real-time situational awareness displays with multi-source data fusion and alert management.' },
  { title: 'Command Workflows', body: 'Structured decision trees, escalation paths, and automated task routing for operator efficiency.' },
  { title: 'Monitoring Pipelines', body: 'Continuous health checks, anomaly detection, and threshold alerting across distributed systems.' },
  { title: 'Coordination Systems', body: 'Multi-team communication tooling, shared state management, and synchronised operations.' },
]

export default function Operations() {
  return (
    <div className="grain pt-[68px]">
      {/* Hero */}
      <section className="min-h-[90vh] grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 md:px-12 py-20 border-r border-border">
          <MaskedText delay={0.05}>
            <SectionLabel index="03" label="Operations" />
          </MaskedText>
          <MaskedText
            as="h1"
            className="text-4xl md:text-6xl font-light leading-[1.0] tracking-[-0.025em] text-chalk mt-4 mb-8"
            delay={0.12}
          >
            Command.<br />
            <span className="text-muted">Control.<br />Coordinate.</span>
          </MaskedText>
          <MaskedText
            className="text-sm text-light leading-relaxed max-w-md mb-10"
            delay={0.22}
          >
            Operational technology built for organisations managing complex, time-critical workflows.
            From live situational dashboards to autonomous coordination systems — we build the
            infrastructure that keeps operations running.
          </MaskedText>
          <Link
            to="/contact"
            className="self-start inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.18em] uppercase
              px-5 py-3 border border-orange/50 text-orange hover:bg-orange hover:text-black transition-all duration-200"
          >
            Start a Project
          </Link>
        </div>
        <div className="h-[50vh] md:h-auto bg-surface relative">
          <OpsScene className="absolute inset-0" />
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-24">
        <ScrollReveal className="mb-14">
          <SectionLabel index="03.1" label="Capabilities" />
          <h2 className="text-3xl font-light tracking-[-0.02em] text-chalk">Operations tooling</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.07}>
              <Card className="h-full" glow>
                <h3 className="text-base font-medium text-chalk mb-3">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.body}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Robotics / Trajectory section */}
      <section className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16">
          <ScrollReveal className="mb-10">
            <SectionLabel index="03.2" label="Autonomous Systems" />
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 border-t border-border">
          {/* Trajectory scene */}
          <div className="h-[420px] md:h-[520px] bg-surface border-r border-border relative">
            <TrajectoryScene className="absolute inset-0" />
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center px-6 md:px-12 py-16">
            <ScrollReveal>
              <h2 className="text-3xl font-light tracking-[-0.02em] text-chalk mb-6">
                Robotics &<br />
                <span className="text-muted">Simulation</span>
              </h2>
              <p className="text-sm text-light leading-relaxed mb-8">
                We develop autonomous systems, robotic platforms, and physics simulations for
                research and operational contexts. Every deployment is modelled and verified
                through telemetry-driven simulation before real-world execution.
              </p>
              <div className="space-y-3">
                {[
                  { k: 'Simulation', v: 'Physics-accurate trajectory modelling' },
                  { k: 'Telemetry',  v: 'Real-time sensor data pipelines' },
                  { k: 'Control',    v: 'Autonomous decision loops' },
                  { k: 'Safety',     v: 'Operator-verified execution gates' },
                ].map(row => (
                  <div key={row.k} className="flex items-center gap-3 text-[10px]">
                    <span className="font-mono text-grey tracking-[0.12em] min-w-[90px]">{row.k}</span>
                    <span className="h-px bg-border flex-1 max-w-[28px]" />
                    <span className="text-light">{row.v}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
