## Wails Project Template

This is my personal template for building desktop apps with a Go backend (Wails) and a modern React + Vite + TypeScript + Tailwind CSS frontend.

Use this repository as a starting point for new projects. It comes with sane defaults, fast DX, and a minimal, clean setup.

## Tech Stack

- Wails v2 (Go) for desktop app runtime and native packaging
- Vite 7 for lightning‑fast dev/build
- React 19 with @vitejs/plugin-react-swc
- TypeScript 5.9 (moduleResolution: bundler)
- Tailwind CSS 4 with @tailwindcss/vite
- Helpful UI/dev libs: radix UI slot, lucide-react, class-variance-authority, clsx, react-hook-form, zod

## Prerequisites

- Go (compatible with Wails v2)
- Wails CLI installed
- Node.js 18+ and your preferred package manager (pnpm preferred; npm works too)

## Getting Started

1. Clone this template and install frontend deps:

```sh
pnpm i --dir frontend
# or: (cd frontend && npm install)
```

2. Live development (two terminals):

- Terminal A (root):

```sh
wails dev
```

- Terminal B (frontend):

```sh
cd frontend
pnpm dev  # or: npm run dev
```

The frontend dev server will be available at http://localhost:34115 during Wails dev.

## Building

To produce a redistributable build:

```sh
wails build
```

Check the [scripts](scripts) directory for convenience scripts to build on different platforms and for Wails CLI installation helpers.

## Project Structure

- root: Go/Wails app entrypoints (main.go, app.go) and config (wails.json)
- frontend: Vite + React + TS + Tailwind app
  - src: application source (React components, hooks, etc.)
  - vite.config.ts: Vite config with React SWC and Tailwind plugin
  - tsconfig.json / tsconfig.node.json: TypeScript config (moduleResolution set to "bundler")

## Notes & Conventions

- Path alias: '@' → 'frontend/src' (configured in vite and tsconfig)
- Tailwind v4 is zero‑config and integrated via @tailwindcss/vite
- TypeScript is set to use "bundler" module resolution to properly resolve ESM typings like @tailwindcss/vite

## Author

James Tsang (jtsang4)
