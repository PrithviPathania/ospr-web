"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { FEATURE_SCREENSHOTS, type FeatureScreenshot } from "@/lib/tools";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/Kbd";

export function FeatureGallery() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const activeItem: FeatureScreenshot | null =
    activeIndex !== null ? FEATURE_SCREENSHOTS[activeIndex] : null;

  const goPrev = React.useCallback(() => {
    setActiveIndex((idx) =>
      idx === null
        ? null
        : (idx - 1 + FEATURE_SCREENSHOTS.length) % FEATURE_SCREENSHOTS.length
    );
  }, []);

  const goNext = React.useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx + 1) % FEATURE_SCREENSHOTS.length
    );
  }, []);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, goNext, goPrev]);

  return (
    <div id="feature-showcase" className="scroll-mt-24 flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FEATURE_SCREENSHOTS.map((shot, index) => (
          <Card
            key={shot.id}
            className="flex h-full flex-col overflow-hidden border-border bg-card shadow-none transition-colors duration-150 hover:border-primary/60"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Expand screenshot: ${shot.title}`}
              className="group relative block w-full overflow-hidden border-b border-border bg-[#0B1220] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                className="h-auto w-full transition-transform duration-200 group-hover:scale-[1.015]"
                sizes="(max-width: 768px) 100vw, 576px"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-slate-500/70 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-white opacity-90 transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect</span>
              </span>
            </button>

            <CardHeader className="flex flex-col gap-2 pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  variant="outline"
                  className="border-primary/30 bg-primary-tint font-mono text-[11px] font-semibold text-primary"
                >
                  Guide {shot.number}
                </Badge>
                {shot.hotkeys.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1">
                    {shot.hotkeys.map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </div>
                )}
              </div>
              <CardTitle className="text-[18px] font-semibold leading-snug text-foreground">
                {shot.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-3 pt-0">
              <p className="text-sm leading-relaxed text-ink-subtle">
                {shot.description}
              </p>
              <ul className="mt-auto space-y-1.5 border-t border-border/70 pt-3 text-xs text-muted-foreground">
                {shot.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Full-Resolution Screenshot Lightbox */}
      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-5xl p-4 sm:p-6">
          {activeItem && (
            <>
              <DialogHeader className="pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className="border-primary/30 bg-primary-tint font-mono text-[11px] text-primary"
                  >
                    {activeItem.number} / {String(FEATURE_SCREENSHOTS.length).padStart(2, "0")}
                  </Badge>
                  {activeItem.hotkeys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </div>
                <DialogTitle className="text-lg font-semibold text-foreground sm:text-xl">
                  {activeItem.title}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-ink-subtle">
                  {activeItem.description}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2 overflow-hidden rounded-md border border-border bg-[#0B1220]">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="h-auto max-h-[65vh] w-full object-contain"
                  sizes="95vw"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={goPrev}
                  className="gap-1.5"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </Button>
                <span className="hidden text-xs text-muted-foreground sm:inline">
                  Use Left/Right arrow keys to browse · Esc to close
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={goNext}
                  className="gap-1.5"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
