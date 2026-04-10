import type { Destination } from "@/lib/types";

// ════════════════════════════════════════════════
// STATIC DESTINATION DATA — used in Planning module
// ════════════════════════════════════════════════

export const DESTINATIONS: Destination[] = [
  {
    id: "dest-bali",
    name: "Bali Trip",
    coverImageUrl: "/images/destinations/bali-trip.svg",
    dates: { start: "2026-04-15", end: "2026-04-22" },
    locations: [
      {
        locationId: "loc-uluwatu",
        destinationId: "dest-bali",
        completionStatus: "partial",
        shots: [
          {
            id: "shot-001",
            locationId: "loc-uluwatu",
            destinationId: "dest-bali",
            title: "Cliff Edge Silhouette",
            category: "solo",
            referenceImageUrl: "/images/shots/cliff-edge-silhouette.svg",
            poseDescription: "Stand at the cliff edge, face toward horizon.",
            setupInstructions: [
              "Position 3m from cliff edge",
              "Face the setting sun",
              "Ask photographer to crouch low",
            ],
            cameraSettings: { mode: "Aperture Priority", iso: "100", angle: "Low angle" },
            suggestedPresetId: "preset-golden",
            planStatus: "captured",
            orderIndex: 1,
            capturedPhotoId: "photo-001",
          },
          {
            id: "shot-002",
            locationId: "loc-uluwatu",
            destinationId: "dest-bali",
            title: "Temple Arch Frame",
            category: "solo",
            referenceImageUrl: "/images/shots/temple-arch-frame.svg",
            poseDescription: "Stand centered under the main arch.",
            setupInstructions: [
              "Position inside the stone archway",
              "Center yourself within the opening",
            ],
            cameraSettings: { mode: "Manual", iso: "200", angle: "Eye level" },
            suggestedPresetId: "preset-warm",
            planStatus: "planned",
            orderIndex: 2,
            capturedPhotoId: null,
          },
        ],
      },
      {
        locationId: "loc-nusa-penida",
        destinationId: "dest-bali",
        completionStatus: "empty",
        shots: [
          {
            id: "shot-003",
            locationId: "loc-nusa-penida",
            destinationId: "dest-bali",
            title: "Cliff Viewpoint Pose",
            category: "couple",
            referenceImageUrl: "/images/shots/cliff-viewpoint-couple.svg",
            poseDescription: "Stand at the viewpoint facing each other.",
            setupInstructions: ["Arrive before 8am", "Stand 1m from barrier"],
            cameraSettings: { mode: "Aperture Priority", iso: "100", angle: "Slightly above" },
            suggestedPresetId: "preset-ocean",
            planStatus: "planned",
            orderIndex: 1,
            capturedPhotoId: null,
          },
        ],
      },
    ],
    totalShots: 3,
    capturedShots: 1,
  },
  {
    id: "dest-goa",
    name: "Goa Weekend",
    coverImageUrl: "/images/destinations/goa-weekend.svg",
    dates: { start: "2026-05-03", end: "2026-05-05" },
    locations: [
      {
        locationId: "loc-chapora",
        destinationId: "dest-goa",
        completionStatus: "empty",
        shots: [],
      },
    ],
    totalShots: 0,
    capturedShots: 0,
  },
];

export function getDestinationById(id: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}
