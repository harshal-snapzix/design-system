"use client";

// ╔══════════════════════════════════════════════════════╗
// ║  SCREEN ID  : SHD-01                                 ║
// ║  NAME       : Location Spot Detail                   ║
// ║  MODULE     : Shot Detail                            ║
// ║  ENTRY FROM : LOC-01 (Location Detail)               ║
// ║  EXITS TO   : SHD-02 (Shot Detail View)              ║
// ║  BOTTOM NAV : Visible                                ║
// ╚══════════════════════════════════════════════════════╝

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import StatusBar from "@/components/ui/StatusBar";
import BottomNav from "@/components/ui/BottomNav";
import { ChevronLeft, Share, Bookmark, MapPin, Camera as CameraIcon, Users, User, Image as ImageIcon } from "lucide-react";

// Mock Data
const SPOT_DATA = {
  id: "bali-uluwatu",
  title: "Uluwatu Temple",
  location: "Bali, Indonesia",
  type: "Temple",
  access: "Easy Access",
  popularity: "Iconic",
  description:
    "Perched on a steep cliff 70 meters above the roaring Indian Ocean, Uluwatu Temple offers some of the most dramatic sunset views in Bali. The ancient architecture combined with the sheer drop makes it a photographer's dream.",
  heroImage: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1000&q=80&auto=format&fit=crop",
  totalShots: 8,
  tags: ["Sunset", "Cliffs", "Cultural"],
  shots: [
    {
      id: "uluwatu-golden-embrace",
      title: "Golden Hour Embrace",
      category: "Couple",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=400&auto=format&fit=crop",
      status: "none",
    },
    {
      id: "uluwatu-cliff-edge",
      title: "Cliff Edge Silhouette",
      category: "Solo",
      image: "https://images.unsplash.com/photo-1516724562728-afc824a36e84?q=80&w=400&auto=format&fit=crop",
      status: "planned",
    },
    {
      id: "uluwatu-temple-gates",
      title: "Temple Gates Frame",
      category: "Landscape",
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=400&auto=format&fit=crop",
      status: "none",
    },
    {
      id: "uluwatu-monkey-candid",
      title: "Macaque Candid",
      category: "Wildlife",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400&auto=format&fit=crop",
      status: "none",
    }
  ]
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Couple: <Users size={12} />,
  Solo: <User size={12} />,
  Family: <Users size={12} />,
  Landscape: <ImageIcon size={12} />,
  Wildlife: <CameraIcon size={12} />,
};

const CATEGORIES = ["All", "Solo", "Couple", "Family", "Landscape"];

export default function SpotDetailScreen() {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredShots = activeCategory === "All" 
    ? SPOT_DATA.shots 
    : SPOT_DATA.shots.filter(shot => shot.category === activeCategory);

  return (
    <div className="flex h-full flex-col bg-bg-base">
      {/* Hero Section */}
      <div className="relative shrink-0 border-b border-border" style={{ height: "240px" }}>
        <Image
          src={SPOT_DATA.heroImage}
          alt={SPOT_DATA.title}
          fill
          className="object-cover"
          priority
        />
        
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,15,15,0.20) 0%, rgba(15,15,15,0.50) 50%, rgba(15,15,15,0.98) 100%)",
          }}
        />

        {/* Top Bar */}
        <div className="absolute inset-0 flex flex-col justify-between">
          <div>
            <StatusBar />
            <div className="flex items-center justify-between px-5 -mt-1">
              <button
                onClick={() => router.back()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 transition-all active:scale-95"
              >
                <ChevronLeft size={20} className="text-white" />
              </button>

              <div className="flex gap-2">
                <button className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 transition-all active:scale-95">
                  <Share size={16} className="text-white" />
                </button>
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 transition-all active:scale-95"
                >
                  <Bookmark
                    size={16}
                    className={isSaved ? "text-primary fill-primary" : "text-white"}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="px-5 pb-6">
            <div className="flex gap-2 mb-3 flex-wrap">
              <span className="rounded-full bg-primary/20 border border-primary/30 px-3 py-1 text-[10px] font-bold text-primary tracking-widest uppercase backdrop-blur-md">
                {SPOT_DATA.type}
              </span>
              <span className="rounded-full bg-black/50 border border-white/10 px-3 py-1 text-[10px] font-bold text-white tracking-widest uppercase backdrop-blur-md">
                {SPOT_DATA.popularity}
              </span>
            </div>
            
            <h1 className="text-[32px] font-black text-white leading-tight tracking-tight mb-2 drop-shadow-md">
              {SPOT_DATA.title}
            </h1>
            
            <p className="text-[13px] font-medium text-white/80 flex items-center gap-1.5 drop-shadow-sm">
              <MapPin size={14} className="text-primary" />
              {SPOT_DATA.location}
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        
        {/* Stats Row */}
        <div className="flex gap-3 px-5 py-5 border-b border-border">
          <div className="flex-1 flex flex-col items-center gap-1.5 py-3.5 bg-bg-surface rounded-2xl border border-border shadow-sm">
            <span className="text-primary">
              <CameraIcon size={18} />
            </span>
            <span className="text-[18px] font-black text-text-primary leading-none">
              {SPOT_DATA.totalShots}
            </span>
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">
              Shots
            </span>
          </div>

          <div className="flex-1 flex flex-col items-center gap-1.5 py-3.5 bg-bg-surface rounded-2xl border border-border shadow-sm">
            <span className="text-success">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </span>
            <span className="text-[13px] font-bold text-text-primary leading-tight text-center px-2">
              {SPOT_DATA.access}
            </span>
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">
              Access
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="px-5 pt-6 pb-6">
          <p className="text-[14px] text-text-secondary leading-relaxed">
            {SPOT_DATA.description}
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            {SPOT_DATA.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-semibold text-text-muted bg-bg-surface border border-border px-3 py-1.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Shots Grid */}
        <div className="px-5 pb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-0.5">
                Shot Library
              </p>
              <h2 className="text-[18px] font-bold text-text-primary leading-tight">
                Shots to Take Here
              </h2>
            </div>
            <span className="text-[12px] font-semibold text-text-muted bg-bg-surface px-2.5 py-1 rounded-full border border-border">
              {SPOT_DATA.shots.length} available
            </span>
          </div>

          {/* Category Filter Chips */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-5 pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const count = cat === "All" 
                ? SPOT_DATA.shots.length 
                : SPOT_DATA.shots.filter(s => s.category === cat).length;
              
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] font-semibold transition-all active:scale-95 ${
                    isActive
                      ? "bg-primary text-white shadow-[0_4px_14px_rgba(255,107,43,0.35)]"
                      : "bg-bg-surface border border-border text-text-secondary"
                  }`}
                >
                  {cat !== "All" && CATEGORY_ICONS[cat]}
                  {cat}
                  <span
                    className={`text-[10px] rounded-full px-1.5 py-0.5 font-bold min-w-[18px] text-center ${
                      isActive ? "bg-white/20 text-white" : "bg-bg-elevated text-text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredShots.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {filteredShots.map((shot) => (
                <Link
                  key={shot.id}
                  href={`/shot/${shot.id}`}
                  className="group overflow-hidden rounded-2xl bg-bg-card border border-border block transition-transform active:scale-95"
                >
                  {/* Shot image — 4:5 portrait for a taller, bigger glimpse in 2-col grid */}
                  <div className="relative w-full aspect-[4/5] overflow-hidden">
                    <Image
                      src={shot.image}
                      alt={shot.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(15,15,15,0.00) 40%, rgba(15,15,15,0.80) 100%)",
                      }}
                    />

                    {/* Status badge */}
                    {shot.status === "planned" && (
                      <span className="absolute top-2.5 right-2.5 rounded-full bg-white/90 text-black px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide backdrop-blur-sm shadow-sm">
                        Planned
                      </span>
                    )}

                    {/* Category chip */}
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                      {CATEGORY_ICONS[shot.category]}
                      {shot.category}
                    </div>
                  </div>

                  {/* Shot metadata */}
                  <div className="p-3.5">
                    <h3 className="text-[14px] font-bold text-text-primary leading-tight line-clamp-2">
                      {shot.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-bg-surface border border-border text-text-muted">
                {CATEGORY_ICONS[activeCategory] || <ImageIcon size={24} />}
              </div>
              <p className="text-[14px] font-semibold text-text-secondary">
                No {activeCategory} shots available here
              </p>
              <p className="text-[12px] text-text-muted mt-1">
                Try selecting a different category
              </p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
