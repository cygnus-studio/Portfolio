import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

/**
 * Testimonials - Clean light slider.
 * Features quotes inside border frames, crisp typography, and neat controls.
 */

const testimonials = [
  {
    id: 1,
    quote: 'Cygnus Studio completely transformed our online presence. Our new website loads fast, looks incredible, and has doubled our lead inquiries in just two months.',
    name: 'Sarah Chen',

    avatar: 'SC',
  },
  {
    id: 2,
    quote: 'Working with Cygnus was effortless. They understood our brand instantly, and the poster designs they created for our product launch were absolutely stunning.',
    name: 'Marcus Williams',

    avatar: 'MW',
  },
  {
    id: 3,
    quote: 'We needed an e-commerce site that could handle hundreds of products and look premium at the same time. Cygnus delivered both, on time and under budget.',
    name: 'Priya Patel',

    avatar: 'PP',
  },
  {
    id: 4,
    quote: "The team at Cygnus doesn't just build websites — they build experiences. Our customers constantly compliment the design, and our bounce rate dropped by 40%.",
    name: 'James Thornton',

    avatar: 'JT',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [paused, next])

  return (
    <section className="py-24 md:py-32 bg-bg-base border-b border-border-subtle grid-bg relative">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo mb-3 block">
            CLIENT FEEDBACK
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-main mb-4 tracking-tight">
            Loved by <span className="text-gradient">Growing Brands</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          {/* Main Card Frame */}
          <div className="bg-bg-surface border border-border-subtle rounded-3xl p-8 sm:p-12 min-h-[300px] flex flex-col justify-center shadow-premium relative overflow-hidden">
            {/* Top Right Decorative Icon */}
            <div className="absolute top-8 right-8 text-indigo/10">
              <Quote size={56} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonials[current].id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-start"
              >
                {/* Big Quote text */}
                <p className="text-lg sm:text-xl md:text-2xl text-text-main leading-relaxed mb-8 max-w-3xl font-display font-medium text-left">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>

                {/* Divider */}
                <div className="w-12 h-px bg-border-subtle mb-6" />

                {/* Reviewer Meta Details */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo/5 border border-indigo/10 flex items-center justify-center font-display font-bold text-indigo text-sm shrink-0">
                    {testimonials[current].avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-display font-bold text-text-main text-base">
                      {testimonials[current].name}
                    </div>
                    <div className="text-xs text-text-muted">
                      {testimonials[current].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-between mt-8 px-2">
            {/* Slider Dots */}
            <div className="flex gap-2.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-indigo w-8' : 'bg-text-muted/20 hover:bg-text-muted/40 w-2.5'
                    }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Prev/Next buttons */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl border border-border-subtle bg-bg-surface flex items-center justify-center text-text-muted hover:text-indigo hover:border-indigo/40 hover:bg-indigo/5 transition-all shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl border border-border-subtle bg-bg-surface flex items-center justify-center text-text-muted hover:text-indigo hover:border-indigo/40 hover:bg-indigo/5 transition-all shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
