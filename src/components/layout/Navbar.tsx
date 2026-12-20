"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ExternalLink, Menu } from "lucide-react";
import {
  FEATURES_DROPDOWN,
  SITE_CONFIG,
  SUPPORT_DROPDOWN,
  TOOLS_DROPDOWN,
  type NavMenuGroup,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/layout/Container";
import { OsprBrandMark } from "@/components/layout/OsprBrandMark";

function DesktopNavDropdown({ group }: { group: NavMenuGroup }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[13.5px] font-medium text-ink-subtle transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-[state=open]:text-primary"
        >
          <span>{group.label}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72 p-1.5">
        {group.items.map((item) => (
          <DropdownMenuItem key={item.label} asChild className="p-0">
            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-start gap-0.5 rounded-sm px-3 py-2 text-left transition-colors hover:bg-primary-tint"
              >
                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
                  {item.label}
                  <ExternalLink className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                </span>
                {item.description && (
                  <span className="text-xs leading-snug text-muted-foreground">
                    {item.description}
                  </span>
                )}
              </a>
            ) : (
              <Link
                href={item.href}
                className="flex flex-col items-start gap-0.5 rounded-sm px-3 py-2 text-left transition-colors hover:bg-primary-tint"
              >
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
                {item.description && (
                  <span className="text-xs leading-snug text-muted-foreground">
                    {item.description}
                  </span>
                )}
              </Link>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Left: Brand Lockup + Primary Navigation */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            href="/"
            aria-label="OSPR Home"
            className="rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <OsprBrandMark />
          </Link>

          <nav
            className="hidden items-center gap-2 lg:flex"
            aria-label="Primary navigation"
          >
            <DesktopNavDropdown group={FEATURES_DROPDOWN} />
            <DesktopNavDropdown group={TOOLS_DROPDOWN} />

            <Link
              href="/docs"
              aria-current={pathname === "/docs" ? "page" : undefined}
              className={cn(
                "rounded-md px-2 py-1.5 text-[13.5px] font-medium transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                pathname === "/docs" ? "text-primary" : "text-ink-subtle"
              )}
            >
              Docs
            </Link>

            <Link
              href="/about"
              aria-current={pathname === "/about" ? "page" : undefined}
              className={cn(
                "rounded-md px-2 py-1.5 text-[13.5px] font-medium transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                pathname === "/about" ? "text-primary" : "text-ink-subtle"
              )}
            >
              About
            </Link>

            <a
              href={SITE_CONFIG.repos.app}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[13.5px] font-medium text-ink-subtle transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>

            <DesktopNavDropdown group={SUPPORT_DROPDOWN} />
          </nav>
        </div>

        {/* Right: Contact & Download OSPR */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden h-9 border-border px-4 text-foreground hover:border-primary hover:bg-background hover:text-primary sm:inline-flex"
          >
            <Link href="/contact">Contact</Link>
          </Button>

          <Button asChild size="sm" className="hidden h-9 px-4 sm:inline-flex">
            <Link href="/download">Download OSPR</Link>
          </Button>

          {/* Mobile Menu Sheet */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-9 w-9 border-border lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto p-6 sm:w-[340px]">
              <SheetHeader className="text-left">
                <SheetTitle asChild>
                  <Link href="/" onClick={closeMobile}>
                    <OsprBrandMark compact />
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-2">
                  <Button asChild size="sm" className="w-full">
                    <Link href="/download" onClick={closeMobile}>
                      Download OSPR
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href="/contact" onClick={closeMobile}>
                      Contact
                    </Link>
                  </Button>
                </div>

                <Separator />

                <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                  {[
                    { label: "Home", href: "/" },
                    { label: "Documentation", href: "/docs" },
                    { label: "Support Center", href: "/support" },
                    { label: "About & Screenshots", href: "/about" },
                    { label: "Security Review", href: "/security" },
                    { label: "Privacy Policy", href: "/privacy" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobile}
                      className={cn(
                        "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-primary-tint hover:text-primary",
                        pathname === item.href
                          ? "bg-primary-tint text-primary"
                          : "text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <Separator />

                <div className="flex flex-col gap-2">
                  <span className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    GitHub Repositories
                  </span>
                  <a
                    href={SITE_CONFIG.repos.app}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-md px-3 py-2 text-sm text-ink-subtle hover:bg-primary-tint hover:text-primary"
                  >
                    <span>PrithviPathania/ospr</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.repos.appIssues}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-md px-3 py-2 text-sm text-ink-subtle hover:bg-primary-tint hover:text-primary"
                  >
                    <span>Issue Tracker</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.repos.appReleases}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-md px-3 py-2 text-sm text-ink-subtle hover:bg-primary-tint hover:text-primary"
                  >
                    <span>Releases</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
