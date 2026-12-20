import type { Metadata } from "next";
import Link from "next/link";
import { Cookie, ExternalLink, EyeOff, Server, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy (PIPA & PIPEDA)",
  description:
    "Honest zero-cookie, zero-tracking privacy policy covering both the OSPR desktop application and this static documentation website.",
};

export default function PrivacyPage() {
  return (
    <div className="py-12 lg:py-16">
      <Container className="flex max-w-4xl flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Badge
            variant="outline"
            className="w-fit border-primary/30 bg-primary-tint text-xs font-medium text-primary"
          >
            PIPA &amp; PIPEDA Transparency Notice
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
            Plain-language summary of how both the <strong>OSPR desktop application</strong> and this <strong>public website (<code className="font-mono text-sm text-primary">ospr-web</code>)</strong> handle personal information. Short version: neither collects personal data, sets tracking cookies, or runs analytics.
          </p>
          <p className="text-xs text-muted-foreground">
            Last updated: December 19, 2026
          </p>
        </header>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="border-border bg-surface-subtle shadow-none">
            <CardHeader className="pb-2">
              <Cookie className="mb-1 h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base font-semibold">Zero Cookies</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs leading-relaxed text-ink-subtle">
              This website sets no first-party or third-party cookies—which is why there is no cookie-consent popup.
            </CardContent>
          </Card>

          <Card className="border-border bg-surface-subtle shadow-none">
            <CardHeader className="pb-2">
              <EyeOff className="mb-1 h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base font-semibold">Zero Tracking</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs leading-relaxed text-ink-subtle">
              No analytics scripts, ad pixels, fingerprinting, telemetry, or external font/CDN runtime requests.
            </CardContent>
          </Card>

          <Card className="border-border bg-surface-subtle shadow-none">
            <CardHeader className="pb-2">
              <ShieldCheck className="mb-1 h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base font-semibold">100% Offline App</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs leading-relaxed text-ink-subtle">
              The desktop app performs zero network calls, zero file writes, and zero keystroke logging beyond <code className="font-mono text-[11px] text-primary">F1–F8</code>.
            </CardContent>
          </Card>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            1. OSPR Desktop Application
          </h2>
          <p className="text-[15px] leading-relaxed text-ink-subtle">
            The OSPR desktop software (licensed under GNU GPL v3.0) operates strictly offline on your local computer:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-subtle">
            <li>
              <strong>No network communication:</strong> Zero imports or usage of sockets, HTTP clients, <code className="font-mono text-xs text-primary">QtNetwork</code>, <code className="font-mono text-xs text-primary">QtWebEngine</code>, telemetry SDKs, or auto-updaters.
            </li>
            <li>
              <strong>No keystroke logging:</strong> <code className="font-mono text-xs text-primary">GlobalHotkeyListener</code> matches strictly against the eight configured function keys (<code className="font-mono text-xs text-primary">F1–F8</code>) and immediately discards every other key without storing, buffering, or logging it.
            </li>
            <li>
              <strong>No screen capture:</strong> Crosshair line zoom scales vector line thickness directly and never captures or reads screen pixels.
            </li>
            <li>
              <strong>No local persistence:</strong> Strokes, live crosshair opacity, and visibility toggles exist solely in volatile RAM for the active session and are discarded when OSPR exits.
            </li>
          </ul>
          <p className="text-sm text-ink-subtle">
            Technical verification is published in the{" "}
            <Link href="/security" className="font-semibold text-primary hover:underline">
              Security Review
            </Link>{" "}
            and upstream{" "}
            <a
              href={SITE_CONFIG.repos.appSecurityReview}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              SECURITY_REVIEW.md
            </a>
            .
          </p>
        </section>

        <Separator />

        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            2. This Website (<code className="font-mono text-2xl text-primary">ospr-web</code>)
          </h2>
          <p className="text-[15px] leading-relaxed text-ink-subtle">
            This public documentation and showcase website (licensed under MIT) is designed to avoid runtime tracking and third-party requests:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-subtle">
            <li>
              <strong>No cookies or local tracking storage:</strong> No cookies, advertising trackers, or analytics tools are used.
            </li>
            <li>
              <strong>Self-hosted fonts and local media:</strong> Both <em>Inter</em> and <em>JetBrains Mono</em> are bundled locally at build time via <code className="font-mono text-xs text-primary">next/font/google</code>, so your browser makes zero runtime requests to Google Fonts. The OSPR logo, toolbar icons, and all 8 guide screenshots are served locally from <code className="font-mono text-xs text-primary">/images/</code>.
            </li>
            <li>
              <strong>Client-side interactions only:</strong> The Interactive Toolbar Preview, Support Center search bar, Copy-to-Clipboard buttons, and Screenshot Lightbox run entirely inside your browser without transmitting input anywhere.
            </li>
          </ul>

          <div className="flex items-start gap-3 rounded-md border border-border bg-primary-tint/60 p-4 text-sm leading-relaxed text-ink-subtle">
            <Server className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-foreground">
                Hosting Logs &amp; Cross-Border Infrastructure
              </h3>
              <p className="mt-1">
                Depending on where this static site is hosted or mirrored, the hosting provider may process standard transient HTTP request metadata (such as IP address, timestamp, requested URL, and user agent) strictly to deliver pages and protect against abuse. Those servers may reside outside Canada.
              </p>
            </div>
          </div>
        </section>

        <Separator />

        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            3. Canadian Privacy Alignment (PIPA &amp; PIPEDA) &amp; External Links
          </h2>
          <p className="text-[15px] leading-relaxed text-ink-subtle">
            In alignment with Alberta&apos;s Personal Information Protection Act (<strong>PIPA</strong>) and Canada&apos;s Personal Information Protection and Electronic Documents Act (<strong>PIPEDA</strong>), OSPR practices data minimization by design—neither the desktop app nor this website intentionally collects, sells, or shares personal information.
          </p>
          <p className="text-[15px] leading-relaxed text-ink-subtle">
            When you follow links to <strong>GitHub</strong> (source repositories, releases, or issue trackers), GitHub&apos;s own privacy policy applies to information you submit there (such as a GitHub username or issue report).
          </p>
        </section>

        <Separator />

        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            4. Privacy Questions
          </h2>
          <p className="text-[15px] leading-relaxed text-ink-subtle">
            Because this project is open-source and maintained on GitHub without a dedicated corporate email inbox, privacy questions or concerns can be raised via the public{" "}
            <a
              href={SITE_CONFIG.repos.webIssues}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              <span>ospr-web Issue Tracker</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>{" "}
            or on the{" "}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </Container>
    </div>
  );
}
