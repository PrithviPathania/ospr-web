import type { Metadata } from "next";
import Link from "next/link";
import {
  Bug,
  ExternalLink,
  FileText,
  Globe,
  Info,
  ShieldCheck,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Maintainer profile and verified GitHub Issue Tracker channels for OSPR and ospr-web.",
};

const CHANNELS = [
  {
    icon: Bug,
    title: "OSPR Desktop Issue Tracker",
    description:
      "Report bugs, share OS permission logs, or propose features for the PySide6 desktop application.",
    cta: "Open ospr/issues",
    href: SITE_CONFIG.repos.appIssues,
  },
  {
    icon: Globe,
    title: "Website & Docs Issues",
    description:
      "Report broken links, outdated commands, or documentation corrections for this Next.js website.",
    cta: "Open ospr-web/issues",
    href: SITE_CONFIG.repos.webIssues,
  },
  {
    icon: FileText,
    title: "Desktop Source & README",
    description:
      "Browse the Python source code, ADRs, CI workflow, and upstream README for OSPR.",
    cta: "Open PrithviPathania/ospr",
    href: SITE_CONFIG.repos.app,
  },
  {
    icon: ShieldCheck,
    title: "Security Review & Audit",
    description:
      "Review AST checks, stateless F1–F8 hotkey guarantees, Bandit scans, and pip-audit output.",
    cta: "Open SECURITY_REVIEW.md",
    href: SITE_CONFIG.repos.appSecurityReview,
  },
];

export default function ContactPage() {
  return (
    <div className="py-12 lg:py-16">
      <Container className="flex max-w-4xl flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Badge
            variant="outline"
            className="w-fit border-primary/30 bg-primary-tint text-xs font-medium text-primary"
          >
            Verified GitHub Channels
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Contact &amp; Maintainer
          </h1>
          <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
            OSPR is maintained directly on GitHub by{" "}
            <a
              href={SITE_CONFIG.maintainer.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              @{SITE_CONFIG.maintainer.handle}
            </a>
            . All bug reports, feature proposals, and website feedback are tracked publicly through GitHub Issues so every user benefits from transparent answers.
          </p>
        </header>

        {/* Maintainer Card */}
        <Card className="border-border bg-primary-tint/50 shadow-none">
          <CardContent className="flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-background text-primary">
                <GitHubIcon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {SITE_CONFIG.maintainer.handle}
                </h2>
                <p className="text-sm text-ink-subtle">
                  Creator &amp; maintainer of OSPR and ospr-web
                </p>
              </div>
            </div>
            <Button asChild>
              <a
                href={SITE_CONFIG.maintainer.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View GitHub Profile</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </CardContent>
        </Card>

        {/* Transparency note on Discussions & Email */}
        <div className="flex items-start gap-2.5 rounded-md border border-border bg-surface-subtle px-4 py-3 text-sm leading-relaxed text-ink-subtle">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <strong>Note:</strong> GitHub Discussions is not currently enabled on{" "}
            <code className="font-mono text-xs text-primary">
              PrithviPathania/ospr
            </code>
            , and no public support email is listed. Please use the Issue Tracker links below—or browse the{" "}
            <Link href="/support" className="font-semibold text-primary hover:underline">
              Support Center
            </Link>{" "}
            first for setup and OS permission answers.
          </p>
        </div>

        {/* Channel Cards */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <Card key={channel.title} className="flex h-full flex-col border-border shadow-none">
                <CardHeader className="pb-2">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary-tint text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {channel.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 pt-0 text-sm leading-relaxed text-ink-subtle">
                  {channel.description}
                </CardContent>
                <CardFooter className="pt-4">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-border text-foreground hover:border-primary hover:bg-background hover:text-primary"
                  >
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{channel.cta}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </section>
      </Container>
    </div>
  );
}
