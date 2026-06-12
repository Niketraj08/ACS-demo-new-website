import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { companyInfo } from '../../data/company'

export default function WhatsAppButton() {
  const url = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    'Hello Astra Cognix Solutions, I would like to discuss a project.',
  )}`

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 hover:shadow-xl hover:shadow-[#25D366]/50 transition-shadow"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="h-7 w-7" />
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400 border-2 border-white" />
      </span>
    </motion.a>
  )
}
