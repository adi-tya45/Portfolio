import { useRef } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';
import { useWindows, APP_REGISTRY } from '../../context/WindowContext';

export default function WindowFrame({ win, children }) {
  const {
    activeAppId,
    focusApp,
    closeApp,
    minimizeApp,
    toggleMaximizeApp,
  } = useWindows();

  const dragControls = useDragControls();
  const constraintsRef = useRef(null);

  const meta = APP_REGISTRY[win.id];
  const isActive = activeAppId === win.id;

  if (win.isMinimized) return null;

  const windowStyle = win.isMaximized
    ? {
        top: 52,
        left: 12,
        right: 12,
        bottom: 76,
        width: 'auto',
        height: 'auto',
        zIndex: win.zIndex,
      }
    : {
        top: meta.defaultPosition.y,
        left: meta.defaultPosition.x,
        width: meta.defaultSize.width,
        height: meta.defaultSize.height,
        maxWidth: 'calc(100vw - 24px)',
        maxHeight: 'calc(100vh - 132px)',
        zIndex: win.zIndex,
      };

  return (
    <>
      {/* Full-viewport drag boundary */}
      <div
        ref={constraintsRef}
        className="fixed inset-x-3 top-13 bottom-20 pointer-events-none"
      />

      <motion.section
        role="dialog"
        aria-label={meta.title}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        drag={!win.isMaximized}
        dragControls={dragControls}
        dragListener={false}
        dragMomentum={false}
        dragConstraints={constraintsRef}
        onPointerDown={() => focusApp(win.id)}
        style={{ ...windowStyle, willChange: 'transform' }}
        className={`fixed rounded-2xl overflow-hidden flex flex-col ${
          isActive ? 'glass-window' : 'glass-window-inactive'
        }`}
      >
        {/* Title Bar (Drag Handle) */}
        <div
          onPointerDown={(e) => {
            focusApp(win.id);
            if (!win.isMaximized) {
              dragControls.start(e);
            }
          }}
          onDoubleClick={() => toggleMaximizeApp(win.id)}
          className="h-10 px-3.5 flex items-center justify-between border-b border-white/10 bg-white/[0.03] select-none cursor-grab active:cursor-grabbing shrink-0"
        >
          {/* Traffic Lights */}
          <div
            className="flex items-center gap-2"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => closeApp(win.id)}
              aria-label={`Close ${meta.title}`}
              className="group w-3 h-3 rounded-full bg-rose-500/85 hover:bg-rose-400 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-2 h-2 text-rose-950 opacity-0 group-hover:opacity-100" />
            </button>
            <button
              onClick={() => minimizeApp(win.id)}
              aria-label={`Minimize ${meta.title}`}
              className="group w-3 h-3 rounded-full bg-amber-400/85 hover:bg-amber-300 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Minus className="w-2 h-2 text-amber-950 opacity-0 group-hover:opacity-100" />
            </button>
            <button
              onClick={() => toggleMaximizeApp(win.id)}
              aria-label={`Maximize ${meta.title}`}
              className="group w-3 h-3 rounded-full bg-emerald-500/85 hover:bg-emerald-400 flex items-center justify-center transition-colors cursor-pointer"
            >
              {win.isMaximized ? (
                <Minimize2 className="w-2 h-2 text-emerald-950 opacity-0 group-hover:opacity-100" />
              ) : (
                <Maximize2 className="w-2 h-2 text-emerald-950 opacity-0 group-hover:opacity-100" />
              )}
            </button>
          </div>

          {/* Window Title */}
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-200 pointer-events-none">
            <span>{meta.title}</span>
            <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline">
              — {meta.subtitle}
            </span>
          </div>

          {/* Spacer for symmetry */}
          <div className="w-12" />
        </div>

        {/* Window Content */}
        <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
      </motion.section>
    </>
  );
}
