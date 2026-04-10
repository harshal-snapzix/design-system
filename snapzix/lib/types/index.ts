// ════════════════════════════════════════════════
// SNAPZIX — Core TypeScript Types
// Source: user_flow.md — Section 8: Data Model Reference
// ════════════════════════════════════════════════

// ── Shot ─────────────────────────────────────────
export type ShotCategory = "solo" | "couple" | "group" | "landscape";

export type PlanStatus = "none" | "planned" | "in_progress" | "captured";

export interface CameraSettings {
  mode: string;
  iso: string;
  angle: string;
}

export interface Shot {
  id: string;
  locationId: string;
  destinationId: string | null; // null if not yet planned
  title: string;
  category: ShotCategory;
  referenceImageUrl: string;
  poseDescription: string;
  setupInstructions: string[];
  cameraSettings: CameraSettings;
  suggestedPresetId: string;
  planStatus: PlanStatus;
  orderIndex: number | null; // null until added to plan
  capturedPhotoId: string | null; // null until captured
}

// ── Location ─────────────────────────────────────
export interface Location {
  id: string;
  name: string;
  city: string;
  country: string;
  heroImageUrl: string;
  description: string;
  category: string; // "Beach" | "Temple" | "Cafe" | etc.
  shots: Shot[];
  rating: number;
  shotCount: number;
}

// ── Location Plan ─────────────────────────────────
export type CompletionStatus = "empty" | "partial" | "complete";

export interface LocationPlan {
  locationId: string;
  destinationId: string;
  shots: Shot[]; // ordered by orderIndex
  completionStatus: CompletionStatus;
}

// ── Destination ──────────────────────────────────
export interface Destination {
  id: string;
  name: string;
  coverImageUrl: string;
  dates: {
    start: string; // ISO date string
    end: string;
  };
  locations: LocationPlan[];
  totalShots: number;
  capturedShots: number;
}

// ── Photo (post-capture) ─────────────────────────
export interface Photo {
  id: string;
  shotId: string;
  locationId: string;
  destinationId: string;
  imageUrl: string;
  appliedPresetId: string | null;
  capturedAt: string; // ISO date string
  editedAt: string | null;
}

// ── Preset (editing) ─────────────────────────────
export interface Preset {
  id: string;
  name: string;
  thumbnailUrl: string;
  description: string;
}

// ── Navigation context (for context-aware screens) ─
// Used via URL search params: ?from=pln-06
export type NavigationSource =
  | "discovery"
  | "planning"
  | "pln-06"
  | "lib-03"
  | "cap-04";
