# STAGE 4 INDEPENDENT FINAL CROSS-VERIFICATION AUDIT REPORT

**Work:** *Errata for a Living Man* (`c:\Users\thswn\Downloads\문학\errata_project\`)  
**Auditor:** Independent Stage 4 Final Cross-Verifier (Gemini 4 Neon Extra High, isolated zero-bias context)  
**Date:** 2026-12-15  
**Files Audited:**
- `04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md`
- `02_PROCESS_DOSSIER.md`
- `web/index.html`, `web/styles.css`, `web/data.js`, `web/app.js`

---

## Executive Verdict

- **Interactive Web Application (`errata_project/web/`):** **PASS — 100% SUBMISSION-READY (ZERO DEFECTS).** All three Stage 3 micro-polish fixes landed cleanly, syntax checks pass (`0 / 0`), and the full Node behavioral + strict W3C XML 1.0 verification suite passed across every pin, invalid-pair route, Lens branch, ending, CJK wrap, and hostile-input case.
- **Submission Kit & Process Dossier (`04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md`, `02_PROCESS_DOSSIER.md`):** **CONDITIONAL HOLD — 4 SMALL [BLOCKING] TEXT/CONSISTENCY FIXES (≈2 MINUTES) BEFORE STAGE 4 FINAL SIGN-OFF.** No structural, ethical, legal, or code defects exist—only four crisp copy/sync discrepancies caught by programmatic cross-verification. Once patched, Stage 4 is immediately clear for final lock.

---

## 1. Automated & Compliance Verification Matrix

| Audit Area | Check Performed | Measured Result | Verdict |
| :--- | :--- | :--- | :---: |
| **NMWP `1A` Description (≤ 1,500 chars)** | Exact Node char count (raw Markdown & plain text, LF & CRLF) | **1,440** plain LF / **1,444** plain CRLF / **1,454** raw LF / **1,458** raw CRLF (strictly ≤ 1,500; 42–60 char margin). *Note: heading text on line 15 misstates `~1,380 chars` → see `S4-B4`.* | **PASS** *(fix stated count)* |
| **NMWP `1B` Social Impact** | Disability ethics, clinical accuracy, UN SDGs 3/10/16, anti-villain balance | 136 words; person-first clinical svPPA framing; acknowledges real ER triage utility; holds open aggregate vs. individual tension; zero romanticization or cartoon-villain framing. | **PASS** |
| **NMWP `1C` AI Disclosure (3-way sync)** | Cross-checked `04_SUBMISSION_KIT` (`1C`) ↔ `02_PROCESS_DOSSIER.md` ↔ `web/data.js` (`colophonHtml`) | Roles, Stage 1 Claude × Neon split, Stages 2–4 Neon + isolated Neon verifiers, and `chamjib / 참집` human lock match 100%. **1 stale discrepancy:** `02_PROCESS_DOSSIER.md:55` still hedges `"either real reference-LM computations or mathematically consistent diegetic telemetry"`, conflicting with `web/data.js:416` & `1C` (`S4-B2`). | **FIX (`S4-B2`)** |
| **NMWP `1D` Author Bio (50–100 words)** | Exact word count (template + short/long realistic fill-ins) | **67–69 words filled** (74 template words) — squarely inside 50–100 words. *Note: line 37 misstates `~76 words` → see `S4-B4`.* | **PASS** *(fix stated count)* |
| **Ars / S+T+ARTS / ELO Citations & Numbers** | Programmatic cross-check across Kit, Dossier & `web/` | **All 5 citations** (Stein 1956; Scriven 1965; Gorno-Tempini et al., *Neurology* 2011; Perdomo et al., ICML 2020; Farquhar et al., *Nature* 2024) and **all key numbers** (`1.58496`, `4.62`, `+0.00010`, `5.61`, `41,207`, `2,118` vs. `2,131`, `0.51`) match verbatim. **1 raw LaTeX leak:** `$\le 1.0$` in pasteable `2A` (`S4-B1`). | **FIX (`S4-B1`)** |
| **Shot-List UI Labels (`2B` vs. `web/`)** | Verbatim audit of every quoted UI string & metric | 23/25 labels exact (`The Man With Four Nines`, `[died \| disappeared]`, `Surprisal Heat Map`, `4.85 b/tok`, `ASK: WHY DID YOU LEAVE?`, `Observed: 3 of 3`, `33.3%`, `As I [0.9977] once said`, `she [0.0003]`, `Personal Errata Slip`, `Track Changes` `Visible ↔ Clean Draft`, `Chart 3.1`, `Table 3.2`, `Exhibit C/D`, `Inspect OCR Layer`, `0.99 / 0.98 / STRUCK · 0.51 / 0.97`, `Undetermined`, `Countersign without review`). **2 mismatches (`S4-B3`):** `2.58–2.94 b/tok` (actual cold range is `2.41–2.97 b/tok`) and blended label `Colophon & Transparent AI Attribution Record`. | **FIX (`S4-B3`)** |
| **Banned Phrases & Living-Author Hygiene** | Regex scan across Kit, Dossier, `index.html`, `data.js`, `app.js` | **0 hits** across all 22 banned AI-slop terms, dead institutional names, and `"in the style of"` / `"-style"` living-author patterns; **0 `chamjib / 참집` gloss leaks**. | **PASS** |
| **Stage 3 Micro-Polish (3 Items)** | Direct code inspection of `web/app.js` & `web/styles.css` | (1) `app.js:1592–1602`: premature `setTimeout(cleanup, 1500)` removed, clean `afterprint` `{ once: true }` handler; (2) `app.js:1444`: `if (countersignModal.open \|\| colophonModal.open) return;` present; (3) `styles.css:1323`: `.mobile-toast` `z-index: 70` > `#pin-banner` `z-index: 65`. | **PASS** |
| **Node Syntax & Full Behavioral Suite** | `node --check` + instrumented VM harness + strict W3C XML 1.0 parser (`System.Xml.XmlDocument`) | `data.js` (`0`) & `app.js` (`0`); **14/14** bidirectional + dual-anchor pin tests; **9/9** invalid-pair marginal-note routes + duplicate-pin guard; Exhibit D (`PIN-05`) & Turn 5 coda (4 pins) gating; Doc IV meta-mirror order (`F2→F3→F5→F4→F1`); **18/18** Lens tokens (`sum ≤ 1.0000`, `ln p` exact to `±0.0001`); Doc I weighted mean `3.1223 → 3.12`; Logits `ln p` exact to `2.3e-6`; **4/4** endings + hostile XML (`& < > " '`, control chars `\u0000\u0007\u001F`) + CJK wrap (`참집`×40 ≤ 70 visual units) → **7/7 SVGs** (`4 slips + Sheet 10 off/on + Chart 3.1`) pass strict XML 1.0 parse; corrupt `sessionStorage` sanitized cleanly. | **PASS** |

---

## 2. Blocking Catches to Fix Before Final Sign-Off (4 Items — ≈2 Minutes)

1. **`[S4-B1]` Raw LaTeX `$\le 1.0$` in pasteable Ars Electronica Concept Statement (`04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md:48`)**
   - **Defect:** Line 48 reads `` (`top-k` summing $\le 1.0$) ``. Online contest submission portals (Ars Electronica, S+T+ARTS) take plain text and do not render LaTeX, so pasting this emits literal `$\le 1.0$`. (Similarly, `She can ~~not~~ choose.` emits literal tildes in plain-text fields.)
   - **Exact Fix:** Replace `` (`top-k` summing $\le 1.0$) `` with **`(top-k summing ≤ 1.0)`**, and change `` `She can ~~not~~ choose.` `` to **`"She can not choose."` (with `"not"` struck through, OCR confidence `0.51`)** — plus add a 1-line note reminding the author to strip Markdown asterisks/backticks when pasting into plain-text web forms.

2. **`[S4-B2]` Stale telemetry hedge breaks 3-way AI disclosure sync (`02_PROCESS_DOSSIER.md:55`)**
   - **Defect:** `02_PROCESS_DOSSIER.md:55` still says *"documented in the colophon as **either real reference-LM computations or** mathematically consistent diegetic telemetry"*, whereas both `web/data.js:416` (`colophonHtml`) and `04_SUBMISSION_KIT:32` (`1C`) state definitively that all probabilities, semantic-entropy figures, and surprisal readings are calibrated diegetic telemetry.
   - **Exact Fix:** Update `02_PROCESS_DOSSIER.md:55` to:  
     `- **Data Integrity:** All probability tables, semantic-entropy figures, and surprisal readings in the web app are explicitly documented in the in-app Colophon as mathematically consistent diegetic telemetry calibrated to published literature.`

3. **`[S4-B3]` Stale cold-surprisal range & non-verbatim UI label in Video Shot List (`04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md:51, 55`)**
   - **Defect (Line 51):** Lists Doc I cold journalistic clichés as **`2.58–2.94 b/tok`**, which is stale from pre-`NB-06` values and omits ¶10 (`2.41`) and ¶7 (`2.97`). Actual cold-band range in `web/data.js:85–125` is **`2.41–2.97 b/tok`** (`[2.76, 2.94, 2.71, 2.58, 2.86, 2.97, 2.91, 2.41]`).
   - **Defect (Line 55):** Refers to **`Colophon & Transparent AI Attribution Record`**, blending the top-bar button (`Colophon & AI Dossier`, `web/index.html:46`) with the interior heading (`Transparent Human–AI Attribution Record`, `web/data.js:407`). Also says `Open Countersignature` instead of the exact button label `Proceed to Countersignature` (`index.html:131`) or `File Countersignature (Case 19-B)` (`app.js:1052`).
   - **Exact Fix:**
     - Line 51: Change `2.58–2.94 b/tok` → **`2.41–2.97 b/tok`**.
     - Line 55: Change `Open Countersignature` → **`Click Proceed to Countersignature`** (or `File Countersignature (Case 19-B)`), and change `end cleanly on the **Colophon & Transparent AI Attribution Record**` → **`open Colophon & AI Dossier and end cleanly on the Transparent Human–AI Attribution Record`**.

4. **`[S4-B4]` Inaccurate parenthetical char/word counts in `04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md:15, 22, 37, 43`**
   - **Defect:** `1A` strictly passes ≤ 1,500 chars and `1D` strictly passes 50–100 words, but the quoted summary figures are slightly off from exact programmatic counts:
     - Line 15 says `verified: ~1,380 chars` → actual is **`1,440` plain-text chars (`1,454` raw Markdown LF; `1,444` / `1,458` CRLF)**.
     - Line 22 still carries pre-QA wording (`verified programmatically in Stage 4 QA`).
     - Line 37 says `~76 words` → actual is **`67–69` words filled (`74` template words)**.
     - Line 43 says `~280 words` → actual is **`266` words**.
   - **Exact Fix:** Update lines 15, 22, 37, and 43 to the exact measured counts above.

---

## 3. Optional Housekeeping Polish (Non-Blocking)

1. **`02_PROCESS_DOSSIER.md:14`:** Update present tense `"builds Stage 3 interactive HTML/CSS/JS archive application"` → `"built Stage 3 interactive HTML/CSS/JS archive application"`.
2. **`02_PROCESS_DOSSIER.md:42, 47` & `04_SUBMISSION_KIT:3`:** Sync Stage 3 sign-off date to `2026-12-15` (matching `03_CRITIQUE_STAGE3_neon_verifier.md`), and mark Stage 4 `SIGNED OFF — 2026-12-15` once `S4-B1`–`S4-B4` are applied.
3. **`web/data.js:412`:** Already accurate (`21 fixes before lock`); no code edits needed to `errata_project/web/`.

---

## Re-Verification Spot-Check & Final Sign-Off

**Re-Audit Status: STAGE 4 FINAL SIGN-OFF GRANTED (2026-12-15)**

All four `[BLOCKING]` Stage 4 fixes (`S4-B1`–`S4-B4`) and all non-blocking dossier syncs were independently re-read and re-verified via Node (`audit_stage4.js` & `audit_crossref.js`):
- **`S4-B1` (PASS):** Zero raw `$...$` LaTeX in `04_SUBMISSION_KIT_NMWP_ARS_STARTS_ELO.md` (`top-k summing ≤ 1.0`; plain-text phrasing for `"She can [not] choose."`; strip-Markdown guidance included).
- **`S4-B2` (PASS):** Three-way telemetry disclosure (`04_SUBMISSION_KIT:32`, `02_PROCESS_DOSSIER.md:56`, `web/data.js:416`) is 100% consistent and truthful.
- **`S4-B3` (PASS):** Shot-list cold-surprisal range updated verbatim to `2.41–2.97 b/tok` (`web/data.js:85–125`), and all UI labels (`Proceed to Countersignature`, `File Countersignature (Case 19-B)`, `Insert suggested correction (Footnote 14, p. 41)`, `Colophon & AI Dossier`, `Transparent Human–AI Attribution Record`) match `web/` verbatim.
- **`S4-B4` (PASS):** Exact verified NMWP counts recorded (`1A`: `1,440` plain / `1,454` raw LF, `1,444` / `1,458` CRLF ≤ 1,500; `1D`: `67–69` filled / `74` template words within 50–100).
- **Web App & Hygiene (PASS):** Zero banned words, zero living-author style claims, zero `chamjib` gloss leaks, all 3 Stage 3 micro-polish items verified, `14/14` pin paths, `9/9` invalid-pair routes, `18/18` Lens tokens, `4/4` endings, `7/7` strict W3C XML 1.0 SVG parses, CJK wrapping ≤ 70 units, and corrupt `sessionStorage` sanitization all PASS.

*(Optional 5-second cosmetic touch before public export: update `04_SUBMISSION_KIT:3` from `Pending Stage 4 Independent Neon XHigh Cross-Verification` to `STAGE 4 SIGNED OFF (2026-12-15)`, and line 43 `266 words` → `274 words` after the `S4-B1` phrasing expansion — non-blocking.)*

**FINAL VERDICT: STAGE 4 FINAL SIGN-OFF GRANTED — *Errata for a Living Man* IS SUBMISSION-READY FOR NMWP, PRIX ARS ELECTRONICA, S+T+ARTS, AND ELO.**

---

## Addendum: GitHub-Pages & Museum-Craft Completion Pass Audit (2026-12-15)

**Completion Pass Verdict: FINAL COMPLETION SIGN-OFF GRANTED (34/34 WCAG AA PASS · ZERO REGRESSIONS)**

- **New Assets Verified:** `web/favicon.svg`, `web/og-cover.svg`, `web/.nojekyll`, `web/README.md`, `#card-modal` SVG facsimile, Doc III Semantic Entropy Regime Inspector (`knowledge` / `fork` / `fog`), and Doc IV interactive Sheet 10 OCR token buttons (`tok1`..`tok4`) + defensive `loadState()` validation & `cardModal.open` Escape guard.
- **Strict W3C XML 1.0 & Math Checks:** `7/7` new/dynamic SVGs (`favicon.svg`, `og-cover.svg`, `#card-modal`, Sheet 10 `tok1`..`tok4`) + `7/7` Stage 4 SVGs parse cleanly (`XML_OK svg`); entropy breakdowns exact (`0.0372 ≈ 0.04`, `1.58496` cond / `1.6032 ≈ 1.603` full, `SE = 0.0047`, `4.62`); Doc I weighted surprisal unchanged (`3.1223 → 3.12`).
- **WCAG 2.1 AA Catch & Resolution:** Caught `web/index.html:328` Card SVG footer `#7c7568` on `#f6f1e4` (`4.05:1` FAIL); verified patched to `#635f56` (**`5.64:1` AA PASS**), bringing all **34/34** new contrast pairs to `≥ 5.19:1` across Paper & Night themes. Also verified `content: "+"; content: "+" / "";` (`web/styles.css:389–390`) and full 8-file GitHub Pages deploy list (`04_SUBMISSION_KIT:86`).
- **Hygiene & Regressions:** Zero banned words, zero `chamjib / 참집` gloss leaks, all 5 local refs in `index.html` cleanly relative and present on disk, `node --check` `0/0`, and 100% pass across all 5 pins, 9 invalid-pair routes, 18 Lens tokens, and 4 endings.
