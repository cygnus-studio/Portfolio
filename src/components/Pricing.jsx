import { motion } from 'framer-motion'
import { Check, ArrowRight, Star } from 'lucide-react'

/**
 * Pricing - Re-designed light layout.
 * Cards are kept perfectly identical in structure and height via items-stretch.
 */

const tiers = [
  {
    name: 'Starter Package',
    price: '₹5,000',
    originalPrice: '₹12,000',
    offerBadge: 'Launch Offer: 58% Off',
    period: 'one-time project fee',
    desc: 'Professional digital page footprint designed for small local startups.',
    features: [
      'Up to 5 custom-built pages',
      'Mobile responsive system',
      'Essential SEO indexing parameters',
      'Secure contact funnel setup',
      '1 dedicated review iteration',
      '30-day post-launch technical support',
    ],
    cta: 'Acquire Starter',
    highlighted: false,
  },
  {
    name: 'Growth Suite',
    price: '₹10,000',
    originalPrice: '₹25,000',
    offerBadge: 'Best Value: 60% Off',
    period: 'one-time project fee',
    desc: 'Advanced operational setup including content nodes and graphic collateral.',
    features: [
      'Up to 12 responsive pages',
      'Custom animations and micro-interactions',
      'Advanced analytics trackers integrated',
      'Content management setup (CMS)',
      'E-commerce transaction gateways',
      '3 review feedback runs',
      '90-day post-launch technical support',
      '2 bespoke high-dpi poster files',
    ],
    cta: 'Acquire Growth',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    pricePrefix: 'From',
    price: '₹15,000',
    originalPrice: '₹30,000',
    offerBadge: 'Limited Time: 50% Off',
    period: 'starting project fee',
    desc: 'Unlimited features designed for enterprise-grade product launches.',
    features: [
      'Unlimited layout pages',
      'Bespoke digital design system variables',
      'Complex database web applications',
      'Dynamic external API connections',
      'Accessibility validation audits',
      'Unlimited review iterations',
      '180-day priority support pathway',
      '5 bespoke high-dpi poster files',
    ],
    cta: 'Acquire Enterprise',
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-bg-surface border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo mb-3 block">
            PRICING OPTIONS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-main mb-4 tracking-tight">
            Predictable <span className="text-gradient">Pricing Plans</span>
          </h2>
          <p className="text-text-muted text-lg">
            Choose a plan that fits your business objectives. All rates are scoped transparently.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-bg-surface rounded-2xl p-8 border flex flex-col justify-between shadow-premium transition-all ${
                tier.highlighted
                  ? 'border-indigo shadow-lg shadow-indigo/5 relative'
                  : 'border-border-subtle'
              }`}
              id={`pricing-${tier.name.toLowerCase().replace(' ', '-')}`}
            >
              {/* Highlight Badge */}
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-6">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-indigo text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-md shadow-indigo/20">
                    <Star size={10} fill="currentColor" />
                    RECOMMENDED CHOICE
                  </span>
                </div>
              )}

              <div>
                {/* Header Information */}
                <div className="border-b border-border-subtle/50 pb-6 mb-6">
                  <h3 className="font-display font-bold text-xl text-text-main mb-1">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-text-muted mb-6 leading-relaxed">
                    {tier.desc}
                  </p>
                  <div className="flex flex-col mb-4">
                    {tier.originalPrice && (
                      <span className="text-sm text-text-muted/40 line-through font-medium mb-1">
                        {tier.originalPrice}
                      </span>
                    )}
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      {tier.pricePrefix && (
                        <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider bg-text-muted/5 px-2 py-0.5 rounded border border-border-subtle/30 mr-0.5">
                          {tier.pricePrefix}
                        </span>
                      )}
                      <span className="font-display text-4xl font-bold text-text-main tracking-tight">
                        {tier.price}
                      </span>
                      <span className="text-xs text-text-muted self-end mb-1">
                        / {tier.period}
                      </span>
                    </div>
                  </div>
                  {tier.offerBadge && (
                    <div className="inline-block mt-1">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase ${
                        tier.highlighted 
                          ? 'bg-indigo/10 text-indigo border border-indigo/20' 
                          : 'bg-rose/10 text-rose border border-rose/20'
                      }`}>
                        {tier.offerBadge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full bg-indigo/5 border border-indigo/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={10} className="text-indigo" />
                      </div>
                      <span className="text-xs text-text-muted leading-tight">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-auto pt-6 border-t border-border-subtle/50">
                <a
                  href="#contact"
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-250 ${
                    tier.highlighted
                      ? 'bg-indigo hover:bg-indigo-dark text-white shadow-lg shadow-indigo/25'
                      : 'border border-border-subtle hover:border-indigo/40 text-text-main hover:bg-indigo/5'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
