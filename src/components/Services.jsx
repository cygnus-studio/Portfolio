import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Globe, Palette, Code, Layout, Layers, Printer, PenTool, Image, ArrowUpRight } from 'lucide-react'

/**
 * Services - Re-designed with a gorgeous structured grid layout.
 * Cards use clean borders, subtle colored accents, and refined 3D tilt interaction.
 */

const webServices = [
  {
    icon: Globe,
    title: 'Custom Websites',
    desc: 'Bespoke designs built from scratch with zero structural compromises.',
    tag: 'Design + Code'
  },
  {
    icon: Code,
    title: 'Web Apps',
    desc: 'Functional dashboards, databases, and client portals built using React/Vite.',
    tag: 'React Architecture'
  },
  {
    icon: Layout,
    title: 'Landing Pages',
    desc: 'Performance-optimized marketing sheets engineered to convert leads.',
    tag: 'Marketing Focus'
  },
  {
    icon: Layers,
    title: 'E-Commerce',
    desc: 'Dynamic shopping platforms with fluid checkouts and stripe processing.',
    tag: 'Digital Stores'
  },
]

const posterServices = [
  {
    icon: PenTool,
    title: 'Brand Posters',
    desc: 'Premium visual assets for product launches, showcases, and digital campaigns.',
    tag: 'Identity Assets'
  },
  {
    icon: Palette,
    title: 'Social Assets',
    desc: 'High-contrast graphics tailored to capture interest across major platforms.',
    tag: 'Social Media'
  },
  {
    icon: Printer,
    title: 'Print Design',
    desc: 'Large-scale high-dpi banners, booklets, and corporate signage layouts.',
    tag: 'CMYK Ready'
  },
  {
    icon: Image,
    title: 'Infographics',
    desc: 'Analytical data visual charts parsed into clean and readable assets.',
    tag: 'Information'
  },
]

function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 400, damping: 40 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 400, damping: 40 })

  function handleMouse(e) {
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`bg-bg-surface border border-border-subtle rounded-2xl p-6 transition-colors shadow-premium-hover ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-bg-base relative border-b border-border-subtle">
      {/* Decorative vertical guide line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border-subtle/30 hidden xl:block" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo mb-3 block">
              OUR EXPERTISE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-main mb-4 tracking-tight">
              Design & Development <span className="text-gradient">Capabilities</span>
            </h2>
            <p className="text-text-muted text-lg">
              We operate at the intersection of creative brand expression and rigid engineering.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo hover:text-indigo-dark transition-colors border-b-2 border-indigo/20 hover:border-indigo-dark pb-1"
          >
            Custom Project Request <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Dynamic Service Tracks Grid */}
        <div className="grid xl:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Web Design Track */}
          <div className="flex flex-col justify-between">
            <div className="mb-8">
              <span className="text-[10px] font-bold text-indigo uppercase tracking-widest bg-indigo/5 border border-indigo/10 px-3 py-1 rounded-full">
                TRACK 01
              </span>
              <h3 className="font-display text-2xl font-bold text-text-main mt-3">
                Website Architecture
              </h3>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {webServices.map((service, i) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <TiltCard className="h-full flex flex-col justify-between">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-indigo/5 border border-indigo/10 flex items-center justify-center mb-6">
                          <Icon size={18} className="text-indigo" />
                        </div>
                        <h4 className="font-display font-bold text-text-main text-lg mb-2">
                          {service.title}
                        </h4>
                        <p className="text-xs text-text-muted leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-border-subtle/50 flex justify-between items-center">
                        <span className="text-[9px] font-mono tracking-wider text-text-muted uppercase">
                          {service.tag}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo/40" />
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Poster Designing Track */}
          <div className="flex flex-col justify-between border-t xl:border-t-0 xl:border-l xl:pl-16 border-border-subtle pt-12 xl:pt-0">
            <div className="mb-8">
              <span className="text-[10px] font-bold text-rose uppercase tracking-widest bg-rose/5 border border-rose/10 px-3 py-1 rounded-full">
                TRACK 02
              </span>
              <h3 className="font-display text-2xl font-bold text-text-main mt-3">
                Creative Poster Design
              </h3>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {posterServices.map((service, i) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <TiltCard className="h-full flex flex-col justify-between">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-rose/5 border border-rose/10 flex items-center justify-center mb-6">
                          <Icon size={18} className="text-rose" />
                        </div>
                        <h4 className="font-display font-bold text-text-main text-lg mb-2">
                          {service.title}
                        </h4>
                        <p className="text-xs text-text-muted leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-border-subtle/50 flex justify-between items-center">
                        <span className="text-[9px] font-mono tracking-wider text-text-muted uppercase">
                          {service.tag}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-rose/40" />
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
