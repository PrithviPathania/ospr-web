import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/layout/Container";
import { SupportSearch } from "@/components/sections/SupportSearch";

export const metadata: Metadata = {
  title: "Support Center",
  description:
    "Search OSPR FAQs, setup guides, platform caveats (macOS Accessibility, Linux X11 vs. Wayland, Windows UIPI), or open a GitHub issue.",
};

export default function SupportPage() {
  return (
    <>
      <SupportSearch />

      {/* 3-Column Support Cards */}
      <section className="border-t border-border bg-surface-subtle py-16">
        <Container className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Getting Started */}
          <Link
            href="/docs#getting-started"
            className="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Card className="flex h-full flex-col border-border bg-card shadow-none transition-colors duration-150 group-hover:border-primary">
              <CardHeader className="flex flex-col gap-3 pb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-tint">
                  <Image
                    src="/images/icons/draw.svg"
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    className="h-7 w-7"
                  />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  Getting Started
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4 pt-0">
                <p className="text-[15px] leading-relaxed text-ink-subtle">
                  Python 3.11+ setup, virtual environment install (
                  <code className="font-mono text-xs text-primary">
                    PySide6-Essentials
                  </code>{" "}
                  &amp;{" "}
                  <code className="font-mono text-xs text-primary">pynput</code>
                  ), and launching with{" "}
                  <code className="font-mono text-xs text-primary">
                    python run.py
                  </code>
                  .
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  <span>Browse setup guide</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          </Link>

          {/* Card 2: Platform Caveats */}
          <Link
            href="/docs#platform-caveats"
            className="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Card className="flex h-full flex-col border-border bg-card shadow-none transition-colors duration-150 group-hover:border-primary">
              <CardHeader className="flex flex-col gap-3 pb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-tint">
                  <Image
                    src="/images/icons/ruler.svg"
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    className="h-7 w-7"
                  />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  Platform Caveats
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4 pt-0">
                <p className="text-[15px] leading-relaxed text-ink-subtle">
                  macOS Accessibility permissions, Linux X11 vs. Wayland limitations, and Windows native click-through / UAC (UIPI) notes.
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  <span>View OS notes</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          </Link>

          {/* Card 3: GitHub Issue Tracker */}
          <a
            href={SITE_CONFIG.repos.appIssues}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Card className="flex h-full flex-col border-border bg-card shadow-none transition-colors duration-150 group-hover:border-primary">
              <CardHeader className="flex flex-col gap-3 pb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-tint">
                  <Image
                    src="/images/icons/crosshair.svg"
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    className="h-7 w-7"
                  />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  GitHub Issue Tracker
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4 pt-0">
                <p className="text-[15px] leading-relaxed text-ink-subtle">
                  Report bugs, verify headless{" "}
                  <code className="font-mono text-xs text-primary">pytest</code>{" "}
                  results, or propose new overlay features on{" "}
                  <code className="font-mono text-xs text-primary">
                    PrithviPathania/ospr
                  </code>
                  .
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  <span>Open GitHub Issues</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          </a>
        </Container>
      </section>
    </>
  );
}
