export default function Logo({ className = '', compact = false, light = false }) {
  return (
    <a href="#home" className={`flex items-center gap-2.5 group ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-navy-600 shadow-lg shadow-navy-900/25 group-hover:shadow-navy-600/30 transition-shadow">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path d="M8 22L16 8l8 14H8z" fill="white" fillOpacity="0.95" />
          <circle cx="16" cy="18" r="2.5" fill="#60a5fa" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-tight text-left">
          <span
            className={`font-display font-bold text-sm sm:text-base tracking-tight ${
              light ? 'text-white' : 'text-navy-900'
            }`}
          >
            Astra Cognix
          </span>
          <span
            className={`text-[10px] sm:text-xs font-medium tracking-wide ${
              light ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Solutions Pvt Ltd
          </span>
        </div>
      )}
    </a>
  )
}
