import Link from "next/link";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/lib/site-config";
import { Container } from "@/components/layout/Container";
import { OsprBrandMark } from "@/components/layout/OsprBrandMark";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-subtle">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          {/* Left Brand Column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
            <Link
              href="/"
              aria-label="OSPR Home"
              className="w-fit rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <OsprBrandMark compact />
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Minimal, 100% offline screen-drawing &amp; pixel-measurement overlay.
            </p>
          </div>

          {/* 5 Structured Footer Columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading} className="flex flex-col gap-3">
              <h3 className="text-[13.5px] font-semibold text-foreground">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-2 text-[13px] text-muted-foreground">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Split-License Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-primary">
            <Link href="/download" className="hover:underline">
              Download OSPR
            </Link>
            <span aria-hidden="true" className="text-muted-foreground">
              ·
            </span>
            <Link href="/privacy" className="hover:underline">
              Privacy Policy (Zero Cookies)
            </Link>
            <span aria-hidden="true" className="text-muted-foreground">
              ·
            </span>
            <Link href="/security" className="hover:underline">
              Security Review
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <a
              href={SITE_CONFIG.repos.app}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OSPR desktop repository on GitHub"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <GitHubIcon className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only">GitHub</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>
              © 2026 OSPR · Website:{" "}
              <a
                href={SITE_CONFIG.repos.webLicense}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink-subtle hover:text-primary hover:underline"
              >
                MIT
              </a>{" "}
              · Desktop App:{" "}
              <a
                href={SITE_CONFIG.repos.appLicense}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink-subtle hover:text-primary hover:underline"
              >
                GNU GPL v3.0
              </a>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
