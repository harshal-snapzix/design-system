# Design Instructions

> Living document. Append new instructions here whenever directed. Follow all rules below when creating or modifying any screen design.

---

## 1. Image Selection Rules

- Always choose images that are **visually rich** — strong colors, atmospheric lighting, mood-setting backgrounds.
- Images must be **conceptually relevant** to the card or screen they appear on.
- Images must **add visual lift** to the overall screen — they should feel like deliberate art direction, not generic stock filler.
- **Never use abstract images** — no geometric patterns, blurred bokeh blobs, gradient fills, or non-representational visuals in static images, card images, or hero images. Every image must depict a real, recognisable subject or scene that directly relates to the concept being communicated.

---

## 2. Image Contrast & Legibility

- Always choose images with **natural contrast against the dark theme** — deep, moody, or saturated tones work best.
- **Never use images that contain text, logos, UI elements, labelled maps, screenshots, or cluttered compositions** — these compete with overlay text and destroy legibility.
- Prefer images where the **bottom half is naturally darker or free of busy detail** so the text gradient overlay lands cleanly without fighting the scene.
- Always apply a CSS gradient overlay on top of any background image:
  - Top: `rgba(15,15,15,0.10)` — lets the image breathe
  - Middle: `rgba(15,15,15,0.60)` — transition zone
  - Bottom: `rgba(15,15,15,0.95)` — near-solid for guaranteed text legibility

---

## 3. Applied Examples

### OB-02 — Intent Setup Screen

| Card | Image Concept | Why It Works |
|---|---|---|
| Shoot Now | Person with camera at golden hour / night | Dark moody background, atmospheric, no text in frame |
| Shot Planner | Travel flatlay — camera, map, notebook | Clean composition, directly communicates planning, uncluttered lower half |

---

## How to Use This File

- When the user says "keep this in design instructions" or "save this as a design rule" — append the new instruction as a new numbered section.
- Before implementing any new screen or component that involves images, backgrounds, or visual styling — re-read all rules in this file and apply them fully.

---

## 4. Human Element Requirement

- **CRITICAL RULE: Always include a human element** in static images (content cards, hero images, backgrounds, etc.).
- Snapzix is about capturing human emotions and memories.
- **Never use empty landscapes or deserted streets.** There must always be people or a clear human presence in the scene.
- **When sourcing images from Unsplash or other services**, you MUST ensure the image URL points to a photo that explicitly features a person (e.g., a tourist, a photographer, a model in the landscape). Do not guess generic landscape IDs. If you are unsure, use an image ID that you know contains a human element.

---

## 5. Realistic Imagery & Sourcing

- **Images must look super realistic.** There should be no feel at all of AI-generated artifacts or styles.
- **Prefer real photography:** Whenever possible, fetch images from services like Unsplash or other relevant stock photography services instead of generating them with AI.

---

## 6. Iconography & Visual Richness

- **Use relevant icons** at appropriate places to increase the visual richness of the design.
- Always follow the iconography style and examples provided in `Themes/theme-dashboard.html`.
- Icons should be used to support text, clarify actions, and add polish to the UI without cluttering it.
