import { Terminal, FolderGit2, User, FileText, Mail } from 'lucide-react';
import { useWindows } from '../../context/WindowContext';

const DESKTOP_SHORTCUTS = [
  { id: 'terminal', label: 'Terminal', icon: Terminal, accent: 'text-cyan-400' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, accent: 'text-emerald-400' },
  { id: 'about', label: 'About Me', icon: User, accent: 'text-indigo-400' },
  { id: 'resume', label: 'Resume.pdf', icon: FileText, accent: 'text-amber-300' },
  { id: 'contact', label: 'Contact', icon: Mail, accent: 'text-sky-400' },
];

export default function DesktopIcons() {
  const { openApp } = useWindows();

  return (
    <div className="fixed top-16 left-5 z-10 flex flex-col gap-3 select-none">
      {DESKTOP_SHORTCUTS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => openApp(item.id)}
            onDoubleClick={() => openApp(item.id)}
            className="group flex flex-col items-center gap-1.5 w-20 p-2 rounded-xl hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
          >
            <div className="w-11 h-11 rounded-xl glass-bar flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg">
              <Icon className={`w-5 h-5 ${item.accent}`} />
            </div>
            <span className="text-[11px] font-medium text-zinc-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] text-center leading-tight">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
