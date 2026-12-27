import { useState, useEffect } from 'react';
import { Search, Sparkles, Terminal, Wifi, Battery } from 'lucide-react';
import { useWindows, APP_REGISTRY, WALLPAPERS } from '../../context/WindowContext';
import { portfolioData } from '../../data/portfolioData';

export default function TopBar() {
  const { activeAppId, cycleWallpaper, wallpaper, setSpotlightOpen, openApp } = useWindows();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(interval);
  }, []);

  const activeTitle = activeAppId ? APP_REGISTRY[activeAppId]?.title : 'Desktop';
  const currentWallpaper = WALLPAPERS.find((w) => w.id === wallpaper);
  const firstName = portfolioData.profile.name.split(' ')[0];

  const formattedTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const formattedDate = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="fixed top-2.5 left-3 right-3 z-50 h-9 px-3.5 rounded-xl glass-bar flex items-center justify-between text-xs text-zinc-300 select-none">
      {/* Left: OS Brand & Active App */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => openApp('about')}
          className="flex items-center gap-1.5 font-semibold text-zinc-100 hover:text-cyan-300 transition-colors cursor-pointer"
          title="About AdityaOS"
        >
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>{firstName}OS</span>
        </button>

        <span className="text-zinc-600">/</span>

        <span className="font-medium text-zinc-200 truncate">{activeTitle}</span>
      </div>

      {/* Right: Quick Controls & Clock */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setSpotlightOpen(true)}
          className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          title="Open Spotlight (Ctrl+K / Cmd+K)"
        >
          <Search className="w-3 h-3 text-cyan-400" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden md:inline-block text-[10px] font-mono px-1 py-0.2 rounded bg-black/40 text-zinc-400 border border-white/10">
            ⌘K
          </kbd>
        </button>

        <button
          onClick={cycleWallpaper}
          className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/10 text-zinc-300 hover:text-cyan-300 transition-colors cursor-pointer"
          title={`Switch Wallpaper (${currentWallpaper?.name})`}
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden lg:inline text-[11px] text-zinc-400">
            {currentWallpaper?.name}
          </span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-zinc-400 pl-1 border-l border-white/10">
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-3.5 h-3.5" />
        </div>

        <div className="font-mono text-[11px] text-zinc-200 pl-1 border-l border-white/10 whitespace-nowrap">
          <span className="hidden sm:inline text-zinc-400 mr-1.5">{formattedDate}</span>
          <span>{formattedTime}</span>
        </div>
      </div>
    </header>
  );
}
