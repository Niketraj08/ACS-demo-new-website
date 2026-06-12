import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { services } from '../../data/services'

export default function Services() {
  return (
    <AnimatedSection id="services" className="py-20 lg:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Services"
          title="Comprehensive IT Solutions"
          subtitle="From concept to deployment and beyond — we deliver end-to-end technology services tailored to your business objectives."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-navy-900/5 hover:border-blue-100 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 text-navy-600 group-hover:from-navy-900 group-hover:to-navy-700 group-hover:text-white transition-all duration-300">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-5 font-display font-bold text-navy-900 text-lg">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-4">
                {service.description}
              </p>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 group-hover:text-blue-600 transition-colors"
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }
              >
                Read More
                <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
