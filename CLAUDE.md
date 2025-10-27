# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Loggerheads Terminal UI - A Next.js 16 terminal-themed web interface for the loggerheads blockchain work tracking app. Built with modern React patterns, TypeScript, and Zustand state management with a dark terminal aesthetic.

## Development Commands

### Essential Commands
```bash
# Development server with webpack (required due to CSS Module dependencies)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint

# Type checking (no test suite configured)
npx tsc --noEmit
```

Note: This project uses webpack mode explicitly (`--webpack` flag) for both dev and build to ensure proper CSS Module handling.

## Terminal Theme

The UI features a dark terminal aesthetic with:
- **Color Scheme**: Matrix green (`#00ff41`) on dark backgrounds (`#0a0e14`)
- **Typography**: Monospace fonts (Fira Code, JetBrains Mono, Courier New)
- **Visual Effects**: Glow effects, pulsing animations, terminal-style borders
- **Blockchain Colors**: Solana purple (`#9945ff`), USDC blue (`#2775ca`)
- All CSS variables defined in `src/app/globals.css` under `:root`

## Architecture Overview

### State Management with Zustand

The application uses three separate Zustand stores in `src/lib/store/`:

**WindowStore** (`useWindowStore.ts`)
- Manages all window lifecycle operations (open, close, minimize, maximize, restore)
- Handles window positioning with automatic cascade offsets for multiple windows
- Controls z-index stacking and focus management
- Prevents duplicate windows (checks by component type before creating)
- Key pattern: Single window per application component, focused on open/restore

**SystemStore** (`useSystemStore.ts`)
- Manages boot sequence and login state flow
- Controls CRT effect and fullscreen toggles
- Handles device detection (mobile/tablet/desktop) and orientation
- Uses Zustand persist middleware to save `crtEnabled` and `loggedIn` to localStorage
- Key pattern: System-wide state that affects entire UI behavior

**DesktopStore** (`useDesktopStore.ts`)
- Manages desktop icon selection (single/multi-select with Ctrl)
- Handles drag-to-select box rendering
- Controls desktop focus state

### Application Flow

1. **Terminal Boot Sequence**: Shows system initialization messages → `completeBootSequence()`
2. **Terminal Auth Screen**: User authenticates → `login()` → triggers welcome message
3. **Terminal Dashboard**: Dark terminal interface with command shortcuts, terminal windows, status bar

Component hierarchy (from `page.tsx`):
```
Home (conditional rendering based on boot/login state)
├── BootScreen (if !bootComplete)
├── LoginScreen (if bootComplete && !loggedIn)
└── Desktop Environment (if bootComplete && loggedIn)
    ├── Desktop (icons + selection box)
    ├── WindowManager (renders all open windows)
    ├── Taskbar (start menu, program items, system tray)
    └── WelcomeMessage (shows after login)
```

### Custom Hooks Pattern

Located in `src/lib/hooks/`:

- **useDraggable**: Window dragging with bounds checking
- **useResizable**: Window resizing from edges/corners
- **useDevice**: Device type detection (sets SystemStore device state)
- **useViewport**: Real viewport height tracking (mobile browser adjustment)
- **useOrientation**: Orientation detection (triggers landscape blocking on phones)

These hooks are composable and manage their own side effects.

### Window System Architecture

Windows are rendered by `WindowManager` which maps over `useWindowStore` windows array. Each window:
- Has unique ID: `window-${Date.now()}-${Math.random()}`
- References an application component by string name
- Maintains position, size, and state (minimized/maximized/focused)
- Uses cascade positioning: each new window offset by 30px × window count

Window components in `src/components/windows/`:
- `Window.tsx`: Main container with state management
- `TitleBar.tsx`: Drag handle and control buttons
- `ResizeHandles.tsx`: Edge/corner resize functionality

### Application Components

Located in `src/components/applications/`:
- `AboutMe.tsx`, `Resume.tsx`, `Projects.tsx`, `Contact.tsx`

These are content components that render inside windows. To add a new application:
1. Create component in `applications/` directory
2. Add corresponding desktop icon configuration
3. Window creation handled automatically by WindowStore when icon double-clicked

### Mobile Responsiveness

Key considerations:
- **LandscapeBlock** component prevents use on phones in landscape
- **useViewport** hook calculates real viewport height (accounts for mobile browser chrome)
- **useOrientation** detects orientation changes
- Touch gestures suppressed via CSS `touch-action: none` where needed
- Desktop icons and windows adapt to smaller screens

### Asset Organization

- `public/fonts/`: Windows XP fonts (Tahoma, MS Sans Serif)
- `public/images/`: All UI assets including icons, backgrounds, system tray icons
- Assets referenced via `/images/` path (public directory is root)

## Important Patterns

### Path Aliases
- `@/*` maps to `./src/*` (configured in `tsconfig.json`)
- Always use absolute imports: `@/lib/store` not `../../lib/store`

### Client Components
- All interactive components use `'use client'` directive (required for hooks and state)
- Main `page.tsx` is client component due to Zustand and hooks usage

### TypeScript Types
- Centralized in `src/lib/types/`
- `window.ts`: WindowState, WindowConfig, WindowPosition, WindowSize
- `application.ts`: Application-specific types
- `system.ts`: System state types
- Exported via barrel `index.ts`

### CSS Modules
- Component-scoped styles use CSS modules (`.module.css`)
- Global styles in `src/app/globals.css`
- XP-themed styles in `src/styles/xp/`

## Common Development Tasks

### Modifying Boot/Login Sequence
- Boot duration: Change timeout in `BootScreen.tsx`
- Login behavior: Modify `SystemStore.login()` action
- Welcome message: Configure in `WelcomeMessage.tsx`

### Adding System Tray Icons
- Update `SystemTray.tsx` component
- Icons stored in `public/images/`
- Wire up actions to SystemStore toggles

### Changing Window Defaults
- Default sizes/positions: Edit constants in `useWindowStore.ts`
- Cascade offset: Modify `cascadeOffset = windows.length * 30`

### Mobile Optimization
- Landscape blocking: Configure in `LandscapeBlock.tsx`
- Device detection thresholds: Adjust in `useDevice.ts`
- Viewport calculations: Modify `useViewport.ts`

## Next.js Configuration

- App Router (Next.js 15+ pattern)
- Webpack mode enforced via `--webpack` flag in package.json scripts
- TypeScript strict mode enabled
- React 19.2.0 (latest stable)
