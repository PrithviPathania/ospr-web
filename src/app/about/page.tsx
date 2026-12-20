import type { Metadata } from "next";
import Link from "next/link";
import {
  Crosshair,
  ExternalLink,
  Layers,
  MousePointerClick,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/layout/Container";
import { FeatureGallery } from "@/components/sections/FeatureGallery";

export const metadata: Metadata = {
  title: "About & Feature Showcase",
  description:
    "Overview, design philosophy, MIT vs. GNU GPL v3.0 split licensing, contribution guide, and all 8 real screenshots of OSPR.",
};

const PHILOSOPHY_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Offline-First & Zero Telemetry",
    body: "No network imports, no cloud accounts, no auto-updaters, and no keylogging beyond stateless F1–F8 matching. Session state lives solely in volatile memory.",
  },
  {
    icon: MousePointerClick,
    title: "Click-Through Overlay Canvas",
    body: "Spanning single or multi-monitor virtual desktops, Standby mode passes mouse clicks straight through to underlying apps while keeping your markings visible.",
  },
  {
    icon: Crosshair,
    title: "HiDPI Physical-Pixel Accuracy",
    body: "Ruler readouts multiply logical coordinates by devicePixelRatio so UI designers and engineers read true physical pixels, while crosshairs clip cleanly per monitor.",
  },
  {
    icon: Layers,
    title: "Non-Destructive Workflow",
    body: "Hide All (F5) and per-category visibility toggles (F6–F8) never mutate Undo/Redo history, while Ctrl+Z and Ctrl+Y stay unbound to protect underlying app shortcuts.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 lg:py-16">
      <Container className="flex flex-col gap-14">
        {/* Project Overview */}
        <header className="flex max-w-3xl flex-col gap-4">
          <Badge
            variant="outline"
            className="w-fit border-primary/30 bg-primary-tint font-mono text-xs text-primary"
          >
            About OSPR
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Minimal desktop drafting, zero clutter
          </h1>
          <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
            OSPR (<strong>On Screen Pen Ruler</strong>) is a lightweight, offline desktop screen-drawing and pixel-measurement overlay written in Python with{" "}
            <code className="font-mono text-sm text-primary">PySide6-Essentials</code> and{" "}
            <code className="font-mono text-sm text-primary">pynput</code>. Built for UI designers, engineers, educators, and technical presenters who want crisp annotations and accurate physical-pixel rulers without telemetry or shortcut conflicts.
          </p>
        </header>

        {/* Design Philosophy */}
        <section className="flex flex-col gap-5">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Design Philosophy
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border-border bg-surface-subtle shadow-none">
                  <CardHeader className="pb-2">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary-tint text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-base font-semibold text-foreground">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm leading-relaxed text-ink-subtle">
                      {item.body}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <Separator />

        {/* Real App Feature Showcase Gallery (all 8 screenshots from ospr/README.md) */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-3xl">
            <Badge
              variant="outline"
              className="w-fit border-primary/30 bg-primary-tint text-xs font-medium text-primary"
            >
              Synced from PrithviPathania/ospr/README.md
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              App Feature Showcase
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-subtle">
              Every screenshot below is synced locally from{" "}
              <code className="font-mono text-xs text-primary">
                docs/images/guide/
              </code>{" "}
              in <code className="font-mono text-xs text-primary">PrithviPathania/ospr</code>{" "}
              (commit{" "}
              <code className="font-mono text-xs text-primary">
                {SITE_CONFIG.upstreamCommit.slice(0, 8)}
              </code>
              ) and rendered directly with OSPR&apos;s overlay, floating toolbar, and right-click flyout popups over a synthetic calibration grid. Click any image to inspect full-resolution details.
            </p>
          </div>

          <FeatureGallery />
        </section>

        <Separator />

        {/* Split Licensing */}
        <section id="licensing" className="scroll-mt-24 flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Split Open-Source Licensing
            </h2>
          </div>
          <p className="max-w-3xl text-[15px] leading-relaxed text-ink-subtle">
            The OSPR desktop software and this public documentation website live in separate repositories with distinct open-source licenses:
          </p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Card className="border-border shadow-none">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg font-semibold text-foreground">
                    OSPR Desktop App (<code className="font-mono text-base text-primary">ospr</code>)
                  </CardTitle>
                  <Badge className="bg-primary text-primary-foreground">
                    GNU GPL v3.0
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-0 text-sm leading-relaxed text-ink-subtle">
                <p>
                  Copyleft license ensuring the desktop application and any distributed modifications remain free, open, and auditable.
                </p>
                <a
                  href={SITE_CONFIG.repos.appLicense}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 font-semibold text-primary hover:underline"
                >
                  <span>Read GNU GPL v3.0 LICENSE</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </CardContent>
            </Card>

            <Card className="border-border shadow-none">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Website Repository (<code className="font-mono text-base text-primary">ospr-web</code>)
                  </CardTitle>
                  <Badge variant="outline" className="border-primary/40 bg-primary-tint text-primary">
                    MIT License
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-0 text-sm leading-relaxed text-ink-subtle">
                <p>
                  Permissive MIT license covering this Next.js website source code, components, and documentation layout.
                </p>
                <a
                  href={SITE_CONFIG.repos.webLicense}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 font-semibold text-primary hover:underline"
                >
                  <span>Read MIT LICENSE</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Contribute Guide */}
        <section id="contribute" className="scroll-mt-24 flex flex-col gap-5">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Contributing
          </h2>
          <p className="max-w-3xl text-[15px] leading-relaxed text-ink-subtle">
            Contributions are welcome across both repositories via standard GitHub pull requests.
          </p>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Card className="border-border bg-surface-subtle shadow-none">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-foreground">
                  Desktop App (<code className="font-mono text-sm text-primary">PrithviPathania/ospr</code>)
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-0">
                <p className="text-sm leading-relaxed text-ink-subtle">
                  CI checks Ruff lint/format, cross-platform mypy (Linux, Win32, macOS), Bandit, <code className="font-mono text-xs text-primary">pip-audit</code>, headless &amp; GUI pytest suites, and wheel/sdist packaging.
                </p>
                <CodeBlock
                  label="Local verification"
                  code={`ruff check .\nruff format --check .\npytest tests/test_headless.py -v`}
                />
              </CardContent>
            </Card>

            <Card className="border-border bg-surface-subtle shadow-none">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold text-foreground">
                  Website (<code className="font-mono text-sm text-primary">PrithviPathania/ospr-web</code>)
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-0">
                <p className="text-sm leading-relaxed text-ink-subtle">
                  Keep every technical claim grounded in <code className="font-mono text-xs text-primary">PrithviPathania/ospr</code>, avoid dead links or mock controls, and verify ESLint and production builds before opening a PR.
                </p>
                <CodeBlock
                  label="Local verification"
                  code={`npm install\nnpm run lint\nnpm run build`}
                />
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild>
              <a
                href={SITE_CONFIG.repos.appIssues}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open Desktop Issue Tracker</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" className="border-border hover:border-primary hover:text-primary">
              <Link href="/contact">Contact &amp; Channels</Link>
            </Button>
          </div>
        </section>
      </Container>
    </div>
  );
}
