import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

/**
 * FAQ — Accordion-style layout.
 * Light theme: white borders, elegant text hierarchy, clean responsive spacing.
 */

const faqs = [
  {
    q: 'How long does it take to build a website?',
    a: "Most projects take 2–4 weeks from kickoff to launch. Simple landing pages can be done in under a week; larger web applications may take 6–8 weeks. We'll give you a clear timeline during our discovery call.",
  },
  {
    q: 'What do you need from me to get started?',
    a: "Just a rough idea of what you want — your business goals, target audience, any design preferences, and any existing brand assets (logo, colors, fonts). We handle the rest. If you're not sure about the details, that's fine — we'll figure it out together during the Consult phase.",
  },
  {
    q: 'Do you provide hosting and domain setup?',
    a: 'We can help you choose and set up hosting and domain names, but the ongoing hosting cost is yours. We recommend reliable, fast providers and handle all the deployment for you.',
  },
  {
    q: 'Can I update the website myself after launch?',
    a: "Absolutely. If you need to make regular content changes, we'll integrate a CMS (content management system) so you can update text, images, and blog posts without touching code. We also offer a maintenance plan if you'd rather have us handle updates.",
  },
  {
    q: "What's included in poster design?",
    a: 'Each poster design includes an initial concept based on your brief, two rounds of revisions, and final delivery in print-ready (CMYK, 300 DPI) and digital (RGB) formats. We can design for any standard size or custom dimensions.',
  },
  {
    q: 'What if I need changes after the project is done?',
    a: "We offer post-launch support packages (included with every tier). After the support window, we're happy to quote additional work at our standard hourly rate. Most small tweaks are quick and affordable.",
  },
  {
    q: 'Do you work with clients outside your local area?',
    a: "Yes — about 70% of our clients are remote. We use video calls, shared design tools, and clear async communication. Distance has never been a barrier to great work.",
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept bank transfers, credit/debit cards, and PayPal. Typical payment terms are 50% upfront to start the project and 50% on completion, before the final files are delivered.',
  },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-border-subtle last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={open}
        id={`faq-${index}`}
      >
        <span className="font-display text-base sm:text-lg font-bold text-text-main group-hover:text-indigo transition-colors duration-200">
          {faq.q}
        </span>
        <div className="shrink-0 w-8 h-8 rounded-lg border border-border-subtle bg-bg-surface flex items-center justify-center text-text-muted group-hover:text-indigo group-hover:border-indigo/40 transition-all">
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-xs sm:text-sm text-text-muted leading-relaxed max-w-3xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-bg-base relative border-b border-border-subtle">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo mb-3 block">
            COMMON INQUIRIES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-main mb-4 tracking-tight">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-text-muted text-lg">
            A listing of general operating terms and deliverables queries.
          </p>
        </div>

        {/* Accordion List */}
        <div className="bg-bg-surface border border-border-subtle rounded-3xl p-6 sm:p-8 shadow-premium">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
