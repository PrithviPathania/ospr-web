import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Container } from "@/components/layout/Container";
import { InteractiveToolbarPreview } from "@/components/sections/InteractiveToolbarPreview";
import { ToolGrid } from "@/components/sections/ToolGrid";

const QUICKSTART_COMMAND = `git clone https://github.com/PrithviPathania/ospr.git
cd ospr
python -m venv .venv
pip install -r requirements.txt
python run.py`;

export default function HomePage() {
  return (
    <>
      {/* Centered Hero Section */}
      <section className="py-16 lg:py-20">
        <Container className="flex max-w-4xl flex-col items-center gap-6 text-center">
          <a
            href={SITE_CONFIG.repos.appReleases}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-full"
          >
            <Badge
              variant="outline"
              className="gap-1.5 rounded-full border-border bg-primary-tint px-3.5 py-1 text-xs font-medium text-primary transition-colors hover:border-primary"
            >
              <span>Source Release v{SITE_CONFIG.appVersion}</span>
              <span aria-hidden="true">·</span>
              <span>Prebuilt Binaries Coming Soon</span>
              <span aria-hidden="true">·</span>
              <span>GPL v3.0</span>
            </Badge>
          </a>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.14]">
            Draw, measure, and annotate anywhere on screen
          </h1>

          <p className="max-w-2xl text-pretty text-base leading-relaxed text-ink-subtle sm:text-lg">
            OSPR (On Screen Pen Ruler) is a minimal, 100% offline desktop overlay built with{" "}
            <code className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.9em] text-primary border border-border/70">
              PySide6-Essentials
            </code>{" "}
            and{" "}
            <code className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.9em] text-primary border border-border/70">
              pynput
            </code>
            . Sketch 45° lines, measure HiDPI physical pixels, stamp single-monitor crosshairs, and toggle visibility with global{" "}
            <code className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.9em] text-primary border border-border/70">
              F1–F8
            </code>{" "}
            hotkeys—all over a click-through transparent canvas.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button asChild size="lg" className="h-11 px-6 text-[15px]">
              <Link href="/download">Download OSPR</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 border-border px-6 text-[15px] text-foreground hover:border-primary hover:bg-background hover:text-primary"
            >
              <a
                href={SITE_CONFIG.repos.app}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View on GitHub</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </Container>
      </section>

      {/* Soft-Blue Zero-Telemetry Callout Banner */}
      <section className="pb-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-border bg-primary-tint px-6 py-6 md:flex-row md:items-center md:px-8">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-foreground">
                <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 className="text-lg font-semibold">
                  Built for Speed &amp; Zero-Telemetry Privacy
                </h2>
              </div>
              <p className="max-w-2xl text-[15px] leading-relaxed text-ink-subtle">
                Open-source desktop software under GNU GPL v3.0. Listens globally only for{" "}
                <code className="font-mono text-[13px] font-medium text-primary">
                  F1–F8
                </code>{" "}
                hotkeys—all other keystrokes are discarded immediately and never stored or logged.
              </p>
            </div>

            <Button
              asChild
              variant="outline"
              className="shrink-0 border-primary bg-background text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/security">Read Security Review</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Interactive Toolbar Preview & Tool Grid */}
      <section id="features" className="scroll-mt-24 pb-16">
        <Container className="flex flex-col gap-10">
          <div className="max-w-3xl flex flex-col gap-3">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-[34px] sm:leading-[1.2]">
              Every overlay tool in one draggable floating toolbar
            </h2>
            <p className="text-pretty text-base leading-relaxed text-ink-subtle sm:text-lg">
              Switch between Pointer / Standby (full click-through) and Interactive mode across single or multi-monitor setups. Try clicking the toolbar icons or drawing directly on the live calibration grid below.
            </p>
          </div>

          <InteractiveToolbarPreview />

          <ToolGrid />
        </Container>
      </section>

      {/* Run from Source Callout */}
      <section className="border-t border-border bg-surface-subtle py-16">
        <Container className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <Badge
              variant="outline"
              className="w-fit border-primary/30 bg-primary-tint text-xs font-medium text-primary"
            >
              Python 3.11+ · Source Distribution
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Run OSPR directly from source today
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-subtle">
              Prebuilt Windows, macOS, and Linux installers have not been released yet. Running from source takes less than a minute with pinned runtime dependencies (<code className="font-mono text-xs text-primary">PySide6-Essentials==6.12.0</code> and <code className="font-mono text-xs text-primary">pynput==1.8.2</code>).
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild>
                <Link href="/download#run-from-source">
                  <span>Full OS Setup Guides</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-border bg-background hover:border-primary hover:text-primary">
                <Link href="/docs#getting-started">Read Documentation</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CodeBlock
              label="Quick Start (activate .venv first)"
              code={QUICKSTART_COMMAND}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
