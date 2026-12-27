# AdityaOS — Glassmorphic OS Portfolio

A dark-mode, browser-based **Glassmorphic Operating System Portfolio** featuring draggable translucent windows, a `Cmd+K` / `Ctrl+K` Spotlight launcher, switchable wallpapers, a responsive mobile OS layout, and an interactive **Terminal** that can inspect a virtual filesystem and launch GUI apps.

## Features

- **Glassmorphic Desktop OS**: Draggable, minimizable, and maximizable windows with z-index focus management, a top status bar, desktop shortcuts, and a floating dock.
- **Interactive Terminal (`portfolio-sh`)**: Built-in CLI with command history (`↑`/`↓`), `Tab` autocomplete, `Ctrl+L` clear, a virtual filesystem (`/home/aditya/...`), and an OS bridge to open or close GUI windows directly from commands.
- **Spotlight Search (`⌘K` / `Ctrl+K`)**: Keyboard-navigable quick launcher for apps, projects, and wallpaper switching.
- **Switchable Dark Wallpapers**: Cycle between *Obsidian Cyan*, *Emerald Aurora*, and *Indigo Nebula* from the top bar, Spotlight, or Terminal.
- **Responsive Mobile OS Mode**: Automatically switches to a mobile-friendly app grid and full-screen app views on smaller screens.
- **Centralized Content**: All personal info, skills, projects, achievements, and links live in `src/data/portfolioData.js`.

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: `lucide-react`
- **Fonts**: Inter & JetBrains Mono

## Terminal Commands

| Command | Description |
| --- | --- |
| `help` | List all available commands |
| `ls [path]` | List directory contents in the virtual filesystem |
| `cd [path]` | Change working directory |
| `cat <file>` | Read a file (e.g. `cat about.md`, `cat skills.json`) |
| `whoami` / `neofetch` | Display profile and system summary |
| `projects` / `skills` | Print projects or categorized skills |
| `open <app \| projectId>` | Launch a GUI window (`projects`, `about`, `resume`, `contact`, or a project ID like `open statguru`) |
| `close <app>` | Close an open GUI window |
| `wallpaper [next \| 1 \| 2 \| 3]` | Switch the desktop wallpaper |
| `clear` | Clear terminal output |

## Project Structure

```text
src/
├── data/
│   ├── portfolioData.js      # Centralized bio, projects, skills, links & achievements
│   └── virtualFileSystem.js  # Virtual filesystem derived from portfolioData
├── context/
│   └── WindowContext.jsx     # Window state, z-index focus, wallpapers & Spotlight
├── components/
│   ├── os/                   # BootScreen, TopBar, DesktopIcons, Dock, WindowFrame, Spotlight
│   └── apps/                 # TerminalApp, ProjectsApp, AboutApp, ResumeApp, ContactApp
├── hooks/
│   └── useIsMobile.js        # Desktop vs Mobile OS breakpoint hook
├── App.jsx
└── index.css
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

## Customization

Edit `src/data/portfolioData.js` to update your name, bio, social links, skills, projects, and achievements. The virtual filesystem and all GUI apps read from it automatically.

## Deployment

Configured for zero-config static deployment on **Vercel** via `vercel.json` (`npm run build` → `dist/`). You can also deploy `dist/` to Netlify, Cloudflare Pages, or GitHub Pages.
