import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { careerPrograms } from '../../data/careers'

export default function Careers() {
  return (
    <AnimatedSection id="careers" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Careers"
          title="Build Your Future With Us"
          subtitle="Join a culture of learning, innovation, and impact. Static careers section — apply via contact form."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {careerPrograms.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-slate-100 p-8 hover:shadow-lg hover:border-blue-100 transition-all duration-300 bg-gradient-to-b from-white to-slate-50/50"
            >
              <h3 className="font-display text-xl font-bold text-navy-900">
                {program.title}
              </h3>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                {program.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {program.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-blue-50 text-navy-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy-600 hover:text-blue-600 transition-colors"
              >
                Apply Now
                <HiArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="#contact" size="lg">
            View Open Positions
          </Button>
        </div>
      </div>
    </AnimatedSection>
  )
}
