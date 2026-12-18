# Garland Unogwu | Frontend Engineer Portfolio

Personal portfolio built with **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, styled around an editorial light design system with crisp hairlines, zero generic gradients, and keyboard-first navigation.

## Highlights

* **Editorial Light Design System:** Warm stone canvas (`#F4F1EA`), deep charcoal ink (`#141413`), Swiss vermilion accent (`#D9381E`), and intentional typography pairing (`Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`).
* **Bespoke Navigation:** Minimal top identity ledger with live `WAT` clock, spring-animated bottom floating section dock, and a searchable `⌘K` / `Ctrl+K` command palette.
* **Browser-Framed Case Studies:** Real project screenshots with inline screen switchers, category filtering, discriminated media types, and a keyboard-accessible lightbox (`Esc`, `←`, `→`).
* **Interactive Craft Sandboxes:** Self-contained Framer Motion spring physics preview and a live W3C WCAG 2.1 contrast ratio calculator for the site's color tokens.
* **Strict TypeScript Architecture:** Layered separation across `types/`, `data/`, `hooks/`, `utils/`, and feature-grouped `components/`.

## Project Structure

```text
src/
├── assets/
│   ├── profile/              # Editorial portrait
│   └── projects/             # Screenshots grouped by project slug
├── components/
│   ├── craft/                # CraftSection, CapabilitiesMatrix, MotionSandbox, ContrastAuditCard
│   ├── layout/               # TopLedger, FloatingDock, Footer, CommandPalette
│   ├── projects/             # ProjectsSection, FeaturedProjectRow, ArchiveProjectCard, ProjectLightbox
│   └── sections/             # Hero, Contact
├── data/                     # Domain-split data modules (profile, navigation, projects, capabilities)
├── hooks/                    # useActiveSection, useClipboard, useKeyboardShortcut, useToast
├── types/                    # Strict TypeScript interfaces & discriminated unions
├── utils/                    # Pure W3C WCAG 2.1 luminance & contrast helpers
├── App.tsx
└── main.tsx
```

## Scripts

```bash
npm run dev        # Start local Vite dev server
npm run typecheck  # Run strict TypeScript check (tsc --noEmit)
npm run lint       # Run ESLint with typescript-eslint
npm run build      # Typecheck and build production bundle
npm run preview    # Preview production bundle locally
```
