import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import {
  DOC_TOC_ITEMS,
  HOTKEY_ENTRIES,
  PLATFORM_CAVEATS,
  RUNTIME_DEPENDENCIES,
  TEST_COMMANDS,
} from "@/lib/docs-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Kbd } from "@/components/ui/Kbd";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Complete setup guide, feature reference, F1–F8 global hotkeys, HiDPI physical-pixel behavior, platform caveats, and pytest commands for OSPR.",
};

export default function DocsPage() {
  return (
    <div className="py-12 lg:py-16">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Desktop Sticky TOC */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-lg border border-border bg-surface-subtle p-4">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              On this page
            </h2>
            <nav className="flex flex-col gap-1" aria-label="Documentation sections">
              {DOC_TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded px-2.5 py-1.5 text-sm text-ink-subtle transition-colors hover:bg-primary-tint hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Separator className="my-4" />
            <div className="flex flex-col gap-2 text-xs">
              <a
                href={SITE_CONFIG.repos.appReadme}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                <span>Upstream README</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <Link href="/security" className="font-medium text-primary hover:underline">
                Security Review →
              </Link>
              <Link href="/about#feature-showcase" className="font-medium text-primary hover:underline">
                Screenshot Gallery →
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <article className="flex flex-col gap-12 lg:col-span-9">
          <header className="flex flex-col gap-3">
            <Badge
              variant="outline"
              className="w-fit border-primary/30 bg-primary-tint font-mono text-xs text-primary"
            >
              Synced with PrithviPathania/ospr (v{SITE_CONFIG.appVersion})
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              OSPR Documentation
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-subtle">
              Technical reference for OSPR&apos;s implemented features, global hotkeys, HiDPI measurement model, platform requirements, and test suite.
            </p>
            {/* Mobile Quick Jump */}
            <div className="flex flex-wrap gap-1.5 pt-2 lg:hidden">
              {DOC_TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-ink-subtle hover:border-primary hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </header>

          {/* Getting Started */}
          <section id="getting-started" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Getting Started
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-subtle">
              OSPR launches as a frameless, always-on-top floating toolbar along the right edge of your primary screen paired with a transparent virtual-desktop overlay. No prebuilt installers are published yet—install from source with Python 3.11+ inside a virtual environment.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RUNTIME_DEPENDENCIES.slice(0, 3).map((dep) => (
                <div
                  key={dep.name}
                  className="rounded-md border border-border bg-surface-subtle px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      {dep.name}
                    </span>
                    <code className="font-mono text-xs text-primary">
                      {dep.version}
                    </code>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {dep.note}
                  </p>
                </div>
              ))}
              <div className="flex flex-col justify-between rounded-md border border-border bg-primary-tint/60 px-4 py-3">
                <span className="text-sm font-semibold text-foreground">
                  Need OS-specific commands?
                </span>
                <Link
                  href="/download#run-from-source"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Open Windows, macOS &amp; Linux tabs</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <CodeBlock
              label="Launch OSPR (after activating .venv and running pip install -r requirements.txt)"
              code={`python run.py\n# or:\npython -m ospr`}
            />
          </section>

          <Separator />

          {/* Features */}
          <section id="features" className="scroll-mt-24 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Implemented Features
              </h2>
              <Link
                href="/about#feature-showcase"
                className="text-sm font-semibold text-primary hover:underline"
              >
                See all 8 screenshots →
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              Only features currently implemented and merged on{" "}
              <code className="font-mono text-xs text-primary">main</code> are listed below.
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                {
                  title: "Click-Through Standby Overlay",
                  body: "Spans the full virtual desktop across single or multi-monitor setups. When Pointer / Standby is highlighted in neutral slate, mouse events pass straight through to underlying windows while annotations stay visible.",
                },
                {
                  title: "Draw Tool (F1)",
                  body: "Smooth quadratic-Bezier freehand strokes. Hold Shift while dragging—even mid-drag—to snap straight lines to 45° increments (0°, ±45°, ±90°, ±135°, 180°). Right-click the toolbar button for Hide Pen (F6).",
                },
                {
                  title: "Axis-Aligned Ruler (F2)",
                  body: "Click-drag a horizontal ruler or hold Shift (including mid-drag) for vertical orientation. Dashed guide lines reach the active screen edges while a clamped HUD reports Length and edge distances in physical pixels. Right-click for Hide Rulers (F7).",
                },
                {
                  title: "Full-Screen Crosshair (F4)",
                  body: "Passive dotted guide confined to the hovered/clicked display. Hold Ctrl + Scroll (⌘ / Ctrl + Scroll on macOS) to step thickness across 21 levels from 1× (2 px) through 25× (50 px) up to 1800× (3600 px) with zero screen capture. Resets to 1× on exit.",
                },
                {
                  title: "Right-Click Flyouts & Live Opacity",
                  body: "Frameless left-anchored ToolContextPopup (flips right near the left edge; dismiss with Esc or outside click). Crosshair menu provides a live 0–100% opacity slider (default 86%) updating already-placed crosshairs without touching Undo/Redo history.",
                },
                {
                  title: "Non-Destructive Visibility (F5–F8)",
                  body: "Hide All Markings (F5 / Eye button turns purple closed-eye) or hide Pen (F6), Rulers (F7), and Crosshairs (F8) individually without mutating Undo/Redo. Eraser skips hidden strokes; committing a new stroke auto-unhides its category and Hide All.",
                },
                {
                  title: "Radius-Based Eraser",
                  body: "Displays a dashed red 18 px hit-radius ring around the pointer. Click or drag across any visible stroke—including crosshairs on the active display—using segment interpolation, committing each drag as a single undoable batch.",
                },
                {
                  title: "Command-Pattern Undo / Redo & F3",
                  body: "Reversible history for drawing, batch erasing, and Clear All (F3). Undo and Redo are intentionally toolbar-button-only so Ctrl+Z and Ctrl+Y stay free for underlying apps.",
                },
              ].map((feat) => (
                <Card key={feat.title} className="border-border shadow-none">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold text-foreground">
                      {feat.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm leading-relaxed text-ink-subtle">
                      {feat.body}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <Separator />

          {/* Hotkeys Table */}
          <section id="hotkeys" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Hotkeys (<Kbd className="align-middle text-sm">F1</Kbd>–<Kbd className="align-middle text-sm">F8</Kbd>)
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-subtle">
              OSPR listens globally for only eight configurable function keys (<code className="font-mono text-xs text-primary">F1–F8</code>) on a background daemon thread via <code className="font-mono text-xs text-primary">pynput</code>. All other keystrokes are ignored immediately and never stored or logged.
            </p>

            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <th className="px-4 py-3">Hotkey / Modifier</th>
                    <th className="px-4 py-3">Scope</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-card">
                  {HOTKEY_ENTRIES.map((row) => (
                    <tr key={`${row.key}-${row.scope}`} className="align-top">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Kbd>{row.key}</Kbd>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-muted-foreground whitespace-nowrap">
                        {row.scope}
                      </td>
                      <td className="px-4 py-3 text-sm leading-relaxed text-ink-subtle">
                        {row.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-start gap-2.5 rounded-md border border-border bg-primary-tint px-4 py-3 text-sm text-ink-subtle">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p>
                <strong className="font-semibold text-foreground">
                  Why Undo / Redo have no hotkeys:
                </strong>{" "}
                <code className="font-mono text-xs text-primary">Ctrl+Z</code> and{" "}
                <code className="font-mono text-xs text-primary">Ctrl+Y</code> are intentionally unbound so OSPR never conflicts with shortcuts in underlying applications. Click the <strong>Undo</strong> and <strong>Redo</strong> buttons on the floating toolbar instead.
              </p>
            </div>
          </section>

          <Separator />

          {/* HiDPI & Multi-Monitor */}
          <section id="hidpi" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              HiDPI Physical Pixels &amp; Multi-Monitor Bounds
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-subtle">
              Display scaling (125%, 150%, 200% Retina/HiDPI) causes logical coordinates to differ from real panel pixels. OSPR&apos;s <code className="font-mono text-xs text-primary">RulerTool</code> resolves the active monitor&apos;s <code className="font-mono text-xs text-primary">devicePixelRatio</code> and reports strictly <strong>physical pixels</strong>:
            </p>
            <div className="rounded-md border border-border bg-surface-subtle px-5 py-4 font-mono text-sm text-primary">
              physical_px = logical_px × active_screen.devicePixelRatio
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-ink-subtle list-disc pl-5">
              <li>
                <strong>HUD Clamping:</strong> Both Ruler measurement pills (<code className="font-mono text-xs text-primary">Length</code>, <code className="font-mono text-xs text-primary">Left/Right</code> or <code className="font-mono text-xs text-primary">Top/Bottom</code>) and Crosshair zoom badges dynamically clamp inside the active monitor&apos;s bounds so labels never clip off-screen.
              </li>
              <li>
                <strong>Single-Screen Crosshair Bounds:</strong> Every committed <code className="font-mono text-xs text-primary">FullscreenCrosshairStroke</code> stores its monitor&apos;s <code className="font-mono text-xs text-primary">screen_bounds</code>. Rendering uses <code className="font-mono text-xs text-primary">QPainter IntersectClip</code> and Eraser hit-testing respects those bounds—so even a <code className="font-mono text-xs text-primary">3600 px</code> full-screen band never bleeds onto an adjacent monitor.
              </li>
            </ul>
          </section>

          <Separator />

          {/* Platform Caveats */}
          <section id="platform-caveats" className="scroll-mt-24 flex flex-col gap-5">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Platform Caveats
            </h2>
            <div className="flex flex-col gap-4">
              {PLATFORM_CAVEATS.map((platform) => (
                <Card key={platform.id} className="border-border shadow-none">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle className="text-lg font-semibold text-foreground">
                        {platform.name}
                      </CardTitle>
                      <Badge
                        variant="outline"
                        className="border-border bg-surface-subtle text-xs text-ink-subtle"
                      >
                        OS Notes
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {platform.summary}
                    </p>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3 pt-0">
                    {platform.details.map((d) => (
                      <div
                        key={d.title}
                        className="rounded-md border border-border/80 bg-surface-subtle px-4 py-3"
                      >
                        <h3 className="text-sm font-semibold text-foreground">
                          {d.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-subtle">
                          {d.body}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <Separator />

          {/* Running Tests */}
          <section id="running-tests" className="scroll-mt-24 flex flex-col gap-5">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Running Tests (<code className="font-mono text-2xl text-primary">pytest</code>)
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-subtle">
              OSPR separates fast headless unit tests (<code className="font-mono text-xs text-primary">tests/test_headless.py</code>) from Qt widget/integration tests (<code className="font-mono text-xs text-primary">tests/test_ospr.py</code>) using strict pytest markers (<code className="font-mono text-xs text-primary">gui</code> and <code className="font-mono text-xs text-primary">os_hook</code>).
            </p>
            <div className="flex flex-col gap-4">
              {TEST_COMMANDS.map((item) => (
                <div key={item.id} className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-foreground">
                    {item.title}
                  </span>
                  <CodeBlock label="pytest" code={item.command} />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </Container>
    </div>
  );
}
