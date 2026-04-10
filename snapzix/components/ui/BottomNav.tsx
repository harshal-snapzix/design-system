"use client";

// ── SYS-01 — Bottom Navigation Bar
// Persistent 5-tab nav. Present across all non-capture screens.
// HIDDEN on: CAP-02, CAP-03, EDT-01 (per user_flow.md nav rules)

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  {
    id: "discovery",
    label: "Discover",
    href: "/discovery",
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle
          cx="11"
          cy="11"
          r="7"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
        <path
          d="M16.5 16.5L21 21"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "planning",
    label: "Plan",
    href: "/planning",
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="4"
          width="18"
          height="17"
          rx="3"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
        <path
          d="M3 9h18"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
        <path
          d="M8 2v4M16 2v4"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M7 14h4M7 17h6"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "capture",
    label: "Capture",
    href: "/capture/live",
    icon: (_active: boolean) => (
      // Capture tab is always the primary orange FAB
      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center -mt-5 shadow-[0_4px_20px_rgba(255,107,43,0.55)]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4" fill="white" />
          <path
            d="M9 2h6l2 3H21a1 1 0 011 1v14a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1h3L9 2z"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
  },
  {
    id: "library",
    label: "Library",
    href: "/library",
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="2"
          width="9"
          height="9"
          rx="2"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
        <rect
          x="13"
          y="2"
          width="9"
          height="9"
          rx="2"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
        <rect
          x="2"
          y="13"
          width="9"
          height="9"
          rx="2"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
        <rect
          x="13"
          y="13"
          width="9"
          height="9"
          rx="2"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: "profile",
    label: "Profile",
    href: "/profile",
    icon: (active: boolean) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle
          cx="12"
          cy="7"
          r="4"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
        />
        <path
          d="M4 21c0-4 3.58-7 8-7s8 3 8 7"
          stroke={active ? "#FF6B2B" : "#6E6E6E"}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/discovery")
      return (
        pathname.startsWith("/discovery") ||
        pathname === "/" ||
        pathname.startsWith("/location") ||
        pathname.startsWith("/shot")
      );
    return pathname.startsWith(href);
  };

  return (
    <nav
      className="shrink-0 px-2 pb-6 pt-2 z-50"
      style={{
        background: "rgba(26, 26, 26, 0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 -8px 32px rgba(0,0,0,0.40)",
      }}
    >
      <div className="flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-colors"
            >
              {item.icon(active)}
              {item.id !== "capture" && (
                <span
                  className={`text-[10px] font-semibold tracking-wide uppercase transition-colors ${
                    active ? "text-primary" : "text-text-muted"
                  }`}
                >
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
