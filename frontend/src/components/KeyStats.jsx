import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

function StatBox({ stat }) {
  const IconComponent = Icons?.[stat.icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="relative flex items-center gap-3 min-w-[140px] flex-1 px-4 py-4 rounded-2xl overflow-hidden cursor-default"
      style={{}}
      aria-label={`${stat.label}: ${stat.value}`}
    >
      <div className="absolute inset-0 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl z-0" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-transparent z-0 pointer-events-none" />

      <div className="relative z-10 flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-400/25 to-blue-600/10 border border-blue-400/20 shadow-inner">
        <IconComponent
          size={16}
          className="text-blue-300"
          strokeWidth={2}
        />
      </div>

      <div className="relative z-10 flex flex-col min-w-0">
        <span className="font-inter text-lg font-bold leading-tight text-white tracking-tight truncate">
          {stat.value}
        </span>
        <span className="font-inter text-[11px] font-medium text-blue-200/70 leading-tight mt-0.5 truncate">
          {stat.label}
        </span>
      </div>

      {stat.trend !== undefined && (
        <div className="relative z-10 ml-auto flex-shrink-0">
          {stat.trend > 0 ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-1.5 py-0.5">
              <Icons.TrendingUp size={9} strokeWidth={2.5} />
              {stat.trend}%
            </span>
          ) : stat.trend < 0 ? (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-red-400 bg-red-400/10 border border-red-400/20 rounded-full px-1.5 py-0.5">
              <Icons.TrendingDown size={9} strokeWidth={2.5} />
              {Math.abs(stat.trend)}%
            </span>
          ) : null}
        </div>
      )}
    </motion.div>
  );
}

function KeyStats({ stats = [] }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-20 w-full"
    >
      <div className="flex flex-wrap gap-3">
        {stats.map((stat, index) => (
          <StatBox key={stat.id ?? index} stat={stat} />
        ))}
      </div>
    </motion.div>
  );
}

export default KeyStats;
