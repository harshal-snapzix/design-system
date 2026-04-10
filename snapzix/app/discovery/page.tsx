// ╔══════════════════════════════════════════════════════╗
// ║  SCREEN ID  : DIS-01                                  ║
// ║  NAME       : Search & Browse                         ║
// ║  MODULE     : Discovery                               ║
// ║  ENTRY FROM : OB-01, Bottom Nav                       ║
// ║  EXITS TO   : DIS-02, DIS-03, DIS-04, LOC-01          ║
// ║  BOTTOM NAV : Visible                                 ║
// ╚══════════════════════════════════════════════════════╝

import Image from "next/image";
import Link from "next/link";
import StatusBar from "@/components/ui/StatusBar";
import BottomNav from "@/components/ui/BottomNav";

const CATEGORIES = [
  { 
    id: "all", 
    label: "All", 
    active: true,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
      </svg>
    )
  },
  { 
    id: "beaches", 
    label: "Beaches", 
    active: false,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M22 12h.01"/>
        <path d="M2 18h.01M6 18h.01M10 18h.01M14 18h.01M18 18h.01M22 18h.01"/>
        <path d="M12 2v6"/>
        <path d="M12 8c-2.5 0-4.5 2-4.5 4.5"/>
        <path d="M12 8c2.5 0 4.5 2 4.5 4.5"/>
      </svg>
    )
  },
  { 
    id: "mountains", 
    label: "Mountains", 
    active: false,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
      </svg>
    )
  },
  { 
    id: "historic", 
    label: "Historic", 
    active: false,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 22h16"/>
        <path d="M4 18h16"/>
        <path d="M6 18v-4"/>
        <path d="M10 18v-4"/>
        <path d="M14 18v-4"/>
        <path d="M18 18v-4"/>
        <path d="M4 14l8-10 8 10"/>
      </svg>
    )
  },
];

const DESTINATIONS = [
  {
    id: "bali",
    name: "Bali, Indonesia",
    description: "Tropical beaches, ancient temples, and lush rice terraces.",
    // Using static asset with human element
    image: "/images/locations/bali-human.jpg", 
    badges: ["Beaches", "Temples"],
    rating: "4.9",
    spotsCount: "120+",
  },
  {
    id: "goa",
    name: "Goa, India",
    description: "Historic forts, vibrant nightlife, and endless coastlines.",
    // Using static asset with human element
    image: "/images/locations/goa-human.jpg",
    badges: ["Historic", "Beaches"],
    rating: "4.7",
    spotsCount: "85+",
  },
  {
    id: "nusa-penida",
    name: "Nusa Penida",
    description: "Dramatic cliffs, hidden bays, and pristine nature.",
    // Using static asset with human element
    image: "/images/locations/nusa-penida-human.jpg", 
    badges: ["Cliffs", "Trending"],
    rating: "4.9",
    spotsCount: "40+",
  },
];

export default function DiscoveryPage() {
  return (
    <div className="flex h-full flex-col bg-bg-base">
      <StatusBar />

      {/* ── Main Scrollable Content ── */}
      <div className="flex-1 overflow-y-auto pb-6">
        {/* Header */}
        <header className="px-6 pt-6 pb-4 flex items-center justify-between">
          <h1 className="text-[28px] font-bold tracking-tight text-text-primary">
            Explore
          </h1>
          <div className="h-10 w-10 rounded-full bg-bg-surface border border-border overflow-hidden flex items-center justify-center text-text-muted">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
        </header>

        {/* Search Bar */}
        <div className="px-6 mb-6">
          <Link href="/discovery/results" className="flex items-center gap-3 rounded-2xl bg-bg-surface border border-border px-4 py-3.5 transition-colors active:bg-bg-elevated shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <span className="text-[15px] text-text-muted font-medium">Search destinations, spots...</span>
          </Link>
        </div>

        {/* Category Chips */}
        <div className="px-6 mb-8 overflow-x-auto hide-scrollbar flex gap-3 pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all ${
                cat.active
                  ? "bg-primary text-white shadow-[0_4px_16px_rgba(255,107,43,0.3)]"
                  : "bg-bg-surface border border-border text-text-secondary hover:text-text-primary"
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Destinations List */}
        <section className="px-6 mb-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[20px] font-bold text-text-primary">Destinations</h2>
          </div>
          
          <div className="flex flex-col gap-6">
            {DESTINATIONS.map((dest) => (
              <Link key={dest.id} href={`/location/${dest.id}`} className="relative h-[320px] w-full overflow-hidden rounded-[24px] border border-border group block">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* 
                  DESIGN INSTRUCTION APPLIED: 
                  Always apply a CSS gradient overlay on top of any background image:
                  Top: rgba(15,15,15,0.10)
                  Middle: rgba(15,15,15,0.60)
                  Bottom: rgba(15,15,15,0.95)
                */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to bottom, rgba(15,15,15,0.10) 0%, rgba(15,15,15,0.60) 50%, rgba(15,15,15,0.95) 100%)'
                  }}
                />
                
                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <div className="flex gap-2 flex-wrap max-w-[70%]">
                    {dest.badges.map(badge => (
                      <span key={badge} className="rounded-full bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white">
                        {badge}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#FFC107" stroke="#FFC107" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                    <span className="text-[12px] font-bold text-white">{dest.rating}</span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="text-[24px] font-black text-white mb-2 leading-tight tracking-tight">{dest.name}</h3>
                  <p className="text-[14px] text-text-secondary mb-4 line-clamp-2 leading-relaxed">
                    {dest.description}
                  </p>
                  
                  {/* Action Row */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
                          <circle cx="12" cy="13" r="3"/>
                        </svg>
                      </span>
                      <span className="text-[13px] font-semibold text-white">{dest.spotsCount} Spots</span>
                    </div>
                    <span className="text-[13px] font-bold text-primary flex items-center gap-1.5">
                      Explore 
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14"/>
                        <path d="m12 5 7 7-7 7"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* ── Bottom Navigation ── */}
      <BottomNav />
    </div>
  );
}
