# Snapzix — Complete User Flow Document

---

## 1. Product Overview

Snapzix is a **manual discovery + planning + guided execution photography system** that connects three phases of photography into one structured workflow:

- **Before** → Discover and plan shots in advance
- **During** → Execute planned shots step-by-step on location
- **After** → Save, edit, and link photos back to the plan

### Two Core User Intents

| Intent Type | Description | Entry Flow |
|---|---|---|
| **Immediate** | "I am at a place → help me take a photo now" | Discovery → Location → Shot → Capture |
| **Planned** | "I'm going somewhere → I want to pre-plan all my shots" | Discovery → Shot → Save to Plan → Planning Module |

---

## 2. Screen Count Summary

| Module | Screen ID Range | Count |
|---|---|---|
| Onboarding | OB-01 | 1 |
| Discovery | DIS-01 | 1 |
| Location | LOC-01 | 1 |
| Shot Detail | SHD-01 → SHD-03 | 3 |
| Planning | PLN-01 → PLN-07 | 7 |
| Capture Mode | CAP-01 → CAP-04 | 4 |
| Editing | EDT-01 → EDT-02 | 2 |
| Library | LIB-01 → LIB-03 | 3 |
| Profile | PRO-01 → PRO-03 | 3 |
| System / Shared | SYS-01 → SYS-02 | 2 |
| **Total** | | **27 screens** |

---

## 3. Full Screen Inventory

### Onboarding Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| OB-01 | Splash / Welcome | App launch screen with logo, tagline, and CTA buttons ("Explore Now" / "I Have a Trip to Plan") | App launch | DIS-01 |

---

### Discovery Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| DIS-01 | Search & Browse | Main discovery hub. Contains: global search bar, category chips (Beaches, Cafes, Temples, etc.), curated location cards. | OB-01, Bottom Nav | LOC-01 |

---

### Location Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| LOC-01 | Region / Broad Location | Region page (e.g., Bali). Shows: hero image, description, and curated location cards (e.g., Uluwatu Temple, Nusa Penida). | DIS-01 | SHD-01 |

---

### Shot Detail Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| SHD-01 | Location Spot Detail | Specific spot detail (e.g., Uluwatu Temple). Shows: Hero Image of the location, description, and a list/grid of shots that can be taken there. | LOC-01 | SHD-02 |
| SHD-02 | Shot Detail View | Full shot breakdown: 1:1 visual step-by-step slider, smartphone camera settings, suggested edit. Primary CTA: "Save to Plan". | SHD-01, PLN-04, PLN-06 | CAP-01, SHD-03 |
| SHD-03 | Save to Plan Sheet | Bottom sheet / modal triggered by "Save to Plan" CTA. User selects or creates a destination, location is auto-tagged. Shot is added to the planning system. | SHD-02 | PLN-01, PLN-02, PLN-03 |

---

### Planning Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| PLN-01 | Destinations List | Top-level planning view. Shows all user-created trips/destinations as cards (e.g., "Bali Trip", "Goa Weekend"). Includes "Create New Destination" button. | Bottom Nav, SHD-02 | PLN-02, PLN-03, PLN-07 |
| PLN-02 | Create / Edit Destination | Form to create a new destination (name, dates, cover photo) or edit an existing one. | PLN-01, SHD-02 | PLN-01, PLN-03 |
| PLN-03 | Destination Detail | Shows all locations grouped under a destination. Each location card shows shot count and completion progress. | PLN-01, SHD-02 | PLN-04, PLN-02 |
| PLN-04 | Location Plan View | Ordered list of planned shots for one location within a destination. Shows: shot thumbnails, sequence numbers, status badges (Planned / Captured). CTA: "Start Shooting" to enter Capture mode from plan. | PLN-03 | PLN-05, PLN-06, SHD-01, CAP-01 |
| PLN-05 | Planning Editor | Drag-and-drop interface to reorder shots within a location plan. Also allows removing shots. Accessible from PLN-04 via edit icon. | PLN-04 | PLN-04 |
| PLN-06 | Shot Plan Card (Detail) | Expanded preview of a single planned shot — shows reference image, instructions summary, and status. Quick-access without full SHD-01 navigation. | PLN-04 | SHD-01, CAP-01 |
| PLN-07 | Empty Plan State | Shown when user opens Planning tab with no destinations yet. Includes illustration and CTA: "Start Planning" → redirects to Discovery. | PLN-01, Bottom Nav | DIS-01, PLN-02 |

---

### Capture Mode Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| CAP-01 | Pre-Capture Setup | Pre-shoot briefing screen. Shows: shot reference thumbnail, key setup instructions, camera settings to apply (ISO, mode, angle). CTA: "Begin Capture". | SHD-01, PLN-04, PLN-06 | CAP-02 |
| CAP-02 | Live Capture Screen | Full-screen camera viewfinder with: composition overlay grid, step-by-step instruction ticker, pose guide overlay, "Capture" shutter button. | CAP-01 | CAP-03, CAP-04 |
| CAP-03 | Retake Screen | Post-shot review with guidance. Shows: last captured photo, overlay comparison with reference, specific feedback (e.g., "Move slightly left"). CTA: "Retake" / "Keep This". | CAP-02 | CAP-02, CAP-04 |
| CAP-04 | Capture Success Screen | Final shot preview. Options: "Edit Photo", "Save & Next Shot", "Save to Library Only". Shot is marked as Captured in the plan. | CAP-02, CAP-03 | EDT-01, PLN-04, LIB-01 |

---

### Editing Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| EDT-01 | Edit Screen | Main editing interface. Shows captured photo with preset strip at bottom. Basic manual adjustments (brightness, contrast, saturation) accessible via sliders. | CAP-04, LIB-03 | EDT-02, LIB-01, PLN-04 |
| EDT-02 | Preset Selection Panel | Bottom sheet showing all available presets as thumbnail previews. Linked preset from shot instructions is highlighted. | EDT-01 | EDT-01 |

---

### Library Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| LIB-01 | Library Home | All saved photos organized by destination and location. Toggle between grid view and destination-grouped view. | CAP-04, EDT-01, Bottom Nav | LIB-02, LIB-03 |
| LIB-02 | Destination Album | All photos within one destination, grouped by location. Shows completion stats. | LIB-01 | LIB-03, PLN-03 |
| LIB-03 | Photo Detail | Full-screen photo view. Shows: photo, linked shot name, location, destination context, edit timestamp. CTA: "Re-Edit", "Share". | LIB-01, LIB-02 | EDT-01 |

---

### Profile Module

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| PRO-01 | Profile Home | User profile overview: avatar, stats (shots planned, shots captured, destinations), navigation to settings and saved. | Bottom Nav | PRO-02, PRO-03 |
| PRO-02 | Settings | App preferences: notification settings, camera defaults, display preferences, data management. | PRO-01 | PRO-01 |
| PRO-03 | Saved / Favorites | Bookmarked shots and locations that haven't been planned yet. Quick add to plan from here. | PRO-01 | SHD-02, SHD-03 |

---

### System / Shared

| ID | Screen Name | Description | Entry From | Exits To |
|---|---|---|---|---|
| SYS-01 | Bottom Navigation Bar | Persistent 5-tab navigation bar: Discovery, Plan, Capture (quick-launch), Library, Profile. Present across all non-capture screens. | Global | DIS-01, PLN-01, CAP-02, LIB-01, PRO-01 |
| SYS-02 | Notifications / Alerts | System notifications for plan reminders (e.g., "Your Bali trip is tomorrow — 6 shots planned"). In-app alert banner. | System trigger | PLN-03 |

---

## 4. User Flow Diagrams

### 4.1 Master App Navigation

```mermaid
flowchart TD
    AppLaunch([App Launch]) --> OB01[OB-01 Splash]
    OB01 --> BottomNav{Bottom Navigation}

    BottomNav -->|Discovery| DIS01[DIS-01 Search & Browse]
    BottomNav -->|Plan| PLN01[PLN-01 Destinations List]
    BottomNav -->|Capture| CAP02[CAP-02 Live Capture]
    BottomNav -->|Library| LIB01[LIB-01 Library Home]
    BottomNav -->|Profile| PRO01[PRO-01 Profile Home]
```

---

### 4.2 Flow A — Immediate Discovery to Capture

**Trigger:** User is at a location and wants to take a photo now.

```mermaid
flowchart LR
    DIS01[DIS-01\nSearch & Browse] --> LOC01[LOC-01\nLocation Detail]
    LOC01 --> SHD01[SHD-01\nLocation Spot Detail]
    SHD01 --> SHD02[SHD-02\nShot Detail View]
    SHD02 -->|Start Capture| CAP01[CAP-01\nPre-Capture Setup]
    CAP01 --> CAP02[CAP-02\nLive Capture]
    CAP02 -->|Shot taken| CAP04[CAP-04\nCapture Success]
    CAP02 -->|Review| CAP03[CAP-03\nRetake Screen]
    CAP03 -->|Retake| CAP02
    CAP03 -->|Keep| CAP04
    CAP04 -->|Edit| EDT01[EDT-01\nEdit Screen]
    EDT01 --> LIB01[LIB-01\nLibrary Home]
    CAP04 -->|Skip edit| LIB01
```

---

### 4.3 Flow B — Plan Ahead Flow

**Trigger:** User is planning a future trip and wants to pre-select shots.

```mermaid
flowchart TD
    DIS01[DIS-01\nSearch & Browse] --> LOC01[LOC-01\nLocation Detail]
    LOC01 --> SHD01[SHD-01\nLocation Spot Detail]
    SHD01 --> SHD02[SHD-02\nShot Detail View]
    SHD02 -->|Save to Plan| SHD03[SHD-03\nSave to Plan Sheet]

    SHD03 -->|New destination| PLN02[PLN-02\nCreate Destination]
    SHD03 -->|Existing destination| PLN03[PLN-03\nDestination Detail]
    PLN02 --> PLN03

    PLN03 --> PLN04[PLN-04\nLocation Plan View]
    PLN04 --> PLN05[PLN-05\nPlanning Editor]
    PLN04 --> PLN06[PLN-06\nShot Plan Card]

    style SHD03 fill:#f0f0f0
```

---

### 4.4 Flow C — Execute from Plan

**Trigger:** User arrives at location and wants to shoot their pre-planned shots.

```mermaid
flowchart TD
    PLN01[PLN-01\nDestinations List] --> PLN03[PLN-03\nDestination Detail]
    PLN03 --> PLN04[PLN-04\nLocation Plan View]
    PLN04 -->|Tap shot| PLN06[PLN-06\nShot Plan Card]
    PLN06 -->|View full| SHD02[SHD-02\nShot Detail View]
    PLN04 -->|Start Shooting| CAP01[CAP-01\nPre-Capture Setup]
    SHD02 --> CAP01
    CAP01 --> CAP02[CAP-02\nLive Capture]
    CAP02 --> CAP04[CAP-04\nCapture Success]
    CAP04 -->|Next Shot| PLN04
    CAP04 -->|Edit first| EDT01[EDT-01\nEdit Screen]
    EDT01 --> PLN04

    PLN04 -->|All done| PLN03
```

---

### 4.5 Flow D — Editing & Library Closed Loop

**Trigger:** Post-capture editing and library browsing.

```mermaid
flowchart LR
    CAP04[CAP-04\nCapture Success] -->|Edit| EDT01[EDT-01\nEdit Screen]
    EDT01 --> EDT02[EDT-02\nPreset Panel]
    EDT02 --> EDT01
    EDT01 -->|Save| LIB01[LIB-01\nLibrary Home]
    LIB01 --> LIB02[LIB-02\nDestination Album]
    LIB02 --> LIB03[LIB-03\nPhoto Detail]
    LIB03 -->|Re-Edit| EDT01
    LIB02 -->|View Plan| PLN03[PLN-03\nDestination Detail]
```

---

### 4.6 Planning Hierarchy Overview

```mermaid
flowchart TD
    PLN01[PLN-01\nDestinations List]
    PLN01 --> D1[Destination:\nBali Trip]
    PLN01 --> D2[Destination:\nGoa Weekend]

    D1 --> L1[Location:\nUluwatu Temple]
    D1 --> L2[Location:\nNusa Penida]

    L1 --> S1[Shot 1:\nCliff Edge Pose\nStatus: Planned]
    L1 --> S2[Shot 2:\nSunset Silhouette\nStatus: Captured]

    L2 --> S3[Shot 3:\nStatus: Planned]
    L2 --> S4[Shot 4:\nStatus: Planned]
```

---

### 4.7 Complete Screen Connection Map

```mermaid
flowchart TD
    OB01[OB-01 Splash] --> DIS01

    subgraph discovery [Discovery Module]
        DIS01[DIS-01 Search & Browse]
    end

    subgraph location [Location Module]
        LOC01[LOC-01 Location Detail]
    end

    subgraph shotDetail [Shot Detail Module]
        SHD01[SHD-01 Location Spot Detail]
        SHD02[SHD-02 Shot Detail View]
        SHD03[SHD-03 Save to Plan Sheet]
        SHD01 --> SHD02
        SHD02 --> SHD03
    end

    subgraph planning [Planning Module]
        PLN01[PLN-01 Destinations]
        PLN02[PLN-02 Create/Edit Destination]
        PLN03[PLN-03 Destination Detail]
        PLN04[PLN-04 Location Plan View]
        PLN05[PLN-05 Planning Editor]
        PLN06[PLN-06 Shot Plan Card]
        PLN07[PLN-07 Empty State]
        PLN01 --> PLN02
        PLN01 --> PLN03
        PLN01 --> PLN07
        PLN03 --> PLN04
        PLN04 --> PLN05
        PLN04 --> PLN06
    end

    subgraph capture [Capture Module]
        CAP01[CAP-01 Pre-Capture Setup]
        CAP02[CAP-02 Live Capture]
        CAP03[CAP-03 Retake]
        CAP04[CAP-04 Success]
        CAP01 --> CAP02
        CAP02 --> CAP03
        CAP02 --> CAP04
        CAP03 --> CAP02
        CAP03 --> CAP04
    end

    subgraph editing [Editing Module]
        EDT01[EDT-01 Edit Screen]
        EDT02[EDT-02 Preset Panel]
        EDT01 --> EDT02
        EDT02 --> EDT01
    end

    subgraph library [Library Module]
        LIB01[LIB-01 Library Home]
        LIB02[LIB-02 Destination Album]
        LIB03[LIB-03 Photo Detail]
        LIB01 --> LIB02
        LIB02 --> LIB03
    end

    DIS01 --> LOC01
    LOC01 --> SHD01

    SHD02 --> CAP01
    SHD03 --> PLN01
    SHD03 --> PLN02
    SHD03 --> PLN03

    PLN04 --> CAP01
    PLN06 --> SHD02
    PLN06 --> CAP01

    CAP04 --> EDT01
    CAP04 --> LIB01
    CAP04 --> PLN04

    EDT01 --> LIB01
    EDT01 --> PLN04

    LIB03 --> EDT01
    LIB02 --> PLN03
```

---

## 5. Screen State Matrix

### Shot Status States

| State | Visual Indicator | Location | Triggers Transition To |
|---|---|---|---|
| **Planned** | Gray badge, empty thumbnail | PLN-04, PLN-06 | In Progress (on CAP-01 launch) |
| **In Progress** | Blue badge, animated ring | PLN-04 | Captured (on CAP-04 save) |
| **Captured** | Green checkmark, photo thumbnail | PLN-04, PLN-06 | Re-Editable (via LIB-03) |

### Plan / Destination States

| State | Screen Shown | Condition |
|---|---|---|
| **Empty** | PLN-07 Empty Plan State | No destinations exist |
| **Active** | PLN-01 Destinations List | One or more destinations exist |
| **In Progress** | PLN-03 with progress bar | Some shots captured, some planned |
| **Completed** | PLN-03 with "Complete" badge | All shots in all locations captured |

### Capture States

| State | Screen | Description |
|---|---|---|
| **First Attempt** | CAP-02 | Fresh capture, no prior shot to compare |
| **Retake Mode** | CAP-03 | Previous shot taken, comparison overlay shown |
| **Success** | CAP-04 | Shot accepted by user |

### Plan Sheet States (SHD-03)

| State | Condition | User Action Required |
|---|---|---|
| **No destinations exist** | First-time planner | Must create a new destination via PLN-02 |
| **Destinations available** | Returning planner | Select from list, shot added instantly |
| **Shot already planned** | Shot previously saved | Shows "Already in [Destination]" with option to move |

---

## 6. Navigation Rules & Constraints

### Bottom Navigation Behavior
- Visible on all screens **except**: CAP-02 (Live Capture), CAP-03 (Retake), EDT-01 (Editing — full screen).
- Tapping an active tab scrolls content to top (does not re-navigate).
- "Capture" tab in bottom nav is a **quick-launch** — opens CAP-02 directly without a pre-selected shot.

### Back Navigation Rules
| From Screen | Back Goes To | Notes |
|---|---|---|
| SHD-01 (from Discovery) | LOC-01 | Standard back |
| SHD-02 (from SHD-01) | SHD-01 | Standard back |
| SHD-02 (from Planning) | PLN-04 | Context-aware back |
| CAP-01 | SHD-02 | User can abort before capture |
| CAP-02 | CAP-01 | Confirmation prompt before exiting |
| CAP-04 | Not back-navigable | Forces forward (edit / save / next) |
| EDT-01 | CAP-04 or LIB-03 | Depends on entry context |
| PLN-05 | PLN-04 | Changes are auto-saved |

### Deep Link / Entry Context Rules
- When entering **SHD-02 from PLN-06**, the "Save to Plan" button is hidden (shot is already planned).
- When entering **CAP-01 from PLN-04**, the post-capture success screen (CAP-04) offers "Next Shot" as primary CTA (not "Save to Library").
- When entering **EDT-01 from LIB-03**, the save action returns to LIB-03, not to PLN-04.

### Planning Hierarchy Constraints
- A **Shot** must belong to exactly one **Location**.
- A **Location** must belong to exactly one **Destination**.
- A **Destination** can contain multiple **Locations**.
- Shot order (sequence index) is scoped to its parent location — each location has its own numbering starting at 1.
- Removing a shot from a plan does **not** delete the shot from Discovery — it only removes it from the plan.

---

## 7. Interaction Types by Module

| Interaction | Screens |
|---|---|
| **Drag & drop reorder** | PLN-05 |
| **Bottom sheet / modal** | SHD-03, EDT-02 |
| **Full-screen overlay** | CAP-02, CAP-03 |
| **Swipe to dismiss** | CAP-03 (keep/retake), PLN-06 |
| **Filter chips** | LOC-01 |
| **Progressive reveal** | CAP-02 step instructions ticker |
| **Search with live results** | DIS-01 |
| **Multi-level hierarchy nav** | PLN-01 → PLN-03 → PLN-04 |
| **Long press** | PLN-04 (enter edit/reorder mode) |

---

## 8. Data Model Reference (Per Screen)

### Shot Object (displayed across modules)
```
Shot {
  id: string
  locationId: string
  destinationId: string (nullable — if not planned)
  title: string
  category: enum [solo, couple, group, landscape]
  referenceImageUrl: string
  poseDescription: string
  setupInstructions: string[]
  cameraSettings: {
    mode: string
    iso: string
    angle: string
  }
  suggestedPresetId: string
  planStatus: enum [none, planned, in_progress, captured]
  orderIndex: number (nullable — only when planned)
  capturedPhotoId: string (nullable — post capture)
}
```

### Destination Object
```
Destination {
  id: string
  name: string
  coverImageUrl: string
  dates: { start: date, end: date }
  locations: Location[]
  totalShots: number
  capturedShots: number
}
```

### Location Plan Object
```
LocationPlan {
  locationId: string
  destinationId: string
  shots: Shot[] (ordered by orderIndex)
  completionStatus: enum [empty, partial, complete]
}
```

---

## 9. Summary

| Metric | Value |
|---|---|
| Total Screens | **26** |
| Core User Flows | **4 primary flows (A, B, C, D)** |
| Modules | **10** |
| Shot States | **4** (None / Planned / In Progress / Captured) |
| Destination States | **4** (Empty / Active / In Progress / Completed) |
| Interaction Types | **9 distinct types** |
| Navigation Entry Contexts | **3** (Discovery, Planning, Quick-Launch) |
| Hierarchy Depth | **3 levels** (Destination → Location → Shot) |

---

*Document generated for Snapzix design system planning. Last updated: April 2026.*
