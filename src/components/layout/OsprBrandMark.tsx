import Image from "next/image";
import { cn } from "@/lib/utils";

export interface OsprBrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function OsprBrandMark({ compact = false, className }: OsprBrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 shrink-0", className)}>
      <Image
        src="/images/ospr-logo.svg"
        alt="OSPR logo"
        width={34}
        height={34}
        unoptimized
        priority={!compact}
        className="h-8 w-8 shrink-0"
      />
      <span className="inline-flex items-baseline gap-1.5 leading-none">
        <span className="text-[19px] font-bold tracking-tight text-primary">
          OSPR
        </span>
        {!compact && (
          <span className="hidden text-[12.5px] font-medium text-ink-subtle sm:inline">
            (On Screen Pen Ruler)
          </span>
        )}
      </span>
    </span>
  );
}
