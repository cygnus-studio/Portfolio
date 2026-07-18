import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, ArrowRight } from 'lucide-react'

/**
 * Contact — Re-designed contact form container.
 * Light theme: white card with subtle grid alignment, clear inputs, matching CTA styles.
 */

const projectTypes = [
  { value: '', label: 'Select a project track' },
  { value: 'website', label: 'Website Design & Build' },
  { value: 'poster', label: 'Poster / Graphic Design' },
  { value: 'both', label: 'Website + Poster Bundle' },
  { value: 'other', label: 'Custom Consulting' },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.projectType) e.projectType = 'Please select a project type'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setIsSubmitting(true)
    setResult("Submitting...")

    try {
      const formData = new FormData(e.target)
      formData.append("access_key", "ce67bfeb-747f-43ed-88cb-21671be162c1")

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })

      const data = await response.json()
      if (data.success) {
        setResult("Success!")
        setSubmitted(true)
      } else {
        setResult(data.message || "Error submitting form")
        setIsSubmitting(false)
      }
    } catch (err) {
      setResult("Error submitting form")
      setIsSubmitting(false)
    }
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-bg-surface border-b border-border-subtle relative grid-bg">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo mb-3 block">
            GET IN TOUCH
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-main mb-4 tracking-tight">
            Start Your <span className="text-gradient">Project Funnel</span>
          </h2>
          <p className="text-text-muted text-lg">
            Briefly describe your objectives, and we will formulate a quote roadmap within 24 hours.
          </p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {submitted ? (
            <div className="bg-bg-surface border border-border-subtle rounded-3xl p-12 text-center shadow-premium">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="w-16 h-16 rounded-full bg-indigo/5 border border-indigo/10 flex items-center justify-center mx-auto mb-6">
                  <Send size={24} className="text-indigo" />
                </div>
                <h3 className="font-display text-2xl font-bold text-text-main mb-2">
                  Proposal Submitted!
                </h3>
                <p className="text-text-muted max-w-md mx-auto">
                  Thank you, {form.name.split(' ')[0]}. We have logged your request and will communicate within 24 hours.
                </p>
              </motion.div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-bg-surface border border-border-subtle rounded-3xl p-8 sm:p-10 shadow-premium" noValidate>
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-text-main uppercase tracking-widest mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Jane Smith"
                    className={`w-full px-4 py-3 bg-bg-base border rounded-xl text-text-main placeholder-text-muted/40 focus:outline-none focus:ring-2 focus:ring-indigo/20 focus:border-indigo transition-all text-xs font-medium ${
                      errors.name ? 'border-red-500' : 'border-border-subtle'
                    }`}
                  />
                  {errors.name && <p className="mt-1.5 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-text-main uppercase tracking-widest mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="jane@company.com"
                    className={`w-full px-4 py-3 bg-bg-base border rounded-xl text-text-main placeholder-text-muted/40 focus:outline-none focus:ring-2 focus:ring-indigo/20 focus:border-indigo transition-all text-xs font-medium ${
                      errors.email ? 'border-red-500' : 'border-border-subtle'
                    }`}
                  />
                  {errors.email && <p className="mt-1.5 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.email}</p>}
                </div>
              </div>

              {/* Project track */}
              <div className="mb-6">
                <label htmlFor="contact-project-type" className="block text-xs font-bold text-text-main uppercase tracking-widest mb-2">
                  Project Track
                </label>
                <div className="relative">
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    className={`w-full px-4 py-3 bg-bg-base border rounded-xl text-text-main focus:outline-none focus:ring-2 focus:ring-indigo/20 focus:border-indigo transition-all appearance-none cursor-pointer text-xs font-medium ${
                      errors.projectType ? 'border-red-500' : 'border-border-subtle'
                    } ${!form.projectType ? 'text-text-muted/40' : ''}`}
                  >
                    {projectTypes.map((type) => (
                      <option key={type.value} value={type.value} className="bg-bg-surface text-text-main">
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.projectType && <p className="mt-1.5 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.projectType}</p>}
              </div>

              {/* Message */}
              <div className="mb-8">
                <label htmlFor="contact-message" className="block text-xs font-bold text-text-main uppercase tracking-widest mb-2">
                  Project Scopes & Parameters
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Detail your layout designs, target platform features, or time schedule restrictions..."
                  rows={5}
                  className={`w-full px-4 py-3 bg-bg-base border rounded-xl text-text-main placeholder-text-muted/40 focus:outline-none focus:ring-2 focus:ring-indigo/20 focus:border-indigo transition-all resize-none text-xs font-medium ${
                    errors.message ? 'border-red-500' : 'border-border-subtle'
                  }`}
                />
                {errors.message && <p className="mt-1.5 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.message}</p>}
              </div>

              {/* Submit Primary CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo hover:bg-indigo-dark text-white font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-indigo/20 hover:scale-[1.02] disabled:opacity-55 disabled:cursor-not-allowed"
                id="contact-submit"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Project Details'}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-250" />
              </button>
              {result && result !== "Success!" && result !== "Submitting..." && (
                <p className="mt-4 text-xs text-red-500 font-bold uppercase tracking-wider">{result}</p>
              )}
            </form>
          )}
        </motion.div>

      </div>
    </section>
  )
}
