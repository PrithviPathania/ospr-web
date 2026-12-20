import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Keyboard, Lock, ShieldCheck } from "lucide-react";
import {
  BANDIT_RESULTS,
  PIP_AUDIT_RESULTS,
  SECURITY_AUDIT_CHECKS,
} from "@/lib/docs-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Kbd } from "@/components/ui/Kbd";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Security Review",
  description:
    "OSPR offline-only architecture, AST audit, stateless F1–F8 pynput hotkey listener verification, Bandit scan, and pip-audit results.",
};

export default function SecurityPage() {
  return (
    <div className="py-12 lg:py-16">
      <Container className="flex flex-col gap-12">
        {/* Header */}
        <header className="flex flex-col gap-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1.5 bg-success text-success-foreground hover:bg-success">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Audit Result: PASS</span>
            </Badge>
            <Badge
              variant="outline"
              className="border-border bg-surface-subtle font-mono text-xs text-ink-subtle"
            >
              Audited {SITE_CONFIG.securityReviewDate}
            </Badge>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            OSPR Security Review
          </h1>
          <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
            Summarized directly from{" "}
            <code className="font-mono text-sm text-primary">
              SECURITY_REVIEW.md
            </code>{" "}
            and verified against{" "}
            <code className="font-mono text-sm text-primary">
              PrithviPathania/ospr
            </code>{" "}
            source code (<code className="font-mono text-sm text-primary">ospr/</code>,{" "}
            <code className="font-mono text-sm text-primary">tests/</code>,{" "}
            <code className="font-mono text-sm text-primary">run.py</code>, and{" "}
            <code className="font-mono text-sm text-primary">requirements.txt</code>).
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="sm">
              <a
                href={SITE_CONFIG.repos.appSecurityReview}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View SECURITY_REVIEW.md</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm" className="border-border hover:border-primary hover:text-primary">
              <a
                href={SITE_CONFIG.repos.appHotkeyListener}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Inspect global_hotkey_listener.py</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </header>

        {/* Highlights Strip */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="border-border bg-primary-tint/60 shadow-none">
            <CardHeader className="pb-2">
              <Lock className="mb-1 h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base font-semibold text-foreground">
                100% Offline Architecture
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm leading-relaxed text-ink-subtle">
              Zero network imports, zero update checks, zero analytics, and zero telemetry. Crosshair zoom scales vector line widths directly with zero screen capture.
            </CardContent>
          </Card>

          <Card className="border-border bg-primary-tint/60 shadow-none">
            <CardHeader className="pb-2">
              <Keyboard className="mb-1 h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base font-semibold text-foreground">
                Stateless F1–F8 Hotkey Scope
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm leading-relaxed text-ink-subtle">
              <code className="font-mono text-xs text-primary">pynput</code> runs on a daemon thread and compares against only{" "}
              <Kbd>F1</Kbd>–<Kbd>F8</Kbd>. Every other keystroke is ignored immediately and never buffered, cached, or logged.
            </CardContent>
          </Card>

          <Card className="border-border bg-primary-tint/60 shadow-none">
            <CardHeader className="pb-2">
              <CheckCircle2 className="mb-1 h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle className="text-base font-semibold text-foreground">
                GPL v3.0 Auditability
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm leading-relaxed text-ink-subtle">
              Full desktop application source code is auditable under GNU GPL v3.0, with automated Bandit and <code className="font-mono text-xs text-primary">pip-audit</code> checks in GitHub Actions CI.
            </CardContent>
          </Card>
        </section>

        {/* Static & Manual AST Audit Table */}
        <section id="offline-audit" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            1. Static &amp; Manual Codebase Audit
          </h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-subtle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3">Security Check</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Findings &amp; Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {SECURITY_AUDIT_CHECKS.map((row) => (
                  <tr key={row.check} className="align-top">
                    <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap sm:whitespace-normal">
                      {row.check}
                    </td>
                    <td className="px-4 py-3">
                      <Badge className="bg-success text-success-foreground hover:bg-success">
                        {row.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-ink-subtle">
                      {row.finding}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-md border border-border bg-surface-subtle px-5 py-4 text-sm leading-relaxed text-ink-subtle">
            <h3 className="font-semibold text-foreground">
              Platform Interop Scope Note (Windows)
            </h3>
            <p className="mt-1">
              <code className="font-mono text-xs text-primary">
                ospr/overlay/screen_drawing_overlay_window.py
              </code>{" "}
              calls <code className="font-mono text-xs text-primary">ctypes.windll.user32</code> (
              <code className="font-mono text-xs text-primary">GetWindowLongPtrW</code>,{" "}
              <code className="font-mono text-xs text-primary">SetWindowLongPtrW</code>,{" "}
              <code className="font-mono text-xs text-primary">SetWindowPos</code>) strictly on{" "}
              <code className="font-mono text-xs text-primary">win32</code> (with a guarded{" "}
              <code className="font-mono text-xs text-primary">ctypes.wintypes</code> import) to toggle{" "}
              <code className="font-mono text-xs text-primary">WS_EX_TRANSPARENT</code> /{" "}
              <code className="font-mono text-xs text-primary">WS_EX_LAYERED</code> on OSPR&apos;s own overlay HWND for click-through behavior. No external binaries or shell commands are invoked.
            </p>
          </div>
        </section>

        <Separator />

        {/* Automated Scanner Results */}
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            2. Automated Scanner Results
          </h2>

          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold text-foreground">
              Bandit (<code className="font-mono text-base text-primary">bandit 1.9.4</code>)
            </h3>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <th className="px-4 py-3">Target</th>
                    <th className="px-4 py-3">Metrics</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Resolution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-card">
                  {BANDIT_RESULTS.map((row) => (
                    <tr key={row.target} className="align-top">
                      <td className="px-4 py-3 font-mono text-xs text-primary whitespace-nowrap">
                        {row.target}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-ink-subtle whitespace-nowrap">
                        {row.metrics}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="border-success/40 bg-success/10 text-success">
                          {row.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 leading-relaxed text-ink-subtle">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold text-foreground">
              pip-audit (<code className="font-mono text-base text-primary">pip-audit 2.10.1</code>)
            </h3>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-subtle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <th className="px-4 py-3">Command</th>
                    <th className="px-4 py-3">Packages</th>
                    <th className="px-4 py-3">Result</th>
                    <th className="px-4 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-card">
                  {PIP_AUDIT_RESULTS.map((row) => (
                    <tr key={row.target} className="align-top">
                      <td className="px-4 py-3 font-mono text-xs text-primary whitespace-nowrap">
                        {row.target}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-ink-subtle">
                        {row.metrics}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant="outline" className="border-success/40 bg-success/10 text-success">
                          {row.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 leading-relaxed text-ink-subtle">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface-subtle px-6 py-5">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Want to inspect the CI security workflow or privacy posture?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              CI runs Bandit and weekly <code className="font-mono text-xs text-primary">pip-audit</code> scans automatically on GitHub Actions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm" className="border-border bg-background hover:border-primary hover:text-primary">
              <a
                href={SITE_CONFIG.repos.appCiWorkflow}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View CI Workflow</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="sm">
              <Link href="/privacy">Read Privacy Policy</Link>
            </Button>
          </div>
        </section>
      </Container>
    </div>
  );
}
