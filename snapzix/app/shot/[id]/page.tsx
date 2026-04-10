"use client";

import { useState, useRef, UIEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  Share,
  Bookmark,
  MapPin,
  Wand2,
  ChevronRight,
  FolderPlus,
  Camera as CameraIcon,
  Maximize,
  Focus,
  SunDim,
  Smartphone,
  PlayCircle,
  Layers,
} from "lucide-react";

// Mock data for the visually instructive slides
const SLIDES = [
  {
    id: 1,
    type: "video", // Simulating a short looping video
    mediaUrl:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86af27?q=80&w=1000&auto=format&fit=crop",
    title: "The Pose",
    description: "Hold hands and face each other. Let the sunset peek exactly between you.",
    icon: <PlayCircle size={16} className="text-primary" />,
  },
  {
    id: 2,
    type: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1516724562728-afc824a36e84?q=80&w=1000&auto=format&fit=crop",
    title: "Camera Angle",
    description: "Shoot from waist level. Tilt the phone slightly upward to capture more sky.",
    icon: <Smartphone size={16} className="text-primary" />,
  },
  {
    id: 3,
    type: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?q=80&w=1000&auto=format&fit=crop",
    title: "Focus & Exposure",
    description: "Long-press on the couple to lock AE/AF. Drag the sun icon down to darken silhouettes.",
    icon: <Focus size={16} className="text-primary" />,
  },
  {
    id: 4,
    type: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
    title: "Lighting",
    description: "Best shot during Golden Hour (approx. 30 mins before sunset).",
    icon: <SunDim size={16} className="text-primary" />,
  },
];

export default function ShotDetailScreen() {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Handle scroll to update the active dot indicator
  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    const scrollPosition = e.currentTarget.scrollLeft;
    const slideWidth = e.currentTarget.clientWidth;
    const newIndex = Math.round(scrollPosition / slideWidth);
    if (newIndex !== activeSlide) {
      setActiveSlide(newIndex);
    }
  };

  return (
    <div className="relative w-full h-full overflow-y-auto hide-scrollbar bg-bg-base text-text-primary pb-32">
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

      {/* Hero Section - Final Captured Image */}
      <div className="relative h-[480px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000&auto=format&fit=crop"
          alt="Final Captured Shot - Golden Hour Embrace"
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay blending into the background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/10 via-[#0F0F0F]/40 to-bg-base" />

        {/* Hero Content (Title & Location) */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <div className="inline-flex items-center gap-1.5 rounded-pill bg-primary-10 border border-primary-30 text-primary px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase mb-3">
            <CameraIcon size={12} />
            Final Shot Reference
          </div>
          <h1 className="text-[32px] font-extrabold tracking-tight leading-tight mb-2 text-white drop-shadow-md">
            Golden Hour Embrace
          </h1>
          <p className="text-sm text-text-secondary flex items-center gap-1.5">
            <MapPin size={16} className="text-primary fill-primary" />
            Uluwatu Temple, Bali
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-6 pt-2 pb-8">
        
        {/* Smartphone Camera Settings */}
        <section className="mb-10">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
            <Smartphone size={16} />
            Camera Setup
          </h3>
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Maximize size={20} className="text-primary mb-1" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                Lens
              </span>
              <span className="text-sm font-bold text-white">1x</span>
            </div>
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Focus size={20} className="text-primary mb-1" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                Focus
              </span>
              <span className="text-sm font-bold text-white">Lock</span>
            </div>
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <SunDim size={20} className="text-primary mb-1" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                Exposure
              </span>
              <span className="text-sm font-bold text-white">-1.5</span>
            </div>
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <Layers size={20} className="text-primary mb-1" />
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                Mode
              </span>
              <span className="text-sm font-bold text-white">Photo</span>
            </div>
          </div>
        </section>
      </main>

      {/* 1:1 Aspect Ratio Visual Slider (Step-by-Step Guide) - Edge to Edge like Instagram */}
      <section className="mb-10">
        <div className="flex justify-between items-end mb-4 px-6">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider flex items-center gap-2">
            <PlayCircle size={16} />
            How to Capture
          </h3>
          {/* Pagination Dots */}
          <div className="flex gap-1.5 pb-1">
            {SLIDES.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-5 bg-primary"
                    : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Carousel Container - Full Bleed */}
        <div className="w-full overflow-hidden">
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar"
          >
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                className="w-full shrink-0 snap-center flex flex-col"
              >
                {/* 1:1 Aspect Ratio Image - Sharp corners, no border (Instagram style) */}
                <div className="relative w-full aspect-square overflow-hidden bg-bg-surface">
                  <Image
                    src={slide.mediaUrl}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  {/* Video Play Overlay (if type is video) */}
                  {slide.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/30">
                        <PlayCircle size={32} className="text-white ml-1" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Text Instructions Below Image - Padded to match main content */}
                <div className="mt-5 px-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-primary-10 flex items-center justify-center border border-primary-20">
                      {slide.icon}
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-primary">
                      Step {index + 1} • {slide.title}
                    </span>
                  </div>
                  <p className="text-[15px] font-medium text-text-secondary leading-relaxed">
                    {slide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="px-6 pb-8">
        {/* Suggested Preset */}
        <section className="mb-4">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
            <Wand2 size={16} />
            Suggested Edit
          </h3>
          <button className="w-full flex items-center gap-4 bg-bg-surface border border-border rounded-2xl p-3 text-left transition-transform active:scale-95 active:bg-bg-elevated shadow-sm">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=200&auto=format&fit=crop"
                alt="Cinematic Warmth Preset"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
                <Wand2 size={20} className="text-white drop-shadow-md" />
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-[15px] font-bold text-white mb-1">
                Cinematic Warmth
              </h4>
              <p className="text-xs text-text-secondary leading-snug">
                1-tap preset to boost oranges and deepen shadows.
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-bg-elevated flex items-center justify-center mr-1">
              <ChevronRight size={18} className="text-text-primary" />
            </div>
          </button>
        </section>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[375px] bg-[#0F0F0F]/85 backdrop-blur-xl border-t border-border p-4 pb-8 flex gap-3 z-50">
        <button className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white shadow-primary py-3.5 px-4 rounded-pill font-semibold text-[15px] transition-transform active:scale-95 active:bg-primary-dark">
          <FolderPlus size={20} />
          Save to Plan
        </button>
      </div>
    </div>
  );
}
