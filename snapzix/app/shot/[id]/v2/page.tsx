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
// Ensuring all images have a human element as per design instructions
const SLIDES = [
  {
    id: 1,
    type: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1516483638261-f40af5ba608d?q=80&w=1000&auto=format&fit=crop",
    title: "Find the framing",
    description: "Position the camera low to the ground to capture more of the sky and make the subject appear taller against the horizon.",
    icon: <Maximize size={16} className="text-primary" />,
  },
  {
    id: 2,
    type: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
    title: "Position the subject",
    description: "Have the subject stand sideways and create triangles with their arms to ensure a clear, distinct silhouette.",
    icon: <Smartphone size={16} className="text-primary" />,
  },
  {
    id: 3,
    type: "image",
    mediaUrl:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop",
    title: "Capture the moment",
    description: "Tap on the brightest part of the sky to lock focus, then drag the exposure slider down until the subject is completely dark.",
    icon: <Focus size={16} className="text-primary" />,
  },
];

export default function ShotDetailScreenV2() {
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
      {/* Floating Header */}
      <header className="absolute top-0 left-0 right-0 p-5 flex justify-between items-center z-50 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <Link
          href="/discovery"
          className="w-10 h-10 rounded-pill bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-text-primary transition-transform active:scale-95 pointer-events-auto"
        >
          <ChevronLeft size={24} />
        </Link>
        <div className="flex gap-3 pointer-events-auto">
          <button className="w-10 h-10 rounded-pill bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-text-primary transition-transform active:scale-95">
            <Share size={20} />
          </button>
          <button className="w-10 h-10 rounded-pill bg-black/40 backdrop-blur-md border border-white/15 flex items-center justify-center text-text-primary transition-transform active:scale-95">
            <Bookmark size={20} />
          </button>
        </div>
      </header>

      {/* Hero Section - 1:1 Visual Slider */}
      <div className="relative w-full aspect-square bg-bg-surface">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory hide-scrollbar"
        >
          {SLIDES.map((slide, index) => (
            <div key={slide.id} className="w-full h-full shrink-0 snap-center relative">
              <Image
                src={slide.mediaUrl}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              {/* Gradient Overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/10 via-transparent to-[#0F0F0F]/95" />
              
              {/* Slide Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-2">
                <span className="self-start bg-primary text-white px-2.5 py-1 rounded-pill text-[10px] font-bold uppercase tracking-widest">
                  Step {index + 1} of {SLIDES.length}
                </span>
                <h2 className="text-2xl font-bold text-white drop-shadow-md">
                  {slide.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {SLIDES.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === index ? "w-5 bg-primary" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="px-6 pt-6 pb-8">
        
        {/* Shot Info */}
        <div className="mb-8">
          <h1 className="text-[28px] font-extrabold tracking-tight leading-tight mb-2 text-white">
            Sunset Silhouette
          </h1>
          <p className="text-sm text-text-secondary flex items-center gap-1.5">
            <MapPin size={16} className="text-primary fill-primary" />
            Uluwatu Temple, Bali
          </p>
        </div>

        {/* Camera Settings Grid */}
        <section className="mb-8">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
            <CameraIcon size={16} />
            Camera Settings
          </h3>
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-bg-elevated flex items-center justify-center text-primary mb-1">
                <Layers size={16} />
              </div>
              <span className="text-sm font-bold text-white leading-none">Portrait</span>
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Mode</span>
            </div>
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-bg-elevated flex items-center justify-center text-primary mb-1">
                <SunDim size={16} />
              </div>
              <span className="text-sm font-bold text-white leading-none">100</span>
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">ISO</span>
            </div>
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-bg-elevated flex items-center justify-center text-primary mb-1">
                <Smartphone size={16} />
              </div>
              <span className="text-sm font-bold text-white leading-none">Low</span>
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Angle</span>
            </div>
            <div className="bg-bg-surface border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-bg-elevated flex items-center justify-center text-primary mb-1">
                <Maximize size={16} />
              </div>
              <span className="text-sm font-bold text-white leading-none">1x</span>
              <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Lens</span>
            </div>
          </div>
        </section>

        {/* Step-by-Step Instructions */}
        <section className="mb-8">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
            <PlayCircle size={16} />
            How to get this shot
          </h3>
          <div className="flex flex-col gap-4">
            {SLIDES.map((slide, index) => (
              <div key={slide.id} className="flex gap-3">
                <div className="w-6 h-6 shrink-0 rounded-full bg-primary-10 text-primary flex items-center justify-center text-xs font-bold border border-primary-20">
                  {index + 1}
                </div>
                <p className="text-[15px] text-text-secondary leading-relaxed pt-0.5">
                  <strong className="text-white font-semibold">{slide.title}.</strong> {slide.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Suggested Edit */}
        <section className="mb-4">
          <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
            <Wand2 size={16} />
            Suggested Edit
          </h3>
          <button className="w-full flex items-center gap-4 bg-bg-surface border border-border rounded-2xl p-3 text-left transition-transform active:scale-95 active:bg-bg-elevated shadow-sm">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=200&auto=format&fit=crop"
                alt="Warm Golden Hour Preset"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 border-l border-white/30 w-1/2 left-1/2" />
            </div>
            <div className="flex-1">
              <h4 className="text-[15px] font-bold text-white mb-1">
                Warm Golden Hour
              </h4>
              <p className="text-xs text-text-secondary leading-snug">
                Enhances oranges and deepens shadows for perfect silhouettes.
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
        <button className="w-14 h-14 shrink-0 inline-flex items-center justify-center bg-bg-surface border border-border text-white rounded-pill transition-transform active:scale-95">
          <CameraIcon size={24} />
        </button>
        <button className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-white shadow-primary h-14 rounded-pill font-semibold text-[16px] transition-transform active:scale-95 active:bg-primary-dark">
          <FolderPlus size={20} />
          Save to Plan
        </button>
      </div>
    </div>
  );
}
