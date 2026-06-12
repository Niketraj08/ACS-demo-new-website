import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-navy-900 text-white hover:bg-navy-800 shadow-lg shadow-navy-900/20 hover:shadow-xl hover:shadow-navy-900/25',
  secondary:
    'bg-white text-navy-900 border-2 border-navy-900/10 hover:border-navy-600 hover:text-navy-700 shadow-sm',
  outline:
    'bg-transparent text-white border-2 border-white/40 hover:bg-white/10 hover:border-white/60',
  ghost:
    'bg-blue-50 text-navy-700 hover:bg-blue-100',
}

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  type = 'button',
  size = 'md',
}) {
  const sizeClass =
    size === 'sm'
      ? 'px-4 py-2 text-sm'
      : size === 'lg'
        ? 'px-8 py-3.5 text-base'
        : 'px-6 py-2.5 text-sm'

  const base = `inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors duration-300 ${sizeClass} ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={base}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={base}
    >
      {children}
    </motion.button>
  )
}
