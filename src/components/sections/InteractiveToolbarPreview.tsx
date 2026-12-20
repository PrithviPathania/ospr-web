"use client";

import * as React from "react";
import Image from "next/image";
import {
  TOOLBAR_PREVIEW_ITEMS,
  type ToolbarItemId,
} from "@/lib/tools";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/Kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ToolMode = "standby" | "draw" | "ruler" | "crosshair" | "eraser";

interface Point {
  x: number;
  y: number;
}

type PreviewStroke =
  | { id: string; kind: "freehand"; points: Point[] }
  | { id: string; kind: "line"; start: Point; end: Point }
  | {
      id: string;
      kind: "ruler";
      start: Point;
      end: Point;
      vertical: boolean;
    }
  | { id: string; kind: "crosshair"; center: Point; width: number };

const VIEW_W = 800;
const VIEW_H = 300;
const DPR = 2;
const CROSSHAIR_LEVELS = [
  { scale: "1×", width: 2 },
  { scale: "2×", width: 4 },
  { scale: "4×", width: 8 },
  { scale: "8×", width: 16 },
  { scale: "16×", width: 32 },
  { scale: "25×", width: 50 },
];
const ERASER_RADIUS = 18;

const INITIAL_STROKES: PreviewStroke[] = [
  {
    id: "seed-freehand",
    kind: "freehand",
    points: [
      { x: 64, y: 128 },
      { x: 96, y: 84 },
      { x: 142, y: 74 },
      { x: 184, y: 108 },
      { x: 224, y: 100 },
    ],
  },
  {
    id: "seed-line",
    kind: "line",
    start: { x: 108, y: 236 },
    end: { x: 212, y: 132 },
  },
  {
    id: "seed-ruler",
    kind: "ruler",
    start: { x: 268, y: 204 },
    end: { x: 548, y: 204 },
    vertical: false,
  },
  {
    id: "seed-crosshair",
    kind: "crosshair",
    center: { x: 608, y: 128 },
    width: 2,
  },
];

function snapTo45(start: Point, current: Point): Point {
  const dx = current.x - start.x;
  const dy = current.y - start.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 1) return current;
  const angle = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
  return {
    x: Math.round(start.x + Math.cos(angle) * dist),
    y: Math.round(start.y + Math.sin(angle) * dist),
  };
}

function pointToSegmentDistance(p: Point, a: Point, b: Point): number {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const lenSq = abx * abx + aby * aby;
  if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby) / lenSq));
  return Math.hypot(p.x - (a.x + t * abx), p.y - (a.y + t * aby));
}

function strokeHitsPoint(stroke: PreviewStroke, p: Point, radius: number): boolean {
  if (stroke.kind === "freehand") {
    for (let i = 1; i < stroke.points.length; i++) {
      if (pointToSegmentDistance(p, stroke.points[i - 1], stroke.points[i]) <= radius) {
        return true;
      }
    }
    return false;
  }
  if (stroke.kind === "line" || stroke.kind === "ruler") {
    return pointToSegmentDistance(p, stroke.start, stroke.end) <= radius;
  }
  const extraHalf = Math.max(0, (stroke.width - 2) / 2);
  const eff = radius + extraHalf;
  return (
    Math.abs(p.y - stroke.center.y) <= eff || Math.abs(p.x - stroke.center.x) <= eff
  );
}

function freehandPath(points: Point[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x} ${points[i].y} ${midX} ${midY}`;
  }
  const last = points[points.length - 1];
  return `${d} L ${last.x} ${last.y}`;
}

export function InteractiveToolbarPreview() {
  const [activeTool, setActiveTool] = React.useState<ToolMode>("draw");
  const [lastActionId, setLastActionId] = React.useState<ToolbarItemId>("draw");
  const [hideAll, setHideAll] = React.useState(false);
  const [opacity, setOpacity] = React.useState(86);
  const [zoomIdx, setZoomIdx] = React.useState(0);

  const [strokes, setStrokes] = React.useState<PreviewStroke[]>(INITIAL_STROKES);
  const [undoStack, setUndoStack] = React.useState<PreviewStroke[][]>([]);
  const [redoStack, setRedoStack] = React.useState<PreviewStroke[][]>([]);

  const [cursor, setCursor] = React.useState<Point | null>(null);
  const [draftDraw, setDraftDraw] = React.useState<{
    mode: "freehand" | "line";
    points: Point[];
    start: Point;
    end: Point;
  } | null>(null);
  const [draftRuler, setDraftRuler] = React.useState<{
    start: Point;
    end: Point;
    vertical: boolean;
  } | null>(null);
  const [isErasing, setIsErasing] = React.useState(false);
  const preEraseSnapshot = React.useRef<PreviewStroke[] | null>(null);

  const svgRef = React.useRef<SVGSVGElement | null>(null);

  const getSvgPoint = (e: React.PointerEvent<SVGSVGElement>): Point => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
    return {
      x: Math.max(0, Math.min(VIEW_W, Math.round(((e.clientX - rect.left) / rect.width) * VIEW_W))),
      y: Math.max(0, Math.min(VIEW_H, Math.round(((e.clientY - rect.top) / rect.height) * VIEW_H))),
    };
  };

  const commitStrokes = (next: PreviewStroke[], snapshot: PreviewStroke[]) => {
    setUndoStack((prev) => [...prev, snapshot]);
    setRedoStack([]);
    setStrokes(next);
    if (hideAll) setHideAll(false);
  };

  const handleToolbarClick = (id: ToolbarItemId) => {
    setLastActionId(id);

    if (id === "standby") {
      setActiveTool("standby");
      return;
    }
    if (id === "draw" || id === "ruler" || id === "crosshair" || id === "eraser") {
      setActiveTool((prev) => (prev === id ? "standby" : id));
      return;
    }
    if (id === "hide-all") {
      setHideAll((prev) => !prev);
      return;
    }
    if (id === "undo") {
      if (undoStack.length === 0) return;
      const previous = undoStack[undoStack.length - 1];
      setUndoStack((s) => s.slice(0, -1));
      setRedoStack((s) => [...s, strokes]);
      setStrokes(previous);
      return;
    }
    if (id === "redo") {
      if (redoStack.length === 0) return;
      const next = redoStack[redoStack.length - 1];
      setRedoStack((s) => s.slice(0, -1));
      setUndoStack((s) => [...s, strokes]);
      setStrokes(next);
      return;
    }
    if (id === "clear") {
      if (strokes.length === 0) return;
      setUndoStack((s) => [...s, strokes]);
      setRedoStack([]);
      setStrokes([]);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (activeTool === "standby") return;
    const p = getSvgPoint(e);
    setCursor(p);
    e.currentTarget.setPointerCapture(e.pointerId);

    if (activeTool === "draw") {
      if (e.shiftKey) {
        setDraftDraw({ mode: "line", points: [], start: p, end: p });
      } else {
        setDraftDraw({ mode: "freehand", points: [p], start: p, end: p });
      }
      return;
    }
    if (activeTool === "ruler") {
      setDraftRuler({ start: p, end: p, vertical: e.shiftKey });
      return;
    }
    if (activeTool === "crosshair") {
      const level = CROSSHAIR_LEVELS[zoomIdx];
      commitStrokes(
        [
          ...strokes,
          { id: `ch-${Date.now()}`, kind: "crosshair", center: p, width: level.width },
        ],
        strokes
      );
      return;
    }
    if (activeTool === "eraser") {
      setIsErasing(true);
      preEraseSnapshot.current = strokes;
      if (!hideAll) {
        const filtered = strokes.filter((s) => !strokeHitsPoint(s, p, ERASER_RADIUS));
        if (filtered.length !== strokes.length) setStrokes(filtered);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = getSvgPoint(e);
    setCursor(p);

    if (draftDraw) {
      if (e.shiftKey || draftDraw.mode === "line") {
        setDraftDraw({
          ...draftDraw,
          mode: e.shiftKey ? "line" : draftDraw.mode,
          end: e.shiftKey ? snapTo45(draftDraw.start, p) : p,
          points: e.shiftKey ? draftDraw.points : [...draftDraw.points, p],
        });
      } else {
        setDraftDraw({ ...draftDraw, points: [...draftDraw.points, p], end: p });
      }
      return;
    }

    if (draftRuler) {
      const vertical = e.shiftKey;
      const end = vertical
        ? { x: draftRuler.start.x, y: p.y }
        : { x: p.x, y: draftRuler.start.y };
      setDraftRuler({ start: draftRuler.start, end, vertical });
      return;
    }

    if (isErasing && !hideAll) {
      setStrokes((current) =>
        current.filter((s) => !strokeHitsPoint(s, p, ERASER_RADIUS))
      );
    }
  };

  const handlePointerUp = () => {
    if (draftDraw) {
      if (draftDraw.mode === "line") {
        if (
          Math.hypot(
            draftDraw.end.x - draftDraw.start.x,
            draftDraw.end.y - draftDraw.start.y
          ) >= 4
        ) {
          commitStrokes(
            [
              ...strokes,
              {
                id: `ln-${Date.now()}`,
                kind: "line",
                start: draftDraw.start,
                end: draftDraw.end,
              },
            ],
            strokes
          );
        }
      } else if (draftDraw.points.length >= 2) {
        commitStrokes(
          [
            ...strokes,
            { id: `fh-${Date.now()}`, kind: "freehand", points: draftDraw.points },
          ],
          strokes
        );
      }
      setDraftDraw(null);
    }

    if (draftRuler) {
      const len = draftRuler.vertical
        ? Math.abs(draftRuler.end.y - draftRuler.start.y)
        : Math.abs(draftRuler.end.x - draftRuler.start.x);
      if (len >= 6) {
        commitStrokes(
          [
            ...strokes,
            {
              id: `rl-${Date.now()}`,
              kind: "ruler",
              start: draftRuler.start,
              end: draftRuler.end,
              vertical: draftRuler.vertical,
            },
          ],
          strokes
        );
      }
      setDraftRuler(null);
    }

    if (isErasing) {
      const snap = preEraseSnapshot.current;
      if (snap && snap.length !== strokes.length) {
        setUndoStack((u) => [...u, snap]);
        setRedoStack([]);
      }
      preEraseSnapshot.current = null;
      setIsErasing(false);
    }
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    if (activeTool !== "crosshair" || (!e.ctrlKey && !e.metaKey)) return;
    e.preventDefault();
    setZoomIdx((prev) =>
      e.deltaY < 0
        ? Math.min(CROSSHAIR_LEVELS.length - 1, prev + 1)
        : Math.max(0, prev - 1)
    );
  };

  const selectedMeta =
    TOOLBAR_PREVIEW_ITEMS.find((item) => item.id === lastActionId) ??
    TOOLBAR_PREVIEW_ITEMS[1];

  const activeMeta =
    TOOLBAR_PREVIEW_ITEMS.find((item) => item.id === activeTool) ??
    TOOLBAR_PREVIEW_ITEMS[0];

  const canUndo = undoStack.length > 0;
  const canRedo = redoStack.length > 0;
  const canClear = strokes.length > 0;
  const currentZoom = CROSSHAIR_LEVELS[zoomIdx];

  const renderRuler = (
    r: { start: Point; end: Point; vertical: boolean },
    key: string
  ) => {
    const lengthLogical = r.vertical
      ? Math.abs(r.end.y - r.start.y)
      : Math.abs(r.end.x - r.start.x);
    const lengthPhys = lengthLogical * DPR;
    const minX = Math.min(r.start.x, r.end.x);
    const maxX = Math.max(r.start.x, r.end.x);
    const minY = Math.min(r.start.y, r.end.y);
    const maxY = Math.max(r.start.y, r.end.y);
    const hudLabel = r.vertical
      ? `${lengthPhys} px · T:${minY * DPR} B:${(VIEW_H - maxY) * DPR}`
      : `${lengthPhys} px · L:${minX * DPR} R:${(VIEW_W - maxX) * DPR}`;
    const pillW = Math.max(128, hudLabel.length * 6.5 + 18);
    const pillX = Math.max(8, Math.min(VIEW_W - pillW - 8, (minX + maxX) / 2 - pillW / 2));
    const pillY = r.vertical
      ? Math.max(8, Math.min(VIEW_H - 30, (minY + maxY) / 2 - 11))
      : Math.max(8, minY - 30);

    return (
      <g key={key}>
        {r.vertical ? (
          <>
            <line
              x1={r.start.x}
              y1={0}
              x2={r.start.x}
              y2={minY}
              stroke="#38BDF8"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.7"
            />
            <line
              x1={r.start.x}
              y1={maxY}
              x2={r.start.x}
              y2={VIEW_H}
              stroke="#38BDF8"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.7"
            />
          </>
        ) : (
          <>
            <line
              x1={0}
              y1={r.start.y}
              x2={minX}
              y2={r.start.y}
              stroke="#38BDF8"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.7"
            />
            <line
              x1={maxX}
              y1={r.start.y}
              x2={VIEW_W}
              y2={r.start.y}
              stroke="#38BDF8"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.7"
            />
          </>
        )}
        <line
          x1={r.start.x}
          y1={r.start.y}
          x2={r.end.x}
          y2={r.end.y}
          stroke="#0EA5E9"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <rect
          x={pillX}
          y={pillY}
          width={pillW}
          height={22}
          rx={4}
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="1"
        />
        <text
          x={pillX + pillW / 2}
          y={pillY + 14.5}
          textAnchor="middle"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="10"
          fill="#E0F2FE"
        >
          {hudLabel}
        </text>
      </g>
    );
  };

  return (
    <div
      id="toolbar-preview"
      className="scroll-mt-24 overflow-hidden rounded-lg border border-border bg-surface-subtle"
    >
      {/* Top Status & Toolbar Strip */}
      <div className="flex flex-col gap-5 border-b border-border p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1.5 max-w-md">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Interactive Toolbar Preview
            </span>
            <Badge
              variant="outline"
              className={cn(
                "font-mono text-[11px]",
                activeTool === "standby"
                  ? "border-slate-400 bg-slate-100 text-slate-700"
                  : "border-primary/40 bg-primary-tint text-primary"
              )}
            >
              {activeTool === "standby" ? "Standby (Click-Through)" : `Mode: ${activeMeta.label}`}
            </Badge>
            {hideAll && (
              <Badge className="bg-violet-600 text-white hover:bg-violet-700">
                All Hidden (F5)
              </Badge>
            )}
          </div>
          <p className="text-sm font-medium text-foreground">
            {selectedMeta.label}
            {selectedMeta.hotkey ? (
              <span className="ml-2 inline-flex align-middle">
                <Kbd>{selectedMeta.hotkey}</Kbd>
              </span>
            ) : null}
          </p>
          <p className="text-[13px] leading-relaxed text-ink-subtle">
            {selectedMeta.description}
          </p>
        </div>

        {/* Simulated OSPR Floating Toolbar */}
        <div
          role="toolbar"
          aria-label="OSPR interactive floating toolbar preview"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-primary bg-card px-2 py-1.5 shadow-sm self-start lg:self-center"
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <span
                className="inline-flex h-9 w-7 items-center justify-center rounded text-primary/80 select-none"
                aria-label="Drag handle indicator"
              >
                <Image
                  src="/images/icons/dotsDragHandle.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="h-[18px] w-[18px]"
                />
              </span>
            </TooltipTrigger>
            <TooltipContent>
              Drag handle — repositions the floating toolbar on desktop
            </TooltipContent>
          </Tooltip>

          <div className="mx-0.5 h-6 w-px bg-border" aria-hidden="true" />

          {TOOLBAR_PREVIEW_ITEMS.map((item) => {
            const isModeActive = activeTool === item.id;
            const isHideAllActive = item.id === "hide-all" && hideAll;
            const isDisabled =
              (item.id === "undo" && !canUndo) ||
              (item.id === "redo" && !canRedo) ||
              (item.id === "clear" && !canClear);
            const iconToShow =
              isHideAllActive && item.activeIconSrc
                ? item.activeIconSrc
                : item.iconSrc;

            return (
              <React.Fragment key={item.id}>
                {item.id === "hide-all" && (
                  <div className="mx-0.5 h-6 w-px bg-border" aria-hidden="true" />
                )}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleToolbarClick(item.id)}
                      aria-label={
                        item.hotkey ? `${item.label} (${item.hotkey})` : item.label
                      }
                      aria-pressed={
                        item.id === "hide-all"
                          ? hideAll
                          : item.id === "standby" ||
                              item.id === "draw" ||
                              item.id === "ruler" ||
                              item.id === "crosshair" ||
                              item.id === "eraser"
                            ? isModeActive
                            : undefined
                      }
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary disabled:opacity-35 disabled:cursor-not-allowed",
                        isHideAllActive
                          ? "border-violet-600 bg-violet-100 ring-1 ring-violet-500/30"
                          : isModeActive && item.id === "standby"
                            ? "border-slate-500 bg-slate-200/80"
                            : isModeActive
                              ? "border-primary bg-primary-tint ring-1 ring-primary/25"
                              : "border-transparent hover:bg-primary-tint/70"
                      )}
                    >
                      <Image
                        src={iconToShow}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="h-5 w-5"
                      />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <span className="inline-flex items-center gap-1.5">
                      <span>{item.label}</span>
                      {item.hotkey && (
                        <span className="font-mono text-[10px] opacity-80">
                          {item.hotkey}
                        </span>
                      )}
                    </span>
                  </TooltipContent>
                </Tooltip>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Live Calibration-Grid Mini Canvas */}
      <div className="bg-[#0F172A] px-4 py-3 sm:px-6 sm:py-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <span>{selectedMeta.hint}</span>
          <div className="flex flex-wrap items-center gap-3">
            {activeTool === "crosshair" && (
              <>
                <label className="inline-flex items-center gap-2 font-mono text-[11px] text-slate-200">
                  <span>Opacity {opacity}%</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                    className="h-1.5 w-20 accent-sky-400"
                    aria-label="Crosshair opacity percentage"
                  />
                </label>
                <div className="inline-flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-6 border-slate-600 bg-slate-800 px-2 text-[11px] text-slate-100 hover:bg-slate-700"
                    onClick={() => setZoomIdx((i) => Math.max(0, i - 1))}
                    disabled={zoomIdx === 0}
                  >
                    −
                  </Button>
                  <span className="min-w-[66px] text-center font-mono text-[11px] text-sky-300">
                    {currentZoom.scale} ({currentZoom.width}px)
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-6 border-slate-600 bg-slate-800 px-2 text-[11px] text-slate-100 hover:bg-slate-700"
                    onClick={() =>
                      setZoomIdx((i) => Math.min(CROSSHAIR_LEVELS.length - 1, i + 1))
                    }
                    disabled={zoomIdx === CROSSHAIR_LEVELS.length - 1}
                  >
                    +
                  </Button>
                </div>
              </>
            )}
            <span className="font-mono text-[11px] text-slate-400">
              Undo: {undoStack.length} · Redo: {redoStack.length} · Strokes: {strokes.length}
            </span>
          </div>
        </div>

        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            setCursor(null);
            if (isErasing) handlePointerUp();
          }}
          onWheel={handleWheel}
          role="img"
          aria-label="Interactive OSPR calibration grid preview canvas"
          className={cn(
            "block w-full rounded-md border border-slate-700 bg-[#0B1220] touch-none select-none",
            activeTool === "standby"
              ? "cursor-default"
              : activeTool === "crosshair"
                ? "cursor-crosshair"
                : activeTool === "eraser"
                  ? "cursor-cell"
                  : "cursor-crosshair"
          )}
        >
          {/* Calibration Grid Background */}
          <defs>
            <pattern
              id="ospr-grid-minor"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#1E293B"
                strokeWidth="0.75"
              />
            </pattern>
            <pattern
              id="ospr-grid-major"
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              <rect width="160" height="160" fill="url(#ospr-grid-minor)" />
              <path
                d="M 160 0 L 0 0 0 160"
                fill="none"
                stroke="#334155"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width={VIEW_W} height={VIEW_H} fill="url(#ospr-grid-major)" />

          {/* Committed strokes (hidden non-destructively when Hide All is toggled) */}
          {!hideAll &&
            strokes.map((stroke) => {
              if (stroke.kind === "freehand") {
                return (
                  <path
                    key={stroke.id}
                    d={freehandPath(stroke.points)}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                );
              }
              if (stroke.kind === "line") {
                return (
                  <line
                    key={stroke.id}
                    x1={stroke.start.x}
                    y1={stroke.start.y}
                    x2={stroke.end.x}
                    y2={stroke.end.y}
                    stroke="#F59E0B"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                );
              }
              if (stroke.kind === "ruler") {
                return renderRuler(stroke, stroke.id);
              }
              return (
                <g key={stroke.id} opacity={opacity / 100}>
                  <line
                    x1={0}
                    y1={stroke.center.y}
                    x2={VIEW_W}
                    y2={stroke.center.y}
                    stroke="#A855F7"
                    strokeWidth={stroke.width}
                  />
                  <line
                    x1={stroke.center.x}
                    y1={0}
                    x2={stroke.center.x}
                    y2={VIEW_H}
                    stroke="#A855F7"
                    strokeWidth={stroke.width}
                  />
                </g>
              );
            })}

          {/* Active Draft Previews */}
          {draftDraw &&
            (draftDraw.mode === "line" ? (
              <line
                x1={draftDraw.start.x}
                y1={draftDraw.start.y}
                x2={draftDraw.end.x}
                y2={draftDraw.end.y}
                stroke="#F59E0B"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : (
              <path
                d={freehandPath(draftDraw.points)}
                fill="none"
                stroke="#EF4444"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

          {draftRuler && renderRuler(draftRuler, "draft-ruler")}

          {/* Passive Crosshair Guide */}
          {activeTool === "crosshair" && cursor && (
            <g pointerEvents="none" opacity={Math.max(0.2, opacity / 100)}>
              <line
                x1={0}
                y1={cursor.y}
                x2={VIEW_W}
                y2={cursor.y}
                stroke="#C084FC"
                strokeWidth={currentZoom.width}
                strokeDasharray={currentZoom.width <= 4 ? "6 6" : undefined}
                opacity={currentZoom.width <= 4 ? 0.85 : 0.52}
              />
              <line
                x1={cursor.x}
                y1={0}
                x2={cursor.x}
                y2={VIEW_H}
                stroke="#C084FC"
                strokeWidth={currentZoom.width}
                strokeDasharray={currentZoom.width <= 4 ? "6 6" : undefined}
                opacity={currentZoom.width <= 4 ? 0.85 : 0.52}
              />
            </g>
          )}

          {/* Eraser 18px Dashed Red Ring */}
          {activeTool === "eraser" && cursor && (
            <circle
              cx={cursor.x}
              cy={cursor.y}
              r={ERASER_RADIUS}
              fill="rgba(239, 68, 68, 0.14)"
              stroke="rgba(239, 68, 68, 0.8)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              pointerEvents="none"
            />
          )}

          {/* Standby Watermark */}
          {activeTool === "standby" && (
            <g pointerEvents="none">
              <rect
                x={VIEW_W / 2 - 146}
                y={VIEW_H / 2 - 17}
                width={292}
                height={34}
                rx={6}
                fill="rgba(15, 23, 42, 0.86)"
                stroke="#64748B"
                strokeWidth="1"
              />
              <text
                x={VIEW_W / 2}
                y={VIEW_H / 2 + 4}
                textAnchor="middle"
                fontFamily="var(--font-inter), sans-serif"
                fontSize="12"
                fill="#E2E8F0"
              >
                Standby Mode — Click-Through Active (select a tool)
              </text>
            </g>
          )}

          {/* Hide All Banner */}
          {hideAll && activeTool !== "standby" && (
            <g pointerEvents="none">
              <rect
                x={14}
                y={14}
                width={210}
                height={26}
                rx={4}
                fill="rgba(109, 40, 217, 0.9)"
              />
              <text
                x={119}
                y={31}
                textAnchor="middle"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontSize="10.5"
                fill="#FFFFFF"
              >
                All markings hidden (F5)
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
