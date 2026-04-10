import type { Location } from "@/lib/types";

// ════════════════════════════════════════════════
// STATIC LOCATION DATA — used across Discovery,
// Location Detail, and Shot Detail screens
// ════════════════════════════════════════════════

export const LOCATIONS: Location[] = [
  {
    id: "loc-uluwatu",
    name: "Uluwatu Temple",
    city: "Bali",
    country: "Indonesia",
    heroImageUrl: "/images/locations/uluwatu-temple.svg",
    description:
      "A spectacular sea temple perched on a 70m cliff with dramatic ocean views. Golden hour here is unmatched.",
    category: "Temple",
    rating: 4.9,
    shotCount: 12,
    shots: [
      {
        id: "shot-001",
        locationId: "loc-uluwatu",
        destinationId: null,
        title: "Cliff Edge Silhouette",
        category: "solo",
        referenceImageUrl: "/images/shots/cliff-edge-silhouette.svg",
        poseDescription:
          "Stand at the cliff edge with arms slightly out, face turned toward the horizon.",
        setupInstructions: [
          "Position yourself 3m from the cliff edge for safety",
          "Face the setting sun — golden light at 5–7pm",
          "Ask photographer to crouch low for dramatic sky ratio",
          "Wear contrasting outfit against the orange sky",
        ],
        cameraSettings: { mode: "Aperture Priority", iso: "100", angle: "Low angle, shoot upward" },
        suggestedPresetId: "preset-golden",
        planStatus: "none",
        orderIndex: null,
        capturedPhotoId: null,
      },
      {
        id: "shot-002",
        locationId: "loc-uluwatu",
        destinationId: null,
        title: "Temple Arch Frame",
        category: "solo",
        referenceImageUrl: "/images/shots/temple-arch-frame.svg",
        poseDescription:
          "Stand centered under the main temple arch, looking toward camera.",
        setupInstructions: [
          "Position inside the stone archway",
          "Center yourself within the arch opening",
          "Natural light works best 10am–2pm",
          "Wear culturally appropriate clothing (sarong available)",
        ],
        cameraSettings: { mode: "Manual", iso: "200", angle: "Eye level, straight on" },
        suggestedPresetId: "preset-warm",
        planStatus: "none",
        orderIndex: null,
        capturedPhotoId: null,
      },
    ],
  },
  {
    id: "loc-nusa-penida",
    name: "Kelingking Beach",
    city: "Nusa Penida",
    country: "Indonesia",
    heroImageUrl: "/images/locations/kelingking-beach.svg",
    description:
      "Famous T-Rex shaped cliff with turquoise waters below. One of Bali's most iconic viewpoints.",
    category: "Beach",
    rating: 4.8,
    shotCount: 8,
    shots: [
      {
        id: "shot-003",
        locationId: "loc-nusa-penida",
        destinationId: null,
        title: "Cliff Viewpoint Pose",
        category: "couple",
        referenceImageUrl: "/images/shots/cliff-viewpoint-couple.svg",
        poseDescription:
          "Stand at the viewpoint, facing each other with the cliff drop behind you.",
        setupInstructions: [
          "Arrive before 8am to avoid crowds",
          "Stand 1m back from the safety barrier",
          "Use the natural rock frame on the left side",
          "Shoot in portrait orientation for full cliff context",
        ],
        cameraSettings: { mode: "Aperture Priority", iso: "100", angle: "Slightly above eye level" },
        suggestedPresetId: "preset-ocean",
        planStatus: "none",
        orderIndex: null,
        capturedPhotoId: null,
      },
    ],
  },
  {
    id: "loc-tanah-lot",
    name: "Tanah Lot Temple",
    city: "Tabanan",
    country: "Indonesia",
    heroImageUrl: "/images/locations/tanah-lot.svg",
    description:
      "Ancient Hindu temple perched on a rocky islet — best at sunset when the temple silhouettes against orange skies.",
    category: "Temple",
    rating: 4.7,
    shotCount: 10,
    shots: [],
  },
  {
    id: "loc-seminyak-beach",
    name: "Seminyak Beach",
    city: "Seminyak",
    country: "Indonesia",
    heroImageUrl: "/images/locations/seminyak-beach.svg",
    description:
      "Wide stretch of black sand with beach clubs and stunning sunsets. Great for lifestyle and couple shots.",
    category: "Beach",
    rating: 4.6,
    shotCount: 14,
    shots: [],
  },
  {
    id: "loc-ubud-rice",
    name: "Tegallalang Rice Terraces",
    city: "Ubud",
    country: "Indonesia",
    heroImageUrl: "/images/locations/tegallalang-rice.svg",
    description:
      "UNESCO-listed cascading rice terraces with iconic swing and lush green scenery.",
    category: "Nature",
    rating: 4.8,
    shotCount: 9,
    shots: [],
  },
  {
    id: "loc-chapora",
    name: "Chapora Fort",
    city: "Goa",
    country: "India",
    heroImageUrl: "/images/locations/chapora-fort.svg",
    description:
      "16th century Portuguese fort with 360° views over Vagator Beach and the Arabian Sea.",
    category: "Heritage",
    rating: 4.5,
    shotCount: 7,
    shots: [],
  },
];

// ── Category list for Discovery filter chips ──────
export const CATEGORIES = [
  { id: "all", label: "All", icon: "✦" },
  { id: "beach", label: "Beach", icon: "🏖" },
  { id: "temple", label: "Temple", icon: "🛕" },
  { id: "cafe", label: "Cafe", icon: "☕" },
  { id: "nature", label: "Nature", icon: "🌿" },
  { id: "heritage", label: "Heritage", icon: "🏛" },
  { id: "urban", label: "Urban", icon: "🏙" },
  { id: "mountain", label: "Mountain", icon: "⛰" },
];

export function getLocationById(id: string): Location | undefined {
  return LOCATIONS.find((l) => l.id === id);
}

export function getLocationsByCategory(category: string): Location[] {
  if (category === "all") return LOCATIONS;
  return LOCATIONS.filter(
    (l) => l.category.toLowerCase() === category.toLowerCase()
  );
}

export function searchLocations(query: string): Location[] {
  const q = query.toLowerCase();
  return LOCATIONS.filter(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.city.toLowerCase().includes(q) ||
      l.category.toLowerCase().includes(q)
  );
}
