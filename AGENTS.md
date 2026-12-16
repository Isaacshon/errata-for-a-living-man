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
4. **Literary & Mathematical Locks ("THE KETTLE" Four-Zone Montreal Edition — NEVER Break):**
   - Protagonists: **Isaac Kwang-su Doh** (54) & **Hana Doh** (59, former lexicographer with svPPA). Four contrasting Montreal zones (`4F SLIAS Office → Open -9°C Rue Saint-Laurent → Résidence Saint-Viateur Courtyard → Room 4E & Snowy Duplex Porch`) with live multi-character dialogue scenes (Desmond, Deschamps, Mina Seo, Director Sylvie Tremblay, Isaac, Hana).
   - 5 escalating contradiction pins (`PIN-01`..`PIN-05`; `Exhibit D` + Mina's liaison confession gated on `PIN-04`, unlocking Room 4E at 4/5; `PIN-05` Sheet 8 vs. Exhibit G inside Scene 09), unlabelled shrinking Montreal radius circle (`11.4 → 7.8 → 4.9 → 2.6 → SPVM 1.8 → 1.4 km`), 18 Probability Lens tokens (`sum <= 1.0000`, `L2-02` `I → she` reveals Seollal 1999 tteokguk joke only), exact `cl100k_base` 13-token `--annotate` crontab-purge gap (`version: v4.1` header = 13 tokens; `"She said the word first. I did not ask her twice."` = 13 tokens), interactive Sheet 10 (`"She can [not] choose."`, zero-gloss OCR note referencing `SB-2023-0417, line 2` + Dec 3 M. Seo visit), 4 cold bureaucratic endings (`doh`, `undetermined`, `seo`, `model`) omitting Hana from official radios with free-text Hana stamped `NOT FILED — SUBJECT UNDER CAPACITY REVIEW` on both HTML & W3C XML 1.0 `.svg` slips.
   - **Zero spoilers in left-pane captions/UI** (stage directions & atmosphere only).
   - **Banned phrases (0 allowed anywhere in prose, UI, or captions):** `devastating`, `haunting`, `luminous`, `crystalline`, `tapestry`, `testament`, `delve`, `liminal`, `palimpsest`, `something like grief`, `a kind of`.
   - **Zero anthropomorphism** of `K-0.9999` and **zero CS jargon inside Doc IV**.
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
