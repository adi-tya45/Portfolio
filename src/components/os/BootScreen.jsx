import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function BootScreen({ booted, onComplete }) {
  useEffect(() => {
    if (booted) return;
    const timer = setTimeout(() => {
      onComplete();
    }, 1200);
    return () => clearTimeout(timer);
  }, [booted, onComplete]);

  return (
    <AnimatePresence>
      {!booted && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          onClick={onComplete}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090b] cursor-pointer select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="w-16 h-16 rounded-2xl glass-window flex items-center justify-center border border-cyan-400/30 shadow-[0_0_40px_rgba(34,211,238,0.18)]">
              <Terminal className="w-8 h-8 text-cyan-400" />
            </div>

            <div className="text-center">
              <p className="text-sm font-semibold tracking-wider uppercase text-zinc-200">
                {portfolioData.profile.name.split(' ')[0]}OS
              </p>
              <p className="text-xs font-mono text-zinc-500 mt-1">
                Initializing glassmorphic environment...
              </p>
            </div>

            <div className="w-44 h-1 rounded-full bg-zinc-800/80 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.05, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
              />
            </div>

            <span className="text-[11px] font-mono text-zinc-600">
              Click anywhere to skip
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
