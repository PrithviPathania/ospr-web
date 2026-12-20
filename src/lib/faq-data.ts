export type FaqCategory =
  | "All"
  | "Setup"
  | "Hotkeys"
  | "Platforms"
  | "Testing"
  | "Privacy";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  category: Exclude<FaqCategory, "All">;
  keywords: string[];
  link?: { label: string; href: string; external?: boolean };
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  "All",
  "Setup",
  "Hotkeys",
  "Platforms",
  "Testing",
  "Privacy",
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "prebuilt-binaries",
    question: "Are prebuilt Windows, macOS, or Linux installers available yet?",
    answer:
      "Not yet. OSPR is currently a source release (v0.1.0 in pyproject.toml) with no compiled binaries published on GitHub Releases yet. You can run it directly from source with Python 3.11+, PySide6-Essentials==6.12.0, and pynput==1.8.2.",
    category: "Setup",
    keywords: ["download", "installer", "exe", "dmg", "appimage", "binary", "release", "v1.0", "v0.1.0"],
    link: { label: "View Download & Run from Source guide", href: "/download" },
  },
  {
    id: "python-setup",
    question: "How do I install and launch OSPR from source?",
    answer:
      "Clone https://github.com/PrithviPathania/ospr, create and activate a Python 3.11+ virtual environment, run pip install -r requirements.txt, and launch with python run.py (or python -m ospr).",
    category: "Setup",
    keywords: ["python", "3.11", "venv", "pip", "requirements", "run.py", "install", "powershell", "pyside6"],
    link: { label: "Copy OS-specific commands", href: "/download#run-from-source" },
  },
  {
    id: "macos-accessibility",
    question: "Why don't F1–F8 global hotkeys work on macOS?",
    answer:
      "pynput requires macOS Accessibility permission to receive global keyboard events. Open System Settings → Privacy & Security → Accessibility, grant access to your terminal app or Python binary, and restart OSPR. Toolbar buttons continue to work without Accessibility permission.",
    category: "Platforms",
    keywords: ["macos", "mac", "accessibility", "permission", "hotkeys", "pynput", "cmd", "command"],
    link: { label: "Read macOS platform caveats", href: "/docs#platform-caveats" },
  },
  {
    id: "linux-wayland",
    question: "Does OSPR work on Linux Wayland sessions?",
    answer:
      "Global hotkeys (F1–F8) do not work on Wayland because pynput depends on X11 (Xlib / XRecord). Compositors on Wayland may also restrict frameless always-on-top overlay positioning. Switch to an X11 session for full functionality, or operate tools through the floating toolbar where supported.",
    category: "Platforms",
    keywords: ["linux", "wayland", "x11", "xlib", "xrecord", "ubuntu", "compositor"],
    link: { label: "Read Linux platform caveats", href: "/docs#platform-caveats" },
  },
  {
    id: "windows-uipi",
    question: "Why don't hotkeys trigger when an elevated (Admin) window is focused on Windows?",
    answer:
      "Windows User Interface Privilege Isolation (UIPI) blocks lower-privilege processes from receiving keyboard events directed at Run-as-Administrator windows. Launch OSPR with matching privileges if you need global hotkeys over elevated windows. Native click-through uses user32.dll WS_EX_TRANSPARENT on OSPR's own overlay window.",
    category: "Platforms",
    keywords: ["windows", "uac", "uipi", "admin", "elevated", "click-through", "ws_ex_transparent", "user32"],
    link: { label: "Read Windows platform caveats", href: "/docs#platform-caveats" },
  },
  {
    id: "undo-redo-unbound",
    question: "Why don't Ctrl+Z and Ctrl+Y trigger Undo and Redo?",
    answer:
      "By design, Undo and Redo have no keyboard shortcuts—Ctrl+Z and Ctrl+Y remain strictly unbound so OSPR never conflicts with shortcuts in your underlying editor, browser, or design tool. Click the Undo and Redo buttons directly on the floating toolbar.",
    category: "Hotkeys",
    keywords: ["undo", "redo", "ctrl+z", "ctrl+y", "shortcut", "unbound", "conflict"],
    link: { label: "View full hotkey table", href: "/docs#hotkeys" },
  },
  {
    id: "crosshair-zoom-opacity",
    question: "How do I resize crosshairs, change opacity, or keep them on one monitor?",
    answer:
      "While in Crosshair mode (F4), hold Ctrl + Scroll (⌘ / Ctrl + Scroll on macOS) to step thickness across 21 levels from 1× (2 px) up to 1800× (3600 px). Right-click the Crosshair button for the live 0–100% opacity slider (default 86%) and Hide Crosshairs (F8). Crosshairs are automatically clipped to the monitor where they were stamped.",
    category: "Hotkeys",
    keywords: ["crosshair", "zoom", "scroll", "opacity", "slider", "right-click", "multi-monitor", "f4", "f8", "3600"],
    link: { label: "See Crosshair screenshots on /about", href: "/about#feature-showcase" },
  },
  {
    id: "hide-all-non-destructive",
    question: "Does hiding markings with F5–F8 delete strokes or clear Undo history?",
    answer:
      "No. Hide All (F5 / toolbar Eye button) and per-category toggles (F6 Pen, F7 Rulers, F8 Crosshairs) are completely non-destructive. They do not mutate Undo/Redo stacks, the Eraser skips hidden strokes, and drawing a new stroke automatically unhides that category (and Hide All).",
    category: "Hotkeys",
    keywords: ["hide", "eye", "f5", "f6", "f7", "f8", "visibility", "toggle", "eraser", "history"],
    link: { label: "View Visibility Toggles docs", href: "/docs#features" },
  },
  {
    id: "hidpi-pixels",
    question: "Are Ruler measurements in logical or physical pixels?",
    answer:
      "Physical pixels. RulerTool computes physical pixels as Qt logical coordinates multiplied by the active monitor's devicePixelRatio, reporting Length and distances to the screen edges (Left/Right or Top/Bottom) inside a screen-clamped HUD pill.",
    category: "Hotkeys",
    keywords: ["ruler", "hidpi", "dpi", "physical", "logical", "devicepixelratio", "hud", "f2"],
    link: { label: "Read HiDPI documentation", href: "/docs#hidpi" },
  },
  {
    id: "running-pytest",
    question: "How do I run the headless or full pytest suite?",
    answer:
      "Install pytest and run pytest tests/test_headless.py -v for headless unit tests with no GUI window, or pytest -v for the full suite including Qt widget/integration tests. On headless Linux CI, use xvfb-run -a with QT_QPA_PLATFORM=offscreen.",
    category: "Testing",
    keywords: ["pytest", "test", "headless", "gui", "xvfb", "ci", "marker", "os_hook"],
    link: { label: "Read Testing section", href: "/docs#running-tests" },
  },
  {
    id: "keylogger-privacy",
    question: "Does OSPR log keystrokes, capture my screen, or send telemetry?",
    answer:
      "No. OSPR is 100% offline with zero network imports, zero telemetry, zero file writes, and zero screen capture (Crosshair zoom scales vector line widths directly). GlobalHotkeyListener checks only the 8 configured keys (F1–F8) and immediately discards every other keystroke.",
    category: "Privacy",
    keywords: ["security", "privacy", "keylogger", "telemetry", "offline", "bandit", "pip-audit", "gpl", "screen capture"],
    link: { label: "Read the full Security Review", href: "/security" },
  },
];
