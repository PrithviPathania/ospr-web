<p align="center">
  <img src="public/images/ospr-logo.svg" alt="OSPR Logo" width="128" height="128" />
</p>

# ospr-web (OSPR Public Website)

[![Website License: MIT](https://img.shields.io/badge/website%20license-MIT-1E3A5F.svg)](LICENSE)
[![App License: GPL v3.0](https://img.shields.io/badge/desktop%20app-GPL%20v3.0-2B5082.svg)](https://github.com/PrithviPathania/ospr/blob/main/LICENSE)
[![Next.js App Router](https://img.shields.io/badge/Next.js-App%20Router-0F172A.svg)](https://nextjs.org/)

Public front-end website and documentation portal for **[OSPR (On Screen Pen Ruler)](https://github.com/PrithviPathania/ospr)** — a minimal, 100% offline desktop screen-drawing and pixel-measurement overlay built with **PySide6-Essentials** and **pynput**.

> **Looking for the desktop app?** Visit the main repository at **[`PrithviPathania/ospr`](https://github.com/PrithviPathania/ospr)** and check **[Releases](https://github.com/PrithviPathania/ospr/releases)** for release status. Prebuilt binaries have not been released yet (`v0.1.0` source release).

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19 with strict **TypeScript**
- **Styling & UI**: **Tailwind CSS v4** & **shadcn/ui** primitives (`button`, `badge`, `card`, `tabs`, `input`, `dropdown-menu`, `sheet`, `separator`, `accordion`, `tooltip`, `dialog`) customized to OSPR's `#1E3A5F` navy-outline palette
- **Typography**: Self-hosted **Inter** (UI & body) and **JetBrains Mono** (hotkeys, CLI commands, pixel readouts) via `next/font/google` — zero runtime third-party font requests (both SIL OFL 1.1)
- **Icons & Media**: **lucide-react** (ISC license) plus exact copies of OSPR's logo, 11 toolbar SVG icons, and all 8 feature guide screenshots stored locally under `public/images/`

## Implemented Routes

| Route | Purpose |
| :--- | :--- |
| **`/`** | Landing page with hero (`Download OSPR` → `/download`, `View on GitHub`), zero-telemetry banner, **interactive floating toolbar & calibration-grid preview**, tool grid, and quick-start install snippet. |
| **`/download`** | Direct link to `PrithviPathania/ospr/releases`, explicit **Coming Soon** cards for Windows / macOS / Linux installers, runtime prerequisites, and tabbed **Run from Source** guides (`Windows PowerShell`, `macOS`, `Linux X11`) with copyable commands. |
| **`/docs`** | Technical documentation synced from `PrithviPathania/ospr`: Getting Started, Implemented Features, Hotkeys (`F1`–`F8`), HiDPI physical pixels & single-screen crosshair bounds, Platform Caveats, and `pytest` instructions. |
| **`/support`** | Support Center with live client-side search & category filter across real OSPR FAQs and OS caveats, release status badge, blueprint schematic SVG, and 3 quick-access cards. |
| **`/security`** | Offline-only architecture summary from `SECURITY_REVIEW.md` (`2026-12-17`): AST checks, stateless `F1`–`F8` `pynput` listener scope, Windows `ctypes.windll.user32` interop note, `bandit 1.9.4`, and `pip-audit 2.10.1` results. |
| **`/privacy`** | Honest zero-cookie, zero-tracking privacy policy (aligned with Canadian PIPA & PIPEDA transparency principles) covering both the desktop app and static website. |
| **`/about`** | Project overview, design philosophy, MIT vs. GNU GPL v3.0 split licensing, contribution guide, and the **App Feature Showcase** displaying all 8 real guide screenshots with a click-to-expand lightbox. |
| **`/contact`** | Verified maintainer GitHub profile (`@PrithviPathania`), Issue Tracker links, and upstream repository resources. |

## Repository Structure

```text
ospr-web/
├── LICENSE                          # MIT License (website source code)
├── README.md                        # Repository documentation
├── components.json                  # shadcn/ui configuration
├── next.config.ts                   # Next.js configuration
├── package.json                     # Dependencies and npm scripts
├── public/
│   └── images/
│       ├── ospr-logo.svg            # Exact OSPR logo from PrithviPathania/ospr
│       ├── icons/                   # 11 toolbar SVG icons from ospr/assets/
│       └── screenshots/             # 8 guide PNGs from ospr/docs/images/guide/
└── src/
    ├── app/                         # App Router pages, layout.tsx, globals.css, icon.svg
    ├── components/
    │   ├── ui/                      # shadcn/ui primitives + Kbd.tsx & CodeBlock.tsx
    │   ├── layout/                  # Container, Navbar, Footer, OsprBrandMark
    │   └── sections/                # InteractiveToolbarPreview, ToolGrid, FeatureGallery,
    │                                # SupportSearch, SupportSchematic, DownloadPlaceholders,
    │                                # SourceInstallTabs
    └── lib/                         # Typed ground-truth data modules
        ├── site-config.ts           # Repo URLs, navigation menus, footer columns
        ├── tools.ts                 # Tool metadata, toolbar items, 8 screenshot mappings
        ├── docs-data.ts             # Docs TOC, hotkeys, caveats, tests, security tables
        ├── faq-data.ts              # Searchable Support Center FAQs
        ├── install-guides.ts        # OS-specific setup & pytest commands
        └── utils.ts                 # shadcn cn() helper
```

> **Note on local reference files**: `ospr_design_system.md`, `ospr_landing_page.html`, and `ospr_support_center.html` are retained in the root folder as the original Stitch UI design blueprint from commit `f1c34a8`.

## Local Development & Verification

### Prerequisites

- **Node.js 22 LTS** (or compatible Node.js version) and **npm**

### Setup & Commands

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run ESLint checks
npm run lint

# Run TypeScript type check
npx tsc --noEmit

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to preview the site locally.

## Upstream Asset & Fact Provenance

All logos, toolbar icons, feature screenshots, hotkeys (`F1`–`F8`), pinned dependencies (`PySide6-Essentials==6.12.0`, `pynput==1.8.2`), platform caveats, test commands, and security scan results were synced from **[`PrithviPathania/ospr`](https://github.com/PrithviPathania/ospr)** at commit **`ead85e0322ce433ba93cb0f7c5bb73a21765277f`**.

- **Desktop repo**: <https://github.com/PrithviPathania/ospr>
- **Releases**: <https://github.com/PrithviPathania/ospr/releases>
- **Issues**: <https://github.com/PrithviPathania/ospr/issues> *(GitHub Discussions is currently disabled)*
- **Security Review**: <https://github.com/PrithviPathania/ospr/blob/main/SECURITY_REVIEW.md>

## Licensing

This project uses split open-source licensing:

- **Website (`ospr-web`)**: Licensed under the **MIT License** — see [LICENSE](LICENSE).
- **OSPR Desktop Application (`ospr`)**: Licensed under the **GNU General Public License v3.0** — see [PrithviPathania/ospr/LICENSE](https://github.com/PrithviPathania/ospr/blob/main/LICENSE).
