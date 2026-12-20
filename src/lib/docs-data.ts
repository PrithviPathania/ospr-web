export interface HotkeyEntry {
  key: string;
  scope: string;
  action: string;
}

export interface PlatformCaveat {
  id: "macos" | "linux" | "windows";
  name: string;
  summary: string;
  details: { title: string; body: string }[];
}

export interface SecurityCheckRow {
  check: string;
  status: "PASS";
  finding: string;
}

export interface ScannerRow {
  target: string;
  metrics: string;
  status: string;
  notes: string;
}

export const HOTKEY_ENTRIES: HotkeyEntry[] = [
  {
    key: "F1",
    scope: "Global",
    action: "Toggle Draw mode (press again to return to Standby / click-through).",
  },
  {
    key: "F2",
    scope: "Global",
    action: "Toggle Ruler mode (press again to return to Standby / click-through).",
  },
  {
    key: "F3",
    scope: "Global",
    action: "Clear All strokes on the canvas (undoable via the toolbar Undo button).",
  },
  {
    key: "F4",
    scope: "Global",
    action:
      "Toggle Full-Screen Crosshair mode (press again to return to Standby).",
  },
  {
    key: "F5",
    scope: "Global",
    action:
      "Toggle Hide All Markings (non-destructive; preserves per-category flags and Undo/Redo history).",
  },
  {
    key: "F6",
    scope: "Global",
    action: "Toggle Hide Pen (hides/shows freehand and 45° straight-line strokes).",
  },
  {
    key: "F7",
    scope: "Global",
    action: "Toggle Hide Rulers (hides/shows axis-aligned ruler strokes).",
  },
  {
    key: "F8",
    scope: "Global",
    action: "Toggle Hide Crosshairs (hides/shows committed crosshair strokes).",
  },
  {
    key: "Shift (held)",
    scope: "While dragging in Draw",
    action: "Snap straight line to the nearest 45° angle (0°, ±45°, ±90°, ±135°, 180°).",
  },
  {
    key: "Shift (held)",
    scope: "While dragging in Ruler",
    action:
      "Switch ruler orientation from horizontal to vertical (supports mid-drag toggling).",
  },
  {
    key: "Ctrl + Scroll",
    scope: "While in Crosshair",
    action:
      "Scale crosshair line thickness across 21 steps from 1× (2 px) to 1800× (3600 px); resets to 1× when leaving Crosshair mode. Supports ⌘ / Ctrl + Scroll on macOS.",
  },
  {
    key: "Esc",
    scope: "Flyout menu open",
    action: "Dismiss the open right-click ToolContextPopup locally.",
  },
];

export const PLATFORM_CAVEATS: PlatformCaveat[] = [
  {
    id: "macos",
    name: "macOS",
    summary:
      "Grant Accessibility permission for global F1–F8 hotkeys; both ⌘ and physical Ctrl scale crosshairs.",
    details: [
      {
        title: "Accessibility Permission Required",
        body: "pynput requires macOS Accessibility permission to listen for global hotkeys (F1–F8). Grant permission under System Settings → Privacy & Security → Accessibility for the terminal application or Python binary running OSPR, then restart OSPR. Without this permission, global hotkeys will not trigger, though toolbar buttons remain usable.",
      },
      {
        title: "Crosshair Zoom Modifier",
        body: "Both ⌘ + Scroll (Qt's default ControlModifier on macOS) and physical Ctrl + Scroll (MetaModifier) scale crosshair line size.",
      },
    ],
  },
  {
    id: "linux",
    name: "Linux (X11 & Wayland)",
    summary:
      "Full global hotkey and overlay support requires an X11 session; Wayland is not supported by pynput.",
    details: [
      {
        title: "Wayland Is Not Supported by pynput",
        body: "pynput relies on X11 (Xlib / XRecord) for global keyboard hooks and does not work on Wayland. Under a Wayland session, global hotkeys (F1–F8) will not function and frameless always-on-top overlay positioning may also be restricted by the compositor.",
      },
      {
        title: "Recommended Session & Headless CI",
        body: "Run OSPR inside an X11 session for full functionality (or operate tools directly through the floating toolbar where supported). In automated Linux test environments without a physical display, run pytest under xvfb-run -a with QT_QPA_PLATFORM=offscreen for headless tests.",
      },
    ],
  },
  {
    id: "windows",
    name: "Windows",
    summary:
      "Uses native user32.dll WS_EX_TRANSPARENT click-through; UIPI restricts hotkeys over elevated windows.",
    details: [
      {
        title: "Native Click-Through",
        body: "OSPR calls user32.dll (GetWindowLongPtrW, SetWindowLongPtrW, SetWindowPos) strictly on win32 to toggle WS_EX_TRANSPARENT / WS_EX_LAYERED on its own overlay HWND cleanly without stealing window focus or flickering.",
      },
      {
        title: "Elevated Windows (UAC / UIPI)",
        body: "Due to Windows User Interface Privilege Isolation (UIPI), global hotkeys may not be received while an elevated (Run as Administrator) window has focus unless OSPR is launched with matching privileges.",
      },
    ],
  },
];

export const RUNTIME_DEPENDENCIES = [
  { name: "Python", version: ">=3.11", note: "Tested across Python 3.11, 3.12, and 3.13 in CI." },
  {
    name: "PySide6-Essentials",
    version: "==6.12.0",
    note: "Qt GUI, overlay windowing, QPainter vector rendering, and SVG icons (Addons/Pdf/WebEngine absent).",
  },
  {
    name: "pynput",
    version: "==1.8.2",
    note: "Daemon-thread listener restricted strictly to the 8 configured F1–F8 hotkeys.",
  },
  {
    name: "shiboken6 / six",
    version: "6.12.0 / 1.17.0",
    note: "Resolved transitive runtime dependencies verified via pip-audit.",
  },
];

export const TEST_COMMANDS = [
  {
    id: "headless",
    title: "Headless tests (no GUI required)",
    command: "pip install pytest\npytest tests/test_headless.py -v",
    note: "Runs unit tests for models, opacity math, visibility masks, hotkey validation, and bounds.",
  },
  {
    id: "full",
    title: "Full test suite (unit + Qt integration)",
    command: "pytest -v",
    note: "Runs both headless tests and @pytest.mark.gui widget/overlay integration tests.",
  },
  {
    id: "ci-markers",
    title: "Marker-based selection (used in CI)",
    command: 'QT_QPA_PLATFORM=offscreen pytest -v -m "not gui"\nxvfb-run -a pytest -v -m "gui"',
    note: "Linux CI uses xvfb-run -a because pynput opens an X11 display connection at import time. macOS offscreen CI uses -m \"gui and not os_hook\".",
  },
];

export const SECURITY_AUDIT_CHECKS: SecurityCheckRow[] = [
  {
    check: "No eval, exec, pickle, subprocess, or os.system",
    status: "PASS",
    finding:
      "Zero imports or calls to eval, built-in exec, compile, __import__, pickle, marshal, subprocess, os, or os.system. (self._qt_application.exec() in ospr/app.py invokes Qt's QApplication.exec() event loop, not Python's built-in exec().)",
  },
  {
    check: "No network calls or auto-updaters",
    status: "PASS",
    finding:
      "Strictly offline. Zero imports or usage of socket, urllib, http, requests, httpx, aiohttp, ssl, QtNetwork, QtWebEngine, or any telemetry/update mechanism.",
  },
  {
    check: "No keylogging beyond the 8 configured hotkeys",
    status: "PASS",
    finding:
      "ospr/hotkeys/global_hotkey_listener.py defines a frozen HotkeyBindings dataclass covering only F1–F8. _handle_key_press() performs a stateless comparison, emits typed Qt signals, and immediately discards all other keys without storing, buffering, caching, or logging them.",
  },
  {
    check: "No hidden file access or registry writes",
    status: "PASS",
    finding:
      "Zero open, pathlib, os.open, shutil, tempfile, sqlite3, winreg, QFile, or QSettings usage. All strokes, crosshair opacity, and visibility toggles live solely in volatile session memory. Bundled SVGs are loaded via importlib.resources.",
  },
];

export const BANDIT_RESULTS: ScannerRow[] = [
  {
    target: "bandit -r ospr",
    metrics: "2,422 lines · 0 High / 0 Medium / 0 Low",
    status: "Clean",
    notes: "Zero findings in application code (0 #nosec suppressions).",
  },
  {
    target: "bandit -r ospr tests",
    metrics: "3,341 lines · 0 High / 0 Medium / 118 Low",
    status: "Explained",
    notes:
      "All 118 Low findings are B101 (assert_used) exclusively inside tests/test_headless.py—standard pytest assertions that never execute in production.",
  },
];

export const PIP_AUDIT_RESULTS: ScannerRow[] = [
  {
    target: "pip-audit -r requirements.txt",
    metrics: "PySide6-Essentials==6.12.0, pynput==1.8.2",
    status: "No known vulnerabilities",
    notes: "Zero advisories across direct pinned runtime dependencies.",
  },
  {
    target: "pip-audit (full .venv)",
    metrics: "PySide6_Essentials==6.12.0, shiboken6==6.12.0, six==1.17.0",
    status: "No known vulnerabilities",
    notes: "Zero advisories across all resolved transitive runtime dependencies.",
  },
];

export const DOC_TOC_ITEMS = [
  { id: "getting-started", label: "Getting Started" },
  { id: "features", label: "Features" },
  { id: "hotkeys", label: "Hotkeys (F1–F8)" },
  { id: "hidpi", label: "HiDPI & Multi-Monitor" },
  { id: "platform-caveats", label: "Platform Caveats" },
  { id: "running-tests", label: "Running Tests (pytest)" },
];
