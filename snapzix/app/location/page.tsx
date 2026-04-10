"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  Share,
  Bookmark,
  MapPin,
  Star,
  Users,
  User,
  Image as ImageIcon,
} from "lucide-react";

// Mock data for the location
const LOCATION_DATA = {
  name: "Uluwatu Temple",
  region: "Bali, Indonesia",
  description:
    "Perched on a steep cliff 70 meters above the Indian Ocean, Uluwatu Temple offers stunning sunset views and dramatic coastal landscapes. Perfect for silhouettes and wide-angle shots.",
  rating: 4.8,
  reviews: 1240,
  distance: "12 km away",
};

// Mock data for the shots available at this location
const SHOTS_DATA = [
  {
    id: "123", // This links to SHD-02
    title: "Golden Hour Embrace",
    category: "Couple",
    icon: <Users size={14} />,
    imageUrl:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop",
    difficulty: "Medium",
  },
  {
    id: "124",
    title: "Cliff Edge Solo",
    category: "Solo",
    icon: <User size={14} />,
    imageUrl:
      "https://images.unsplash.com/photo-1516724562728-afc824a36e84?q=80&w=600&auto=format&fit=crop",
    difficulty: "Hard",
  },
  {
    id: "125",
    title: "Temple Silhouette",
    category: "Landscape",
    icon: <ImageIcon size={14} />,
    imageUrl:
      "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?q=80&w=600&auto=format&fit=crop",
    difficulty: "Easy",
  },
  {
    id: "126",
    title: "Ocean View Wide",
    category: "Landscape",
    icon: <ImageIcon size={14} />,
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
    difficulty: "Easy",
  },
];

export default function LocationSpotDetailScreen() {
  return (
    <div className="relative w-full h-full overflow-y-auto hide-scrollbar bg-bg-base text-text-primary pb-10">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 p-5 flex justify-between items-center z-50">
        <Link
          href="/discovery"
          className="w-10 h-10 rounded-pill bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-text-primary transition-transform active:scale-95"
        >
          <ChevronLeft size={24} />
        </Link>
        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-pill bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-text-primary transition-transform active:scale-95">
            <Share size={20} />
          </button>
          <button className="w-10 h-10 rounded-pill bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-text-primary transition-transform active:scale-95">
            <Bookmark size={20} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative h-[380px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1532186651327-6ac23687d189?q=80&w=1000&auto=format&fit=crop"
          alt="Uluwatu Temple"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/10 via-[#0F0F0F]/30 to-bg-base" />

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="inline-flex items-center gap-1 rounded-pill bg-black/50 backdrop-blur-md border border-white/10 text-white px-2.5 py-1 text-[11px] font-semibold">
              <Star size={12} className="text-warning fill-warning" />
              {LOCATION_DATA.rating} ({LOCATION_DATA.reviews})
            </div>
            <div className="inline-flex items-center gap-1 rounded-pill bg-black/50 backdrop-blur-md border border-white/10 text-white px-2.5 py-1 text-[11px] font-semibold">
              <MapPin size={12} className="text-primary" />
              {LOCATION_DATA.distance}
            </div>
          </div>
          <h1 className="text-[32px] font-extrabold tracking-tight leading-tight mb-1 text-white drop-shadow-md">
            {LOCATION_DATA.name}
          </h1>
          <p className="text-sm text-text-secondary font-medium">
            {LOCATION_DATA.region}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-6 pt-2">
        {/* Description */}
        <section className="mb-8">
          <p className="text-[15px] text-text-secondary leading-relaxed">
            {LOCATION_DATA.description}
          </p>
        </section>

        {/* Shots List */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-bold text-text-primary">
              Shots at this location
            </h3>
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
              {SHOTS_DATA.length} Shots
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {SHOTS_DATA.map((shot) => (
              <Link
                href={`/shot/${shot.id}`}
                key={shot.id}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-bg-surface transition-transform active:scale-95"
              >
                <Image
                  src={shot.imageUrl}
                  alt={shot.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/90" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <div className="inline-flex items-center gap-1 rounded-pill bg-black/50 backdrop-blur-md border border-white/10 text-white px-2 py-0.5 text-[10px] font-semibold">
                    {shot.icon}
                    {shot.category}
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h4 className="text-sm font-bold text-white leading-snug mb-1 drop-shadow-md">
                    {shot.title}
                  </h4>
                  <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider">
                    {shot.difficulty}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
