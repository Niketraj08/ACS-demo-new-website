import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
} from 'react-icons/fa'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { companyInfo } from '../../data/company'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  requirement: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all'

  return (
    <AnimatedSection id="contact" className="py-20 lg:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contact"
          title="Let's Start Your Project"
          subtitle="Share your requirements and our team will respond within one business day. Frontend UI only — no backend submission."
        />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: FaMapMarkerAlt, label: 'Address', value: companyInfo.address },
              { icon: FaPhone, label: 'Phone', value: companyInfo.phone },
              {
                icon: FaEnvelope,
                label: 'Email',
                value: companyInfo.email,
              },
              { icon: FaClock, label: 'Business Hours', value: companyInfo.hours },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ x: 4 }}
                className="flex gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-navy-600">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="rounded-2xl overflow-hidden border border-slate-200 h-48 sm:h-56 bg-slate-200 flex items-center justify-center">
              <div className="text-center p-6">
                <FaMapMarkerAlt className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-500">
                  Google Map Placeholder
                </p>
                <p className="text-xs text-slate-400 mt-1">Bengaluru, Karnataka</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-100 shadow-lg"
            noValidate={false}
          >
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm"
                role="status"
              >
                Thank you! Your message has been captured (UI demo only). We will
                contact you shortly.
              </motion.div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  minLength={2}
                  value={form.fullName}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  pattern="[0-9+\s\-()]{10,}"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Company name"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="requirement" className="block text-sm font-medium text-slate-700 mb-1.5">
                Requirement <span className="text-red-500">*</span>
              </label>
              <select
                id="requirement"
                name="requirement"
                required
                value={form.requirement}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select a service</option>
                <option value="website">Website Development</option>
                <option value="software">Software Development</option>
                <option value="mobile">Mobile App Development</option>
                <option value="ai">AI Solutions</option>
                <option value="cloud">Cloud Services</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                minLength={10}
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Tell us about your project..."
              />
            </div>

            <div className="mt-8">
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  )
}
