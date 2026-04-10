// ╔══════════════════════════════════════════════════════╗
// ║  SCREEN ID  : OB-03                                  ║
// ║  NAME       : Home / Discovery Feed                  ║
// ║  MODULE     : Onboarding / Discovery                 ║
// ║  ENTRY FROM : OB-02 (Intent Setup)                   ║
// ║  EXITS TO   : DIS-01 (Search), PLN-01                ║
// ║  BOTTOM NAV : Visible                                ║
// ╚══════════════════════════════════════════════════════╝

"use client";

import Image from "next/image";
import Link from "next/link";
import StatusBar from "@/components/ui/StatusBar";
import BottomNav from "@/components/ui/BottomNav";

export default function HomeDiscoveryPage() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg-base">
      {/* ── Status Bar ── */}
      <div className="relative z-10">
        <StatusBar />
      </div>

      {/* ── HEADER ── */}
      <header className="relative z-10 flex items-center justify-between px-6 pb-5 pt-4 bg-gradient-to-b from-bg-base to-transparent">
        <div className="flex flex-col">
          <h1 className="text-[24px] font-bold text-text-primary">Discover</h1>
          <p className="text-[14px] text-text-secondary">Where are we going today?</p>
        </div>
        <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-border bg-bg-surface">
          <Image
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            alt="Profile Avatar"
            width={44}
            height={44}
            className="object-cover"
          />
        </div>
      </header>

      {/* ── MAIN SCROLLABLE CONTENT ── */}
      <main className="flex-1 overflow-y-auto px-6 pb-6 no-scrollbar">
        
        {/* ── SEARCH BAR ── */}
        <div className="relative mb-6">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[18px] text-text-muted">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search destinations, memories..."
            className="w-full rounded-full border-[1.5px] border-border bg-bg-card py-3.5 pl-11 pr-5 text-[15px] text-text-primary outline-none transition-all placeholder:text-text-muted focus:border-primary focus:bg-bg-elevated focus:ring-4 focus:ring-primary/10"
          />
        </div>

        {/* ── CATEGORIES (Horizontal Scroll) ── */}
        <div className="mb-6 flex gap-3 overflow-x-auto pb-2 no-scrollbar -mx-6 px-6">
          <button className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-[14px] font-medium text-white transition-transform active:scale-95">
            All
          </button>
          {["Beaches", "Cafes", "Temples", "Mountains"].map((cat) => (
            <button
              key={cat}
              className="shrink-0 rounded-full border border-border bg-bg-card px-5 py-2.5 text-[14px] font-medium text-text-secondary transition-all hover:text-text-primary active:scale-95"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── CURATED LOCATIONS SECTION ── */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-text-primary">Curated for You</h2>
          <Link href="#" className="text-[13px] font-medium text-primary">
            See All
          </Link>
        </div>

        <div className="flex flex-col gap-5">
          
          {/* Card 1 */}
          <div className="group relative h-[220px] w-full overflow-hidden rounded-[16px] bg-bg-card transition-transform hover:-translate-y-1">
            <Image
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
              alt="Person walking on a beautiful beach at sunset"
              fill
              className="object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f1a] via-[#0f0f0f99] to-[#0f0f0ff2]" />
            
            <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/10 bg-black/60 px-2.5 py-1.5 text-[12px] font-bold text-white backdrop-blur-md">
              <span className="text-primary">★</span> 4.9
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="mb-1 text-[20px] font-bold text-white">Hidden Cove Beach</h3>
              <p className="flex items-center gap-1.5 text-[13px] text-text-secondary">
                <span>📍</span> Bali, Thailand · 12 Memories
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative h-[220px] w-full overflow-hidden rounded-[16px] bg-bg-card transition-transform hover:-translate-y-1">
            <Image
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80"
              alt="People enjoying coffee at a moody, atmospheric cafe"
              fill
              className="object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f1a] via-[#0f0f0f99] to-[#0f0f0ff2]" />
            
            <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/10 bg-black/60 px-2.5 py-1.5 text-[12px] font-bold text-white backdrop-blur-md">
              <span className="text-primary">★</span> 4.7
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="mb-1 text-[20px] font-bold text-white">The Artisan Roastery</h3>
              <p className="flex items-center gap-1.5 text-[13px] text-text-secondary">
                <span>📍</span> Tokyo, Japan · 5 Memories
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative h-[220px] w-full overflow-hidden rounded-[16px] bg-bg-card transition-transform hover:-translate-y-1">
            <Image
              src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80"
              alt="Traveler exploring an ancient temple at golden hour"
              fill
              className="object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f1a] via-[#0f0f0f99] to-[#0f0f0ff2]" />
            
            <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/10 bg-black/60 px-2.5 py-1.5 text-[12px] font-bold text-white backdrop-blur-md">
              <span className="text-primary">★</span> 4.8
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="mb-1 text-[20px] font-bold text-white">Golden Pavilion</h3>
              <p className="flex items-center gap-1.5 text-[13px] text-text-secondary">
                <span>📍</span> Kyoto, Japan · 8 Memories
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* ── BOTTOM NAV ── */}
      <div className="relative z-20">
        <BottomNav activeTab="home" />
      </div>

    </div>
  );
}