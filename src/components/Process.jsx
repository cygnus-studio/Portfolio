import { motion } from 'framer-motion'
import { MessageSquare, PenTool, Code2, Rocket } from 'lucide-react'

/**
 * Process - Re-designed Board View.
 * Displays sequential workflows as structural grid cards.
 * Ensures perfect horizontal and vertical alignment.
 */

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Consultation',
    desc: 'Discovery review session mapping target conversion markers and functional site boundaries.',
    badge: '1-2 Days'
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Visual Design',
    desc: 'High-fidelity wireframes and typographic systems designed to outline visual presence.',
    badge: '1 Week'
  },
  {
    number: '03',
    icon: Code2,
    title: 'Architecture Build',
    desc: 'Clean engineering utilizing optimized asset scripts, responsive media structures, and fast code.',
    badge: '2 Weeks'
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Verify',
    desc: 'Production deployment checks, search indexing setup, and handover support.',
    badge: 'Launch'
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-bg-base border-b border-border-subtle relative grid-bg">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo mb-3 block">
            WORKFLOW ROUTE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-main mb-4 tracking-tight">
            How We <span className="text-gradient">Deliver</span>
          </h2>
          <p className="text-text-muted text-lg">
            A precise, logical execution cycle that turns conceptual design into operational code.
          </p>
        </div>

        {/* Process Card Grid Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-bg-surface border border-border-subtle rounded-2xl p-6 relative flex flex-col justify-between shadow-premium hover:border-indigo/35 transition-all"
              >
                <div>
                  {/* Step Top Header */}
                  <div className="flex justify-between items-center mb-8">
                    <span className="font-display font-bold text-3xl text-indigo/20 tracking-tight">
                      {step.number}
                    </span>
                    <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest bg-slate border border-border-subtle px-2.5 py-1 rounded-full">
                      {step.badge}
                    </span>
                  </div>

                  {/* Icon Box */}
                  <div className="w-10 h-10 rounded-xl bg-indigo/5 border border-indigo/10 flex items-center justify-center mb-6">
                    <Icon size={18} className="text-indigo" />
                  </div>

                  <h3 className="font-display font-bold text-text-main text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed mb-6">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-subtle/50 mt-auto flex justify-between items-center">
                  <span className="text-[9px] font-mono tracking-widest text-indigo font-bold uppercase">
                    STAGE {step.number}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-indigo animate-pulse" />
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
