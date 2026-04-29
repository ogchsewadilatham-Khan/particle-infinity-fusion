import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header({ title, logo_url }) {
  const displayTitle = title || 'HSE KPI Service';

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full"
    >
      <div
        className="w-full"
        style={undefined}
      >
        <div className="bg-[#0F3D73] border-b border-blue-800/40 shadow-xl">
          <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-6">

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
              className="flex items-center gap-3 shrink-0"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-blue-500/20 border-2 border-white/30 backdrop-blur-sm overflow-hidden shrink-0">
                {logo_url ? (
                  <img
                    src={logo_url}
                    alt="Company logo"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div
                  className={`absolute inset-0 flex items-center justify-center ${logo_url ? 'hidden' : 'flex'}`}
                >
                  <Icons.ShieldCheck className="w-5 h-5 text-blue-300" strokeWidth={1.8} />
                </div>
              </div>

              <span className="hidden sm:block text-xs font-medium tracking-widest text-blue-300/70 uppercase select-none">
                Safety Intelligence
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 }}
              className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5"
            >
              <h1 className="font-inter text-xl md:text-2xl font-bold text-white tracking-tight leading-tight whitespace-nowrap">
                {displayTitle}
              </h1>
              <span className="hidden md:block text-[11px] font-medium tracking-[0.18em] text-blue-300/60 uppercase">
                KPI Dashboard · Free Plan
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
              className="flex items-center gap-2 shrink-0"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-gray-400 tracking-wide">
                  Live
                </span>
              </div>

              <button
                aria-label="Notifications"
                className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-blue-400/40 transition-all duration-200 group"
              >
                <Icons.Bell className="w-4 h-4 text-gray-400 group-hover:text-blue-300 transition-colors duration-200" strokeWidth={1.8} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-400" />
              </button>

              <button
                aria-label="User account"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-500/20 border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-400/60 transition-all duration-200 group"
              >
                <Icons.User className="w-4 h-4 text-blue-300 group-hover:text-white transition-colors duration-200" strokeWidth={1.8} />
              </button>
            </motion.div>

          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      </div>
    </motion.header>
  );
}
