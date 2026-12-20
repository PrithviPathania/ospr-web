import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TOOL_CARDS } from "@/lib/tools";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Kbd } from "@/components/ui/Kbd";

export function ToolGrid() {
  return (
    <div id="tool-grid" className="scroll-mt-24 flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TOOL_CARDS.map((tool) => (
          <Card
            key={tool.id}
            className="flex h-full flex-col border-border bg-card shadow-none transition-colors duration-150 hover:border-primary/50"
          >
            <CardHeader className="flex flex-col gap-3 pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-tint">
                    <Image
                      src={tool.iconSrc}
                      alt={tool.iconAlt}
                      width={26}
                      height={26}
                      unoptimized
                      className="h-[26px] w-[26px]"
                    />
                  </div>
                  {tool.iconSrcSecondary && (
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-tint">
                      <Image
                        src={tool.iconSrcSecondary}
                        alt={`${tool.name} secondary icon`}
                        width={26}
                        height={26}
                        unoptimized
                        className="h-[26px] w-[26px]"
                      />
                    </div>
                  )}
                </div>
                {tool.hotkey && <Kbd>{tool.hotkey}</Kbd>}
              </div>
              <CardTitle className="text-[17px] font-semibold leading-snug text-foreground">
                {tool.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-2 pt-0">
              <p className="text-[14px] leading-relaxed text-ink-subtle">
                {tool.summary}
              </p>
              {tool.detail && (
                <p className="mt-auto pt-2 text-xs font-medium text-muted-foreground">
                  {tool.detail}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface-subtle px-5 py-4">
        <p className="text-sm text-ink-subtle">
          Want to see every tool rendered directly on OSPR&apos;s synthetic calibration grid?
        </p>
        <Link
          href="/about#feature-showcase"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
        >
          <span>View all 8 real screenshots</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
