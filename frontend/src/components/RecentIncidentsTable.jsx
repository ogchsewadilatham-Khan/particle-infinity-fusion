import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const SEVERITY_CONFIG = {
  Critical: { bg: 'bg-red-500/15', text: 'text-red-400', border: 'border-red-500/30', dot: 'bg-red-400' },
  High: { bg: 'bg-orange-500/15', text: 'text-orange-400', border: 'border-orange-500/30', dot: 'bg-orange-400' },
  Medium: { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30', dot: 'bg-amber-400' },
  Low: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30', dot: 'bg-emerald-400' },
};

const STATUS_CONFIG = {
  Open: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/25', dot: 'bg-red-400' },
  'Under Review': { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/25', dot: 'bg-amber-400' },
  Resolved: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/25', dot: 'bg-emerald-400' },
  Closed: { bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/25', dot: 'bg-slate-400' },
};

const INCIDENT_TYPES = ['Near Miss', 'Chemical Spill', 'Equipment Failure', 'Fall Incident', 'Fire Hazard', 'Electrical Fault', 'Manual Handling', 'Toxic Exposure'];
const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'];
const STATUSES = ['Open', 'Under Review', 'Resolved', 'Closed'];
const REPORTER_NAMES = ['James Thornton', 'Sarah Mitchell', 'David Okafor', 'Emma Lindqvist', 'Carlos Mendez', 'Priya Sharma', 'Lena Hoffmann', 'Tom Reeves'];

function generateIncidents() {
  return Array.from({ length: 8 }, (_, i) => ({
    id: `INC-${String(2024100 + i).padStart(7, '0')}`,
    date: new Date(Date.now() - i * 86400000 * Math.ceil(Math.random() * 5)).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    type: INCIDENT_TYPES[i % INCIDENT_TYPES.length],
    severity: SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)],
    status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
    reportedBy: REPORTER_NAMES[i % REPORTER_NAMES.length],
    location: ['Site A - Level 3', 'Warehouse B', 'Production Floor', 'Chemical Storage', 'Rooftop Unit', 'Loading Bay', 'Server Room', 'Maintenance Workshop'][i % 8],
    description: ['Operator reported near-miss with forklift in corridor.', 'Minor chemical leak from storage tank coupling.', 'Conveyor belt emergency stop triggered by jam.', 'Worker slipped on wet surface near break room.', 'Electrical panel overheated during shift change.', 'Loose wiring detected in junction box during inspection.', 'Repetitive strain injury reported after loading operation.', 'Fumes detected in confined maintenance space.'][i % 8],
  }));
}

function SeverityChip({ severity }) {
  const cfg = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG.Low;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {severity}
    </span>
  );
}

function StatusPill({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Closed;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${cfg.dot}`} />
      {status}
    </span>
  );
}

function IncidentModal({ incident, onClose }) {
  const SeverityCfg = SEVERITY_CONFIG[incident.severity] || SEVERITY_CONFIG.Low;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative w-full max-w-lg bg-[#0d1b2e] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
        <div className="p-6 border-b border-white/8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-blue-400/70 mb-1 tracking-widest">{incident.id}</p>
              <h3 className="text-lg font-semibold text-white font-inter">{incident.type}</h3>
              <p className="text-sm text-slate-400 mt-0.5">{incident.location}</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="flex-shrink-0 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/8 transition-colors"
            >
              <Icons.X size={18} />
            </button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-300 leading-relaxed">{incident.description}</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Date', value: incident.date, icon: 'Calendar' },
              { label: 'Reported By', value: incident.reportedBy, icon: 'User' },
            ].map(({ label, value, icon }) => {
              const Ico = Icons[icon] || Icons.HelpCircle;
              return (
                <div key={label} className="bg-white/4 rounded-xl p-3.5 border border-white/8">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Ico size={13} className="text-blue-400" />
                    <span className="text-xs text-slate-500 font-medium">{label}</span>
                  </div>
                  <p className="text-sm text-white font-medium">{value}</p>
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-white/4 rounded-xl p-3.5 border border-white/8">
              <p className="text-xs text-slate-500 font-medium mb-2">Severity</p>
              <SeverityChip severity={incident.severity} />
            </div>
            <div className="flex-1 bg-white/4 rounded-xl p-3.5 border border-white/8">
              <p className="text-xs text-slate-500 font-medium mb-2">Status</p>
              <StatusPill status={incident.status} />
            </div>
          </div>
        </div>
        <div className="px-6 pb-6">
          <div className={`w-full h-1 rounded-full ${SeverityCfg.bg} border ${SeverityCfg.border}`}>
            <div className={`h-full rounded-full ${SeverityCfg.dot}`} style={{ width: incident.severity === 'Critical' ? '100%' : incident.severity === 'High' ? '75%' : incident.severity === 'Medium' ? '50%' : '25%' }} />
          </div>
          <p className="text-xs text-slate-600 mt-2 text-right">Severity indicator</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function RecentIncidentsTable({ incidents: incidentsProp }) {
  const [incidents] = useState(() => incidentsProp && incidentsProp.length > 0 ? incidentsProp : generateIncidents());
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [hoveredRow, setHoveredRow] = useState(null);

  const COLUMNS = [
    { key: 'date', label: 'Date', icon: 'Calendar' },
    { key: 'type', label: 'Type', icon: 'AlertTriangle' },
    { key: 'severity', label: 'Severity', icon: 'ShieldAlert' },
    { key: 'status', label: 'Status', icon: 'Activity' },
    { key: 'reportedBy', label: 'Reported By', icon: 'User' },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full bg-[#0a1628]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent pointer-events-none" />

        <div className="px-6 py-5 border-b border-white/8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/25">
              <Icons.ClipboardList size={16} className="text-blue-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white font-inter">Recent Incidents</h2>
              <p className="text-xs text-slate-500 mt-0.5">{incidents.length} reports · Last 30 days</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400 font-medium">
              <Icons.Eye size={11} />
              View Only
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px]" role="table" aria-label="Recent HSE Incident Reports">
            <thead>
              <tr className="border-b border-white/8 bg-white/3">
                {COLUMNS.map((col) => {
                  const Ico = Icons[col.icon] || Icons.HelpCircle;
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      className="px-6 py-3.5 text-left"
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest">
                        <Ico size={12} className="text-blue-400/60" />
                        {col.label}
                      </span>
                    </th>
                  );
                })}
                <th scope="col" className="px-6 py-3.5 text-right">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident, index) => (
                <motion.tr
                  key={incident.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05, ease: 'easeOut' }}
                  onClick={() => setSelectedIncident(incident)}
                  onMouseEnter={() => setHoveredRow(incident.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for incident ${incident.id}`}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedIncident(incident)}
                  className={`
                    border-b border-white/5 cursor-pointer transition-all duration-200 outline-none
                    ${index % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.02]'}
                    ${hoveredRow === incident.id ? 'bg-blue-500/8 border-blue-500/15' : ''}
                  `}
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-slate-200 font-inter whitespace-nowrap">{incident.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-slate-200 font-medium">{incident.type}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{incident.location}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <SeverityChip severity={incident.severity} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusPill status={incident.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500/30 to-slate-700/50 border border-white/10 flex items-center justify-center flex-shrink-0">
                        <Icons.User size={12} className="text-blue-300" />
                      </div>
                      <span className="text-sm text-slate-300">{incident.reportedBy}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <motion.div
                      animate={{ opacity: hoveredRow === incident.id ? 1 : 0, x: hoveredRow === incident.id ? 0 : 4 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/15 border border-blue-500/25 text-xs text-blue-400 font-medium"
                    >
                      <Icons.ArrowRight size={12} />
                      Details
                    </motion.div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-white/8 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            Showing {incidents.length} of {incidents.length} incidents
          </p>
          <div className="flex items-center gap-1.5">
            {SEVERITIES.map((sev) => {
              const cfg = SEVERITY_CONFIG[sev];
              const count = incidents.filter((i) => i.severity === sev).length;
              return (
                <span key={sev} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {sev}: {count}
                </span>
              );
            })}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedIncident && (
          <IncidentModal
            incident={selectedIncident}
            onClose={() => setSelectedIncident(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default RecentIncidentsTable;
