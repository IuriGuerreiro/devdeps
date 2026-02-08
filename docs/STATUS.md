# DevDeps — Project Status

> Last updated: 2026-02-08

## Completed

### Project Setup
- [x] Tauri v2 project scaffolded with React 19 + TypeScript
- [x] Bun as package manager
- [x] Tailwind CSS v4 configured via Vite plugin
- [x] Zustand state management installed and configured
- [x] Lucide React icons installed
- [x] Tauri shell plugin added (Rust + JS) for running system commands
- [x] Tauri capabilities configured (shell:allow-execute, shell:allow-spawn, etc.)
- [x] Git repo initialized and pushed to GitHub

### Rust Backend
- [x] `run_command(program, args)` — Executes shell commands, returns stdout/stderr/success
- [x] `run_install_command(program, args)` — Executes install commands (same as run_command, prepared for future elevated privilege handling)
- [x] `get_platform()` — Returns "windows", "macos", or "linux"
- [x] Cross-platform command execution (cmd /C on Windows, sh -c on Unix)

### Frontend Architecture
- [x] TypeScript types defined (`Dependency`, `DependencyState`, `Category`, `Platform`)
- [x] Zustand store with per-dependency state tracking (status, version, error)
- [x] Search and category filter state management

### Dependency Registry
- [x] Declarative registry with 22 dependencies defined:
  - **Languages (6):** Python, Node.js, Rust, Go, PHP, Java
  - **Package Managers (9):** npm, pnpm, Bun, pip, UV, Conda, Composer, Cargo
  - **GPU / ML (2):** NVIDIA CUDA Toolkit, NVIDIA Driver
  - **Tools (4):** Git, Docker, CMake, VS Code
  - **Runtimes (2):** .NET SDK, Deno
- [x] Each dependency has detect commands, version parsing, and platform-specific install commands
- [x] Install commands use winget (Windows), Homebrew (macOS), apt/scripts (Linux)

### UI Components
- [x] `Header` — App branding + search input
- [x] `CategoryFilter` — Pill-style category tabs (All, Languages, Package Managers, etc.)
- [x] `DependencyCard` — Shows name, icon, description, status badge, install/check button, website link
- [x] `DependencyGrid` — Responsive grid grouped by category, with search + filter support
- [x] `StatusBar` — Platform display, installed count, "Scan All" button

### Styling
- [x] Dark theme with custom color tokens (surface, accent, success, danger, etc.)
- [x] Custom scrollbar styling
- [x] Responsive grid layout (1 / 2 / 3 columns)

## In Progress

_Nothing currently in progress._

## Planned / TODO

- [ ] Test full Tauri build (`bun run tauri dev`)
- [ ] Add proper SVG/image icons instead of emojis for dependencies
- [ ] Add "Update" action for already-installed dependencies
- [ ] Add install method selector (e.g., choose between winget vs choco on Windows)
- [ ] Add terminal output panel to show install progress in real-time
- [ ] Add dependency groups / presets (e.g., "Web Dev Stack", "Data Science Stack")
- [ ] Add settings page (default package manager per platform, theme toggle)
- [ ] Add auto-scan on app launch
- [ ] Add update checking (detect if newer version available)
- [ ] Add uninstall support
- [ ] Proper app icon
- [ ] Package and distribute (Windows installer, macOS dmg, Linux AppImage)
