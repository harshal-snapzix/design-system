// ╔══════════════════════════════════════════════════════╗
// ║  SCREEN ID  : OB-01                                  ║
// ║  NAME       : Splash / Welcome                       ║
// ║  MODULE     : Onboarding                             ║
// ║  ENTRY FROM : App launch (root redirect)             ║
// ║  EXITS TO   : /onboarding/intent (OB-02)             ║
// ║               /discovery         (DIS-01)            ║
// ║  BOTTOM NAV : Hidden                                 ║
// ╚══════════════════════════════════════════════════════╝

import Image from "next/image";
import Link from "next/link";
import StatusBar from "@/components/ui/StatusBar";

export default function SplashPage() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg-base">
      {/* ── Atmospheric background glow ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 50% -5%,  rgba(255,107,43,0.22) 0%, transparent 65%),
            radial-gradient(ellipse 50% 35% at 10% 100%, rgba(232,85,32,0.12)  0%, transparent 60%),
            radial-gradient(ellipse 40% 30% at 90% 90%,  rgba(0,0,0,0.40)      0%, transparent 60%)
          `,
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,107,43,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,43,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)",
        }}
      />

      {/* ── Status Bar ── */}
      <div className="relative z-10">
        <StatusBar />
      </div>

      {/* ── Screen body ── */}
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden">

        {/* ── HERO ZONE — Stacked photo cards ── */}
        {/*
          DESIGN INTENT: Three stacked cards visualise the app concept:
          discover shots → plan → capture. Front card shows a live
          composition guide (viewfinder metaphor).
        */}
        <div className="relative flex h-[272px] shrink-0 items-end justify-center">
          <div className="relative h-[260px] w-[260px]">

            {/* Back card — Kelingking Beach, rotated left */}
            <div
              className="absolute bottom-4 left-2 h-[220px] w-[175px] overflow-hidden rounded-[20px] border border-white/8 opacity-60"
              style={{
                transform: "rotate(-8deg)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
              }}
            >
              <Image
                src="/images/locations/kelingking-beach.svg"
                alt="Kelingking Beach"
                fill
                className="object-cover"
              />
            </div>

            {/* Mid card — Tanah Lot Temple, rotated right */}
            <div
              className="absolute bottom-4 right-2 h-[220px] w-[175px] overflow-hidden rounded-[20px] border border-white/8 opacity-65"
              style={{
                transform: "rotate(6deg)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
              }}
            >
              <Image
                src="/images/locations/tanah-lot.svg"
                alt="Tanah Lot Temple"
                fill
                className="object-cover"
              />
            </div>

            {/* Front card — Shot in action (composition guide overlay = guided capture) */}
            <div
              className="absolute bottom-0 left-1/2 h-[240px] w-[200px] -translate-x-1/2 overflow-hidden rounded-[22px] border border-white/12"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.6)" }}
            >
              <Image
                src="/images/shots/cliff-edge-silhouette.svg"
                alt="Person capturing a cliff edge shot"
                fill
                className="object-cover"
              />

              {/* Composition guide corners overlay */}
              <div className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-primary/50">
                <span className="absolute -left-px -top-px h-3 w-3 rounded-tl-sm border-l-2 border-t-2 border-primary" />
                <span className="absolute -right-px -top-px h-3 w-3 rounded-tr-sm border-r-2 border-t-2 border-primary" />
                <span className="absolute -bottom-px -left-px h-3 w-3 rounded-bl-sm border-b-2 border-l-2 border-primary" />
                <span className="absolute -bottom-px -right-px h-3 w-3 rounded-br-sm border-b-2 border-r-2 border-primary" />
              </div>

              {/* Shutter hint — top right */}
              <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-primary bg-primary/20 text-xs text-primary">
                ●
              </div>

              {/* Camera settings pill */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/12 bg-black/70 px-3 py-1 text-[10px] font-semibold tracking-wide text-text-secondary backdrop-blur-md">
                ISO <span className="text-primary">100</span> · f/
                <span className="text-primary">2.8</span> ·{" "}
                <span className="text-primary">Golden Hr</span>
              </div>
            </div>

          </div>
        </div>
        {/* /hero-zone */}

        {/* ── BRAND ZONE ── */}
        <div className="shrink-0 px-8 pb-4 pt-5 text-center">

          {/* App category badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary">
            <span>📸</span>
            <span>Photography Guide</span>
          </div>

          {/* App name */}
          <h1 className="mb-3 text-[42px] font-black leading-none tracking-[-0.04em] text-text-primary">
            Snap<span className="text-primary">zix</span>
          </h1>

          {/* Tagline */}
          <p className="mx-auto max-w-[280px] text-[14px] font-normal leading-[1.65] text-text-secondary">
            Discover the perfect shot, plan your angles,
            <br />
            and capture like a pro — every time.
          </p>
        </div>

        {/* ── FEATURE PILLS ── */}
        {/* Maps to Before / During / After app phases */}
        <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 px-6 pb-3 pt-1">
          {[
            { icon: "📍", label: "Discover" },
            { icon: "🗓", label: "Plan" },
            { icon: "📷", label: "Capture" },
          ].map((pill) => (
            <span
              key={pill.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-surface px-3 py-1.5 text-[11px] font-medium text-text-secondary"
            >
              <span className="text-[13px]">{pill.icon}</span>
              {pill.label}
            </span>
          ))}
        </div>

        {/* ── CTA ZONE ── */}
        {/*
          PRIMARY   → /discovery  (DIS-01) — intent: "I'm here now"
          SECONDARY → /onboarding/intent (OB-02) — intent: "Planning a trip"
        */}
        <div className="flex shrink-0 flex-col gap-3 px-6 pt-4">

          {/* EXIT → DIS-01 */}
          <Link
            href="/discovery"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-[17px] text-[15px] font-bold text-white transition-all active:scale-[0.98]"
            style={{ boxShadow: "0 4px 20px rgba(255,107,43,0.40)" }}
          >
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/20 text-xs">
              🔍
            </span>
            Explore Now
          </Link>

          {/* EXIT → OB-02 */}
          <Link
            href="/onboarding/intent"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-bg-surface px-6 py-4 text-[15px] font-semibold text-text-primary transition-all active:scale-[0.98]"
          >
            <span>🗺</span>
            <span>I Want to Plan My Shots</span>
            <span className="ml-1 text-text-muted text-sm">→</span>
          </Link>

        </div>

        {/* ── FOOTER ── */}
        {/* Skip → OB-02 as soft navigation fallback */}
        <div className="flex shrink-0 flex-col items-center gap-3 px-6 pb-8 pt-4">

          {/* Divider */}
          <div className="flex w-full items-center gap-3 text-[11px] uppercase tracking-widest text-text-muted">
            <span className="h-px flex-1 bg-border" />
            or
            <span className="h-px flex-1 bg-border" />
          </div>

          <p className="text-center text-[12px] leading-relaxed text-text-muted">
            <Link href="/onboarding/intent" className="text-text-secondary underline underline-offset-[3px]">
              Skip for now
            </Link>
            {" "}·{" "}By continuing you agree to our{" "}
            <Link href="#" className="text-text-secondary underline underline-offset-[3px]">
              Terms
            </Link>{" "}
            &amp;{" "}
            <Link href="#" className="text-text-secondary underline underline-offset-[3px]">
              Privacy
            </Link>
          </p>
        </div>

      </div>
      {/* /screen-body */}

    </div>
  );
}
