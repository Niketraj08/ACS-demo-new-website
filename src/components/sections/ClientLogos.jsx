import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { clientLogos } from '../../data/testimonials'

export default function ClientLogos() {
  const doubled = [...clientLogos, ...clientLogos]

  return (
    <AnimatedSection className="py-16 lg:py-20 bg-slate-50 border-y border-slate-100 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <SectionHeading
          badge="Trusted By"
          title="Companies That Trust Us"
          subtitle="Partnering with forward-thinking organizations across finance, retail, healthcare, and logistics."
        />
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10" />
        <div className="flex logo-marquee w-max gap-12">
          {doubled.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex-shrink-0 px-10 py-5 rounded-xl bg-white border border-slate-100 shadow-sm"
            >
              <span className="font-display font-bold text-lg text-slate-400 whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
