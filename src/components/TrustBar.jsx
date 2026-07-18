import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Heart, Sparkles } from 'lucide-react'

/**
 * TrustBar — Re-framed for a launching agency.
 * Displays Cygnus Studio's "Quality Commitments" and Core Principles
 * instead of client stats/logos.
 */

const commitments = [
  { 
    icon: ShieldCheck, 
    value: 'Zero Bloat', 
    label: '100% CUSTOM HAND-CODED SOLUTIONS' 
  },
  { 
    icon: Zap, 
    value: 'Under 1.5s', 
    label: 'TARGET LCP LOAD SPEED PARAMETER' 
  },
  { 
    icon: Heart, 
    value: '1-on-1 Focus', 
    label: 'DIRECT FOUNDER COLLABORATION' 
  },
  { 
    icon: Sparkles, 
    value: 'Ready Print', 
    label: 'BESPOKE CMYK GRAPHIC OUTLINES' 
  },
]

export default function TrustBar() {
  return (
    <section className="relative bg-bg-surface border-b border-border-subtle overflow-hidden">
      {/* Grid line separator */}
      <div className="absolute inset-y-0 left-[20%] w-px bg-border-subtle/40 hidden lg:block" />
      <div className="absolute inset-y-0 right-[20%] w-px bg-border-subtle/40 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        
        {/* Quality Commitments Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
          {commitments.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center md:border-r last:border-0 border-border-subtle/60 flex flex-col items-center"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo/5 border border-indigo/10 flex items-center justify-center mb-3">
                  <Icon size={16} className="text-indigo" />
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-text-main tracking-tight mb-1">
                  {item.value}
                </div>
                <div className="text-[9px] text-text-muted tracking-widest font-bold max-w-[180px] mx-auto leading-relaxed">
                  {item.label}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Commitment statement instead of logo bar */}
        <div className="mt-12 pt-8 border-t border-border-subtle/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-[10px] text-text-muted uppercase tracking-widest font-bold border-l-2 border-indigo pl-2">
            STUDIO STANDARD
          </span>
          <p className="text-xs text-text-muted text-center md:text-right max-w-xl leading-relaxed">
            We do not use cookie-cutter visual page templates. Every build is hand-crafted 
            from scratch, ensuring optimal render times, high conversion metrics, and visual uniqueness.
          </p>
        </div>

      </div>
    </section>
  )
}
