import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const go = (dir) => {
    setIndex((prev) =>
      dir === 'next'
        ? (prev + 1) % testimonials.length
        : (prev - 1 + testimonials.length) % testimonials.length,
    )
  }

  const current = testimonials[index]

  return (
    <AnimatedSection id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Testimonials"
          title="What Our Clients Say"
          subtitle="Real feedback from partners who trust us to deliver exceptional digital experiences."
        />

        <div className="relative max-w-4xl mx-auto">
          <FaQuoteLeft className="absolute -top-4 left-0 w-12 h-12 text-blue-100" />
          <div className="relative rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50/30 border border-slate-100 p-8 sm:p-12 lg:p-14 shadow-lg min-h-[280px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <FaStar key={i} className="w-5 h-5 text-amber-400" />
                  ))}
                </div>
                <p className="text-lg sm:text-xl text-slate-700 leading-relaxed italic">
                  &ldquo;{current.content}&rdquo;
                </p>
                <div className="mt-8">
                  <p className="font-display font-bold text-navy-900">
                    {current.name}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">{current.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={() => go('prev')}
              className="p-3 rounded-full border border-slate-200 text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors"
              aria-label="Previous testimonial"
            >
              <HiChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-8 bg-navy-900' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go('next')}
              className="p-3 rounded-full border border-slate-200 text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors"
              aria-label="Next testimonial"
            >
              <HiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
