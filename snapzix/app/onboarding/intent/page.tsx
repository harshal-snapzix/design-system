// ╔══════════════════════════════════════════════════════╗
// ║  SCREEN ID  : OB-02                                  ║
// ║  NAME       : Intent Setup                           ║
// ║  MODULE     : Onboarding                             ║
// ║  ENTRY FROM : OB-01 (Splash)                         ║
// ║  EXITS TO   : OB-03 (Home / Discovery Feed)          ║
// ║  BOTTOM NAV : Hidden                                 ║
// ║  NOTE       : Skippable — sets initial app context   ║
// ╚══════════════════════════════════════════════════════╝

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import StatusBar from "@/components/ui/StatusBar";

// ── CONSISTENCY RULE ──────────────────────────────
// Selected state  = ALWAYS primary orange (#FF6B2B)
// Feature pills   = ALWAYS horizontal flex-wrap
// Badge colors    = category labels only, not selection indicators
// ─────────────────────────────────────────────────

type Intent = "now" | "plan" | null;

type IntentOption = {
  id: "now" | "plan";
  icon: string;
  badge: string;
  label: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaIcon: string;
  exitTo: string;
};

const INTENT_OPTIONS: IntentOption[] = [
  {
    id: "now" as const,
    icon: "📍",
    badge: "Shoot Now",
    label: "I'm here right now",
    description: "Set up and capture the perfect shot at your current location today",
    features: ["Shots near you", "Live guidance", "Instant capture"],
    image: "https://images.unsplash.com/photo-1516961642265-531546e84af2?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Person capturing a cliff edge shot right now",
    ctaLabel: "Start Shooting",
    ctaIcon: "📍",
    exitTo: "/onboarding/home",
  },
  {
    id: "plan" as const,
    icon: "🎯",
    badge: "Shot Planner",
    label: "I'm shooting somewhere soon",
    description: "Pre-pick your shots before you arrive — show up, execute, nail it",
    features: ["Build shot list", "Plan angles", "Execute on day"],
    image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Bali trip shot list planned in advance",
    ctaLabel: "Build My Shot List",
    ctaIcon: "🎯",
    exitTo: "/planning",
  },
];

export default function IntentSetupPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<Intent>(null);

  const selectedOption = INTENT_OPTIONS.find((o) => o.id === selected);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg-base">

      {/* ── Ambient top glow ── */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-64"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,107,43,0.12) 0%, transparent 70%)",
        }}
      />

      {/* ── Status Bar ── */}
      <div className="relative z-10">
        <StatusBar />
      </div>

      {/* ── HEADER ── */}
      <div className="relative z-10 flex items-center justify-between px-6 pb-4 pt-2">
        <Link
          href="/onboarding"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-surface text-text-secondary transition-colors hover:text-text-primary"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>

        {/* Step dots */}
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-6 rounded-full bg-primary" />
          <div className="h-1.5 w-6 rounded-full bg-bg-elevated" />
          <div className="h-1.5 w-6 rounded-full bg-bg-elevated" />
        </div>

        {/* Skip */}
        <button
          onClick={() => router.push("/onboarding/home")}
          className="text-[12px] font-medium text-text-muted transition-colors hover:text-text-secondary"
        >
          Skip
        </button>
      </div>

      {/* ── HEADLINE ── */}
      <div className="relative z-10 px-6 pb-5">
        <h1 className="text-[24px] font-black leading-tight tracking-tight text-text-primary">
          How do you want to
          <br />
          <span className="text-primary">shoot today?</span>
        </h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-text-muted">
          We&apos;ll tailor your shot discovery experience.
        </p>
      </div>

      {/* ── INTENT CARDS — Full-bleed immersive layout ── */}
      {/*
        Two tall full-width cards, each with:
        - Full image background (object-cover)
        - Dark gradient overlay from bottom
        - Floating badge top-left
        - Glass content panel bottom
        - Orange border + glow on selection (CONSISTENT)
      */}
      <div className="relative z-10 flex flex-1 flex-col gap-3 overflow-y-auto px-6 pb-2">
        {INTENT_OPTIONS.map((option) => {
          const isSelected = selected === option.id;

          return (
            <button
              key={option.id}
              onClick={() => setSelected(option.id)}
              className="group relative w-full flex-1 min-h-[170px] overflow-hidden rounded-[20px] border text-left transition-all duration-300"
              style={{
                borderColor: isSelected
                  ? "rgba(255,107,43,0.7)"
                  : "rgba(255,255,255,0.08)",
                boxShadow: isSelected
                  ? "0 0 0 1px rgba(255,107,43,0.25), 0 12px 40px rgba(255,107,43,0.15)"
                  : "0 2px 12px rgba(0,0,0,0.3)",
              }}
            >
              {/* ── Full-bleed background image ── */}
              <Image
                src={option.image}
                alt={option.imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* ── Multi-layer gradient overlay ── */}
              {/* Bottom-heavy dark fade for text legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(15,15,15,0.1) 0%, rgba(15,15,15,0.6) 50%, rgba(15,15,15,0.95) 100%)",
                }}
              />

              {/* Orange tint overlay when selected */}
              {isSelected && (
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255,107,43,0.18) 0%, transparent 70%)",
                  }}
                />
              )}

              {/* ── Top-left badge ── */}
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/15 px-3 py-1 backdrop-blur-sm">
                <span className="text-[11px]">{option.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  {option.badge}
                </span>
              </div>

              {/* ── Top-right checkmark (selected only) ── */}
              <div
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-300"
                style={{
                  borderColor: isSelected ? "#FF6B2B" : "rgba(255,255,255,0.2)",
                  background: isSelected ? "#FF6B2B" : "rgba(0,0,0,0.3)",
                  boxShadow: isSelected ? "0 0 12px rgba(255,107,43,0.5)" : "none",
                }}
              >
                {isSelected && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>

              {/* ── Bottom glass content panel ── */}
              <div className="absolute inset-x-0 bottom-0 p-4">

                {/* Label */}
                <p className="text-[16px] font-bold leading-snug tracking-tight text-white">
                  {option.label}
                </p>

                {/* Description */}
                <p className="mt-1 text-[11px] leading-relaxed text-white/60">
                  {option.description}
                </p>

                {/* Feature pills — horizontal flex-wrap (CONSISTENT) */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {option.features.map((f) => (
                    <span
                      key={f}
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/8 px-2.5 py-1 text-[10px] font-medium text-white/70 backdrop-blur-sm"
                    >
                      <span className="text-primary text-[9px]">✦</span>
                      {f}
                    </span>
                  ))}
                </div>
              </div>

            </button>
          );
        })}
      </div>

      {/* ── CTA ZONE ── */}
      {/* EXIT → OB-03 (home) for "now", PLN-01 (/planning) for "plan" */}
      <div className="relative z-10 px-6 pb-8 pt-4">
        <button
          onClick={() => selectedOption && router.push(selectedOption.exitTo)}
          disabled={!selected}
          className="flex w-full items-center justify-center gap-2.5 rounded-full py-[17px] text-[15px] font-bold text-white transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35 active:scale-[0.98]"
          style={{
            background: selected ? "#FF6B2B" : "#2E2E2E",
            boxShadow: selected
              ? "0 4px 24px rgba(255,107,43,0.45)"
              : "none",
          }}
        >
          {selected ? (
            <>
              <span>{selectedOption?.ctaIcon}</span>
              {selectedOption?.ctaLabel}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </>
          ) : (
            "Select how you want to shoot"
          )}
        </button>
      </div>

    </div>
  );
}
