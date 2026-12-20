export type ToolbarItemId =
  | "standby"
  | "draw"
  | "ruler"
  | "crosshair"
  | "eraser"
  | "hide-all"
  | "undo"
  | "redo"
  | "clear";

export interface ToolCardItem {
  id: string;
  name: string;
  hotkey?: string;
  iconSrc: string;
  iconSrcSecondary?: string;
  iconAlt: string;
  summary: string;
  detail?: string;
  span: "narrow" | "wide";
}

export interface ToolbarPreviewItem {
  id: ToolbarItemId;
  label: string;
  hotkey?: string;
  iconSrc: string;
  activeIconSrc?: string;
  description: string;
  hint: string;
}

export interface FeatureScreenshot {
  id: string;
  number: string;
  title: string;
  hotkeys: string[];
  src: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  highlights: string[];
}

export const TOOLBAR_PREVIEW_ITEMS: ToolbarPreviewItem[] = [
  {
    id: "standby",
    label: "Pointer / Standby",
    iconSrc: "/images/icons/pointer.svg",
    description:
      "Click-through Standby mode: annotations remain visible while mouse events pass straight through to underlying windows.",
    hint: "Highlighted in neutral slate when active; click any tool or press F1, F2, or F4 to enter Interactive mode.",
  },
  {
    id: "draw",
    label: "Draw",
    hotkey: "F1",
    iconSrc: "/images/icons/draw.svg",
    description:
      "Smooth quadratic-Bezier freehand drawing; hold Shift while dragging to snap straight lines to 45° increments.",
    hint: "Drag on the preview grid below (hold Shift for 45° snap). Right-click on desktop opens Hide Pen (F6).",
  },
  {
    id: "ruler",
    label: "Ruler",
    hotkey: "F2",
    iconSrc: "/images/icons/ruler.svg",
    description:
      "Axis-aligned horizontal ruler (hold Shift for vertical) with dashed edge guides and a physical-pixel HUD.",
    hint: "Drag across the preview grid below (hold Shift for vertical) to inspect simulated 2× physical pixels.",
  },
  {
    id: "crosshair",
    label: "Crosshair",
    hotkey: "F4",
    iconSrc: "/images/icons/crosshair.svg",
    description:
      "Monitor-confined dotted cursor guide; click to stamp persistent alignment lines with Ctrl + Scroll width scaling (1×–1800×) and 0–100% live opacity.",
    hint: "Move over the grid and click to stamp a guide. Right-click on desktop opens Opacity Slider & Hide Crosshairs (F8).",
  },
  {
    id: "eraser",
    label: "Eraser",
    iconSrc: "/images/icons/eraser.svg",
    description:
      "Radius-based sweep eraser (18 px dashed red ring) with segment interpolation; skips hidden markings and commits as one undoable batch.",
    hint: "Click or drag over any visible preview stroke to erase it. Hidden strokes are protected.",
  },
  {
    id: "hide-all",
    label: "Hide All Markings",
    hotkey: "F5",
    iconSrc: "/images/icons/eye.svg",
    activeIconSrc: "/images/icons/eyeClosed.svg",
    description:
      "Non-destructively hides or restores all markings without changing active tool selection, per-category hide flags, or Undo/Redo history.",
    hint: "Toggle on/off to test non-destructive hiding; Eraser skips hidden strokes while Undo/Redo stays intact.",
  },
  {
    id: "undo",
    label: "Undo",
    iconSrc: "/images/icons/undo.svg",
    description:
      "Reverts the last draw, erase batch, or Clear All command. Intentionally button-only so Ctrl+Z never conflicts with underlying apps.",
    hint: "Dimmed when the undo stack is empty.",
  },
  {
    id: "redo",
    label: "Redo",
    iconSrc: "/images/icons/redo.svg",
    description:
      "Reapplies the last undone command. Automatically cleared when any new action starts. Intentionally button-only (Ctrl+Y unbound).",
    hint: "Dimmed when the redo stack is empty.",
  },
  {
    id: "clear",
    label: "Clear All",
    hotkey: "F3",
    iconSrc: "/images/icons/clear.svg",
    description:
      "Clears every stroke on the canvas as a single undoable command so you can recover immediately with Undo.",
    hint: "Wipes the preview canvas in one reversible step.",
  },
];

export const TOOL_CARDS: ToolCardItem[] = [
  {
    id: "draw",
    name: "Draw",
    hotkey: "F1",
    iconSrc: "/images/icons/draw.svg",
    iconAlt: "Draw tool icon",
    summary:
      "Smooth quadratic-Bezier freehand strokes; hold Shift while dragging to snap straight lines to 45° increments.",
    detail: "Right-click button for Hide Pen (F6).",
    span: "narrow",
  },
  {
    id: "ruler",
    name: "Ruler",
    hotkey: "F2",
    iconSrc: "/images/icons/ruler.svg",
    iconAlt: "Ruler tool icon",
    summary:
      "Horizontal or vertical (Shift) ruler with dashed edge guides and a live HUD in physical pixels (logical px × devicePixelRatio).",
    detail: "Right-click button for Hide Rulers (F7).",
    span: "narrow",
  },
  {
    id: "crosshair",
    name: "Crosshair",
    hotkey: "F4",
    iconSrc: "/images/icons/crosshair.svg",
    iconAlt: "Crosshair tool icon",
    summary:
      "Single-monitor alignment guides with Ctrl + Scroll width scaling (2 px–3600 px) and a live 0–100% opacity slider.",
    detail: "Right-click button for Opacity & Hide Crosshairs (F8).",
    span: "narrow",
  },
  {
    id: "eraser",
    name: "Eraser",
    iconSrc: "/images/icons/eraser.svg",
    iconAlt: "Eraser tool icon",
    summary:
      "18 px radius sweep eraser with segment interpolation across freehand lines, rulers, and crosshairs on the active display.",
    detail: "Skips hidden markings automatically.",
    span: "narrow",
  },
  {
    id: "visibility",
    name: "Visibility Toggles",
    hotkey: "F5–F8",
    iconSrc: "/images/icons/eye.svg",
    iconSrcSecondary: "/images/icons/eyeClosed.svg",
    iconAlt: "Hide all markings icon",
    summary:
      "Non-destructively hide all markings (F5) or toggle Pen (F6), Rulers (F7), and Crosshairs (F8) without mutating Undo/Redo history.",
    span: "narrow",
  },
  {
    id: "undo-redo",
    name: "Undo & Redo",
    iconSrc: "/images/icons/undo.svg",
    iconSrcSecondary: "/images/icons/redo.svg",
    iconAlt: "Undo and Redo icons",
    summary:
      "Command-pattern reversible history triggered strictly from the toolbar so Ctrl+Z and Ctrl+Y stay free for your apps.",
    span: "narrow",
  },
  {
    id: "clear",
    name: "Clear All",
    hotkey: "F3",
    iconSrc: "/images/icons/clear.svg",
    iconAlt: "Clear All icon",
    summary:
      "Wipe every stroke on the canvas as a single undoable command—press F3 or click the toolbar Clear All button.",
    span: "narrow",
  },
  {
    id: "toolbar",
    name: "Draggable Floating Toolbar",
    iconSrc: "/images/icons/dotsDragHandle.svg",
    iconAlt: "Drag handle icon",
    summary:
      "Frameless, always-on-top toolbar with Pointer / Standby mode anchored along your primary screen edge—drag anywhere to reposition.",
    span: "narrow",
  },
];

export const FEATURE_SCREENSHOTS: FeatureScreenshot[] = [
  {
    id: "floating-toolbar-overview",
    number: "01",
    title: "Floating Toolbar & Click-Through Standby",
    hotkeys: ["F1", "F2", "F3", "F4", "F5"],
    src: "/images/screenshots/01-floating-toolbar-overview.png",
    width: 980,
    height: 606,
    alt: "OSPR Floating Toolbar overview showing Standby mode, Interactive mode with enabled Undo/Redo, and Hide All active state",
    description:
      "Drag the top handle (or toolbar background) to place the palette anywhere on screen. When Pointer / Standby is highlighted in neutral slate, the overlay is completely click-through while annotations stay visible. Undo and Redo stay dimmed whenever their history stacks are empty.",
    highlights: [
      "Neutral slate Pointer / Standby button returns to click-through mode",
      "Active tool highlights in blue; click again to deselect",
      "Hide All button turns purple with a closed-eye icon while keeping the active tool selected",
    ],
  },
  {
    id: "draw-freehand-and-straight-lines",
    number: "02",
    title: "Freehand Pen & 45°-Snapped Straight Lines",
    hotkeys: ["F1", "Shift"],
    src: "/images/screenshots/02-draw-freehand-and-straight-lines.png",
    width: 960,
    height: 580,
    alt: "OSPR Draw tool demonstrating smooth red quadratic-Bezier freehand strokes alongside amber Shift-snapped 45-degree straight lines",
    description:
      "Select Draw (F1) and click-drag to sketch smooth quadratic-Bezier freehand strokes. Hold Shift while dragging—including mid-drag toggling—to snap crisp straight lines to the nearest 45° angle (0°, ±45°, ±90°, ±135°, 180°).",
    highlights: [
      "Quadratic-Bezier smoothing for fluid freehand annotations",
      "Mid-drag Shift toggling snaps straight lines to 45° increments",
      "Right-click Draw button for Hide Pen (F6)",
    ],
  },
  {
    id: "ruler-horizontal-and-vertical",
    number: "03",
    title: "Axis-Aligned Physical-Pixel Ruler",
    hotkeys: ["F2", "Shift"],
    src: "/images/screenshots/03-ruler-horizontal-and-vertical.png",
    width: 960,
    height: 580,
    alt: "OSPR Axis-Aligned Ruler showing horizontal drag with Left/Right guides and Shift vertical drag with Top/Bottom guides and physical-pixel HUD pills",
    description:
      "Select Ruler (F2) and click-drag to measure horizontal spans, or hold Shift (even mid-drag) to switch to vertical orientation. Dashed guide lines extend to the active monitor's edges while the clamped HUD reports Length and Left/Right (or Top/Bottom) distances in physical pixels (logical px × devicePixelRatio).",
    highlights: [
      "Physical pixels calculated strictly as logical px × devicePixelRatio",
      "Dashed guide lines extend to active display edges",
      "Clamped HUD pill remains visible near monitor boundaries",
    ],
  },
  {
    id: "crosshair-standard-and-zoom",
    number: "04",
    title: "Full-Screen Crosshair & Ctrl + Scroll Zoom",
    hotkeys: ["F4", "Ctrl + Scroll"],
    src: "/images/screenshots/04-crosshair-standard-and-zoom.png",
    width: 960,
    height: 580,
    alt: "OSPR Full-Screen Crosshair comparing standard 1x (2 px) guide on the left with Ctrl+Scroll zoomed 25x (50 px) lines and zoom HUD badge on the right",
    description:
      "Select Crosshair (F4) for a passive dotted cursor guide that stamps persistent alignment lines on left-click. Hold Ctrl + Scroll (⌘ / Ctrl + Scroll on macOS) to step line thickness across 21 discrete levels from 1× (2 px) through 25× (50 px) up to 1800× (3600 px full-screen coverage) with zero screen capture.",
    highlights: [
      "21 discrete zoom steps from 1× (2 px) to 1800× (3600 px)",
      "Direct line-thickness scaling without screen capture permissions",
      "Automatically resets to 1× (2 px) when leaving Crosshair mode",
    ],
  },
  {
    id: "right-click-flyout-and-opacity",
    number: "05",
    title: "Right-Click Flyout Menus & Live Crosshair Opacity",
    hotkeys: ["F6", "F7", "F8", "Esc"],
    src: "/images/screenshots/05-right-click-flyout-and-opacity.png",
    width: 960,
    height: 580,
    alt: "OSPR right-click flyout menus comparing 30% live crosshair opacity over the grid versus 100% opaque, alongside Crosshair, Draw, and Ruler flyout popups",
    description:
      "Right-click Crosshair, Draw, or Ruler on the toolbar to open a frameless, left-anchored flyout menu (which flips right near the left screen edge) without changing your active tool or Standby mode; press Esc or click outside to dismiss.",
    highlights: [
      "Live 0–100% Crosshair Opacity slider (default 86%) updates placed crosshairs immediately",
      "Does not mutate Undo/Redo history when adjusting opacity",
      "Per-category Hide Crosshairs (F8), Hide Pen (F6), and Hide Rulers (F7) checkboxes",
    ],
  },
  {
    id: "visibility-toggles-hide-all-and-selective",
    number: "06",
    title: "Non-Destructive Marking Visibility Toggles",
    hotkeys: ["F5", "F6", "F7", "F8"],
    src: "/images/screenshots/06-visibility-toggles-hide-all-and-selective.png",
    width: 1020,
    height: 580,
    alt: "OSPR non-destructive visibility toggles progression: All Markings Visible, Selective Hide (F8) hiding crosshairs only, and Hide All (F5) with purple closed-eye button and preserved Undo history",
    description:
      "Temporarily declutter your screen without losing annotations or history. Hide Pen (F6), Rulers (F7), or Crosshairs (F8) independently, or toggle Hide All Markings (F5 / toolbar Eye button) to mask everything while preserving per-category flags and Undo/Redo stacks.",
    highlights: [
      "Eraser automatically skips hidden strokes to prevent accidental deletion",
      "Committing a new stroke auto-unhides its category and clears Hide All",
      "Right-click popups show a muted 'All markings hidden (F5)' notice while masked",
    ],
  },
  {
    id: "single-screen-crosshair-bounds",
    number: "07",
    title: "Multi-Monitor Single-Screen Crosshair Bounds",
    hotkeys: ["F4"],
    src: "/images/screenshots/07-single-screen-crosshair-bounds.png",
    width: 960,
    height: 580,
    alt: "OSPR dual-monitor synthetic grid showing 2 px, 50 px, and 3600 px crosshairs stamped on Monitor 1 clipped cleanly at the Monitor 1 / Monitor 2 seam with zero bleed",
    description:
      "On multi-monitor setups, passive crosshair previews, stamped crosshairs (from 2 px standard lines up to 3600 px full-screen bands), and Eraser hit-testing are strictly confined to the display where the crosshair was placed—leaving adjacent monitors untouched with zero pixel bleed.",
    highlights: [
      "QPainter IntersectClip bounds both live preview and committed strokes",
      "Screen-bounded hit-testing stops wide crosshairs from being erased across monitors",
      "Zero bleed across monitor seams even at 1800× (3600 px)",
    ],
  },
  {
    id: "eraser-and-undo-redo",
    number: "08",
    title: "Radius-Based Eraser & Undo / Redo History",
    hotkeys: ["F3"],
    src: "/images/screenshots/08-eraser-and-undo-redo.png",
    width: 960,
    height: 580,
    alt: "OSPR Eraser workflow showing the 18 px dashed red cursor ring sweeping across mixed strokes on the left and the cleanly erased canvas ready for single-click Undo on the right",
    description:
      "Select Eraser to display a dashed red 18 px hit-radius ring around the pointer. Click or drag across any visible stroke—freehand curves, straight lines, rulers, or crosshairs on the active monitor—to sweep them away as a single undoable batch. Undo and Redo remain button-only, while F3 clears the canvas reversibly.",
    highlights: [
      "Segment interpolation ensures fast sweeps never skip thin strokes",
      "Each drag commits as one Undoable EraseStrokesCommand batch",
      "Clear All (F3) removes all strokes in a single reversible command",
    ],
  },
];
