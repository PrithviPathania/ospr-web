export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavMenuGroup {
  label: string;
  items: NavLinkItem[];
}

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
}

export const SITE_CONFIG = {
  name: "OSPR",
  fullName: "OSPR (On Screen Pen Ruler)",
  tagline: "Draw, measure, and annotate anywhere on screen",
  description:
    "OSPR (On Screen Pen Ruler) is a minimal, 100% offline desktop screen-drawing and pixel-measurement overlay built with PySide6-Essentials and pynput.",
  appVersion: "0.1.0",
  releaseStatusLabel: "Source Release v0.1.0 · Prebuilt Binaries Coming Soon · GPL v3.0",
  upstreamCommit: "ead85e0322ce433ba93cb0f7c5bb73a21765277f",
  securityReviewDate: "2026-12-17",
  maintainer: {
    handle: "PrithviPathania",
    githubUrl: "https://github.com/PrithviPathania",
  },
  repos: {
    app: "https://github.com/PrithviPathania/ospr",
    appReleases: "https://github.com/PrithviPathania/ospr/releases",
    appIssues: "https://github.com/PrithviPathania/ospr/issues",
    appNewIssue: "https://github.com/PrithviPathania/ospr/issues/new",
    appReadme: "https://github.com/PrithviPathania/ospr/blob/main/README.md",
    appLicense: "https://github.com/PrithviPathania/ospr/blob/main/LICENSE",
    appSecurityReview:
      "https://github.com/PrithviPathania/ospr/blob/main/SECURITY_REVIEW.md",
    appHotkeyListener:
      "https://github.com/PrithviPathania/ospr/blob/main/ospr/hotkeys/global_hotkey_listener.py",
    appCommits: "https://github.com/PrithviPathania/ospr/commits/main",
    appCiWorkflow:
      "https://github.com/PrithviPathania/ospr/actions/workflows/ci.yml",
    web: "https://github.com/PrithviPathania/ospr-web",
    webIssues: "https://github.com/PrithviPathania/ospr-web/issues",
    webLicense: "https://github.com/PrithviPathania/ospr-web/blob/main/LICENSE",
  },
} as const;

export const FEATURES_DROPDOWN: NavMenuGroup = {
  label: "Features",
  items: [
    {
      label: "Interactive Toolbar Preview",
      href: "/#toolbar-preview",
      description: "Try OSPR's standby, draw, ruler, crosshair, and undo modes.",
    },
    {
      label: "App Feature Showcase",
      href: "/about#feature-showcase",
      description: "Browse all 8 real overlay screenshots with zoom lightbox.",
    },
    {
      label: "HiDPI Physical Pixels",
      href: "/docs#hidpi",
      description: "Accurate measurements via logical px × devicePixelRatio.",
    },
    {
      label: "Security Review",
      href: "/security",
      description: "Offline AST audit, F1–F8 hotkey scope, Bandit & pip-audit.",
    },
  ],
};

export const TOOLS_DROPDOWN: NavMenuGroup = {
  label: "Tools",
  items: [
    {
      label: "Draw (F1)",
      href: "/#tool-grid",
      description: "Quadratic-Bezier freehand & 45° Shift-snapped straight lines.",
    },
    {
      label: "Ruler (F2)",
      href: "/#tool-grid",
      description: "Horizontal/vertical axis-aligned ruler with live pixel HUD.",
    },
    {
      label: "Crosshair (F4)",
      href: "/#tool-grid",
      description: "Monitor-scoped guides with Ctrl+Scroll zoom & live opacity.",
    },
    {
      label: "Visibility Toggles (F5–F8)",
      href: "/docs#hotkeys",
      description: "Non-destructive Hide All & per-category right-click menus.",
    },
  ],
};

export const SUPPORT_DROPDOWN: NavMenuGroup = {
  label: "Support",
  items: [
    {
      label: "Support Center",
      href: "/support",
      description: "Search FAQs, setup guidance, and platform caveats.",
    },
    {
      label: "Platform Caveats",
      href: "/docs#platform-caveats",
      description: "macOS Accessibility, Linux X11 vs. Wayland, Windows UIPI.",
    },
    {
      label: "GitHub Issue Tracker",
      href: SITE_CONFIG.repos.appIssues,
      description: "Report bugs or request features on PrithviPathania/ospr.",
      external: true,
    },
    {
      label: "Contact Maintainer",
      href: "/contact",
      description: "Verified repository and maintainer GitHub channels.",
    },
  ],
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/#tool-grid" },
      { label: "Draw (F1)", href: "/docs#features" },
      { label: "Ruler (F2)", href: "/docs#hidpi" },
      { label: "Crosshair (F4)", href: "/docs#features" },
      { label: "Eraser", href: "/docs#features" },
      { label: "Floating Toolbar", href: "/about#feature-showcase" },
      { label: "Hotkeys (F1–F8)", href: "/docs#hotkeys" },
    ],
  },
  {
    heading: "Installation",
    links: [
      { label: "Download OSPR", href: "/download" },
      { label: "Windows (PowerShell)", href: "/download#run-from-source" },
      { label: "macOS Setup", href: "/download#run-from-source" },
      { label: "Linux (X11)", href: "/download#run-from-source" },
      { label: "Python 3.11+ Prerequisites", href: "/download#prerequisites" },
      { label: "Running Tests (pytest)", href: "/docs#running-tests" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Support Center", href: "/support" },
      { label: "Platform Caveats", href: "/docs#platform-caveats" },
      {
        label: "Releases",
        href: SITE_CONFIG.repos.appReleases,
        external: true,
      },
      {
        label: "App README",
        href: SITE_CONFIG.repos.appReadme,
        external: true,
      },
      {
        label: "GitHub Repository",
        href: SITE_CONFIG.repos.app,
        external: true,
      },
    ],
  },
  {
    heading: "Legal & Security",
    links: [
      { label: "Security Review", href: "/security" },
      { label: "Zero-Telemetry Guarantee", href: "/security#offline-audit" },
      { label: "Privacy Policy (PIPA & PIPEDA)", href: "/privacy" },
      {
        label: "App License (GPL v3.0)",
        href: SITE_CONFIG.repos.appLicense,
        external: true,
      },
      {
        label: "Website License (MIT)",
        href: SITE_CONFIG.repos.webLicense,
        external: true,
      },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "About OSPR", href: "/about" },
      { label: "Feature Showcase", href: "/about#feature-showcase" },
      { label: "Contribute", href: "/about#contribute" },
      { label: "Contact", href: "/contact" },
      {
        label: "Issue Tracker",
        href: SITE_CONFIG.repos.appIssues,
        external: true,
      },
      {
        label: "Commit History",
        href: SITE_CONFIG.repos.appCommits,
        external: true,
      },
    ],
  },
];
