import { motion } from 'framer-motion'
import {
  FaUsers,
  FaLightbulb,
  FaClock,
  FaRupeeSign,
  FaHeadset,
  FaLock,
} from 'react-icons/fa'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { whyChooseUs } from '../../data/company'

const icons = [FaUsers, FaLightbulb, FaClock, FaRupeeSign, FaHeadset, FaLock]

export default function WhyChooseUs() {
  return (
    <AnimatedSection className="py-20 lg:py-28 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.25),_transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="Your Trusted Technology Partner"
          subtitle="We combine Indian engineering talent with global delivery standards to help you innovate faster and smarter."
          light
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-dark rounded-2xl p-6 lg:p-8 hover:bg-white/10 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300 mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-blue-100/80 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
