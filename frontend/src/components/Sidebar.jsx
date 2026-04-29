import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultSections = [
  {
    id: 'home',
    label: 'Home',
    icon: 'LayoutDashboard',
    active: true,
  },
  {
    id: 'safety',
    label: 'Safety KPIs',
    icon: 'ShieldCheck',
    active: false,
  },
  {
    id: 'incidents',
    label: 'Incidents',
    icon: 'AlertTriangle',
    active: false,
  },
  {
    id: 'training',
    label: 'Training',
    icon: 'GraduationCap',
    active: false,
  },
  {
    id: 'waste',
    label: 'Waste',
    icon: 'Recycle',
    active: false,
  },
  {
    id: 'compliance',
    label: 'Compliance',
    icon: 'ClipboardCheck',
    active: false,
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'BarChart2',
    active: false,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'Settings',
    active: false,
  },
];

function Sidebar({ sections }) {
  const navItems = sections && sections.length > 0 ? sections : defaultSections;
  const [activeId, setActiveId] = useState(
    () => navItems.find((s) => s.active)?.id || navItems[0]?.id
  );
  const [hoveredId, setHoveredId] = useState(null);
  const [tooltipId, setTooltipId] = useState(null);

  const mainItems = navItems.filter(
    (s) => s.id !== 'settings'
  );
  const bottomItems = navItems.filter((s) => s.id === 'settings');

  const renderIcon = (iconName) => {
    const IconComponent = Icons[iconName] || Icons.HelpCircle;
    return <IconComponent size={20} strokeWidth={1.75} />;
  };

  const NavButton = ({ item }) => {
    const isActive = activeId === item.id;
    const isHovered = hoveredId === item.id;

    return (
      <div className="relative flex items-center justify-center">
        <motion.button
          onClick={() => setActiveId(item.id)}
          onMouseEnter={() => {
            setHoveredId(item.id);
            setTooltipId(item.id);
          }}
          onMouseLeave={() => {
            setHoveredId(null);
            setTooltipId(null);
          }}
          aria-label={item.label}
          aria-current={isActive ? 'page' : undefined}
          className="relative flex items-center justify-center w-11 h-11 rounded-2xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F3D73]"
          whileTap={{ scale: 0.92 }}
        >
          {isActive && (
            <motion.div
              layoutId="sidebar-active-pill"
              className="absolute inset-0 rounded-2xl bg-blue-500/20 border border-blue-400/30"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}

          {isHovered && !isActive && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="absolute inset-0 rounded-2xl bg-[#375a89]/50"
              transition={{ duration: 0.15 }}
            />
          )}

          <span
            className={`relative z-10 transition-colors duration-200 ${
              isActive
                ? 'text-blue-300'
                : isHovered
                ? 'text-white'
                : 'text-white/50'
            }`}
          >
            {renderIcon(item.icon)}
          </span>

          {isActive && (
            <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-px w-0.5 h-5 rounded-full bg-blue-400" />
          )}
        </motion.button>

        <AnimatePresence>
          {tooltipId === item.id && (
            <motion.div
              initial={{ opacity: 0, x: -6, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.95 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="absolute left-full ml-3 top-1/2 -translate-y-1/2 pointer-events-none z-50"
            >
              <div className="bg-[#121826] border border-white/10 text-white text-xs font-medium px-3 py-1.5 rounded-xl whitespace-nowrap shadow-xl">
                {item.label}
                <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#121826]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <motion.aside
      initial={{ x: -72, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed left-0 top-0 h-screen w-[72px] z-40 flex flex-col items-center py-5 bg-[#0F3D73] shadow-[4px_0_24px_rgba(0,0,0,0.35)]"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-400/30 mb-6 shrink-0">
        <Icons.ShieldCheck size={18} strokeWidth={2} className="text-blue-300" />
      </div>

      <div className="w-8 h-px bg-white/10 mb-4" />

      <nav className="flex flex-col items-center gap-1 flex-1">
        {mainItems.map((item) => (
          <NavButton key={item.id} item={item} />
        ))}
      </nav>

      <div className="flex flex-col items-center gap-1 mt-2">
        {bottomItems.map((item) => (
          <NavButton key={item.id} item={item} />
        ))}

        <div className="w-8 h-px bg-white/10 my-3" />

        <div className="relative flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label="User profile"
            className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-white/20 hover:border-blue-400/60 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <img
              src="https://placehold.co/150x150/1e3a5f/93c5fd?text=U"
              alt="User avatar"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/150x150/e2e8f0/64748b?text=U';
              }}
            />
          </motion.button>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0F3D73]" />
        </div>
      </div>
    </motion.aside>
  );
}

export default Sidebar;
