"use client";

// ╔══════════════════════════════════════════════════════╗
// ║  SCREEN ID  : LOC-01                                 ║
// ║  NAME       : Location Detail                        ║
// ║  MODULE     : Location                               ║
// ║  ENTRY FROM : DIS-01 (Destination Card tap)          ║
// ║  EXITS TO   : SHD-01 (spot card tap)                 ║
// ║  BOTTOM NAV : Visible                                ║
// ╚══════════════════════════════════════════════════════╝

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import StatusBar from "@/components/ui/StatusBar";
import BottomNav from "@/components/ui/BottomNav";

/* ── Types ───────────────────────────────────────────── */

type SpotType    = "Temple" | "Beach" | "Nature" | "Architecture" | "Viewpoint" | "Cafe" | "Historic";
type Access      = "Easy Access" | "Short Hike" | "Boat Trip" | "Trek Required";
type Popularity  = "Iconic" | "Trending" | "Popular" | "Hidden Gem";
type FilterChip  = "All" | Popularity;

interface Spot {
  id: string;
  title: string;
  type: SpotType;
  image: string;
  access: Access;
  popularity: Popularity;
  shotCount: number;
}

interface DestinationData {
  id: string;
  name: string;
  country: string;
  description: string;
  heroImage: string;
  rating: string;
  reviewCount: string;
  totalSpots: number;
  totalShots: number;
  tags: string[];
  spots: Spot[];
}

/* ── Destination Dataset ─────────────────────────────── */

const DESTINATIONS: Record<string, DestinationData> = {
  bali: {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    description:
      "Sacred temples, emerald rice terraces, and dramatic sea cliffs make Bali one of the world's most photographically rich destinations. Every corner holds a frame.",
    heroImage: "/images/locations/bali-human.jpg",
    rating: "4.9",
    reviewCount: "2.4k",
    totalSpots: 12,
    totalShots: 45,
    tags: ["Temples", "Cliffs", "Rice Terraces"],
    spots: [
      {
        id: "bali-uluwatu",
        title: "Uluwatu Temple",
        type: "Temple",
        image:
          "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400&q=80&auto=format&fit=crop",
        access: "Easy Access",
        popularity: "Iconic",
        shotCount: 8,
      },
      {
        id: "bali-tegallalang",
        title: "Tegallalang Rice Terrace",
        type: "Nature",
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80&auto=format&fit=crop",
        access: "Short Hike",
        popularity: "Iconic",
        shotCount: 12,
      },
      {
        id: "bali-lempuyang",
        title: "Lempuyang Temple",
        type: "Temple",
        image:
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&q=80&auto=format&fit=crop",
        access: "Trek Required",
        popularity: "Trending",
        shotCount: 5,
      },
      {
        id: "bali-cafe",
        title: "Kynd Community",
        type: "Cafe",
        image:
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80&auto=format&fit=crop",
        access: "Easy Access",
        popularity: "Hidden Gem",
        shotCount: 5,
      },
      {
        id: "bali-seminyak",
        title: "Seminyak Beach",
        type: "Beach",
        image:
          "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80&auto=format&fit=crop",
        access: "Easy Access",
        popularity: "Popular",
        shotCount: 10,
      },
    ],
  },

  goa: {
    id: "goa",
    name: "Goa",
    country: "India",
    description:
      "Ancient forts, colonial cathedrals, and golden coastlines — every corner of Goa is a frame waiting to happen. Vibrant, warm, and endlessly dramatic.",
    heroImage: "/images/locations/goa-human.jpg",
    rating: "4.7",
    reviewCount: "1.8k",
    totalSpots: 8,
    totalShots: 32,
    tags: ["Beaches", "Forts", "Nightlife"],
    spots: [
      {
        id: "goa-chapora",
        title: "Chapora Fort",
        type: "Historic",
        image:
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80&auto=format&fit=crop",
        access: "Short Hike",
        popularity: "Iconic",
        shotCount: 6,
      },
      {
        id: "goa-baga",
        title: "Baga Beach",
        type: "Beach",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80&auto=format&fit=crop",
        access: "Easy Access",
        popularity: "Popular",
        shotCount: 8,
      },
      {
        id: "goa-bom-jesus",
        title: "Basilica of Bom Jesus",
        type: "Historic",
        image:
          "https://images.unsplash.com/photo-1532878950-7ebd3789a69a?w=400&q=80&auto=format&fit=crop",
        access: "Easy Access",
        popularity: "Hidden Gem",
        shotCount: 5,
      },
      {
        id: "goa-palolem",
        title: "Palolem Beach",
        type: "Beach",
        image:
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80&auto=format&fit=crop",
        access: "Easy Access",
        popularity: "Trending",
        shotCount: 7,
      },
    ],
  },

  "nusa-penida": {
    id: "nusa-penida",
    name: "Nusa Penida",
    country: "Indonesia",
    description:
      "Dramatic sea cliffs, pristine turquoise coves, and the iconic Kelingking ridge create a visual experience unlike anywhere else on Earth.",
    heroImage: "/images/locations/nusa-penida-human.jpg",
    rating: "4.9",
    reviewCount: "1.2k",
    totalSpots: 6,
    totalShots: 28,
    tags: ["Cliffs", "Coves", "Trending"],
    spots: [
      {
        id: "np-kelingking",
        title: "Kelingking Beach",
        type: "Viewpoint",
        image:
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&q=80&auto=format&fit=crop",
        access: "Trek Required",
        popularity: "Iconic",
        shotCount: 10,
      },
      {
        id: "np-angels",
        title: "Angel's Billabong",
        type: "Nature",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80&auto=format&fit=crop",
        access: "Boat Trip",
        popularity: "Hidden Gem",
        shotCount: 6,
      },
      {
        id: "np-crystal",
        title: "Crystal Bay",
        type: "Beach",
        image:
          "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80&auto=format&fit=crop",
        access: "Boat Trip",
        popularity: "Popular",
        shotCount: 8,
      },
      {
        id: "np-broken",
        title: "Broken Beach",
        type: "Viewpoint",
        image:
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&q=80&auto=format&fit=crop",
        access: "Short Hike",
        popularity: "Trending",
        shotCount: 5,
      },
    ],
  },
};

/* ── Visual Config ───────────────────────────────────── */

const TYPE_COLORS: Record<SpotType, string> = {
  Temple: "bg-warning/20 text-warning",
  Beach: "bg-info/20 text-info",
  Nature: "bg-success/20 text-success",
  Architecture: "bg-primary/20 text-primary",
  Viewpoint: "bg-error/20 text-error",
  Cafe: "bg-primary/20 text-primary",
  Historic: "bg-warning/20 text-warning",
};

const ACCESS_COLORS: Record<Access, string> = {
  "Easy Access":   "bg-success/15 text-success",
  "Short Hike":    "bg-info/15 text-info",
  "Boat Trip":     "bg-warning/15 text-warning",
  "Trek Required": "bg-error/15 text-error",
};

/* Popularity badge — shown on the card image (top-right) */
const POPULARITY_BADGE: Record<Popularity, { label: string; style: string }> = {
  Iconic:       { label: "Iconic",      style: "bg-warning/90 text-black" },
  Trending:     { label: "Trending",    style: "bg-primary/90 text-white" },
  Popular:      { label: "Popular",     style: "bg-info/90 text-white" },
  "Hidden Gem": { label: "Hidden Gem",  style: "bg-success/90 text-white" },
};

/* Filter chip definitions */
const FILTER_CHIPS: { id: FilterChip; icon: React.ReactNode }[] = [
  {
    id: "All",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "Iconic",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    id: "Trending",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
  {
    id: "Popular",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    id: "Hidden Gem",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="6 3 18 3 22 9 12 22 2 9" /><line x1="2" y1="9" x2="22" y2="9" />
        <line x1="12" y1="3" x2="12" y2="22" />
      </svg>
    ),
  },
];

/* ── Main Screen ─────────────────────────────────────── */

export default function LocationDetailPage() {
  const params = useParams();
  const rawId = Array.isArray(params.id) ? params.id[0] : (params.id ?? "bali");
  const destination = DESTINATIONS[rawId] ?? DESTINATIONS["bali"];

  const [isSaved, setIsSaved] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterChip>("All");

  const filteredSpots =
    activeFilter === "All"
      ? destination.spots
      : destination.spots.filter((s) => s.popularity === activeFilter);

  const getCount = (chip: FilterChip) =>
    chip === "All"
      ? destination.spots.length
      : destination.spots.filter((s) => s.popularity === chip).length;

  return (
    <div className="flex h-full flex-col bg-bg-base">

      {/* ─── Hero ──────────────────────────────────────── */}
      <div className="relative shrink-0 border-b border-border" style={{ height: "220px" }}>
        <Image
          src={destination.heroImage}
          alt={destination.name}
          fill
          className="object-cover"
          priority
        />

        {/* Gradient overlay — per design_instructions.md */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,15,15,0.10) 0%, rgba(15,15,15,0.55) 55%, rgba(15,15,15,0.97) 100%)",
          }}
        />

        {/* Overlay layout */}
        <div className="absolute inset-0 flex flex-col justify-between">

          {/* Top: status bar + action buttons */}
          <div>
            <StatusBar />
            <div className="flex items-center justify-between px-5 -mt-1">
              {/* Back */}
              <Link
                href="/discovery"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 transition-all active:scale-95"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 5l-7 7 7 7" />
                </svg>
              </Link>

              {/* Save / Bookmark */}
              <button
                onClick={() => setIsSaved(!isSaved)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 transition-all active:scale-95"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={isSaved ? "#FF6B2B" : "none"}
                  stroke={isSaved ? "#FF6B2B" : "white"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom: location identity */}
          <div className="px-5 pb-5">
            {/* Category tags */}
            <div className="flex gap-2 mb-3 flex-wrap">
              {destination.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 text-[11px] font-semibold text-white tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Name */}
            <h1 className="text-[30px] font-black text-white leading-tight tracking-tight">
              {destination.name}
            </h1>

            {/* Meta row */}
            <div className="flex items-center gap-3 mt-1.5">
              <div className="flex items-center gap-1.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-[13px] font-medium text-white/65">
                  {destination.country}
                </span>
              </div>

              <span className="text-white/25 text-sm">·</span>

              <div className="flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#FFC107" stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span className="text-[13px] font-bold text-white">{destination.rating}</span>
                <span className="text-[12px] text-white/50">({destination.reviewCount})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Scrollable Body ───────────────────────────── */}
      <div className="flex-1 overflow-y-auto">

        {/* Stats Row */}
        <div className="flex gap-3 px-5 py-5 border-b border-border">
          <div className="flex-1 flex flex-col items-center gap-1.5 py-3.5 bg-bg-surface rounded-2xl border border-border">
            <span className="text-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <span className="text-[18px] font-black text-text-primary leading-none">
              {destination.totalSpots}
            </span>
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">
              Spots
            </span>
          </div>

          <div className="flex-1 flex flex-col items-center gap-1.5 py-3.5 bg-bg-surface rounded-2xl border border-border">
            <span className="text-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 4h-5L7 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2h-3l-2.5-3z" />
                <circle cx="12" cy="13" r="3" />
              </svg>
            </span>
            <span className="text-[18px] font-black text-text-primary leading-none">
              {destination.totalShots}
            </span>
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">
              Shots
            </span>
          </div>

          <div className="flex-1 flex flex-col items-center gap-1.5 py-3.5 bg-bg-surface rounded-2xl border border-border">
            <span className="text-warning">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </span>
            <span className="text-[18px] font-black text-text-primary leading-none">
              {destination.rating}
            </span>
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">
              Rating
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="px-5 pt-5 pb-6">
          <p className="text-[14px] text-text-secondary leading-relaxed">
            {destination.description}
          </p>
        </div>

        {/* Top Locations Section */}
        <div className="px-5">
          {/* Section header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-0.5">
                Top Locations
              </p>
              <h2 className="text-[18px] font-bold text-text-primary leading-tight">
                Explore Spots
              </h2>
            </div>
            <span className="text-[12px] font-semibold text-text-muted">
              {filteredSpots.length} spots
            </span>
          </div>

          {/* Popularity Filter Chips */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-4">
            {FILTER_CHIPS.map(({ id, icon }) => {
              const count = getCount(id);
              const isActive = activeFilter === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveFilter(id)}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[12px] font-semibold transition-all active:scale-95 ${
                    isActive
                      ? "bg-primary text-white shadow-[0_4px_14px_rgba(255,107,43,0.35)]"
                      : "bg-bg-surface border border-border text-text-secondary"
                  }`}
                >
                  <span className={isActive ? "text-white" : "text-text-muted"}>
                    {icon}
                  </span>
                  {id}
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
        </div>

        {/* Spot Grid */}
        <div className="px-5 pb-8">
          {filteredSpots.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {filteredSpots.map((spot) => {
                const badge = POPULARITY_BADGE[spot.popularity];
                return (
                  <Link
                    key={spot.id}
                    href={`/spot/${spot.id}`}
                    className="group overflow-hidden rounded-2xl bg-bg-card border border-border block"
                  >
                    {/* Spot image — 3:4 portrait */}
                    <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                      <Image
                        src={spot.image}
                        alt={spot.title}
                        fill
                        className="object-cover transition-transform duration-500 group-active:scale-105"
                      />
                      {/* Gradient */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to bottom, rgba(15,15,15,0.00) 30%, rgba(15,15,15,0.65) 75%, rgba(15,15,15,0.92) 100%)",
                        }}
                      />

                      {/* Popularity badge — top right */}
                      <span
                        className={`absolute top-2.5 right-2.5 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide backdrop-blur-sm ${badge.style}`}
                      >
                        {badge.label}
                      </span>

                      {/* Type chip — bottom left */}
                      <span
                        className={`absolute bottom-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${TYPE_COLORS[spot.type]}`}
                      >
                        {spot.type}
                      </span>
                    </div>

                    {/* Spot metadata */}
                    <div className="p-3">
                      <h3 className="text-[13px] font-bold text-text-primary leading-tight mb-2 line-clamp-1">
                        {spot.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${ACCESS_COLORS[spot.access]}`}
                        >
                          {spot.access}
                        </span>
                        <div className="flex items-center gap-1 text-text-muted">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14.5 4h-5L7 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2h-3l-2.5-3z" />
                            <circle cx="12" cy="13" r="3" />
                          </svg>
                          <span className="text-[10px] font-medium">{spot.shotCount}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            /* Empty state */
            <div className="flex flex-col items-center py-14 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-bg-surface border border-border text-text-muted">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <p className="text-[14px] font-semibold text-text-secondary">
                No {activeFilter} spots here
              </p>
              <p className="text-[12px] text-text-muted mt-1">
                Try a different filter
              </p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
