// ── SYS-01 (partial) — Status Bar
// Shared across all screens. Fixed at top of every page.

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-7 pt-4 pb-2 h-12 shrink-0">
      {/* Time */}
      <span className="text-[15px] font-semibold tracking-tight text-text-primary">
        9:41
      </span>

      {/* Right icons */}
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <div className="flex items-end gap-[2px] h-3">
          <span className="w-[3px] h-1 bg-white rounded-[1px] opacity-90" />
          <span className="w-[3px] h-[7px] bg-white rounded-[1px] opacity-90" />
          <span className="w-[3px] h-[10px] bg-white rounded-[1px] opacity-90" />
          <span className="w-[3px] h-3 bg-white rounded-[1px] opacity-90" />
        </div>

        {/* Wifi */}
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          className="opacity-90"
        >
          <path
            d="M8 9.5C8.83 9.5 9.5 10.17 9.5 11S8.83 12.5 8 12.5 6.5 11.83 6.5 11 7.17 9.5 8 9.5z"
            fill="white"
          />
          <path
            d="M8 6.5C9.66 6.5 11.16 7.17 12.27 8.27L13.34 7.2C11.94 5.82 10.07 5 8 5s-3.94.82-5.34 2.2L3.73 8.27C4.84 7.17 6.34 6.5 8 6.5z"
            fill="white"
          />
          <path
            d="M8 3.5C10.49 3.5 12.73 4.5 14.36 6.14L15.43 5.07C13.5 3.17 10.88 2 8 2S2.5 3.17.57 5.07L1.64 6.14C3.27 4.5 5.51 3.5 8 3.5z"
            fill="white"
          />
        </svg>

        {/* Battery */}
        <div className="flex items-center">
          <div className="relative w-6 h-[11px] rounded-[2.5px] border border-white/70 p-[1.5px]">
            <div className="h-full w-4/5 bg-white rounded-[1px]" />
            <div className="absolute -right-[4px] top-1/2 -translate-y-1/2 w-[2px] h-[5px] bg-white/50 rounded-r-[1px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
