"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface CodeBlockProps {
  code: string;
  label?: string;
  language?: string;
  className?: string;
}

export function CodeBlock({
  code,
  label,
  language,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-border bg-[#0F172A] text-slate-100",
        className
      )}
    >
      {(label || language) && (
        <div className="flex items-center justify-between gap-3 border-b border-slate-700/70 bg-slate-900/90 px-3.5 py-2">
          <span className="text-xs font-medium text-slate-300">
            {label ?? language}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-7 gap-1.5 px-2 text-xs text-slate-200 hover:bg-slate-800 hover:text-white"
            aria-label={copied ? "Copied command" : "Copy command to clipboard"}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </Button>
        </div>
      )}
      <div className="relative flex items-start justify-between gap-3 p-3.5">
        <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-slate-100">
          <code>{code}</code>
        </pre>
        {!label && !language && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className="h-7 w-7 shrink-0 text-slate-300 hover:bg-slate-800 hover:text-white"
            aria-label={copied ? "Copied command" : "Copy command to clipboard"}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
