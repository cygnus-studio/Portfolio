import { Globe, ExternalLink, Share2, Link2, Mail, MapPin } from 'lucide-react'

/**
 * Footer — Clean light layout.
 * Displays structural brand data and social columns.
 */

const footerNav = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]

const footerServices = [
  'Custom Web Builds',
  'Functional Web Apps',
  'Marketing Landers',
  'Store Integration',
  'Creative Poster Prints',
  'Brand Graphics',
]

const socialLinks = [
  { icon: ExternalLink, href: '#', label: 'Twitter / X' },
  { icon: Link2, href: '#', label: 'LinkedIn' },
  { icon: Share2, href: '#', label: 'Instagram' },
  { icon: Globe, href: '#', label: 'Agency Site' },
]

export default function Footer() {
  return (
    <footer className="bg-bg-surface border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Layout Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1 - Brand info */}
          <div>
            <a href="#" className="font-display text-xl font-bold text-text-main inline-block mb-4">
              Cygnus<span className="text-indigo">.</span>Studio
            </a>
            <p className="text-xs text-text-muted leading-relaxed mb-6">
              Engineering high-converting web architecture instances and high-concept physical poster prints.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg border border-border-subtle hover:border-indigo/40 flex items-center justify-center text-text-muted hover:text-indigo transition-all duration-200 hover:bg-indigo/5"
                    id={`footer-social-${social.label.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                  >
                    <Icon size={14} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Column 2 - Navigation links */}
          <div>
            <h4 className="font-display font-bold text-text-main mb-6 text-xs uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-text-muted hover:text-indigo transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Catalog checklist */}
          <div>
            <h4 className="font-display font-bold text-text-main mb-6 text-xs uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3.5">
              {footerServices.map((service) => (
                <li key={service}>
                  <span className="text-xs text-text-muted">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div>
            <h4 className="font-display font-bold text-text-main mb-6 text-xs uppercase tracking-wider">
              Contact Details
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-indigo shrink-0" />
                <a href="mailto:mailtocygnusstudio@gmail.com" className="text-xs text-text-muted hover:text-indigo transition-colors">
                  mailtocygnusstudio@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-indigo shrink-0 mt-0.5" />
                <span className="text-xs text-text-muted leading-relaxed">
                  Remote Agency Collective serving projects globally.
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-border-subtle/60 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-text-muted">
            &copy; {new Date().getFullYear()} Cygnus Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] text-text-muted hover:text-text-main transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[10px] text-text-muted hover:text-text-main transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
