export function SupportSchematic() {
  return (
    <div className="w-full max-w-lg rounded-lg border border-border bg-card p-5 sm:p-6">
      <svg
        viewBox="0 0 460 300"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Blueprint illustration of an OSPR desktop monitor overlay with floating toolbar, physical-pixel ruler HUD, 45-degree snapped line, and full-screen crosshair guides"
      >
        {/* Soft tint backdrop */}
        <rect x="20" y="18" width="420" height="244" rx="12" fill="#EBF1F8" />

        {/* Subtle drafting grid */}
        <path
          d="M92 42V238M152 42V238M212 42V238M272 42V238M332 42V238M392 42V238M52 82H408M52 122H408M52 162H408M52 202H408"
          stroke="#CBD5E1"
          strokeWidth="0.6"
          opacity="0.55"
        />

        {/* Desktop Monitor Outline */}
        <rect
          x="52"
          y="42"
          width="356"
          height="196"
          rx="8"
          fill="#FFFFFF"
          stroke="#1E3A5F"
          strokeWidth="2.5"
        />
        <line
          x1="230"
          y1="238"
          x2="230"
          y2="264"
          stroke="#1E3A5F"
          strokeWidth="2.5"
        />
        <line
          x1="176"
          y1="264"
          x2="284"
          y2="264"
          stroke="#1E3A5F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Full-Screen Dotted Crosshair Guides */}
        <line
          x1="52"
          y1="142"
          x2="408"
          y2="142"
          stroke="#1E3A5F"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <line
          x1="210"
          y1="42"
          x2="210"
          y2="238"
          stroke="#1E3A5F"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <circle
          cx="210"
          cy="142"
          r="7"
          stroke="#1E3A5F"
          strokeWidth="1.8"
          fill="#EBF1F8"
        />
        <circle cx="210" cy="142" r="2" fill="#1E3A5F" />

        {/* Ruler Measurement Line + Live HiDPI HUD */}
        <line
          x1="52"
          y1="184"
          x2="108"
          y2="184"
          stroke="#1E3A5F"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.65"
        />
        <line
          x1="324"
          y1="184"
          x2="408"
          y2="184"
          stroke="#1E3A5F"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.65"
        />
        <line
          x1="108"
          y1="184"
          x2="324"
          y2="184"
          stroke="#1E3A5F"
          strokeWidth="2"
        />
        <line
          x1="108"
          y1="176"
          x2="108"
          y2="192"
          stroke="#1E3A5F"
          strokeWidth="2"
        />
        <line
          x1="324"
          y1="176"
          x2="324"
          y2="192"
          stroke="#1E3A5F"
          strokeWidth="2"
        />
        <rect x="166" y="193" width="100" height="22" rx="4" fill="#1E3A5F" />
        <text
          x="216"
          y="208"
          textAnchor="middle"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="10"
          fill="#FFFFFF"
        >
          432 px (2×)
        </text>

        {/* 45° Snap Sketch Stroke */}
        <path
          d="M 102 124 L 154 72"
          stroke="#1E3A5F"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="102" cy="124" r="3" fill="#1E3A5F" />
        <circle cx="154" cy="72" r="3" fill="#1E3A5F" />

        {/* Hotkey Scope Callout Pill */}
        <rect
          x="278"
          y="108"
          width="112"
          height="22"
          rx="4"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <text
          x="334"
          y="123"
          textAnchor="middle"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="9.5"
          fill="#1E3A5F"
        >
          F1–F8 · Offline
        </text>

        {/* Floating OSPR Toolbar Pill */}
        <rect
          x="104"
          y="56"
          width="252"
          height="34"
          rx="6"
          fill="#FFFFFF"
          stroke="#1E3A5F"
          strokeWidth="2"
        />
        {/* Drag handle dots */}
        <circle cx="118" cy="68" r="1.4" fill="#1E3A5F" />
        <circle cx="123" cy="68" r="1.4" fill="#1E3A5F" />
        <circle cx="118" cy="73" r="1.4" fill="#1E3A5F" />
        <circle cx="123" cy="73" r="1.4" fill="#1E3A5F" />
        <circle cx="118" cy="78" r="1.4" fill="#1E3A5F" />
        <circle cx="123" cy="78" r="1.4" fill="#1E3A5F" />
        {/* Standby pointer */}
        <path
          d="M136 65V80L139.5 76.5L142 81L144 80L141.5 75.5H146Z"
          stroke="#64748B"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Active Draw */}
        <rect
          x="154"
          y="62"
          width="22"
          height="22"
          rx="4"
          fill="#EBF1F8"
          stroke="#1E3A5F"
          strokeWidth="1.2"
        />
        <path
          d="M168 67 L171 70 L162 79 L158 80 L159 76 Z"
          stroke="#1E3A5F"
          strokeWidth="1.4"
        />
        {/* Ruler */}
        <rect
          x="184"
          y="70"
          width="16"
          height="6"
          rx="1"
          transform="rotate(45 192 73)"
          stroke="#1E3A5F"
          strokeWidth="1.4"
        />
        {/* Crosshair */}
        <circle cx="218" cy="73" r="5.5" stroke="#1E3A5F" strokeWidth="1.4" />
        {/* Eraser */}
        <path
          d="M238 78 L235 75 L243 67 L247 71 L241 78 Z"
          stroke="#1E3A5F"
          strokeWidth="1.4"
        />
        <line
          x1="258"
          y1="64"
          x2="258"
          y2="82"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {/* Eye toggle (F5) */}
        <path
          d="M267 73C269.5 69.5 272.5 68 276 68C279.5 68 282.5 69.5 285 73C282.5 76.5 279.5 78 276 78C272.5 78 269.5 76.5 267 73Z"
          stroke="#1E3A5F"
          strokeWidth="1.3"
        />
        <circle cx="276" cy="73" r="2" stroke="#1E3A5F" strokeWidth="1.3" />
        {/* Undo / Redo / Clear */}
        <path
          d="M298 70 L294 73 L298 76 M294 73 H304"
          stroke="#1E3A5F"
          strokeWidth="1.4"
        />
        <path
          d="M318 70 L322 73 L318 76 M322 73 H312"
          stroke="#1E3A5F"
          strokeWidth="1.4"
        />
        <path
          d="M332 69 H344 M334 69 L335 79 H341 L342 69"
          stroke="#1E3A5F"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}
