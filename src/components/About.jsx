import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Heart, Shield, Clock } from 'lucide-react'

/**
 * About — Agency story and structural metrics side-by-side.
 * Re-designed to be fully light-themed, using bento-style cards for the metrics block.
 * Metrics represent studio design and performance standards for new agency.
 */

const values = [
  { icon: Zap, label: 'Focused Builds', desc: 'Every layout is designed individually for your brand.' },
  { icon: Heart, label: 'Client-First', desc: 'Your vision structures our development.' },
  { icon: Shield, label: 'Clean Code', desc: 'Built strictly to satisfy modern performance specs.' },
  { icon: Clock, label: 'Direct Support', desc: 'Comprehensive post-launch technical assistance.' },
]

function MetricBlock({ value, label, subtext }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="bg-bg-surface border border-border-subtle rounded-2xl p-6 shadow-premium">
      <div className="font-display text-3xl sm:text-4xl font-bold text-gradient mb-1">
        {isInView ? value : '0'}
      </div>
      <div className="text-xs font-bold text-text-main uppercase tracking-widest mb-1">
        {label}
      </div>
      <div className="text-[10px] text-text-muted">
        {subtext}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-bg-surface border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Text Story Block (7 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo mb-3 block">
              STUDIO MISSION
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-main mb-6 tracking-tight">
              We design with intent, <span className="text-gradient">we build for speed</span>
            </h2>
            
            <div className="space-y-6 text-text-muted text-base leading-relaxed mb-10">
              <p>
                Cygnus Studio launched on a simple premise: companies deserve high-performance digital systems, 
                not cookie-cutter templates modified with a simple logo swap. We build structural, tailor-made digital 
                identities designed to convert interest into conversions.
              </p>
              <p>
                As a remote-first design studio, we value speed and visual hierarchy. We sweat details like DOM sizes, 
                typographic scaling, and micro-interactions, ensuring your website serves as a functional business asset.
              </p>
              <p>
                In addition to web applications, we design high-dpi graphic assets and print posters, providing brand unity 
                across physical and digital spaces.
              </p>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((val, i) => {
                const Icon = val.icon
                return (
                  <div
                    key={val.label}
                    className="flex items-start gap-4 p-4 rounded-xl border border-border-subtle/50 hover:bg-bg-base transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-indigo/5 border border-indigo/10 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-indigo" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-main mb-0.5">{val.label}</h4>
                      <p className="text-[11px] text-text-muted leading-tight">{val.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Metrics Bento Grid Block (5 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 w-full lg:sticky lg:top-28"
          >
            <MetricBlock
              value="100%"
              label="Bespoke Code"
              subtext="We hand-code every site element from scratch."
            />
            <MetricBlock
              value="0ms"
              label="Bloated Templates"
              subtext="Engineered strictly for fast load times."
            />
            <MetricBlock
              value="1-on-1"
              label="Founder Priority"
              subtext="Direct developer communication line."
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
