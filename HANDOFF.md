# Project Handoff — *Errata for a Living Man*

**Last Updated:** 2026-12-16  
**GitHub Repository:** `https://github.com/Isaacshon/errata-for-a-living-man`  
**Live GitHub Pages URL:** `https://isaacshon.github.io/errata-for-a-living-man/`

---

## Current Architecture ("THE KETTLE" — Four-Zone Living Montreal Edition)
Rebuilt via multi-model orchestration (**Gemini 4 Neon Extra High** × **Claude Opus 5.5 High** literary critic & architect, plus independent **Neon Extra High** 10-gate verification):

### 1. Four Master-Painter Montreal WebGL2 Zones (`web/world_rooms.js`, `web/main.js`)
100% procedural `xikhar/pixelcore` (`640×360` per zone, `2560×360` world, 192-color Oklab-mixed palette across warm tungsten/sodium, cool moonlight/cobalt, emerald neon, and pale rose-gold dawn; `wobble: 0` penumbra lighting, max 7 active lights per viewport, Windows ANGLE D3D11 FXC-safe):
- **Sky, Skyline & Near Framing:** Layered Bayer-dithered indigo-to-horizon-glow winter night sky with flat-bottomed stratocumulus clouds, Mount Royal & steel-lattice illuminated Cross, Place Ville Marie / 1000 de La Gauchetière / St. Joseph's Oratory silhouettes, Plateau brick triplexes with exterior curved iron spiral staircases, and subtle `z = 0.22` near-foreground framing (sagging Hydro cables, snow-tipped maple twigs).
- **Zone I (`0..640`) — 4F SLIAS Office:** Coffered ceiling & copper heating pipes, walnut library wall with sliding brass rail, sculpted brushed-steel gooseneck kettle + chipped blue mug, emerald-glass brass banker's lamp, ajar `참집` drawer, tufted leather lounge chair, walnut coat tree, and Hana Sohn's doorway memory silhouette.
- **Zone II (`640..1280`) — Rue Saint-Laurent (−9°C Open Exterior):** Ornate cast-iron Montreal streetlamps, scalloped Jean-Talon Market stall with Edison bulbs & pear/apple crates, weathered brick-and-limestone Pharmacie Saint-Laurent with illuminated apothecary shelves & 3D emerald neon cross, curved-roof STM glass bus shelter & red hydrant, brutalist cobalt SLIAS street kiosk, and GPU mirror reflections (`fx.mirror`) across salted winter asphalt.
- **Zone III (`1280..1920`) — Résidence Saint-Viateur:** Cream paneled corridor with brass handrail & frosted wall sconces, unobstructed snowy glass courtyard with white Montreal birch & snow-capped garden bench, precision 160-particle Voice & Entropy Oscilloscope, visitor podium, and east-wing magnetic security door.
- **Zone IV (`1920..2560`) — Room 4E Dawn & Snowy Montreal Duplex Porch (`참집`):** 6-band rose-gold & lavender-blue winter sunrise sky with distant snow-capped roofs & live chimney woodsmoke, Hana's corkboard, cast-iron radiator draped with her forgotten grey wool mittens, sunlit sill (two notebooks + 6 yellow 2B pencils), burnt-orange plastic chair, propped screen door opening onto a weathered brick duplex porch with curtained amber kitchen window & steaming kettle silhouette, wrought-iron scrollwork balustrade, Sheet 10 porch table, and brass dispatch plinth.
- **Articulated `createBiped` Cast (6 Characters):** Tailored Reviewer `SLIAS-REV-02` (trench coat, leather satchel, wind-driven vermilion scarf), Hana Sohn (grey wool coat holding her elbows), Jean-Talon Market Vendor (apron & oxblood knit toque), seated Bus Commuter (parka + winter breath), Dr. Mina Seo (seated typing at teal ultrabook, tied bun, glinting spectacles), and Director Sylvie Tremblay (cream blazer, silver bob, gesturing wooden clipboard).

### 2. Fullscreen Scrollytelling Edition — *NYT Snow Fall* × *SBS The Boat* (`web/index.html`, `web/styles.css`, `web/archive_ui.js`, `web/main.js`, `web/data.js`)
- **100vw × 100vh Edge-to-Edge Sticky Montreal World:** Zero letterboxing bars. The live WebGL2 `pixelcore` Montreal canvas fills 100% of the viewport (`object-fit: cover` with exact `getCoverMetrics` world-to-screen projection so clicks & speech bubbles align to the pixel at every aspect ratio).
- **Continuous Scroll-Driven Camera Panning:** Natural vertical scrolling drives smooth 60fps horizontal camera sweeps across all 4 Montreal zones (`0 → 640 → 1280 → 1920`) through 4 Full-Screen Act Title Interstitials, while the investigator walks organically alongside your reading pace.
- **22 1-Glance Proximity Editorial Story Cards (`applyProximityCardLayout`):** Every beat dynamically pans `camX` and positions its compact frosted Story Card immediately adjacent (~28–60px breathing gap) to the active pixel character, glowing prop, and speech bubble (`pointer-events: none` on track wrappers so clicks around the card directly trigger live Montreal props & callouts).
- **Organic Physical Scroll Gate:** Act IV (`Room 4E & Snowy Montreal Duplex Porch`) remains physically sealed behind the east-wing magnetic lock card (`#act4-gate-step`) until 4 of 5 errata release the latch (or Judges Override is used), then unfolds smoothly below.
- **100% Complete Bilingual Toggle (`EN / 한`) & Serene Pure Book-Only Reader (`Book` / `책으로 보기`):**
  - Default English for international literary awards (NMWP / Ars Electronica / S+T+ARTS / ELO) + complete natural literary Korean across EVERY visible surface: Cover, Top Bar, all 22 Scrollytelling beats & world cues, Personal Errata Slip Drawer, Probability Lens notes, 3D Index Card modal, Colophon modal, Entropy Scope, Sheet 10 OCR forensics, AND all Full Book & 4-Document Archive views.
  - **A24 × Apple Books Editorial UI Polish:** Full-bleed boxless cinematic title screen floating directly over the live lit Montreal WebGL2 world (with top-right language pill, side-by-side glassmorphic dispatch slips, single-row rounded CTA pills), floating frosted glass top bar, borderless cinema Act titles, softly rounded (`16px`) editorial story cards, and a **100vw × 100vh full-bleed Pure Book Mode** (`Book` / `책으로 보기`, `Read as Book` / `책으로만 읽기`) with segmented pill tabs (`Full Book`, `I–IV`), `Newsreader` / `Noto Serif KR` typography, Paper/Dark toggle, Print/PDF export, inline *Read Unabridged Part IV*, and `50/50 Compare`.
- **Cold-Open Two Cards & Multi-Character Arc:** SPVM Missing Person Notice (Nov 18) + SLIAS Compliance Notice (Dec 9), followed by 22 world-coupled beats across Desmond Achterberg, Dr. Laurent Deschamps, Dr. Mina Seo, Director Sylvie Tremblay, Isaac Sohn, and Hana Sohn's sage notebook.
- **Forensic & Moral Mechanics:**
  - Unlabelled shrinking Montreal radius contour (`11.4 km` → `7.8` → `4.9` → `2.6` → `SPVM · 1.8` → `1.4 km`) revealing complicity at PIN-04.
  - Exact verified `cl100k_base` 13-token crontab-purge gap (`version: v4.1` YAML header = 13 tokens; `"She said the word first. I did not ask her twice."` = 13 tokens; crontab purged at `00:08:11`).
  - Interactive drag-to-strike Sheet 10 (`"She can [not] choose."`) with zero-gloss OCR note (`SB-2023-0417, line 2`, Mina Dec 3 visit).
  - Four cold bureaucratic endings keyed to authorship of the 13-token consent line, with Hana deliberately absent from official radios and any free-text entry naming Hana stamped **`NOT FILED · SUBJECT UNDER CAPACITY REVIEW`** on both HTML and W3C XML 1.0 `.svg` Personal Errata Slips.

### 3. Next Steps
1. Test the live auto-deployed URL `https://isaacshon.github.io/errata-for-a-living-man/` across desktop & mobile.
2. Update `04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md` artist statement/synopsis if desired to match "THE KETTLE" before Phase 1 submissions (NMWP due Feb 1, 2027; Prix Ars Electronica; S+T+ARTS; ELO Robert Coover Award).
