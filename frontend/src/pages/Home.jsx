import { useState, useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import StatsChartsTrends from '../components/StatsChartsTrends';
import RecentIncidentsTable from '../components/RecentIncidentsTable';
import KeyStats from '../components/KeyStats';

const KpiSummaryCards = lazy(() => import('../components/KpiSummaryCards'));

const generateKpiCards = () => [
  {
    id: 'trir',
    label: 'TRIR',
    sublabel: 'Total Recordable Incident Rate',
    value: '1.42',
    unit: 'per 200K hrs',
    icon: 'Activity',
    trend: -8,
    trendLabel: 'vs last quarter',
    color: 'blue',
    target: '< 2.0',
  },
  {
    id: 'ltir',
    label: 'LTIR',
    sublabel: 'Lost Time Injury Rate',
    value: '0.28',
    unit: 'per 200K hrs',
    icon: 'Clock',
    trend: -14,
    trendLabel: 'vs last quarter',
    color: 'emerald',
    target: '< 0.5',
  },
  {
    id: 'nearmiss',
    label: 'Near Misses',
    sublabel: 'Reported this month',
    value: '17',
    unit: 'reports',
    icon: 'AlertTriangle',
    trend: 12,
    trendLabel: 'vs last month',
    color: 'amber',
    target: 'Track & Review',
  },
  {
    id: 'compliance',
    label: 'Compliance',
    sublabel: 'Training completion rate',
    value: '91.4%',
    unit: 'of workforce',
    icon: 'ShieldCheck',
    trend: 3,
    trendLabel: 'vs last month',
    color: 'indigo',
    target: '> 90%',
  },
];

const generateKeyStats = () => [
  { id: 'days', label: 'Days Without LTI', value: String(faker?.number?.int?.({ min: 180, max: 420 }) ?? 247), icon: 'Calendar', trend: null },
  { id: 'audits', label: 'Audits This Month', value: String(faker?.number?.int?.({ min: 8, max: 24 }) ?? 14), icon: 'ClipboardCheck', trend: 6 },
  { id: 'open', label: 'Open Action Items', value: String(faker?.number?.int?.({ min: 5, max: 30 }) ?? 18), icon: 'ListTodo', trend: -4 },
  { id: 'hazards', label: 'Hazards Identified', value: String(faker?.number?.int?.({ min: 20, max: 80 }) ?? 43), icon: 'Zap', trend: 9 },
  { id: 'training', label: 'Training Sessions', value: String(faker?.number?.int?.({ min: 10, max: 40 }) ?? 26), icon: 'GraduationCap', trend: 2 },
  { id: 'waste', label: 'Waste Reduced (kg)', value: faker?.number?.int?.({ min: 1000, max: 5000 })?.toLocaleString?.() ?? '3,240', icon: 'Recycle', trend: 11 },
];

const COLOR_MAP = {
  blue: {
    border: 'border-blue-500/30',
    iconBg: 'bg-blue-500/15',
    iconBorder: 'border-blue-400/25',
    iconText: 'text-blue-300',
    valueLine: 'bg-blue-500/40',
    badge: 'bg-blue-500/10 border-blue-500/20 text-blue-300',
    glow: 'shadow-blue-900/30',
  },
  emerald: {
    border: 'border-emerald-500/30',
    iconBg: 'bg-emerald-500/15',
    iconBorder: 'border-emerald-400/25',
    iconText: 'text-emerald-300',
    valueLine: 'bg-emerald-500/40',
    badge: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300',
    glow: 'shadow-emerald-900/30',
  },
  amber: {
    border: 'border-amber-500/30',
    iconBg: 'bg-amber-500/15',
    iconBorder: 'border-amber-400/25',
    iconText: 'text-amber-300',
    valueLine: 'bg-amber-500/40',
    badge: 'bg-amber-500/10 border-amber-500/20 text-amber-300',
    glow: 'shadow-amber-900/30',
  },
  indigo: {
    border: 'border-indigo-500/30',
    iconBg: 'bg-indigo-500/15',
    iconBorder: 'border-indigo-400/25',
    iconText: 'text-indigo-300',
    valueLine: 'bg-indigo-500/40',
    badge: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300',
    glow: 'shadow-indigo-900/30',
  },
};

function KpiCard({ card, index }) {
  const [count, setCount] = useState(0);
  const numericValue = parseFloat(card.value.replace('%', ''));
  const isPercent = card.value.includes('%');
  const palette = COLOR_MAP[card.color] || COLOR_MAP.blue;
  const IconComp = Icons?.[card.icon] || Icons.HelpCircle;
  const TrendUp = Icons?.TrendingUp || Icons.HelpCircle;
  const TrendDown = Icons?.TrendingDown || Icons.HelpCircle;

  useEffect(() => {
    if (isNaN(numericValue)) return;
    let start = 0;
    const end = numericValue;
    const duration = 1200;
    const step = duration / 60;
    const increment = end / 60;
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(parseFloat(start.toFixed(2)));
      }
    }, step);
    return () => clearInterval(timer);
  }, [numericValue, isPercent]);

  const displayValue = isNaN(numericValue)
    ? card.value
    : isPercent
    ? `${count.toFixed(1)}%`
    : count % 1 !== 0
    ? count.toFixed(2)
    : Math.round(count).toString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.015 }}
      className={`relative flex flex-col gap-4 p-6 rounded-2xl bg-white/5 backdrop-blur-md border ${palette.border} shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-default`}
      aria-label={`${card.label}: ${card.value}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-blue-500/5 blur-2xl pointer-events-none" />

      <div className="flex items-start justify-between gap-3">
        <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${palette.iconBg} border ${palette.iconBorder}`}>
          <IconComp size={18} className={palette.iconText} strokeWidth={1.8} />
        </div>
        {card.trend !== null && card.trend !== undefined && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${card.trend < 0 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-amber-500/10 border-amber-500/20 text-amber-400'}`}>
            {card.trend < 0 ? <TrendDown size={10} strokeWidth={2.5} /> : <TrendUp size={10} strokeWidth={2.5} />}
            {Math.abs(card.trend)}%
          </div>
        )}
      </div>

      <div className="flex flex-col gap-0.5">
        <motion.span
          className="font-inter text-3xl font-extrabold text-white tracking-tight leading-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.3, duration: 0.4 }}
        >
          {displayValue}
        </motion.span>
        <span className="text-xs text-slate-400 font-inter mt-1">{card.unit}</span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white font-inter">{card.label}</span>
          <span className={`text-xs px-2 py-0.5 rounded-md border ${palette.badge} font-medium`}>Target: {card.target}</span>
        </div>
        <p className="text-xs text-slate-500 font-inter">{card.sublabel}</p>
      </div>

      {card.trend !== null && card.trend !== undefined && (
        <p className="text-[11px] text-slate-600 font-inter">
          {card.trend < 0 ? 'Improved' : 'Increased'} {card.trendLabel}
        </p>
      )}

      <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${palette.valueLine} rounded-full`} />
    </motion.div>
  );
}

function FreeBanner() {
  const LockIcon = Icons?.Lock || Icons.HelpCircle;
  const StarIcon = Icons?.Star || Icons.HelpCircle;
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
      className="relative flex items-center justify-between gap-4 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600/15 via-indigo-500/10 to-blue-600/15 border border-blue-400/20 backdrop-blur-md shadow-lg overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-indigo-500/5 pointer-events-none" />
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/25">
          <LockIcon size={14} className="text-amber-300" strokeWidth={2} />
        </div>
        <div>
          <p className="text-sm font-semibold text-white font-inter">Free Plan — Demo Overview</p>
          <p className="text-xs text-slate-400 font-inter">All modules shown are read-only previews. Upgrade to unlock full access.</p>
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-semibold font-inter shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow duration-300"
        aria-label="Upgrade plan"
      >
        <StarIcon size={12} strokeWidth={2.5} />
        Upgrade Now
      </motion.button>
    </motion.div>
  );
}

function SectionHeader({ icon, title, subtitle }) {
  const IconComp = Icons?.[icon] || Icons.HelpCircle;
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="flex items-center gap-3"
    >
      <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/25">
        <IconComp size={16} className="text-blue-300" strokeWidth={1.8} />
      </div>
      <div>
        <h2 className="text-base font-bold text-white font-inter leading-tight">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500 font-inter mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex-1 h-px bg-gradient-to-r from-blue-500/20 to-transparent ml-2" />
    </motion.div>
  );
}

function LoadingFallback() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-48 rounded-2xl bg-white/5 border border-white/8 animate-pulse" />
      ))}
    </div>
  );
}

function Home() {
  const [kpiCards] = useState(() => generateKpiCards());
  const [keyStats] = useState(() => generateKeyStats());

  return (
    <div className="min-h-screen bg-[#060e1a] font-inter">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blue-600/8 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-indigo-600/6 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-blue-900/10 blur-3xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" aria-hidden="true">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3B82F6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <Sidebar sections={undefined} />
      <Header title="HSE KPI Service" logo_url={undefined} />

      <main
        className="relative z-20 ml-[72px] min-h-[calc(100vh-64px)] flex flex-col"
        role="main"
        aria-label="HSE KPI Dashboard main content"
      >
        <div className="flex-1 w-full max-w-[1608px] mx-auto px-6 md:px-11 py-8 space-y-10">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 font-inter mb-1"
                >
                  Overview · Q4 2024
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
                  className="text-2xl md:text-3xl font-extrabold text-white font-inter tracking-tight leading-tight"
                >
                  Health, Safety & Environment KPIs
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.26, ease: 'easeOut' }}
                  className="text-sm text-slate-400 font-inter mt-1"
                >
                  Live performance snapshot · Demo data displayed for Free Plan
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-slate-300 font-inter">Data refreshed: just now</span>
              </motion.div>
            </div>
          </motion.div>

          <FreeBanner />

          <section aria-label="KPI Summary Cards" className="space-y-4">
            <SectionHeader icon="BarChart2" title="KPI Summary" subtitle="Core safety performance indicators" />
            <Suspense fallback={<LoadingFallback />}>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {kpiCards.map((card, i) => (
                  <KpiCard key={card.id} card={card} index={i} />
                ))}
              </div>
            </Suspense>
          </section>

          <section aria-label="Key Statistics" className="space-y-4">
            <SectionHeader icon="Zap" title="Quick Stats" subtitle="At-a-glance operational metrics" />
            <KeyStats stats={keyStats} />
          </section>

          <section aria-label="Charts and Trends" className="space-y-4">
            <SectionHeader icon="TrendingUp" title="Performance Trends" subtitle="Training compliance & incident trajectory" />
            <div className="rounded-2xl bg-white/3 border border-white/8 overflow-hidden">
              <StatsChartsTrends training_data={undefined} incident_data={undefined} />
            </div>
          </section>

          <section aria-label="Recent Incidents Table" className="space-y-4">
            <SectionHeader icon="AlertTriangle" title="Recent Incidents" subtitle="Last 30 days · Click any row for details" />
            <div className="relative">
              <RecentIncidentsTable incidents={undefined} />
            </div>
          </section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: 'easeOut' }}
            aria-label="Locked modules overview"
            className="space-y-4"
          >
            <SectionHeader icon="Lock" title="Modules" subtitle="Upgrade to access full module functionality" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Safety KPIs', icon: 'ShieldCheck', desc: 'Advanced metrics' },
                { label: 'Incidents', icon: 'AlertTriangle', desc: 'Full CRUD + reports' },
                { label: 'Training', icon: 'GraduationCap', desc: 'Workforce tracking' },
                { label: 'Waste Mgmt', icon: 'Recycle', desc: 'Environmental data' },
                { label: 'Compliance', icon: 'ClipboardCheck', desc: 'Audit & legal' },
                { label: 'Reports', icon: 'BarChart2', desc: 'Export & analytics' },
              ].map((mod, i) => {
                const ModIcon = Icons?.[mod.icon] || Icons.HelpCircle;
                const LockIcon = Icons?.Lock || Icons.HelpCircle;
                return (
                  <motion.div
                    key={mod.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.07 + 0.5, ease: 'easeOut' }}
                    className="relative flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/3 border border-white/8 backdrop-blur-sm group cursor-default overflow-hidden"
                    aria-label={`${mod.label} module - locked`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-400/20">
                      <ModIcon size={18} className="text-blue-300/60" strokeWidth={1.5} />
                      <div className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-slate-700 border border-white/10">
                        <LockIcon size={8} className="text-slate-400" strokeWidth={2} />
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-center">
                      <span className="text-xs font-semibold text-slate-300 font-inter">{mod.label}</span>
                      <span className="text-[10px] text-slate-600 font-inter">{mod.desc}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-700/60 border border-white/5 text-[10px] text-slate-500 font-inter">
                      <LockIcon size={8} strokeWidth={2} />
                      Pro
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

        </div>

        <Footer />
      </main>
    </div>
  );
}

export default Home;
