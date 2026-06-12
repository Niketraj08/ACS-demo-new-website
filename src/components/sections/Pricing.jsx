import { motion } from 'framer-motion'
import { FaCheck } from 'react-icons/fa'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { pricingPlans } from '../../data/pricing'

export default function Pricing() {
  return (
    <AnimatedSection id="pricing" className="py-20 lg:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Pricing"
          title="Transparent Engagement Plans"
          subtitle="Flexible packages designed for every stage of growth. UI preview only — no payment integration."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-navy-900 text-white shadow-2xl shadow-navy-900/25 scale-[1.02] lg:scale-105 z-10'
                  : 'bg-white border border-slate-100 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-500 text-white text-xs font-bold">
                  Recommended
                </span>
              )}
              <h3
                className={`font-display text-xl font-bold ${
                  plan.highlighted ? 'text-white' : 'text-navy-900'
                }`}
              >
                {plan.name}
              </h3>
              <div className="mt-4 mb-2">
                <span
                  className={`font-display text-4xl font-bold ${
                    plan.highlighted ? 'text-white' : 'text-navy-900'
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-sm ml-1 ${
                    plan.highlighted ? 'text-blue-200' : 'text-slate-500'
                  }`}
                >
                  {plan.period}
                </span>
              </div>
              <p
                className={`text-sm mb-8 ${
                  plan.highlighted ? 'text-blue-100/90' : 'text-slate-600'
                }`}
              >
                {plan.description}
              </p>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <FaCheck
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        plan.highlighted ? 'text-blue-300' : 'text-emerald-500'
                      }`}
                    />
                    <span
                      className={
                        plan.highlighted ? 'text-blue-50' : 'text-slate-600'
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                href="#contact"
                variant={plan.highlighted ? 'secondary' : 'primary'}
                className={`w-full justify-center ${
                  plan.highlighted
                    ? '!bg-white !text-navy-900 hover:!bg-blue-50'
                    : ''
                }`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
