import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, FolderGit2, User, FileText, Mail, ArrowLeft } from 'lucide-react';
import { WindowProvider, useWindows, APP_REGISTRY } from './context/WindowContext';
import { useIsMobile } from './hooks/useIsMobile';
import BootScreen from './components/os/BootScreen';
import TopBar from './components/os/TopBar';
import DesktopIcons from './components/os/DesktopIcons';
import Dock from './components/os/Dock';
import WindowFrame from './components/os/WindowFrame';
import Spotlight from './components/os/Spotlight';
import TerminalApp from './components/apps/TerminalApp';
import ProjectsApp from './components/apps/ProjectsApp';
import AboutApp from './components/apps/AboutApp';
import ResumeApp from './components/apps/ResumeApp';
import ContactApp from './components/apps/ContactApp';

const WALLPAPER_GRADIENTS = {
  'obsidian-cyan':
    'radial-gradient(circle at 18% 22%, rgba(34, 211, 238, 0.14), transparent 42%), radial-gradient(circle at 82% 75%, rgba(99, 102, 241, 0.16), transparent 45%), radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.9), #09090b 80%)',
  'emerald-aurora':
    'radial-gradient(circle at 25% 20%, rgba(52, 211, 153, 0.14), transparent 44%), radial-gradient(circle at 78% 72%, rgba(20, 184, 166, 0.13), transparent 46%), radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.88), #09090b 82%)',
  'indigo-nebula':
    'radial-gradient(circle at 22% 28%, rgba(139, 92, 246, 0.16), transparent 44%), radial-gradient(circle at 78% 70%, rgba(56, 189, 248, 0.12), transparent 46%), radial-gradient(circle at 50% 50%, rgba(17, 24, 39, 0.9), #09090b 82%)',
};

const MOBILE_APPS = [
  { id: 'terminal', label: 'Terminal', icon: Terminal, color: 'text-cyan-400' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, color: 'text-emerald-400' },
  { id: 'about', label: 'About Me', icon: User, color: 'text-indigo-400' },
  { id: 'resume', label: 'Resume', icon: FileText, color: 'text-amber-300' },
  { id: 'contact', label: 'Contact', icon: Mail, color: 'text-sky-400' },
];

function renderAppContent(win) {
  switch (win.id) {
    case 'terminal':
      return <TerminalApp />;
    case 'projects':
      return <ProjectsApp payload={win.payload} />;
    case 'about':
      return <AboutApp />;
    case 'resume':
      return <ResumeApp />;
    case 'contact':
      return <ContactApp />;
    default:
      return null;
  }
}

function DesktopOS() {
  const { windows, wallpaper, booted, setBooted, activeAppId, openApp, closeApp } =
    useWindows();
  const isMobile = useIsMobile();

  const activeMobileWin = windows.find((w) => w.id === activeAppId && !w.isMinimized);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#09090b] select-none">
      {/* Static GPU-friendly Wallpaper Layer */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ background: WALLPAPER_GRADIENTS[wallpaper] || WALLPAPER_GRADIENTS['obsidian-cyan'] }}
      />

      {/* Boot Splash */}
      <BootScreen booted={booted} onComplete={() => setBooted(true)} />

      {/* Top Menu Bar */}
      <TopBar />

      {/* Spotlight Search Modal */}
      <Spotlight />

      {isMobile ? (
        /* Mobile OS Layout */
        <main className="relative z-10 h-full pt-14 pb-20 px-3 flex flex-col">
          <AnimatePresence mode="wait">
            {activeMobileWin ? (
              <motion.div
                key={activeMobileWin.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.2 }}
                className="flex-1 min-h-0 rounded-2xl glass-window flex flex-col overflow-hidden"
              >
                <div className="h-10 px-3.5 border-b border-white/10 flex items-center justify-between bg-white/[0.03] shrink-0">
                  <button
                    onClick={() => closeApp(activeMobileWin.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-cyan-300 font-medium cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Home
                  </button>
                  <span className="text-xs font-semibold text-zinc-100">
                    {APP_REGISTRY[activeMobileWin.id]?.title}
                  </span>
                  <div className="w-10" />
                </div>
                <div className="flex-1 min-h-0 overflow-hidden">
                  {renderAppContent(activeMobileWin)}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="mobile-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col justify-center px-4"
              >
                <div className="grid grid-cols-3 gap-4">
                  {MOBILE_APPS.map((app) => {
                    const Icon = app.icon;
                    return (
                      <button
                        key={app.id}
                        onClick={() => openApp(app.id)}
                        className="flex flex-col items-center gap-2 p-3 rounded-2xl glass-bar hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <Icon className={`w-7 h-7 ${app.color}`} />
                        <span className="text-xs font-medium text-zinc-200">
                          {app.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      ) : (
        /* Desktop OS Layout */
        <>
          <DesktopIcons />
          <main className="relative z-20 w-full h-full pointer-events-none">
            <AnimatePresence>
              {windows.map((win) => (
                <div key={win.id} className="pointer-events-auto">
                  <WindowFrame win={win}>{renderAppContent(win)}</WindowFrame>
                </div>
              ))}
            </AnimatePresence>
          </main>
        </>
      )}

      {/* Floating Glass Dock */}
      <Dock />
    </div>
  );
}

export default function App() {
  return (
    <WindowProvider>
      <DesktopOS />
    </WindowProvider>
  );
}
