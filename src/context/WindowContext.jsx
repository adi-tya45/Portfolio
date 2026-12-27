import { createContext, useContext, useState, useCallback, useEffect } from 'react';

export const WALLPAPERS = [
  {
    id: 'obsidian-cyan',
    name: 'Obsidian Cyan',
    description: 'Deep charcoal with subtle cyan & indigo radial mesh',
  },
  {
    id: 'emerald-aurora',
    name: 'Emerald Aurora',
    description: 'Midnight slate with electric emerald & teal aura',
  },
  {
    id: 'indigo-nebula',
    name: 'Indigo Nebula',
    description: 'Obsidian void with deep violet & slate glow',
  },
];

export const APP_REGISTRY = {
  terminal: {
    id: 'terminal',
    title: 'Terminal',
    subtitle: 'portfolio-sh',
    defaultSize: { width: 720, height: 460 },
    defaultPosition: { x: 110, y: 76 },
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    subtitle: 'Explorer',
    defaultSize: { width: 820, height: 540 },
    defaultPosition: { x: 160, y: 92 },
  },
  about: {
    id: 'about',
    title: 'About Me',
    subtitle: 'Profile & Stack',
    defaultSize: { width: 680, height: 500 },
    defaultPosition: { x: 210, y: 84 },
  },
  resume: {
    id: 'resume',
    title: 'Resume',
    subtitle: 'CV Viewer',
    defaultSize: { width: 700, height: 540 },
    defaultPosition: { x: 250, y: 72 },
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    subtitle: 'Links & Mail',
    defaultSize: { width: 540, height: 440 },
    defaultPosition: { x: 300, y: 110 },
  },
};

const WindowContext = createContext(null);

export function WindowProvider({ children }) {
  const [windows, setWindows] = useState([
    {
      id: 'terminal',
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      payload: null,
    },
  ]);
  const [activeAppId, setActiveAppId] = useState('terminal');
  const [topZ, setTopZ] = useState(11);
  const [wallpaper, setWallpaper] = useState(WALLPAPERS[0].id);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [booted, setBooted] = useState(false);

  const cycleWallpaper = useCallback(() => {
    setWallpaper((prev) => {
      const idx = WALLPAPERS.findIndex((w) => w.id === prev);
      return WALLPAPERS[(idx + 1) % WALLPAPERS.length].id;
    });
  }, []);

  const focusApp = useCallback(
    (appId) => {
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) =>
          prev.map((w) =>
            w.id === appId ? { ...w, isMinimized: false, zIndex: nextZ } : w
          )
        );
        return nextZ;
      });
      setActiveAppId(appId);
    },
    []
  );

  const openApp = useCallback(
    (appId, payload = null) => {
      if (!APP_REGISTRY[appId]) return false;
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const exists = prev.find((w) => w.id === appId);
          if (exists) {
            return prev.map((w) =>
              w.id === appId
                ? {
                    ...w,
                    isOpen: true,
                    isMinimized: false,
                    zIndex: nextZ,
                    payload: payload ?? w.payload,
                  }
                : w
            );
          }
          return [
            ...prev,
            {
              id: appId,
              isOpen: true,
              isMinimized: false,
              isMaximized: false,
              zIndex: nextZ,
              payload,
            },
          ];
        });
        return nextZ;
      });
      setActiveAppId(appId);
      return true;
    },
    []
  );

  const closeApp = useCallback(
    (appId) => {
      setWindows((prev) => {
        const next = prev.filter((w) => w.id !== appId);
        if (activeAppId === appId) {
          const visible = next
            .filter((w) => !w.isMinimized)
            .sort((a, b) => b.zIndex - a.zIndex);
          setActiveAppId(visible[0]?.id ?? null);
        }
        return next;
      });
    },
    [activeAppId]
  );

  const minimizeApp = useCallback(
    (appId) => {
      setWindows((prev) => {
        const next = prev.map((w) =>
          w.id === appId ? { ...w, isMinimized: true } : w
        );
        if (activeAppId === appId) {
          const visible = next
            .filter((w) => !w.isMinimized)
            .sort((a, b) => b.zIndex - a.zIndex);
          setActiveAppId(visible[0]?.id ?? null);
        }
        return next;
      });
    },
    [activeAppId]
  );

  const toggleMaximizeApp = useCallback((appId) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === appId ? { ...w, isMaximized: !w.isMaximized } : w
      )
    );
  }, []);

  const toggleDockApp = useCallback(
    (appId) => {
      const existing = windows.find((w) => w.id === appId);
      if (!existing) {
        openApp(appId);
        return;
      }
      if (existing.isMinimized) {
        focusApp(appId);
        return;
      }
      if (activeAppId === appId) {
        minimizeApp(appId);
      } else {
        focusApp(appId);
      }
    },
    [windows, activeAppId, openApp, focusApp, minimizeApp]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <WindowContext.Provider
      value={{
        windows,
        activeAppId,
        wallpaper,
        setWallpaper,
        cycleWallpaper,
        spotlightOpen,
        setSpotlightOpen,
        booted,
        setBooted,
        openApp,
        closeApp,
        minimizeApp,
        toggleMaximizeApp,
        focusApp,
        toggleDockApp,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export function useWindows() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error('useWindows must be used inside WindowProvider');
  return ctx;
}
