# DevDeps — Developer Dependency Installer

## Overview
A cross-platform desktop application that helps developers discover, check, and install common development dependencies with a single click. Built with Tauri v2 for a lightweight, native experience.

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Desktop Framework | **Tauri v2** | Lightweight native shell, Rust backend for system commands |
| Frontend | **React 19 + TypeScript** | UI components and state management |
| Styling | **Tailwind CSS v4** | Utility-first styling via Vite plugin |
| State | **Zustand** | Lightweight store for dependency status tracking |
| Icons | **Lucide React** | Consistent icon set |
| Bundler | **Vite 7** | Fast dev server and build |
| Package Manager | **Bun** | Fast dependency management |

## Project Structure

```
depencyInstaller/
├── src/                    # Frontend (React + TypeScript)
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Root component
│   ├── styles.css          # Global styles + Tailwind imports
│   ├── components/         # UI components (cards, filters, search)
│   ├── registry/           # Dependency definitions (detect, install per platform)
│   ├── store/              # Zustand stores
│   └── types/              # TypeScript type definitions
├── src-tauri/              # Backend (Rust)
│   ├── src/
│   │   ├── main.rs         # Tauri entry point
│   │   └── lib.rs          # Tauri commands (run_command, run_install_command, get_platform)
│   ├── capabilities/       # Tauri v2 permissions (shell access)
│   ├── Cargo.toml          # Rust dependencies
│   └── tauri.conf.json     # App config (window size, bundle settings)
├── project.context.md      # This file
├── package.json            # Frontend dependencies
├── vite.config.ts          # Vite + Tailwind + React config
└── tsconfig.json           # TypeScript config
```

## Architecture

### Dependency Registry
Each installable dependency is defined as a declarative object with:
- **name** / **description** / **icon** / **category**
- **detect()** — shell command to check if installed (e.g. `python --version`)
- **version()** — parse installed version from detect output
- **install** — platform-specific install commands:
  - `windows` → winget / choco / direct download
  - `macos` → brew / direct download
  - `linux` → apt / dnf / pacman / direct download

### Categories
- **Languages** — Python, Node.js, PHP, Rust, Go, Java
- **Package Managers** — npm, pip, conda, UV, pnpm, Composer, Bun
- **GPU / ML** — CUDA, cuDNN, ROCm
- **Tools** — Git, Docker, WSL, CMake
- **Runtimes** — .NET, JRE/JDK

### Rust Backend Commands
- `run_command(program, args)` — Execute a shell command and return stdout/stderr/success
- `run_install_command(program, args)` — Execute an install command (may need elevated privileges)
- `get_platform()` — Returns "windows", "macos", or "linux"

### Frontend State (Zustand)
Tracks per-dependency:
- `status`: "unknown" | "checking" | "installed" | "not_installed" | "installing" | "error"
- `version`: detected version string or null
- `error`: error message if failed

## Development

```bash
# Install dependencies
bun install

# Run in dev mode (starts both Vite + Tauri)
bun run tauri dev

# Build for production
bun run tauri build
```

## Design Principles
- **One-click installs** — minimize friction for developers setting up new machines
- **Detection first** — always check what's already installed before offering actions
- **Cross-platform** — every dependency defines install paths for Windows, macOS, and Linux
- **Non-destructive** — never modify or uninstall existing tools without explicit user action
