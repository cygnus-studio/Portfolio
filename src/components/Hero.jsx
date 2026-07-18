import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import heroProductRender from './hero_product_render.png'

/**
 * Hero — Gorgeous Light Theme Hero Section.
 * Features a minimalist dot-grid pattern, structural layout lines,
 * and the 3D scene in a balanced split layout (degrades beautifully on mobile).
 */
export default function Hero() {

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-bg-base grid-bg pt-20 border-b border-border-subtle"
    >
      {/* Modern Structural Layout Lines (Visual guide grid) */}
      <div className="absolute inset-x-0 top-0 h-px bg-border-subtle pointer-events-none" />
      <div className="absolute left-[10%] inset-y-0 w-px bg-border-subtle/50 pointer-events-none hidden md:block" />
      <div className="absolute right-[10%] inset-y-0 w-px bg-border-subtle/50 pointer-events-none hidden md:block" />

      {/* Two-Column Grid Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-12 md:pt-24 lg:pt-28 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex"
            >
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo border border-indigo/20 rounded-full bg-indigo/5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo animate-pulse" />
                Web & Poster Design Agency
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-text-main mb-6 max-w-2xl"
            >
              We build digital assets that{' '}
              <span className="text-gradient">convert visitors to clients</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-text-muted max-w-xl mb-10 leading-relaxed font-body"
            >
              Cygnus Studio designs high-converting websites and bespoke posters
              for brands that value premium aesthetics and technical speed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a
                href="#contact"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo hover:bg-indigo-dark text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-indigo/20 hover:scale-[1.02]"
                id="hero-cta-primary"
              >
                Start Your Project
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-250" />
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-border-subtle bg-bg-surface hover:bg-bg-base text-text-main font-semibold rounded-full transition-all duration-300 shadow-sm"
                id="hero-cta-secondary"
              >
                Explore Services
              </a>
            </motion.div>
          </div>

          {/* Right Column: 3D Canvas / Fallback */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full h-[450px] sm:h-[520px] lg:h-[600px] flex items-center justify-center rounded-[32px] overflow-hidden border border-[#c6c6c6]/20"
            style={{
              background: 'radial-gradient(circle, #f0f0f0 0%, #e5e5e5 100%)'
            }}
          >
            <img 
              src={heroProductRender} 
              alt="Brutalist 3D Product Render" 
              className="w-full h-full object-contain"
            />
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] text-text-muted uppercase tracking-widest font-semibold font-display">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  )
}

