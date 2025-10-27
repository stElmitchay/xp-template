# Loggerheads Terminal Icons

Terminal-themed SVG icons designed for the loggerheads blockchain work tracking app.

## Current Icon Set

These icons are currently being used in the desktop:

| Icon | Path | Description | Used For |
|------|------|-------------|----------|
| Session | `/icons/session.svg` | Terminal window with timer and play button | Work session tracker |
| Blockchain | `/icons/blockchain.svg` | Connected blockchain blocks with network lines | Blockchain status dashboard |
| About | `/icons/about.svg` | Terminal window with info symbol | About/documentation page |
| Contact | `/icons/contact.svg` | Terminal window with email envelope | Contact/communication |

## Alternative/Additional Icons

Additional icons available for customization:

| Icon | Path | Description | Suggested Use |
|------|------|-------------|---------------|
| Vault | `/icons/vault.svg` | Safe/vault with combination lock | Work vault/earnings storage |
| USDC | `/icons/usdc.svg` | USDC coin with dollar symbol | Payment/earnings tracking |
| Solana | `/icons/solana.svg` | Solana-inspired network arrows | Solana blockchain connection |
| Terminal | `/icons/terminal.svg` | Classic terminal window with prompt | General CLI/terminal reference |

## Styling

All icons are:
- **Format**: SVG with `currentColor` for easy theming
- **Size**: 64x64 viewBox (scalable)
- **Style**: Monochromatic, terminal-themed line art
- **Color**: Automatically styled via CSS filters in `desktop.module.css`

The icons inherit color from the terminal theme and include:
- Green terminal color (#58d68d) via CSS filter
- Glow effects on hover
- Drop shadows for depth

## Customization

To change an icon, edit `src/components/desktop/Desktop.tsx`:

```typescript
const DESKTOP_ICONS = [
  {
    id: 'session',
    label: '$ session',
    icon: '/icons/session.svg', // Change this path
    programName: 'session',
  },
  // ...
];
```

## Creating New Icons

When creating new icons:
1. Use 64x64 viewBox
2. Use `currentColor` for strokes/fills
3. Keep 2px stroke-width for consistency
4. Use `fill="none"` for outlined shapes
5. Save as SVG in `/public/icons/`
