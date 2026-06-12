import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { techStack } from '../../data/techStack'

const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend Expertise',
  database: 'Database',
  cloud: 'Cloud Platforms',
}

const categoryColors = {
  frontend: 'from-blue-500 to-cyan-500',
  backend: 'from-violet-500 to-purple-600',
  database: 'from-emerald-500 to-teal-600',
  cloud: 'from-amber-500 to-orange-600',
}

export default function TechStack() {
  return (
    <AnimatedSection className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technology"
          title="Technologies We Master"
          subtitle="Our teams work with industry-leading tools and platforms — displayed here as areas of expertise."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(techStack).map(([key, items], catIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="rounded-2xl border border-slate-100 p-6 lg:p-8 bg-slate-50/50"
            >
              <h3 className="font-display font-bold text-navy-900 mb-6 flex items-center gap-2">
                <span
                  className={`h-1 w-8 rounded-full bg-gradient-to-r ${categoryColors[key]}`}
                />
                {categoryLabels[key]}
              </h3>
              <div className="flex flex-wrap gap-3">
                {items.map((tech, i) => (
                  <motion.div
                    key={tech}
                    whileHover={{ scale: 1.05 }}
                    className="px-5 py-3 rounded-xl bg-white border border-slate-100 shadow-sm font-semibold text-sm text-navy-800 hover:border-blue-200 hover:shadow-md transition-all"
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
