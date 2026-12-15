# AGENTS.md — *Errata for a Living Man* (《살아있는 자의 정오표》)

This file is automatically read by Antigravity (Desktop App, CLI, IDE, and Remote Agents) so work can resume seamlessly on any laptop or cloud session with zero lost context.

## 1. Project Mission & Live Deployment
- **Work:** *Errata for a Living Man* (《살아있는 자의 정오표》), a born-digital interactive pixel-animated **Film-Book** built on the zero-dependency **`xikhar/pixelcore` WebGL2 engine** (`web/`).
- **Live HTTPS URL (auto-deployed on every push to `main` via `.github/workflows/deploy-pages.yml`):**
  `https://isaacshon.github.io/errata-for-a-living-man/`
- **Phase 1 Contests (Interactive Web Archive — Ready):**
  1. New Media Writing Prize (NMWP) — due **2027-02-01 (23:59 GMT)** (`04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md`: `1A` ≤ 1,500 plain chars; `1D` ∈ [50, 100] words)
  2. Prix Ars Electronica 2027 (Jan–Mar 2027) & S+T+ARTS Prize 2027
  3. ELO Robert Coover Award 2027 (Feb–Mar 2027)
- **Phase 2 Contests (Text-Only — Deferred until user starts Phase 2):**
  Inkshift Writing Contest, The Inkys (AI-Assisted), Hyperstition "Un-Slop" Prize, 대한민국 AI창작문학상 및 국내 플랫폼 공모전.

## 2. Non-Negotiable Author Mandates
1. **Model & Cross-Verification Policy:**
   - Use **Gemini 4 Neon (Extra High)** as lead author/engineer and a fresh, isolated **Gemini 4 Neon (Extra High)** subagent (`TypeName="self"`, `Model="inherit"`) for cross-verification. **Do NOT use Gemini 4 Carbon.**
2. **Visual & Engine Architecture (`web/`):**
   - 100% procedural WebGL2 pixel animation via bundled `web/engine/` (`xikhar/pixelcore`) — **zero sprite sheets, zero JPEGs/PNGs, zero external npm build step.**
   - **Windows ANGLE Direct3D11 (FXC) Compatibility Lock:** Keep the FXC-safe optimizations in `web/engine/gfx/shaders/composite.glsl.js` (non-triple-nested `pointVis`/`rimLight`, `MAX_POINTS = 10`, `PT_TAPS = 24`) and `web/engine/gfx/passes/gi.js` (`fix: 'vis'` on `high` & `med` tiers) plus sharp-bilinear full-frame fit in `web/engine/gfx/passes/present.js`. Never revert these to unpatched upstream shaders or Windows Chrome/Edge hardware GPUs will hit `CONTEXT_LOST_WEBGL` / `[gl] link failed for composite:`.
3. **UX Direction ("Interactive Pixel Film-Book"):**
   - **Left 52%:** Unobstructed 16:9 live deferred-2D-lit pixel cinema stage with auto-choreographed Reviewer `SLIAS-REV-02` movement (`main.js` `choreographScene`), movie subtitle caption, and 11-dot scene timeline.
   - **Right 48%:** Calm, high-legibility printed editorial book page (`Paper` default / `Dark` toggle in `Menu`), 11 guided linear scenes, one clear tactile interaction per scene, `EN / 한` toggle for captions/guides (keeping the 4 literary manuscripts verbatim in English), plus full 4-document `Archive` & `50/50 Compare` reference view.
4. **Stage 2 Literary & Mathematical Locks (NEVER Break):**
   - Exact 4 competing documents verbatim in `web/data.js`, 5 contradiction pins / 14 bidirectional routes (`PIN-01`..`PIN-05`), 18 Probability Lens tokens (`sum <= 1.0000`), Exhibits A–E (Exhibit D gated on `PIN-05`), 4-way Countersignature (`doh`, `seo`, `model`, `undetermined`), printable & strict W3C XML 1.0 `.svg` Personal Errata Slip.
   - **Banned phrases (0 allowed anywhere in prose, UI, or captions):** `devastating`, `haunting`, `luminous`, `crystalline`, `tapestry`, `testament`, `delve`, `liminal`, `palimpsest`, `something like grief`, `a kind of`.
   - **Zero anthropomorphism** of `K-0.9999` (no sentient self-patching; purely `adapt.timer` + `muse.py` + `require_signature: false` + 13-token gap).
   - **Never define, translate, or gloss `chamjib / 참집`** anywhere in prose, notes, or UI.
   - **No living-author style imitation prompts.**

## 3. Repository Map & Local Workflow
- `web/` — Complete static deployable site (`index.html`, `styles.css`, `main.js`, `world_rooms.js`, `archive_ui.js`, `data.js`, `audio.js`, `engine/`, `favicon.svg`, `og-cover.svg`, `.nojekyll`, `README.md`).
- `00_CONTEST_ROADMAP.md` — Master contest schedule & strategy.
- `01_STORY_BIBLE_FINAL.md` & `01_CRITIQUE_v1_claude.md` — Locked Stage 1 architecture & critique.
- `02_DOC1..DOC4`, `02_EXHIBITS_AND_DATA.md`, `02_ENDINGS_AND_NOTES_neon.md`, `02_PROCESS_DOSSIER.md` — Locked Stage 2 verbatim manuscripts & transparent human–AI process dossier.
- `04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md` — Ready-to-paste submission forms & walkthrough plan.
- `.github/workflows/deploy-pages.yml` — Auto-deploys `web/` to GitHub Pages on every push to `main`.

### Quick Commands on Any New Laptop
```bash
# 1. Pull latest changes
git pull origin main

# 2. Local static HTTP preview (required for ES modules)
npx serve web -l 8765

# 3. Optional: reinstall xikhar/pixelcore skill tooling (selftest/shot/node-run)
npx skills add xikhar/pixelcore -y -a antigravity

# 4. Push edits -> auto-deploys live to GitHub Pages in ~30s
git add . && git commit -m "update" && git push origin main
```
