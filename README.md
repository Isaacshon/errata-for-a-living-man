# *Errata for a Living Man* (《살아있는 자의 정오표》)

**Live Interactive Film-Book:** [https://isaacshon.github.io/errata-for-a-living-man/](https://isaacshon.github.io/errata-for-a-living-man/)

A born-digital interactive literary archive and pixel-animated **Film-Book** (~20 minutes) built on the zero-dependency **`xikhar/pixelcore` WebGL2 deferred-2D-lighting engine**, connecting four procedurally lit, animated Montreal rooms across eleven guided scenes.

> *p. 1, l. 2 — For `[died | disappeared]`, read `________`*

## Overview
On November 17, 2026, Montreal statistician Julian Kwang-su Doh vanishes. Hours later, his autobiographical language model `K-0.9999` deploys an unsigned nightly LoRA adapter (`v4.2`) and splits into three mutually exclusive departure accounts. Stepping in as countersigning Reviewer `SLIAS-REV-02` under the Institute's four-eyes review policy, the reader moves across four connected rooms—an advance obituary, a sub-basement query terminal, a technical audit report with Track Changes and a live wall-mounted semantic-entropy scope, and ten unperformed pencil sheets (`POST-1208`)—compiling a printable and downloadable W3C XML `.svg` **Personal Errata Slip**.

## Architecture
- **`web/`** — Zero-dependency static HTML/CSS/ES-module WebGL2 application (zero sprite sheets, zero raster images, zero build step):
  - `main.js` & `world_rooms.js`: Procedural `1920 × 272` 4-room Montreal Archive with deferred 2D lighting, baked ambient occlusion, sleet, steam, swaying cables, spinning LTO tape reels, a live 120-particle pixel Semantic Entropy wall scope, and a physical 4-bar hydraulic bulkhead.
  - `archive_ui.js` & `data.js`: 11 auto-choreographed cinema-book scenes, Surprisal X-Ray, inline 3D flippable cotton index card (`참집`), Probability Lens (18 playable tokens), Track Changes, Exhibits A–E, Drag-to-Strike Sheet 10 (`OCR 0.51`), 4-way Countersignature, optional `EN / 한` guide captions, and full 4-document `Archive` + `50/50 Compare` view.
  - `audio.js`: 100% procedural Web Audio Foley synthesizer (room-specific footsteps, hydraulic bulkhead, graphite scratch, archival stamp, 58Hz room tone).
- **Automatic Live Deployment:** Pushing to `main` automatically deploys `web/` to GitHub Pages via `.github/workflows/deploy-pages.yml`.
- **Transparent Authorship:** Full stage-by-stage human–AI attribution and dialectical audit logs live in [`02_PROCESS_DOSSIER.md`](02_PROCESS_DOSSIER.md) and inside the in-app **Colophon**.

## Local Preview
Because `web/main.js` uses ES modules, serve `web/` over HTTP:
```bash
npx serve web -l 8765
# Open http://localhost:8765
```
