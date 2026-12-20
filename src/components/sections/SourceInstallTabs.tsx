"use client";

import { AlertCircle } from "lucide-react";
import { OS_INSTALL_GUIDES } from "@/lib/install-guides";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/ui/CodeBlock";

export function SourceInstallTabs() {
  return (
    <Tabs defaultValue="windows" className="w-full">
      <TabsList className="grid h-auto w-full grid-cols-1 gap-1 bg-surface-subtle p-1 sm:inline-grid sm:w-auto sm:grid-cols-3 border border-border">
        {OS_INSTALL_GUIDES.map((guide) => (
          <TabsTrigger
            key={guide.id}
            value={guide.id}
            className="px-4 py-2 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            {guide.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {OS_INSTALL_GUIDES.map((guide) => (
        <TabsContent
          key={guide.id}
          value={guide.id}
          className="mt-5 flex flex-col gap-5 rounded-lg border border-border bg-card p-5 sm:p-6"
        >
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-foreground">
              {guide.shortNote}
            </p>
            <div className="flex items-start gap-2.5 rounded-md border border-border bg-primary-tint/70 px-3.5 py-2.5 text-sm text-ink-subtle">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{guide.caveat}</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {guide.steps.map((step) => (
              <div key={step.label} className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-foreground">
                  {step.label}
                </span>
                <CodeBlock
                  code={step.code}
                  label={step.language ?? "shell"}
                />
              </div>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
