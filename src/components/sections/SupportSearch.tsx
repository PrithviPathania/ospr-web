"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Info,
  Search,
} from "lucide-react";
import { FAQ_CATEGORIES, FAQ_ENTRIES, type FaqCategory } from "@/lib/faq-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/layout/Container";
import { SupportSchematic } from "@/components/sections/SupportSchematic";

export function SupportSearch() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<FaqCategory>("All");

  const trimmed = query.trim().toLowerCase();

  const filteredFaqs = React.useMemo(() => {
    return FAQ_ENTRIES.filter((entry) => {
      const matchesCategory = category === "All" || entry.category === category;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        entry.question.toLowerCase().includes(trimmed) ||
        entry.answer.toLowerCase().includes(trimmed) ||
        entry.category.toLowerCase().includes(trimmed) ||
        entry.keywords.some((kw) => kw.toLowerCase().includes(trimmed))
      );
    });
  }, [category, trimmed]);

  return (
    <>
      {/* Secondary Sub-Nav Bar (faithful to Support Center Stitch mockup) */}
      <div className="border-b border-border bg-surface-subtle">
        <Container className="flex h-12 items-center justify-between gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[13.5px] font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Support Center</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem asChild>
                <a href="#faq-results">Search FAQs</a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/docs#getting-started">Getting Started</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/docs#platform-caveats">Platform Caveats</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/docs#running-tests">Running Tests (pytest)</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/security">Security Review</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-4 lg:gap-6">
            <a
              href={SITE_CONFIG.repos.appIssues}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-xs font-medium text-ink-subtle transition-colors hover:text-primary sm:inline-flex"
            >
              <span>GitHub Issues</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.repos.appReleases}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-xs font-medium text-ink-subtle transition-colors hover:text-primary sm:inline-flex"
            >
              <span>Releases</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <div className="relative w-48 sm:w-64">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search OSPR FAQs..."
                aria-label="Search OSPR docs and FAQs"
                className="h-8 bg-background pl-8 text-xs"
              />
            </div>
          </div>
        </Container>
      </div>

      {/* Split Hero Section */}
      <section className="py-14 lg:py-16">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
              OSPR Support Center
            </h1>
            <p className="max-w-prose text-lg leading-relaxed text-ink-subtle">
              Need help with Python setup, hotkeys, or OS permissions? Search verified FAQs and platform caveats, or open a GitHub issue.
            </p>

            {/* Primary Search Input */}
            <div className="relative max-w-xl pt-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="How can we help? (e.g., macOS Accessibility, Wayland, Python 3.11)"
                aria-label="How can we help"
                className="h-12 bg-background pl-10 pr-4 text-[15px]"
              />
            </div>

            {/* Accurate Release Status Badge */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-ink-subtle">
              <a
                href={SITE_CONFIG.repos.appReleases}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-primary-tint px-3 py-1 font-medium text-primary transition-colors hover:border-primary"
              >
                <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.releaseStatusLabel}</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.repos.appCommits}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                View commit history →
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <SupportSchematic />
          </div>
        </Container>
      </section>

      {/* Live Searchable FAQ & Platform Caveats Accordion */}
      <section id="faq-results" className="scroll-mt-24 pb-16">
        <Container className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Frequently Asked Questions &amp; Caveats
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Showing {filteredFaqs.length} of {FAQ_ENTRIES.length} entries sourced directly from{" "}
                <code className="font-mono text-xs text-primary">
                  PrithviPathania/ospr
                </code>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter FAQs by category">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    category === cat
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-ink-subtle hover:border-primary hover:text-primary"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredFaqs.length > 0 ? (
            <Accordion
              type="multiple"
              className="rounded-lg border border-border bg-card px-5"
            >
              {filteredFaqs.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="last:border-b-0">
                  <AccordionTrigger className="py-4 text-left text-[15px] font-semibold text-foreground hover:text-primary hover:no-underline">
                    <span className="flex flex-col items-start gap-1.5 pr-4 sm:flex-row sm:items-center sm:gap-3">
                      <Badge
                        variant="outline"
                        className="shrink-0 border-primary/25 bg-primary-tint text-[11px] font-medium text-primary"
                      >
                        {item.category}
                      </Badge>
                      <span>{item.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-ink-subtle">
                    <p>{item.answer}</p>
                    {item.link && (
                      <div className="mt-3">
                        {item.link.external ? (
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            <span>{item.link.label}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            href={item.link.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            <span>{item.link.label}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-surface-subtle p-10 text-center">
              <p className="text-sm font-medium text-foreground">
                No matching FAQs found for &ldquo;{query}&rdquo;.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Clear search
                </Button>
                <Button asChild size="sm">
                  <a
                    href={SITE_CONFIG.repos.appNewIssue}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Open a GitHub Issue</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
