export interface InstallStep {
  label: string;
  code: string;
  language?: string;
}

export interface OsInstallGuide {
  id: "windows" | "macos" | "linux";
  label: string;
  shortNote: string;
  caveat: string;
  steps: InstallStep[];
}

export interface PlatformCardInfo {
  id: "windows" | "macos" | "linux";
  name: string;
  targetFormat: string;
  status: "Coming Soon";
  caveatSummary: string;
}

export const PLATFORM_PLACEHOLDERS: PlatformCardInfo[] = [
  {
    id: "windows",
    name: "Windows",
    targetFormat: "Prebuilt installer / bundle",
    status: "Coming Soon",
    caveatSummary:
      "Run from source via PowerShell today. Native click-through uses user32.dll (WS_EX_TRANSPARENT); UIPI applies over Admin windows.",
  },
  {
    id: "macos",
    name: "macOS",
    targetFormat: "Prebuilt app bundle",
    status: "Coming Soon",
    caveatSummary:
      "Run from source today. Grant Accessibility permission for global F1–F8 hotkeys; ⌘ and Ctrl + Scroll both scale crosshairs.",
  },
  {
    id: "linux",
    name: "Linux (X11)",
    targetFormat: "Prebuilt Linux package",
    status: "Coming Soon",
    caveatSummary:
      "Run from source on an X11 session today. pynput relies on Xlib/XRecord and does not support Wayland global hotkeys.",
  },
];

export const OS_INSTALL_GUIDES: OsInstallGuide[] = [
  {
    id: "windows",
    label: "Windows (PowerShell)",
    shortNote: "Requires Python 3.11+ (CI tests Python 3.11, 3.12, and 3.13 on Windows).",
    caveat:
      "Due to Windows UIPI, global hotkeys (F1–F8) may not trigger while an elevated (Run as Administrator) window has focus unless OSPR matches privileges.",
    steps: [
      {
        label: "1. Clone and enter the repository",
        language: "powershell",
        code: "git clone https://github.com/PrithviPathania/ospr.git\ncd ospr",
      },
      {
        label: "2. Create a virtual environment and install pinned dependencies",
        language: "powershell",
        code: "python -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1\npip install -r requirements.txt",
      },
      {
        label: "3. Run OSPR",
        language: "powershell",
        code: "python run.py\n# or: python -m ospr",
      },
      {
        label: "4. Run tests (optional)",
        language: "powershell",
        code: "pip install pytest\npytest tests/test_headless.py -v\n# Full suite including Qt widget/integration tests:\npytest -v",
      },
    ],
  },
  {
    id: "macos",
    label: "macOS",
    shortNote: "Requires Python 3.11+ (CI tests Python 3.12 on macOS).",
    caveat:
      "Grant Accessibility permission under System Settings → Privacy & Security → Accessibility for your terminal or Python binary, then restart OSPR for global F1–F8 hotkeys.",
    steps: [
      {
        label: "1. Clone and enter the repository",
        language: "bash",
        code: "git clone https://github.com/PrithviPathania/ospr.git\ncd ospr",
      },
      {
        label: "2. Create a virtual environment and install pinned dependencies",
        language: "bash",
        code: "python3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt",
      },
      {
        label: "3. Run OSPR",
        language: "bash",
        code: "python run.py\n# or: python -m ospr",
      },
      {
        label: "4. Run tests (optional)",
        language: "bash",
        code: "pip install pytest\npytest tests/test_headless.py -v\n# Headless GUI integration tests (without OS Accessibility hooks):\nQT_QPA_PLATFORM=offscreen pytest -v -m \"gui and not os_hook\"",
      },
    ],
  },
  {
    id: "linux",
    label: "Linux (X11)",
    shortNote: "Requires Python 3.11+ in an X11 session (CI tests Python 3.12 on Ubuntu).",
    caveat:
      "pynput relies on X11 (Xlib / XRecord) and does not work on Wayland. Run OSPR in an X11 session for global hotkeys (F1–F8) and full overlay positioning.",
    steps: [
      {
        label: "1. Clone and enter the repository",
        language: "bash",
        code: "git clone https://github.com/PrithviPathania/ospr.git\ncd ospr",
      },
      {
        label: "2. Create a virtual environment and install pinned dependencies",
        language: "bash",
        code: "python3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt",
      },
      {
        label: "3. Run OSPR (inside an X11 session)",
        language: "bash",
        code: "python run.py\n# or: python -m ospr",
      },
      {
        label: "4. Run tests (optional; Xvfb used for headless Linux)",
        language: "bash",
        code: "pip install pytest\nQT_QPA_PLATFORM=offscreen xvfb-run -a pytest -v -m \"not gui\"\n# Full GUI integration tests under Xvfb:\nxvfb-run -a pytest -v -m \"gui\"",
      },
    ],
  },
];
