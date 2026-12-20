import Link from "next/link";
import { ArrowDown, ExternalLink, Laptop, Monitor, Terminal } from "lucide-react";
import { PLATFORM_PLACEHOLDERS } from "@/lib/install-guides";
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

const PLATFORM_ICONS = {
  windows: Monitor,
  macos: Laptop,
  linux: Terminal,
} as const;

export function DownloadPlaceholders() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {PLATFORM_PLACEHOLDERS.map((platform) => {
        const Icon = PLATFORM_ICONS[platform.id];
        return (
          <Card
            key={platform.id}
            className="flex h-full flex-col border-border bg-card shadow-none"
          >
            <CardHeader className="flex flex-col gap-3 pb-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-tint text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <Badge
                  variant="outline"
                  className="border-amber-300 bg-amber-50 text-amber-900"
                >
                  {platform.status}
                </Badge>
              </div>
              <div>
                <CardTitle className="text-lg font-semibold text-foreground">
                  {platform.name}
                </CardTitle>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  {platform.targetFormat} · Not yet released
                </p>
              </div>
            </CardHeader>

            <CardContent className="flex-1 pt-0">
              <p className="text-sm leading-relaxed text-ink-subtle">
                {platform.caveatSummary}
              </p>
            </CardContent>

            <CardFooter className="flex flex-col gap-2 pt-4">
              <Button asChild variant="outline" className="w-full border-primary/40 text-primary hover:bg-primary-tint">
                <a
                  href={SITE_CONFIG.repos.appReleases}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Follow GitHub Releases</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="ghost" size="sm" className="w-full text-muted-foreground hover:text-primary">
                <Link href="#run-from-source">
                  <span>Run from source instead</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
