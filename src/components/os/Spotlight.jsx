import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  FolderGit2,
  User,
  FileText,
  Mail,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useWindows } from '../../context/WindowContext';
import { portfolioData } from '../../data/portfolioData';

export default function Spotlight() {
  const { spotlightOpen, setSpotlightOpen, openApp, cycleWallpaper } = useWindows();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (spotlightOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [spotlightOpen]);

  const items = useMemo(() => {
    const base = [
      {
        id: 'app-terminal',
        title: 'Terminal',
        subtitle: 'Interactive CLI & virtual filesystem',
        icon: Terminal,
        action: () => openApp('terminal'),
      },
      {
        id: 'app-projects',
        title: 'Projects',
        subtitle: 'Explore featured engineering work',
        icon: FolderGit2,
        action: () => openApp('projects'),
      },
      {
        id: 'app-about',
        title: 'About Me',
        subtitle: 'Bio, experience & tech stack',
        icon: User,
        action: () => openApp('about'),
      },
      {
        id: 'app-resume',
        title: 'Resume',
        subtitle: 'View & download CV',
        icon: FileText,
        action: () => openApp('resume'),
      },
      {
        id: 'app-contact',
        title: 'Contact',
        subtitle: 'Email & social links',
        icon: Mail,
        action: () => openApp('contact'),
      },
      {
        id: 'action-wallpaper',
        title: 'Switch Wallpaper',
        subtitle: 'Cycle dark glassmorphic background',
        icon: Sparkles,
        action: () => cycleWallpaper(),
      },
      ...portfolioData.projects.map((p) => ({
        id: `proj-${p.id}`,
        title: p.title,
        subtitle: `Project · ${p.category}`,
        icon: FolderGit2,
        action: () => openApp('projects', { projectId: p.id }),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base.slice(0, 6);
    return base.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [query, openApp, cycleWallpaper]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setSpotlightOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        items.length ? (prev - 1 + items.length) % items.length : 0
      );
    } else if (e.key === 'Enter' && items[selectedIndex]) {
      e.preventDefault();
      items[selectedIndex].action();
      setSpotlightOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {spotlightOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSpotlightOpen(false)}
          className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-sm flex items-start justify-center pt-[16vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg rounded-2xl glass-window overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps, projects, or actions..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/10">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto os-scroll p-2">
              {items.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center py-6">
                  No matching apps or projects found.
                </p>
              ) : (
                items.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.action();
                        setSpotlightOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        active ? 'bg-cyan-400/15 text-white' : 'text-zinc-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-medium truncate">{item.title}</div>
                          <div className="text-[11px] text-zinc-400 truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      {active && <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
