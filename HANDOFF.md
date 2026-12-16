# Project Handoff — *Errata for a Living Man*

**Last Updated:** 2026-12-16  
**GitHub Repository:** `https://github.com/Isaacshon/errata-for-a-living-man`  
**Live GitHub Pages URL:** `https://isaacshon.github.io/errata-for-a-living-man/`

---

## Current Architecture ("THE KETTLE" — Four-Zone Living Montreal Edition)
Rebuilt via multi-model orchestration (**Gemini 4 Neon Extra High** × **Claude Opus 5.5 High** literary critic & architect, plus independent **Neon Extra High** 10-gate verification):

### 1. Four Contrasting Montreal WebGL2 Zones (`web/world_rooms.js`, `web/main.js`)
100% procedural `xikhar/pixelcore` (`640×360` per zone, `2560×360` world, max 7 active lights per viewport, Windows ANGLE D3D11 FXC-safe):
- **Zone I (`0..640`) — 4F SLIAS Office:** Enclosed warm walnut & glass office (open doorway, steaming kettle with two mugs, desk, upper drawer `참집` cards, snow & Mount Royal cross through window).
- **Zone II (`640..1280`) — Rue Saint-Laurent (−9°C Open Exterior):** Wide Montreal winter night sky, sodium streetlamps, overhead wires, Jean-Talon Market pear stall & vendor, red-brick Pharmacie Saint-Laurent with emerald neon cross, bus shelter & commuter with breath mist, SLIAS public archive kiosk, wet salted asphalt GPU mirror reflections (`fx.mirror`), and outdoor snowfall.
- **Zone III (`1280..1920`) — Résidence Saint-Viateur:** Warm care-residence corridor overlooking an unobstructed snowy glass courtyard, animated **Dr. Mina Seo** AND **Director Sylvie Tremblay**, 160-particle Voice & Entropy Scope, visitor ledger & records cabinet, and east-wing magnetic lock.
- **Zone IV (`1920..2560`) — Room 4E & Snowy Montreal Duplex Porch (`참집`):** Pale morning daylight Room 4E (Hana's dictionary corkboard, two unmatched notebooks & six cedar pencils on the sill, orange plastic chair) opening out through a propped screen door onto a wide snowy Montreal brick duplex porch under dawn sky with a warm glowing amber kitchen window & steaming kettle silhouette, porch table (Sheet 10), and brass dispatch plinth.

### 2. Fullscreen Scrollytelling Edition — *NYT Snow Fall* × *SBS The Boat* (`web/index.html`, `web/styles.css`, `web/archive_ui.js`, `web/main.js`, `web/data.js`)
- **100vw × 100vh Edge-to-Edge Sticky Montreal World:** Zero letterboxing bars. The live WebGL2 `pixelcore` Montreal canvas fills 100% of the viewport (`object-fit: cover` with exact `getCoverMetrics` world-to-screen projection so clicks & speech bubbles align to the pixel at every aspect ratio).
- **Continuous Scroll-Driven Camera Panning:** Natural vertical scrolling drives smooth 60fps horizontal camera sweeps across all 4 Montreal zones (`0 → 640 → 1280 → 1920`) through 4 Full-Screen Act Title Interstitials, while the investigator walks organically alongside your reading pace.
- **22 Alternating Frosted Archival Story Cards (`align-left / align-right / align-center`):** Cards float over open space opposite each beat's pixel focal point (`pointer-events: none` on track wrappers so clicks anywhere around a card directly hit live Montreal pixel props + clickable world-anchored speech bubbles `#stage-cue-bubble`).
- **Organic Physical Scroll Gate:** Act IV (`Room 4E & Snowy Montreal Duplex Porch`) remains physically sealed behind the east-wing magnetic lock card (`#act4-gate-step`) until 4 of 5 errata release the latch (or Judges Override is used), then unfolds smoothly below.
- **Complete Bilingual Literary Reading (`EN / 한`):** Default English for international literary awards (NMWP / Ars Electronica / S+T+ARTS / ELO) + complete natural literary Korean across all 22 beats, Act titles, cues, and cold bureaucratic dispositions, with Full 4-Document Archive & 50/50 Compare always accessible.
- **Cold-Open Two Cards & Multi-Character Arc:** SPVM Missing Person Notice (Nov 18) + SLIAS Compliance Notice (Dec 9), followed by 22 world-coupled beats across Desmond Achterberg, Dr. Laurent Deschamps, Dr. Mina Seo, Director Sylvie Tremblay, Isaac Kwang-su Doh, and Hana Doh's sage notebook.
- **Forensic & Moral Mechanics:**
  - Unlabelled shrinking Montreal radius contour (`11.4 km` → `7.8` → `4.9` → `2.6` → `SPVM · 1.8` → `1.4 km`) revealing complicity at PIN-04.
  - Exact verified `cl100k_base` 13-token crontab-purge gap (`version: v4.1` YAML header = 13 tokens; `"She said the word first. I did not ask her twice."` = 13 tokens; crontab purged at `00:08:11`).
  - Interactive drag-to-strike Sheet 10 (`"She can [not] choose."`) with zero-gloss OCR note (`SB-2023-0417, line 2`, Mina Dec 3 visit).
  - Four cold bureaucratic endings keyed to authorship of the 13-token consent line, with Hana deliberately absent from official radios and any free-text entry naming Hana stamped **`NOT FILED · SUBJECT UNDER CAPACITY REVIEW`** on both HTML and W3C XML 1.0 `.svg` Personal Errata Slips.

### 3. Next Steps
1. Test the live auto-deployed URL `https://isaacshon.github.io/errata-for-a-living-man/` across desktop & mobile.
2. Update `04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md` artist statement/synopsis if desired to match "THE KETTLE" before Phase 1 submissions (NMWP due Feb 1, 2027; Prix Ars Electronica; S+T+ARTS; ELO Robert Coover Award).
