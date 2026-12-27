# OrbitSlide

<p align="center"><img src="public/logo.svg" width="72" height="72" alt="OrbitSlide logo" /></p>

**Windows desktop display player that rotates configured web pages using Electron `WebContentsView` instances and persistent per-slide session profiles.**

![Version](https://img.shields.io/badge/Version-1.0.0-0969DA)
![Platform](https://img.shields.io/badge/Platform-Windows_x64-0078D4?logo=windows&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-45-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3.5-646CFF?logo=vite&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-sql.js-003B57?logo=sqlite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

Designed for control-room wallboards, NOC screens, and office TV kiosks that need multiple dashboards (such as Pelindo monitoring and shift-display views) cycling on one display. **Contact:** [Pratama Putra](https://github.com/pratama1246) · [Issues](https://github.com/pratama1246/OrbitSlide/issues) · [Releases](https://github.com/pratama1246/OrbitSlide/releases).

---

## Quick Start

Download a packaged installer from [GitHub Releases](https://github.com/pratama1246/OrbitSlide/releases), or build locally on Windows x64 (`Node.js >=22.12.0` required by locked Electron):

```powershell
git clone https://github.com/pratama1246/OrbitSlide.git
cd OrbitSlide

npm ci
npm run build
npm run package
# Output: release/OrbitSlide-Setup-1.0.0.exe
```

Use `npm run package:dir` for an unpacked directory under `release/`, or `npm run dev` for interactive development (use a test Windows profile if existing slides point to live dashboards).

---

## Practical Use Cases & Core Capabilities

- **Wallboards, NOCs & Kiosks:** Rotates active web slides in `sort_order` with configurable per-slide durations (default `15s`). Renders a local standby screen when no slides are active.
- **Persistent Session Profiles:** Assigns each slide an Electron `session_profile` partition so separate sites retain cookies and login state independently.
- **Interaction-Aware Pause:** Moving the pointer onto an active website pauses rotation and resumes after `idle_timeout_seconds` (default `30s`). Manual pauses remain paused until resumed explicitly.
- **View Lifecycle Controls:** Per-slide `keep_alive` and `reload_interval` settings manage background views and periodic reloads.
- **Localization & Windows Startup:** Supports Indonesian/English UI, theme selection, fullscreen-on-launch, and launch-at-login. For Task Scheduler kiosk startup, use `scripts/setup-windows-kiosk.ps1 -InstallTask` (see [`scripts/README-KIOSK.md`](scripts/README-KIOSK.md)); running the script without flags only prints guidance.

---

## Known Operational Trade-offs & Caveats

1. **Session Expiry & Backup Sensitivity:** Persistent Electron partitions do not bypass target-site SSO, MFA, or session timeouts. Backups of `userData` (`orbitslide.db` and session partitions) can contain authenticated cookies and must be protected as account data.
2. **Not Offline-First / Not Zero-Telemetry:** Slide configuration is stored locally in SQLite (`sql.js`), but displayed websites require network access and the explicit update-check action connects to GitHub Releases.
3. **Certificate Bypass Default:** `ignore_certificate_errors` defaults to `true` in source; the main-process bypass is restricted to private/local hosts. Review this setting with the network owner.
4. **No Automated Test Script:** `package.json` does not define a test script. Validate slide creation, rotation, pause/resume, keyboard focus behavior, and persistence interactively after builds.

---

## System Architecture

```mermaid
flowchart LR
    UI["React Settings & Player UI"] --> Bridge["Preload IPC Bridge"]
    Bridge --> Main["Electron Main Process"]
    Main --> DB[("sql.js SQLite (orbitslide.db)")]
    Main --> Scheduler["Slide Scheduler"]
    Scheduler --> Views["WebContentsView Manager"]
    Views --> Sites["Configured Websites & Session Partitions"]
    Main --> Standby["Local Standby Page"]
    Main -->|"manual update check"| GitHub["GitHub Releases"]
```

---

## Repository Structure

```text
OrbitSlide/
├── public/                    # Favicon, icons, and logo.svg
├── resources/icons/           # Windows installer and tray icons
├── scripts/
│   ├── README-KIOSK.md        # Windows Task Scheduler kiosk guide
│   └── setup-windows-kiosk.ps1
├── src/
│   ├── main/                  # Lifecycle, database, scheduler, viewManager, standbyPage
│   ├── preload/               # Renderer IPC bridge
│   ├── renderer/              # React 19 interface, components, and i18n
│   └── types/                 # Shared slide, settings, and runtime types
├── LICENSE                    # MIT License
├── PRIVACY.md                 # Privacy notice
├── TERMS.md                   # Terms of use
├── package.json               # Scripts and electron-builder NSIS config
└── package-lock.json          # Locked dependency versions
```

---

## Keyboard Shortcuts & Configuration

### Keyboard Shortcuts (`src/main/viewManager.ts`)

| Context | Shortcut | Action |
| --- | --- | --- |
| UI or website view | `F11` / `Escape` | Toggle fullscreen / escape handling |
| UI or website view | `F5` or `Ctrl+R` | Reload active slide |
| UI or website view | `Ctrl+0` | Reset zoom for the focused view |
| OrbitSlide UI | `Space` | Toggle play/pause |
| OrbitSlide UI | `Left` / `Right` Arrow | Previous / next slide |
| OrbitSlide UI | `S` | Open Settings |
| Inside a website | `Alt+Left` / `Alt+Right` | Previous / next slide |
| Inside a website | `Alt+S` | Open Settings |

### Configuration & Storage Reference

| Setting / Item | Default / Source | Purpose |
| --- | --- | --- |
| `duration`, `is_active`, `sort_order` | Slide fields (`15s` default) | Rotation timing, participation, and order |
| `session_profile` | Per slide | Persistent Electron cookie/storage partition |
| `keep_alive`, `reload_interval` | Per slide | Background view retention and reload schedule |
| `idle_timeout_seconds` | `30` | Idle delay before interaction pause resumes |
| `auto_start_monitoring`, `start_fullscreen`, `launch_on_startup` | `true`, `false`, `false` | Launch and rotation defaults (after user sign-in) |
| `theme`, `language` | User setting | Theme and Indonesian/English UI |
| `ignore_certificate_errors` | `true` (private/local hosts only) | Local certificate handling in main process |
| `userData` / `orbitslide.db` | `app.getPath('userData')` | Stop monitoring, exit app, and back up the full folder |

---

## Legal & Notices

See [`PRIVACY.md`](PRIVACY.md), [`TERMS.md`](TERMS.md), and [`LICENSE`](LICENSE) (MIT). Validate Task Scheduler startup and target-site behavior on the intended display workstation before unattended use.
