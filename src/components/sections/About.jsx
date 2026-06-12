import { motion } from 'framer-motion'
import { FaBullseye, FaEye, FaAward } from 'react-icons/fa'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { stats, coreValues } from '../../data/company'

export default function About() {
  return (
    <AnimatedSection id="about" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Us"
          title="Who We Are"
          subtitle="Astra Cognix Solutions Pvt Ltd is a Bengaluru-based technology company empowering businesses across India and beyond with scalable digital solutions. We combine engineering excellence with business insight to deliver outcomes that matter."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
          <div className="space-y-8">
            <p className="text-slate-600 leading-relaxed text-lg">
              Founded with a vision to bridge innovation and execution, we partner
              with startups, SMEs, and enterprises to build websites, applications,
              cloud infrastructure, and intelligent systems. Our multidisciplinary
              team thrives on solving complex challenges with clarity and craftsmanship.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <FaBullseye className="w-8 h-8 text-navy-600 mb-4" />
                <h3 className="font-display font-bold text-navy-900 mb-2">Mission</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To empower organizations with reliable, innovative technology that
                  accelerates growth and creates lasting competitive advantage.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <FaEye className="w-8 h-8 text-navy-600 mb-4" />
                <h3 className="font-display font-bold text-navy-900 mb-2">Vision</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To be India&apos;s most trusted partner for digital transformation,
                  recognized for quality, integrity, and transformative impact.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {coreValues.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300"
              >
                <FaAward className="w-6 h-6 text-blue-500 mb-3" />
                <h4 className="font-semibold text-navy-900 text-sm mb-1">
                  {value.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 p-8 sm:p-12 lg:p-14 shadow-xl shadow-navy-900/20">
          <div className="flex items-center gap-3 mb-10 justify-center">
            <h3 className="font-display text-xl font-bold text-white">
              Company Highlights
            </h3>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-blue-200/90 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
