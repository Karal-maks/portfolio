# KARAL MAKS T — Portfolio Website

Interactive, GPU-accelerated portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Quick Start (Windows)

### Option 1: One-Click Launcher
Double-click `start_portfolio.bat` inside this folder. It automatically installs dependencies (if missing), opens your browser, and starts the local server at:
`http://127.0.0.1:5173/`

### Option 2: Terminal / PowerShell
```powershell
cd portfolio
npm install
npm run dev
```

## Production Build & Preview
```powershell
npm run build
npm run preview
```

## Project Structure
- `src/data/portfolioData.ts` — Profile, stats, skills, timeline, and all 12 projects
- `src/App.tsx` — Main layout, scroll parallax animations, and section wiring
- `src/components/BootLoader.tsx` — Cinematic intro preloader
- `src/components/NeuralCanvas.tsx` — Interactive particle & signal wave background
- `src/components/CursorAura.tsx` — Ambient spring cursor glow
- `src/components/Navbar.tsx` — Floating pill nav & scroll progress bar
- `src/components/ProjectCard.tsx` — 3D tilt & radial spotlight project cards
- `src/components/FileLaunchOverlay.tsx` — High-graphics 3D repository vault launch animation
- `src/components/ProjectDetailView.tsx` — Full-page project view, live terminal runner & `git clone` guide
- `src/components/SignalLab.tsx` — Live PPG, FOC SVPWM & AES CPA masking oscilloscope
- `src/components/BackToTop.tsx` — Floating scroll-progress back-to-top button
