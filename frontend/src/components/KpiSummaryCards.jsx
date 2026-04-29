import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Sparkline = ({ data, color = '#3B82F6', width = 80, height = 36 }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id={`grad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <polygon
        points={areaPoints}
        fill={`url(#grad-${color.replace('#', '')})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={(data.length - 1) / (data.length - 1) * width}
        cy={height - ((data[data.length - 1] - min) / range) * (height - 6) - 3}
        r="3"
        fill={color}
      />
    </svg>
  );
};

const TrendIndicator = ({ trend, value }) => {
  const isUp = trend === 'up';
  const isNeutral = trend === 'neutral';

  const Icon = isNeutral
    ? Icons.Minus
    : isUp
    ? Icons.TrendingUp
    : Icons.TrendingDown;

  const colorClass = isNeutral
    ? 'text-slate-400 bg-slate-400/10'
    : isUp
    ? 'text-emerald-400 bg-emerald-400/10'
    : 'text-rose-400 bg-rose-400/10';

  return (
    <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${colorClass}`}>
      <Icon size={12} strokeWidth={2.5} />
      <span>{value}</span>
    </div>
  );
};

const KpiCard = ({ kpi, index }) => {
  const IconComponent = Icons?.[kpi.icon] || Icons.Activity;

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{
        y: -4,
        transition: { duration: 0.2, ease: 'easeOut' },
      }}
      className="relative overflow-hidden rounded-2xl p-7 min-h-44 flex flex-col justify-between cursor-default group"
      style={{}}
    >
      <div className="absolute inset-0 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm" />
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-blue-500/[0.06] to-transparent" />
      <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-blue-500/[0.04] blur-2xl group-hover:bg-blue-500/[0.08] transition-all duration-500" />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
              <IconComponent size={15} className="text-blue-400" strokeWidth={2} />
            </div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-widest leading-tight truncate">
              {kpi.label}
            </p>
          </div>

          <div className="flex items-end gap-3 mb-1">
            <span className="text-5xl font-bold text-white leading-none tracking-tight font-inter">
              {kpi.value}
            </span>
            {kpi.unit && (
              <span className="text-lg font-medium text-slate-400 mb-1 leading-none">
                {kpi.unit}
              </span>
            )}
          </div>

          <p className="text-xs text-slate-500 mt-1">{kpi.sublabel}</p>
        </div>

        <div className="flex flex-col items-end gap-3 flex-shrink-0">
          <TrendIndicator trend={kpi.trend} value={kpi.trendValue} />
          <div className="opacity-80 group-hover:opacity-100 transition-opacity duration-200">
            <Sparkline data={kpi.sparkline} color={kpi.sparklineColor || '#3B82F6'} />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-4 pt-4 border-t border-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">vs. last month</span>
          <span
            className={`text-xs font-semibold ${
              kpi.trend === 'up'
                ? 'text-emerald-400'
                : kpi.trend === 'down'
                ? 'text-rose-400'
                : 'text-slate-400'
            }`}
          >
            {kpi.changeLabel}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const KpiSummaryCards = ({ kpis }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !kpis || kpis.length === 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl min-h-44 bg-white/[0.03] border border-white/[0.06] animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {kpis.map((kpi, index) => (
          <KpiCard key={kpi.id || index} kpi={kpi} index={index} />
        ))}
      </div>
    </div>
  );
};

export default KpiSummaryCards;
