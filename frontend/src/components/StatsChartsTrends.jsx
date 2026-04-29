import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const BAR_COUNT = 7;
const LINE_POINTS = 12;

const DEFAULT_TRAINING = Array.from({ length: BAR_COUNT }, (_, i) => ({
  label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'][i],
  value: [72, 81, 68, 90, 85, 93, 88][i],
}));

const DEFAULT_INCIDENTS = Array.from({ length: LINE_POINTS }, (_, i) => ({
  label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  value: [5, 7, 4, 6, 3, 5, 2, 4, 3, 2, 1, 2][i],
}));

const CHART_H = 180;
const BAR_GAP = 8;

function TrainingBarChart({ data }) {
  const maxVal = Math.max(...data.map((d) => d.value), 100);
  const barWidth = Math.floor((280 - (data.length - 1) * BAR_GAP) / data.length);

  return (
    <svg viewBox={`0 0 280 ${CHART_H + 32}`} className="w-full" aria-label="Training compliance bar chart">
      <defs>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="1" />
          <stop offset="100%" stopColor="#0F3D73" stopOpacity="0.7" />
        </linearGradient>
        <filter id="barGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {[0, 25, 50, 75, 100].map((tick) => {
        const y = CHART_H - (tick / maxVal) * CHART_H;
        return (
          <g key={tick}>
            <line x1={0} y1={y} x2={280} y2={y} stroke="#374151" strokeWidth={0.5} strokeDasharray="4 4" />
            <text x={-4} y={y + 4} textAnchor="end" fontSize={9} fill="#6B7280">{tick}</text>
          </g>
        );
      })}
      {data.map((d, i) => {
        const barH = (d.value / maxVal) * CHART_H;
        const x = i * (barWidth + BAR_GAP);
        const y = CHART_H - barH;
        return (
          <g key={d.label}>
            <motion.rect
              x={x}
              y={CHART_H}
              width={barWidth}
              height={0}
              rx={4}
              fill="url(#barGrad)"
              filter="url(#barGlow)"
              animate={{ y, height: barH }}
              initial={{ y: CHART_H, height: 0 }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: 'easeOut' }}
            />
            <text
              x={x + barWidth / 2}
              y={CHART_H + 16}
              textAnchor="middle"
              fontSize={10}
              fill="#9CA3AF"
              fontFamily="Inter, sans-serif"
            >
              {d.label}
            </text>
            <motion.text
              x={x + barWidth / 2}
              y={y - 5}
              textAnchor="middle"
              fontSize={9}
              fill="#93C5FD"
              fontFamily="Inter, sans-serif"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.07 + 0.5, duration: 0.3 }}
            >
              {d.value}%
            </motion.text>
          </g>
        );
      })}
      <line x1={0} y1={CHART_H} x2={280} y2={CHART_H} stroke="#374151" strokeWidth={1} />
    </svg>
  );
}

function IncidentLineChart({ data }) {
  const maxVal = Math.max(...data.map((d) => d.value), 10);
  const W = 280;
  const stepX = W / (data.length - 1);

  const pts = data.map((d, i) => ({
    x: i * stepX,
    y: CHART_H - (d.value / maxVal) * CHART_H,
    label: d.label,
    value: d.value,
  }));

  const polyline = pts.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M${pts[0].x},${CHART_H} ` + pts.map((p) => `L${p.x},${p.y}`).join(' ') + ` L${pts[pts.length - 1].x},${CHART_H} Z`;
  const pathLen = pts.reduce((acc, p, i) => {
    if (i === 0) return acc;
    const prev = pts[i - 1];
    return acc + Math.hypot(p.x - prev.x, p.y - prev.y);
  }, 0);

  return (
    <svg viewBox={`0 0 280 ${CHART_H + 32}`} className="w-full" aria-label="Incident trend line chart">
      <defs>
        <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
        <filter id="dotGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {[0, Math.round(maxVal * 0.25), Math.round(maxVal * 0.5), Math.round(maxVal * 0.75), maxVal].map((tick) => {
        const y = CHART_H - (tick / maxVal) * CHART_H;
        return (
          <g key={tick}>
            <line x1={0} y1={y} x2={W} y2={y} stroke="#374151" strokeWidth={0.5} strokeDasharray="4 4" />
            <text x={-4} y={y + 4} textAnchor="end" fontSize={9} fill="#6B7280">{tick}</text>
          </g>
        );
      })}
      <motion.path
        d={areaPath}
        fill="url(#lineAreaGrad)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
      <motion.polyline
        points={polyline}
        fill="none"
        stroke="#3B82F6"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        style={{ pathLength: pathLen }}
      />
      {pts.map((p, i) => (
        <motion.circle
          key={p.label}
          cx={p.x}
          cy={p.y}
          r={3.5}
          fill="#1E3A5F"
          stroke="#3B82F6"
          strokeWidth={1.5}
          filter="url(#dotGlow)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8 + i * 0.05, duration: 0.3, ease: 'easeOut' }}
        />
      ))}
      {pts.map((p, i) => (
        <text
          key={`lbl-${p.label}`}
          x={p.x}
          y={CHART_H + 16}
          textAnchor="middle"
          fontSize={9}
          fill="#6B7280"
          fontFamily="Inter, sans-serif"
        >
          {i % 2 === 0 ? p.label : ''}
        </text>
      ))}
      <line x1={0} y1={CHART_H} x2={W} y2={CHART_H} stroke="#374151" strokeWidth={1} />
    </svg>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function StatsChartsTrends({ training_data, incident_data }) {
  const trainingData = training_data && training_data.length > 0 ? training_data : DEFAULT_TRAINING;
  const incidentData = incident_data && incident_data.length > 0 ? incident_data : DEFAULT_INCIDENTS;

  const avgCompliance = Math.round(trainingData.reduce((s, d) => s + d.value, 0) / trainingData.length);
  const totalIncidents = incidentData.reduce((s, d) => s + d.value, 0);
  const latestIncident = incidentData[incidentData.length - 1]?.value ?? 0;
  const prevIncident = incidentData[incidentData.length - 2]?.value ?? latestIncident;
  const incidentTrend = latestIncident < prevIncident ? 'down' : latestIncident > prevIncident ? 'up' : 'flat';

  const TrendIcon =
    incidentTrend === 'down'
      ? Icons?.['TrendingDown'] ?? Icons.HelpCircle
      : incidentTrend === 'up'
      ? Icons?.['TrendingUp'] ?? Icons.HelpCircle
      : Icons?.['Minus'] ?? Icons.HelpCircle;

  const ActivityIcon = Icons?.['Activity'] ?? Icons.HelpCircle;
  const ShieldIcon = Icons?.['ShieldCheck'] ?? Icons.Shield;

  return (
    <section className="w-full pt-9 pb-10 px-4 md:px-8">
      <div className="max-w-screen-xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.18 } } }}
        >
          <motion.div
            variants={cardVariants}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl p-8 flex flex-col gap-6 hover:shadow-blue-900/30 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 font-inter">
                  Training Compliance
                </span>
                <span className="text-xl font-semibold text-white font-inter leading-tight">
                  Monthly Rate
                </span>
              </div>
              <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-xl px-4 py-2">
                <ShieldIcon size={16} className="text-blue-400" />
                <span className="text-sm font-semibold text-white font-inter">{avgCompliance}%</span>
                <span className="text-xs text-gray-400 font-inter">avg</span>
              </div>
            </div>
            <div className="w-full pl-6">
              <TrainingBarChart data={trainingData} />
            </div>
            <div className="flex items-center gap-3 pt-1 border-t border-white/5">
              <span className="inline-block w-3 h-3 rounded-sm bg-gradient-to-b from-blue-400 to-blue-800" />
              <span className="text-xs text-gray-400 font-inter">Compliance rate (%) per month</span>
            </div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl p-8 flex flex-col gap-6 hover:shadow-blue-900/30 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 font-inter">
                  Incident Trends
                </span>
                <span className="text-xl font-semibold text-white font-inter leading-tight">
                  12-Month Overview
                </span>
              </div>
              <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-xl px-4 py-2">
                <ActivityIcon size={16} className="text-blue-400" />
                <span className="text-sm font-semibold text-white font-inter">{totalIncidents}</span>
                <span className="text-xs text-gray-400 font-inter">total</span>
              </div>
            </div>
            <div className="w-full pl-6">
              <IncidentLineChart data={incidentData} />
            </div>
            <div className="flex items-center gap-3 pt-1 border-t border-white/5">
              <TrendIcon
                size={14}
                className={
                  incidentTrend === 'down'
                    ? 'text-emerald-400'
                    : incidentTrend === 'up'
                    ? 'text-red-400'
                    : 'text-gray-400'
                }
              />
              <span className="text-xs text-gray-400 font-inter">
                {incidentTrend === 'down'
                  ? 'Incidents trending down — positive safety direction'
                  : incidentTrend === 'up'
                  ? 'Incidents trending up — review required'
                  : 'Incident rate stable'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default StatsChartsTrends;
