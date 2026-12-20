import * as React from "react";
import { cn } from "@/lib/utils";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function Kbd({ className, children, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center rounded-[4px] border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[11px] font-medium leading-4 text-primary shadow-[0_1px_0_0_#CBD5E1] whitespace-nowrap",
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  );
}
