import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { solutions } from '../../data/solutions'

export default function Solutions() {
  return (
    <AnimatedSection id="solutions" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Solutions"
          title="Industry-Ready Digital Solutions"
          subtitle="Purpose-built solution frameworks designed to solve real business challenges at scale."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {solutions.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden rounded-2xl p-8 lg:p-10 bg-gradient-to-br from-slate-50 to-blue-50/50 border border-slate-100 hover:border-blue-200 transition-colors group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
              <span className="text-5xl font-display font-bold text-blue-100/80 absolute top-4 right-6">
                0{i + 1}
              </span>
              <h3 className="relative font-display text-xl font-bold text-navy-900 mb-3">
                {item.title}
              </h3>
              <p className="relative text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
