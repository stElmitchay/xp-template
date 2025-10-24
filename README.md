# Windows XP Portfolio - Next.js Edition

A modern reimagining of the classic Windows XP portfolio website, rebuilt with Next.js 15, TypeScript, and React best practices.

![Windows XP Desktop](https://mitchivin.com)

## 🎯 Project Overview

This project is a complete rewrite of the Windows XP-style portfolio originally built with vanilla JavaScript. The new version maintains 100% feature parity while adding:

- **Full TypeScript support** for type safety
- **Modern React architecture** with hooks and components
- **Zustand state management** for predictable state updates
- **Better performance** through React optimizations
- **Improved maintainability** with clear separation of concerns
- **Enhanced developer experience** with hot reload and debugging tools

## ✨ Features

### 🖥️ Core Windows XP Experience
- **Boot Sequence** - Authentic Windows XP boot animation with loading screen
- **Login Screen** - Click to log in with animated transitions
- **Desktop Environment** - Full Windows XP desktop with draggable icons
- **Window Management** - Drag, resize, minimize, maximize, and close windows
- **Taskbar** - Functional taskbar with start menu and system tray
- **Start Menu** - Classic Windows XP start menu layout
- **CRT Effect** - Toggleable retro CRT monitor effect

### 📱 Responsive Design
- **Mobile Optimized** - Fully responsive design for phones and tablets
- **Orientation Detection** - Automatic landscape blocking on phones
- **Touch Gestures** - Gesture suppression to prevent unwanted zoom/scroll
- **Real Viewport Height** - Accurate viewport height calculation for mobile browsers

### 💼 Portfolio Features
- **About Me** - Personal information and bio
- **Resume** - Interactive resume viewer
- **Projects** - Showcase of design and development work
- **Contact** - Contact information and social links

## 🛠️ Technology Stack

- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Zustand](https://zustand-demo.pmnd.rs/)** - Lightweight state management
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **CSS Modules** - Scoped component styling
- **Custom XP Fonts** - Authentic Tahoma and MS Sans Serif fonts

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd xp-nextjs

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
xp-nextjs/
├── public/
│   ├── fonts/                    # Windows XP fonts
│   └── images/                   # All UI assets and icons
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Main page
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── boot/                # Boot sequence components
│   │   ├── desktop/             # Desktop and icon components
│   │   ├── taskbar/             # Taskbar components
│   │   ├── start-menu/          # Start menu components
│   │   ├── windows/             # Window system components
│   │   ├── applications/        # Application components
│   │   ├── effects/             # Visual effects (CRT, etc.)
│   │   └── ui/                  # Reusable UI components
│   ├── lib/
│   │   ├── store/               # Zustand state stores
│   │   │   ├── useWindowStore.ts
│   │   │   ├── useSystemStore.ts
│   │   │   └── useDesktopStore.ts
│   │   ├── hooks/               # Custom React hooks
│   │   ├── utils/               # Utility functions
│   │   └── types/               # TypeScript type definitions
│   └── styles/
│       ├── xp/                  # XP-themed CSS modules
│       └── fonts.css            # Font declarations
```

## 🎨 Architecture

### State Management

The application uses **Zustand** for state management, organized into three main stores:

#### WindowStore
Manages all window operations:
- Window creation, closing, minimization, maximization
- Position and size updates
- Z-index and focus management
- Cascade positioning for multiple windows

#### SystemStore
Manages system-level state:
- Boot sequence status
- User login state
- CRT effect toggle
- Fullscreen mode
- Device detection (mobile/tablet/desktop)
- Persistent user preferences

#### DesktopStore
Manages desktop interactions:
- Icon selection (single and multi-select)
- Drag-to-select box
- Desktop focus state

### Component Architecture

Components follow a clear hierarchy:

```
Page
├── BootScreen (on initial load)
├── LoginScreen (after boot)
└── Desktop (after login)
    ├── DesktopIcons
    ├── WindowManager
    │   └── Windows (multiple)
    │       ├── TitleBar
    │       ├── ResizeHandles
    │       └── ApplicationContent
    ├── Taskbar
    │   ├── StartButton
    │   ├── ProgramItems
    │   └── SystemTray
    ├── StartMenu
    └── CRTEffect
```

### Custom Hooks

The project includes several custom hooks:

- `useDraggable` - Window dragging logic
- `useResizable` - Window resizing logic
- `useDevice` - Device type detection
- `useViewport` - Viewport size tracking
- `useOrientation` - Orientation detection

## 🎯 Development

### Key Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

### Adding New Applications

1. Create component in `src/components/applications/`
2. Add desktop icon configuration
3. Register in window store
4. Add to start menu items

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Add any API keys or configuration here
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Customization

- **Colors**: Edit CSS variables in `src/app/globals.css`
- **Fonts**: Replace fonts in `public/fonts/`
- **Images**: Replace assets in `public/images/`
- **Applications**: Add components in `src/components/applications/`

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Known Issues

- [ ] Some CSS animations may stutter on lower-end devices
- [ ] CRT effect can impact performance on mobile
- [ ] Landscape orientation blocking needs testing on tablets

## 🤝 Contributing

This is a portfolio project, but suggestions and feedback are welcome!

## 📄 License

This project is for portfolio purposes. Original Windows XP design is © Microsoft.

## 🙏 Acknowledgments

- Microsoft for the iconic Windows XP design
- Original vanilla JS implementation
- Next.js team for the excellent framework
- Zustand for simple state management

## 📞 Contact

- **Website**: [mitchivin.com](https://mitchivin.com)
- **Email**: mitchellivin@gmail.com
- **GitHub**: [Your GitHub](https://github.com/yourusername)
- **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

Built with ❤️ using Next.js and TypeScript
