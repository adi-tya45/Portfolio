import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, FolderGit2, User, FileText, Mail } from 'lucide-react';
import { useWindows } from '../../context/WindowContext';

const DOCK_ITEMS = [
  { id: 'terminal', label: 'Terminal', icon: Terminal, color: 'text-cyan-400' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, color: 'text-emerald-400' },
  { id: 'about', label: 'About Me', icon: User, color: 'text-indigo-400' },
  { id: 'resume', label: 'Resume', icon: FileText, color: 'text-amber-300' },
  { id: 'contact', label: 'Contact', icon: Mail, color: 'text-sky-400' },
];

export default function Dock() {
  const { windows, activeAppId, toggleDockApp } = useWindows();
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50">
      <nav
        aria-label="Application Dock"
        className="glass-bar rounded-2xl px-3 py-2 flex items-end gap-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const win = windows.find((w) => w.id === item.id);
          const isOpen = Boolean(win);
          const isActive = activeAppId === item.id && !win?.isMinimized;
          const isHovered = hoveredId === item.id;

          return (
            <div key={item.id} className="relative flex flex-col items-center">
              {/* Tooltip */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-9 px-2.5 py-1 rounded-lg bg-zinc-900/95 border border-white/15 text-[11px] font-medium text-zinc-100 whitespace-nowrap shadow-xl pointer-events-none"
                >
                  {item.label}
                </motion.div>
              )}

              <motion.button
                onClick={() => toggleDockApp(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ y: -6, scale: 1.16 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white/15 border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                    : 'bg-white/[0.06] border-white/10 hover:bg-white/12'
                }`}
                aria-label={item.label}
              >
                <Icon className={`w-5 h-5 ${item.color}`} />
              </motion.button>

              {/* Active / Open indicator dot */}
              <div className="h-1.5 flex items-center justify-center mt-1">
                {isOpen && (
                  <span
                    className={`rounded-full transition-all ${
                      isActive
                        ? 'w-3 h-1 bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                        : 'w-1 h-1 bg-zinc-400'
                    }`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
