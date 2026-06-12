import { motion } from 'framer-motion'
import {
  FaCloud,
  FaMobileAlt,
  FaRobot,
  FaCode,
  FaShieldAlt,
} from 'react-icons/fa'
import Button from '../ui/Button'
import { companyInfo } from '../../data/company'

const floatingCards = [
  { icon: FaCode, label: 'Web & Software', delay: 0, x: -20, y: 0 },
  { icon: FaMobileAlt, label: 'Mobile Apps', delay: 0.2, x: 20, y: -30 },
  { icon: FaRobot, label: 'AI Solutions', delay: 0.4, x: -10, y: 40 },
  { icon: FaCloud, label: 'Cloud Services', delay: 0.3, x: 30, y: 20 },
  { icon: FaShieldAlt, label: 'Secure Tech', delay: 0.5, x: 0, y: -50 },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen gradient-hero overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-28"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-[10%] w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-indigo-300/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-200/30 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-blue-300/20 rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-navy-700 mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Trusted IT Partner Across India
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-bold tracking-tight leading-[1.1] text-navy-900"
            >
              <span className="gradient-text">{companyInfo.tagline}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {companyInfo.name} delivers innovative software, web, mobile, AI,
              cloud, and digital transformation solutions for modern businesses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button href="#contact" size="lg">
                Get Started
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                Book Consultation
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8 text-center lg:text-left"
            >
              {['ISO-Ready Processes', 'Agile Delivery', '24/7 Support'].map(
                (item) => (
                  <div key={item}>
                    <p className="text-sm font-semibold text-navy-900">{item}</p>
                  </div>
                ),
              )}
            </motion.div>
          </div>

          <div className="relative h-[420px] sm:h-[480px] lg:h-[520px] hidden sm:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-navy-900 via-navy-700 to-blue-600 shadow-2xl shadow-navy-900/30 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="text-5xl font-display font-bold mb-2">AC</div>
                    <p className="text-blue-200 text-sm font-medium">
                      Digital Excellence
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-4 border-2 border-dashed border-blue-300/40 rounded-[2rem]"
                />
              </div>
            </motion.div>

            {floatingCards.map((card) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + card.delay }}
                className="absolute glass rounded-2xl px-4 py-3 shadow-lg shadow-slate-900/5 flex items-center gap-3"
                style={{
                  left: `calc(50% + ${card.x}px)`,
                  top: `calc(50% + ${card.y}px)`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3 + card.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="flex items-center gap-3"
                >
                  <card.icon className="w-5 h-5 text-navy-600 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-navy-800 whitespace-nowrap">
                    {card.label}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
