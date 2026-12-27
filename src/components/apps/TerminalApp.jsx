import { useState, useRef, useEffect } from 'react';
import { useWindows, APP_REGISTRY, WALLPAPERS } from '../../context/WindowContext';
import { portfolioData } from '../../data/portfolioData';
import { virtualFileSystem, HOME_DIR, resolvePath } from '../../data/virtualFileSystem';

const COMMANDS = [
  'help',
  'ls',
  'cd',
  'cat',
  'pwd',
  'whoami',
  'neofetch',
  'open',
  'projects',
  'skills',
  'wallpaper',
  'clear',
  'echo',
  'date',
];

const HOSTNAME = portfolioData.profile.hostname || 'portfolio-os';
const FIRST_NAME = portfolioData.profile.name.split(' ')[0];

const WELCOME_LINES = [
  { type: 'accent', text: `Welcome to ${FIRST_NAME}OS v2.4.0 (portfolio-sh)` },
  {
    type: 'muted',
    text: 'Type "help" for available commands, or "open projects" to launch GUI apps.',
  },
];

export default function TerminalApp() {
  const { openApp, closeApp, cycleWallpaper, setWallpaper } = useWindows();
  const [cwd, setCwd] = useState(HOME_DIR);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState(WELCOME_LINES);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const formatPromptPath = (path) =>
    path.startsWith(HOME_DIR) ? '~' + path.slice(HOME_DIR.length) : path;

  const appendLines = (newLines) => {
    setLines((prev) => [...prev, ...newLines]);
  };

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    const promptPrefix = `${portfolioData.profile.handle}@${HOSTNAME}:${formatPromptPath(cwd)}$`;

    if (!trimmed) {
      appendLines([{ type: 'prompt', text: promptPrefix, cmd: '' }]);
      return;
    }

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const parts = trimmed.match(/(?:[^\s"]+|"[^"]*")+/g) || [];
    const cmd = parts[0]?.toLowerCase();
    const args = parts.slice(1).map((a) => a.replace(/^"|"$/g, ''));

    const out = [{ type: 'prompt', text: promptPrefix, cmd: trimmed }];

    switch (cmd) {
      case 'clear': {
        setLines([]);
        return;
      }
      case 'help': {
        out.push(
          { type: 'accent', text: 'Available Commands:' },
          { type: 'text', text: '  help                 Show this help message' },
          { type: 'text', text: '  ls [path]            List directory contents' },
          { type: 'text', text: '  cd [path]            Change working directory' },
          { type: 'text', text: '  cat <file>           Print file contents from VFS' },
          { type: 'text', text: '  pwd                  Print current working directory' },
          { type: 'text', text: '  whoami               Display user profile summary' },
          { type: 'text', text: '  neofetch             Display system & portfolio info' },
          { type: 'text', text: '  projects             List all portfolio projects' },
          { type: 'text', text: '  skills               List categorized technical skills' },
          { type: 'text', text: '  open <app>           Launch GUI window (projects, about, resume, contact)' },
          { type: 'text', text: '  close <app>          Close a GUI window' },
          { type: 'text', text: '  wallpaper [1|2|3]    Switch desktop wallpaper' },
          { type: 'text', text: '  clear                Clear terminal output' }
        );
        break;
      }
      case 'pwd': {
        out.push({ type: 'text', text: cwd });
        break;
      }
      case 'whoami': {
        const { name, role, location, status, education } = portfolioData.profile;
        out.push(
          { type: 'emerald', text: `${name} — ${role}` },
          { type: 'text', text: `Education: ${education}` },
          { type: 'text', text: `Location:  ${location}` },
          { type: 'muted', text: `Status:    ${status}` }
        );
        break;
      }
      case 'date': {
        out.push({ type: 'text', text: new Date().toString() });
        break;
      }
      case 'echo': {
        out.push({ type: 'text', text: args.join(' ') });
        break;
      }
      case 'ls': {
        const target = resolvePath(cwd, args[0] || '.');
        const node = virtualFileSystem[target];
        if (!node) {
          out.push({ type: 'error', text: `ls: cannot access '${args[0]}': No such file or directory` });
        } else if (node.type === 'file') {
          out.push({ type: 'text', text: args[0] });
        } else {
          const listing = node.children.map((child) => {
            const childPath = target === '/' ? `/${child}` : `${target}/${child}`;
            const isDir = virtualFileSystem[childPath]?.type === 'dir';
            return isDir ? `${child}/` : child;
          });
          out.push({ type: 'accent', text: listing.join('   ') });
        }
        break;
      }
      case 'cd': {
        const target = resolvePath(cwd, args[0] || '~');
        const node = virtualFileSystem[target];
        if (!node) {
          out.push({ type: 'error', text: `cd: no such file or directory: ${args[0]}` });
        } else if (node.type !== 'dir') {
          out.push({ type: 'error', text: `cd: not a directory: ${args[0]}` });
        } else {
          setCwd(target);
        }
        break;
      }
      case 'cat': {
        if (!args[0]) {
          out.push({ type: 'error', text: 'cat: missing file operand' });
          break;
        }
        const target = resolvePath(cwd, args[0]);
        const node = virtualFileSystem[target];
        if (!node) {
          out.push({ type: 'error', text: `cat: ${args[0]}: No such file or directory` });
        } else if (node.type === 'dir') {
          out.push({ type: 'error', text: `cat: ${args[0]}: Is a directory` });
        } else {
          node.content.split('\n').forEach((line) => {
            out.push({ type: 'text', text: line });
          });
        }
        break;
      }
      case 'projects': {
        out.push({ type: 'accent', text: 'Featured Projects (use "open projects" for GUI):' });
        portfolioData.projects.forEach((p) => {
          out.push({
            type: 'text',
            text: `  • ${p.id.padEnd(17)} ${p.title} — ${p.category}`,
          });
        });
        break;
      }
      case 'skills': {
        const skillLabels = {
          core: 'Core',
          dataAndAI: 'Data & AI',
          toolsAndPlatforms: 'Tools & Platforms',
        };
        Object.entries(portfolioData.skills).forEach(([key, items]) => {
          out.push({ type: 'emerald', text: `[${skillLabels[key] || key}]` });
          out.push({ type: 'text', text: `  ${items.join(' · ')}` });
        });
        break;
      }
      case 'neofetch': {
        out.push(
          { type: 'accent', text: `   ___        __ _ __              ____  _____` },
          { type: 'accent', text: `  / _ | ___/ /(_) /___ _____ ___ / __ \\/ ___/` },
          { type: 'accent', text: ` / __ |/ _  / / __/ // / _ \`/___/ /_/ /\\__ \\ ` },
          { type: 'accent', text: `/_/ |_|\\_,_/_/\\__/\\_, /\\_,_/    \\____/____/ ` },
          { type: 'muted', text: `                 /___/                      ` },
          { type: 'emerald', text: `${portfolioData.profile.handle}@${HOSTNAME}` },
          { type: 'text', text: `OS:       ${FIRST_NAME}OS 2.4.0 x86_64` },
          { type: 'text', text: `Kernel:   React 19 + Framer Motion` },
          { type: 'text', text: `Shell:    portfolio-sh (VFS + OS Bridge)` },
          { type: 'text', text: `Role:     ${portfolioData.profile.role}` },
          { type: 'text', text: `Location: ${portfolioData.profile.location}` }
        );
        break;
      }
      case 'open': {
        const target = args[0]?.toLowerCase();
        if (!target) {
          out.push({
            type: 'error',
            text: `Usage: open <${Object.keys(APP_REGISTRY).join('|')}>`,
          });
          break;
        }
        if (APP_REGISTRY[target]) {
          openApp(target);
          out.push({ type: 'emerald', text: `Launched ${APP_REGISTRY[target].title} window.` });
        } else {
          const proj = portfolioData.projects.find((p) => p.id === target);
          if (proj) {
            openApp('projects', { projectId: proj.id });
            out.push({ type: 'emerald', text: `Opened Projects explorer -> ${proj.title}.` });
          } else {
            out.push({
              type: 'error',
              text: `open: unknown app '${target}'. Available: ${Object.keys(APP_REGISTRY).join(', ')}`,
            });
          }
        }
        break;
      }
      case 'close': {
        const target = args[0]?.toLowerCase();
        if (!target || !APP_REGISTRY[target]) {
          out.push({
            type: 'error',
            text: `Usage: close <${Object.keys(APP_REGISTRY).join('|')}>`,
          });
        } else {
          closeApp(target);
          out.push({ type: 'muted', text: `Closed ${APP_REGISTRY[target].title}.` });
        }
        break;
      }
      case 'wallpaper': {
        const arg = args[0];
        if (!arg || arg === 'next') {
          cycleWallpaper();
          out.push({ type: 'emerald', text: 'Cycled desktop wallpaper.' });
        } else {
          const idx = Number(arg) - 1;
          const wp = WALLPAPERS[idx];
          if (wp) {
            setWallpaper(wp.id);
            out.push({ type: 'emerald', text: `Wallpaper set to "${wp.name}".` });
          } else {
            out.push({ type: 'error', text: 'Usage: wallpaper [next | 1 | 2 | 3]' });
          }
        }
        break;
      }
      default: {
        out.push({
          type: 'error',
          text: `portfolio-sh: command not found: ${cmd}. Type "help" for a list of commands.`,
        });
      }
    }

    appendLines(out);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.split(' ');
      if (parts.length === 1) {
        const match = COMMANDS.find((c) => c.startsWith(parts[0]));
        if (match) setInput(match + ' ');
      } else if (parts.length === 2) {
        if (parts[0] === 'open' || parts[0] === 'close') {
          const apps = Object.keys(APP_REGISTRY);
          const match = apps.find((a) => a.startsWith(parts[1]));
          if (match) setInput(`${parts[0]} ${match}`);
        } else {
          const node = virtualFileSystem[cwd];
          const match = node?.children?.find((f) => f.startsWith(parts[1]));
          if (match) setInput(`${parts[0]} ${match}`);
        }
      }
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full flex flex-col bg-black/35 font-mono text-xs sm:text-[13px] text-zinc-200 cursor-text"
    >
      {/* Output area */}
      <div className="flex-1 overflow-y-auto os-scroll p-4 space-y-1">
        {lines.map((line, i) => {
          if (line.type === 'prompt') {
            return (
              <div key={i} className="flex items-center gap-2 flex-wrap">
                <span className="text-emerald-400 font-semibold">{line.text}</span>
                <span className="text-zinc-100">{line.cmd}</span>
              </div>
            );
          }
          const colorClass =
            line.type === 'error'
              ? 'text-rose-400'
              : line.type === 'accent'
              ? 'text-cyan-300'
              : line.type === 'emerald'
              ? 'text-emerald-400'
              : line.type === 'muted'
              ? 'text-zinc-500'
              : 'text-zinc-300';
          return (
            <div key={i} className={`${colorClass} whitespace-pre-wrap break-words leading-relaxed`}>
              {line.text}
            </div>
          );
        })}

        {/* Active input line */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400 font-semibold shrink-0">
            {portfolioData.profile.handle}@{HOSTNAME}:{formatPromptPath(cwd)}$
          </span>
          <input
            ref={inputRef}
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
            className="flex-1 bg-transparent text-zinc-100 focus:outline-none caret-cyan-400"
          />
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Quick command bar */}
      <div className="px-3 py-2 border-t border-white/10 bg-white/[0.02] flex items-center gap-1.5 overflow-x-auto os-scroll shrink-0">
        <span className="text-[10px] text-zinc-500 mr-1 shrink-0">Quick:</span>
        {['neofetch', 'ls', 'open projects', 'open about', 'cat about.md', 'clear'].map(
          (cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
                inputRef.current?.focus();
              }}
              className="px-2 py-0.5 rounded bg-white/5 hover:bg-cyan-400/15 border border-white/10 hover:border-cyan-400/40 text-[11px] text-zinc-300 hover:text-cyan-200 transition-colors shrink-0 cursor-pointer"
            >
              {cmd}
            </button>
          )
        )}
      </div>
    </div>
  );
}
