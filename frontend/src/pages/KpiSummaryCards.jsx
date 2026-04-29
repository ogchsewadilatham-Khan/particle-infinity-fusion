import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

function KpiSummaryCards({ cards = [] }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 w-full"
      aria-label="KPI Summary Cards"
    >
      {cards.map((card) => {
        const IconComp = Icons?.[card.icon] || Icons.HelpCircle;
        const TrendUp = Icons?.TrendingUp || Icons.HelpCircle;
        const TrendDown = Icons?.TrendingDown || Icons.HelpCircle;
        return (
          <motion.div
            key={card.id}
            variants={cardVariants}
            whileHover={{ y: -4, scale: 1.015 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative flex flex-col gap-4 p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden cursor-default"
            aria-label={`${card.label}: ${card.value}`}
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/25">
                <IconComp size={18} className="text-blue-300" strokeWidth={1.8} />
              </div>
              {card.trend !== null && card.trend !== undefined && (
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${card.trend < 0 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-amber-500/10 border-amber-500/20 text-amber-400'}`}>
                  {card.trend < 0 ? <TrendDown size={10} strokeWidth={2.5} /> : <TrendUp size={10} strokeWidth={2.5} />}
                  {Math.abs(card.trend)}%
                </div>
              )}
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-inter text-3xl font-extrabold text-white tracking-tight leading-none">
                {card.value}
              </span>
              <span className="text-xs text-slate-400 font-inter mt-1">{card.unit}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-white font-inter">{card.label}</span>
              <p className="text-xs text-slate-500 font-inter">{card.sublabel}</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500/40 rounded-full" />
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default KpiSummaryCards;
