import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Package, ArrowRight } from "lucide-react";
import { RUNTIME_DEPENDENCIES } from "@/lib/docs-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/layout/Container";
import { DownloadPlaceholders } from "@/components/sections/DownloadPlaceholders";
import { SourceInstallTabs } from "@/components/sections/SourceInstallTabs";

export const metadata: Metadata = {
  title: "Download & Install",
  description:
    "Follow OSPR prebuilt installer releases on GitHub or run directly from source on Windows, macOS, and Linux (X11) with Python 3.11+.",
};

export default function DownloadPage() {
  return (
    <div className="py-12 lg:py-16">
      <Container className="flex flex-col gap-12">
        {/* Header */}
        <section className="flex flex-col gap-4 max-w-3xl">
          <a
            href={SITE_CONFIG.repos.appReleases}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Badge
              variant="outline"
              className="gap-1.5 rounded-full border-border bg-primary-tint px-3.5 py-1 text-xs font-medium text-primary hover:border-primary"
            >
              <span>{SITE_CONFIG.releaseStatusLabel}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Badge>
          </a>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Download &amp; Install OSPR
          </h1>
          <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
            No compiled binaries have been published yet. Prebuilt installers for Windows, macOS, and Linux are marked as coming soon below—in the meantime, you can clone and run OSPR directly from source using Python 3.11+.
          </p>
        </section>

        {/* Direct Releases Banner */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-lg border border-border bg-primary-tint px-6 py-5 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-background text-primary border border-border">
              <Package className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                GitHub Releases (Source-only today · v{SITE_CONFIG.appVersion})
              </h2>
              <p className="mt-0.5 text-sm text-ink-subtle">
                Watch or visit{" "}
                <code className="font-mono text-xs text-primary">
                  PrithviPathania/ospr/releases
                </code>{" "}
                for future prebuilt binary releases. Current desktop source is licensed under GNU GPL v3.0.
              </p>
            </div>
          </div>

          <Button asChild className="shrink-0">
            <a
              href={SITE_CONFIG.repos.appReleases}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Open GitHub Releases</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </section>

        {/* Prebuilt Installer Placeholders */}
        <section className="flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Prebuilt Installers
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Explicit placeholders—no binaries are available to download yet.
            </p>
          </div>
          <DownloadPlaceholders />
        </section>

        {/* Prerequisites */}
        <section id="prerequisites" className="scroll-mt-24 flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Runtime Prerequisites
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pinned directly in{" "}
              <code className="font-mono text-xs text-primary">
                requirements.txt
              </code>{" "}
              and{" "}
              <code className="font-mono text-xs text-primary">
                pyproject.toml
              </code>{" "}
              on{" "}
              <a
                href={SITE_CONFIG.repos.app}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                PrithviPathania/ospr
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RUNTIME_DEPENDENCIES.map((dep) => (
              <Card key={dep.name} className="border-border bg-surface-subtle shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-foreground">
                    {dep.name}
                  </CardTitle>
                  <code className="w-fit rounded border border-border bg-background px-1.5 py-0.5 font-mono text-xs text-primary">
                    {dep.version}
                  </code>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs leading-relaxed text-ink-subtle">
                    {dep.note}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Tabbed Run from Source Guide */}
        <section id="run-from-source" className="scroll-mt-24 flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Run from Source
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Exact setup, launch, and{" "}
                <code className="font-mono text-xs text-primary">pytest</code>{" "}
                commands verified against{" "}
                <code className="font-mono text-xs text-primary">
                  PrithviPathania/ospr
                </code>
                .
              </p>
            </div>
            <Link
              href="/docs#platform-caveats"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              <span>Platform Caveats</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <SourceInstallTabs />
        </section>
      </Container>
    </div>
  );
}
