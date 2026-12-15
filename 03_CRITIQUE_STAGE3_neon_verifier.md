# STAGE 3 INDEPENDENT CROSS-VERIFICATION AUDIT REPORT
**Work:** *Errata for a Living Man* (`errata_project/web/`)  
**Auditor:** Independent Stage 3 Cross-Verifier (Gemini 4 Neon Extra High, isolated zero-bias audit)  
**Files Audited:** `web/index.html`, `web/styles.css`, `web/data.js`, `web/app.js`  
**Canonical Baselines Verified Against:** `01_STORY_BIBLE_FINAL.md`, `02_EXHIBITS_AND_DATA.md`, `02_DOC1_OBITUARY_neon.md`, `02_DOC2_QUERY_neon.md`, `02_DOC3_AUDIT_neon.md`, `02_DOC4_ERRATA_neon.md`, `02_ENDINGS_AND_NOTES_neon.md`

---

## Executive Verdict

**STATUS: CONDITIONAL HOLD — 10 [BLOCKING] FIXES REQUIRED BEFORE STAGE 3 SIGN-OFF**

The architecture, prose fidelity, mathematical integrity, zero-dependency offline design, and aesthetic restraint of *Errata for a Living Man* are **exceptionally strong**—ready in literary and conceptual quality for New Media Writing Prize, ELO Robert Coover Award, Prix Ars Electronica, and S+T+ARTS Prize jurors. Verbatim fidelity across Documents I, II, IV, Exhibits A/C/D/E, all 18 Probability Lens tokens (`p`, `ln p`, sums, residuals), all 4 institutional reply letters, and all 6 Mina Seo marginal notes is **near-100%**, with **zero banned phrases** and **zero glossing of `chamjib / 참집`**.

However, independent code tracing, WCAG 2.1 luminance calculations, and interactive edge-case testing uncovered **10 concrete [BLOCKING] engineering, accessibility, print/SVG, and visual-alignment defects** (plus **11 [NON-BLOCKING]** UX/polish improvements) that must be patched before Stage 3 sign-off.

---

## Dimension-by-Dimension Audit Summary

### Dimension 1: Text & Data Verbatim Fidelity

| Asset | Status | Audit Findings |
| :--- | :---: | :--- |
| **Doc I (10 paragraphs + header + Mina note)** | **PASS (minor math/italics polish)** | All 10 paragraphs, header, and Mina drawer note match `02_DOC1_OBITUARY_neon.md` verbatim. Two minor discrepancies: (1) Paragraph surprisal scores `[2.74, 3.48, 2.91, 2.68, 2.55, 2.83, 2.94, 4.85, 2.89, 2.38]` yield an unweighted mean of `3.025` and word-weighted mean of `3.098` rather than the legend's stated `3.12 bits/token` (**NB-06**); (2) `"Shrinkage at the Margin,"` in ¶9 (`data.js:119`) drops the italics from MD line 29 (**NB-06**). |
| **Doc II (Turns 1–5 + 3 Alibis + 18 Lens tokens)** | **PASS (100% verbatim)** | All 3 alibis, Mina's Variant B note, Turn 5 coda, all 18 Lens tokens, `p`, `ln p` (verified to `±0.00005` against `Math.log(p)`), `sumShown`, `residual`, and continuation texts match `02_DOC2_QUERY_neon.md` and `02_EXHIBITS_AND_DATA.md` §4 verbatim with proper leading-space punctuation handling. |
| **Doc III (Findings 1–7 + Table 3.2 + Chart 3.1)** | **1 BLOCKING, 3 minor diffs** | **Missing Header Line (`B-06`):** `app.js:632–637` omits `Subject: Post-Departure Behavioral Anomaly in Autobiographical Model K-0.9999 (Adapter v4.2)` from `02_DOC3_AUDIT_neon.md:11`. All 5 Track Changes `<del>` sentences, timestamps, UTC offsets (`-04:00` Oct 31; `-05:00` Nov 1 onward), `1.58496`/`1.603`/`4.62`/`0.04` entropy values, `0.33329`/`0.33331`/`0.33340` (`ln p` verified to `2e-6`), and `3.04`/`4.48`/`5.61` surprisals match verbatim. Minor polish (**NB-07**): `; see Chart 3.1` omitted in Finding 2, `Total` row omitted from Table 3.2, Finding 5 numbered list collapsed to prose with comma instead of em-dash, and `DATA.doc3.entropySeries` is unused dead data. |
| **Exhibits A–E** | **PASS (100% log fidelity)** | Exhibits A (including all 16 skipped nights Nov 1–16 `-05:00`), C (RFC 5737 `198.51.100.73`, `mseo 02:51:08–03:06:44`, `size=0 bytes`), D (scheduled `01:30:00 -0500` email), and E (34-word SPVM notice + Zurich Session 4B note) match `02_EXHIBITS_AND_DATA.md` character-for-character. Exhibit B log lines match verbatim (comment headers expanded cleanly from `# muse.log` to `# /var/log/k09999/muse.log`). |
| **Doc IV (F1–F5 + Part 2 + Sheet 10 SVG/OCR)** | **2 BLOCKING visual/render bugs** | Part 2 (all 9 paragraphs), Sheet 10 lead, OCR values (`0.99`, `0.98`, `STRUCK · 0.51`, `0.97`), and forensic note (`+38%`) match `02_DOC4_ERRATA_neon.md` verbatim. **Two blocking defects (`B-06`):** (1) Fragment `F3` (`data.js:348–349` + `app.js:870`) prints `2024 Profile, p. 3, l. 9 & p. 5, l. 3  p. 3, l. 9 — For...`, duplicating `p. 3, l. 9` on the same line; (2) Sheet 10 SVG (`app.js:820`) puts `<text x="58">She   can</text>` in one node—SVG collapses consecutive spaces to one space, shifting `"can"` outside OCR Box 2 (`x="134" width="68"`). |
| **4 Endings, 6 Marginal Notes & Banned-Phrase Hygiene** | **PASS (100% verbatim)** | All 4 institutional reply letters, letter header, 6 Mina marginal notes, and suggested erratum match `02_ENDINGS_AND_NOTES_neon.md` verbatim. Automated scan confirmed **0 banned words** and **0 glosses of `chamjib / 참집`**. |

---

### Dimension 2: JavaScript State Machine & Bug Hunt

| Flow / Subsystem | Status | Audit Findings |
| :--- | :---: | :--- |
| **Surprisal Heat Map Toggle (`doc1`)** | **FAIL (`B-01`)** | `app.js:413` calls `renderDoc1()` directly instead of `renderActiveDocument()`, **destroying all `.is-pinned` styles, `[PIN-0x]` badges, and `.is-selected` highlights** on Doc I (and dropping focus on `#btn-heatmap`). |
| **Track Changes Toggle (`doc3`)** | **FAIL (`B-02`)** | `app.js:807` calls `renderDoc3()` directly instead of toggling `.track-clean` in place / calling `renderActiveDocument()`, **destroying all `.is-pinned` styles, `[PIN-0x]` badges, and `.is-selected` highlights** on Doc III, collapsing open `<details>` exhibits, and dropping focus on `#btn-track`. |
| **OCR Toggle (`doc4`)** | **PARTIAL (`NB-11`)** | `app.js:943` calls `renderDoc4()` directly. No pinnables exist on Doc IV, so no badges are lost, but replacing `stageEl.innerHTML` destroys `#btn-toggle-ocr` and drops keyboard focus to `<body>`. |
| **Lens Popover & `L2-02` (`I` vs `she`) Pinning** | **PASS with polish (`B-05`, `NB-05`)** | Selecting `doc1-motto` → switching to Doc II → opening `L2-02` → selecting `she` cleanly preserves `pendingSpan` across `renderActiveDocument()` and enables completing `PIN-02`. `Escape` closes the popover before cancelling `pendingSpan`. However, `closeLensPopover()` drops focus instead of returning to `.lens-token` (`B-05`), and the fixed popover detaches from its token if the user scrolls (`NB-05`). |
| **PIN-01..PIN-05 Bidirectional Matching & Dual Anchors** | **PASS with polish (`NB-03`, `NB-08`)** | Bidirectional matching, PIN-03 dual Span B (`doc3-unsigned-f4`, `doc3-unsigned-exa`), PIN-04 dual Span A (`doc2-equal`, `doc2-shares`), and PIN-05 Exhibit D unsealing all work. Polish: PIN-05 confirmation does not notify the user that Exhibit D unsealed (`NB-03`); pairing `doc2-equal` + `doc2-shares` returns the Oct 30 corpus-cutoff note instead of `nonContradictory` (`NB-08`). |
| **Doc IV Meta-Mirror Fragment Ordering** | **PASS** | `app.js:849–858` renders pinned fragments in exact reader filing order and appends any remaining unpinned fragment(s) at full unlock (≥4 pins or override). |
| **Countersignature Form, Edit-Again & Reset Session** | **FAIL (`B-09`)** | (1) After reload, clicking `Try Another Attribution` shows a blank form instead of hydrating from `state.disposition` and syncing `#justification-wrap`; (2) `Reset Audit Session` (`app.js:1217–1226`) never calls `form.reset()`, never hides `#justification-wrap`, and **never calls `stopRoomTone()`** (58Hz hum keeps playing while button reads `Sound: Off`); (3) Whitespace-only bracket/justification silently aborts submit with no validation feedback. |
| **SVG Download & Print CSS** | **FAIL (`B-08`, `B-10`)** | (1) `@media print` (`styles.css:1272–1284`) clips `#printable-slip` inside `<dialog>` / `.modal-shell`, leaves trailing blank pages, and blanks normal `Ctrl+P` printing everywhere else (`B-08`); (2) `buildSlipSvg()` (`app.js:1083–1132`) overflows on long unbroken words and Hangul (`참집`), inserts blank lines if word 1 exceeds `max`, lacks override tag, and revokes Blob URL synchronously (`B-10`). |

---

### Dimension 3: UX & Pacing for NMWP / ELO / Ars Electronica / S+T+ARTS Judges

- **First-60-Seconds Discoverability Conflict (`B-07`):** On first load, `index.html:112` explicitly instructs: *"Click any underlined or marked assertion..."*, yet `.pinnable` has `border-bottom: 1px solid transparent` until Pin 1 is completed. On touch devices (iPads/phones, where hover does not exist), pinning is completely undiscoverable, and desktop users are told to click underlines that are not there. Meanwhile, the one visually highlighted element on screen (`[died | disappeared]`) is a non-clickable dead click (`NB-04`).
- **Sticky Masthead + Tab Scroll Clipping (`NB-01`, `NB-02`):** Switching tabs calls `$("#document-stage").scrollIntoView({ block: "start" })` with no `scroll-margin-top`, tucking the document toolbar behind the ~130px sticky `.masthead`. On mobile (`≤1020px`), the sticky `.masthead` expands to ~300px tall, consuming nearly half the viewport, while `.errata-drawer` and `#margin-feedback` sit off-screen at the bottom of the page. `#pin-banner` is static at the top, so pinning Exhibit C at the bottom of Doc III happens with no visible active-pin banner.
- **Stochastic Fork UX (`NB-05`):** The 4-draw helper button (`Draw Unobserved Cluster`) is a thoughtful safeguard, but a repeated random draw on `Ask Again` currently gives almost zero visual indication that a fresh sample ran.
- **Editorial Tone & Judge Escape Hatch:** Non-gamey, crisp, museum-grade aesthetic. `[Countersign without review]` works immediately and cleanly exposes all exhibits, Doc IV, and Turn 5; reflecting active override state on the header button (`NB-10`) will tighten it further.

---

### Dimension 4: Accessibility (WCAG 2.1 AA / ELO / NMWP)

- **Keyboard Pinning Fails WCAG 2.1.1 (`B-03`):** `.pinnable` elements lack `role="button"` and `aria-pressed`, and ignore `Enter` and `Space` (responding only to `P`).
- **Verified WCAG 2.1 Contrast Failures (`B-04`):**
  - `.pin-banner kbd`: **1.06:1** (Paper: `#f5f2eb` on `#fbf9f4`) / **1.07:1** (Night: `#0e1014` on `#15181e`) — **completely invisible!**
  - Night `.cluster-pill.is-active` (`#ffffff` on `#7eb2dd`): **2.26:1** [FAIL]
  - Night `.pinnable.is-selected` & `.pin-banner-label` (`#ffffff` on `#e05a47`): **3.67:1** [FAIL for normal text]
  - Paper `.log-pre .pin-tag-badge` (`#a8281e` on `#17191c`): **2.51:1** [FAIL]
  - `.pinnable.is-selected .pin-tag-badge`: **1.00:1** [INVISIBLE]
  - `.pinnable.is-selected th`: **1.15:1** (Paper) / **1.44:1** (Night) [FAIL]
  - `--ink-faint` on small metadata text: **3.94–4.19:1** (Paper), **3.80–4.07:1** (Night) [FAIL AA `<4.5:1`]
- **ARIA Ownership, Arrow Keys & Focus Retention (`B-05`):** `role="tablist"` sits on `<nav>` instead of `.doc-nav-inner` and lacks `ArrowLeft`/`ArrowRight`/`Home`/`End`; `role="listbox"` contains bare `<li>` without `role="none"` and lacks `ArrowUp`/`ArrowDown`; focus is lost on Lens close, button-triggered `stageEl` re-renders, and Countersignature form↔disposition transitions.
- **Verified Passing:** Struck text announces `"deleted: ..."` in both Doc III Track Changes and Doc IV OCR grid; Sheet 10 SVG has descriptive `role="img" aria-label`; `prefers-reduced-motion` is respected in CSS; `<dialog>.showModal()` traps focus natively; skip link targets `#document-stage`.

---

### Dimension 5: Security, Robustness & Offline (`file://`) Compatibility

- **XSS & XML Injection Hygiene:** **PASS.** All user-supplied values (`bracket`, `justification`, `optionalErratum`) are escaped via `textContent` or `escapeHtml`/`escapeXml` before DOM/SVG insertion. Minor hardening (`B-10`): strip invalid XML 1.0 control characters (`[\u0000-\u0008\u000B\u000C\u000E-\u001F]`) inside `escapeXml()`.
- **`sessionStorage` Corruption Resilience (`B-10`):** `loadState()` (`app.js:43–54`) merges raw parsed JSON without validating IDs or array types; stale/corrupt `filedPins` or `disposition.attribution` throws an unhandled `TypeError` on boot, and `soundOn: true` persists across reloads even though Web Audio cannot auto-resume.
- **Offline (`file://`) & Static Hosting:** **PASS.** Zero ES module CORS issues, zero `fetch()` calls, graceful system-font fallback if Google Fonts is unreachable offline, `try/catch` around `sessionStorage`. Both `data.js` and `app.js` pass `node --check` with exit code `0`.

---

## Prioritized Fix Checklist Before Stage 3 Sign-Off

### [BLOCKING] Fixes (Must Complete Before Sign-Off)

1. **`[B-01]` Doc I Heat Map toggle erases pinned badges & selection (`app.js:409–415`)**
   - **Fix:** Replace `renderDoc1()` with `renderActiveDocument()` (or toggle `.heat-on` and the legend in place), and restore focus to `#btn-heatmap`.
2. **`[B-02]` Doc III Track Changes toggle erases pinned badges, collapses exhibits & drops focus (`app.js:803–809`)**
   - **Fix:** Toggle `.track-clean` directly on `.doc-prose` and update `#btn-track` text + `aria-pressed` in place (preserving all badges, selection state, open `<details>` exhibits, and keyboard focus).
3. **`[B-03]` `.pinnable` spans inaccessible to keyboard `Enter`/`Space` & screen readers (`app.js:349–364, 1168–1181`)**
   - **Fix:** Set `role="button"` and `aria-pressed` (`"true"` when selected, `"false"` otherwise) on all `.pinnable` elements during `renderActiveDocument()`, and activate `handleSpanSelect(active)` on `Enter` and `Space` (`e.preventDefault()`) in addition to `P`.
4. **`[B-04]` WCAG 2.1 AA contrast failures across Paper & Night themes (`styles.css`)**
   - **Fix:**
     - Add `.pin-banner kbd` contrast rules for both themes (Paper: translucent dark/light chip with `color: var(--bg)`; Night: `background: rgba(14,16,20,0.12); color: var(--bg); border-color: rgba(14,16,20,0.35)`), and fix Night `.btn-ghost-sm` border (`border-color: currentColor`).
     - Night `.cluster-pill.is-active`: change `color: #fff` → `color: var(--bg)` (`8.43:1`).
     - Night `.pinnable.is-selected` & `.pin-banner-label`: use `color: #0e1014` (`5.19:1`) or darken selected fill to `#b83223` with `#fff` (`5.97:1`).
     - Add `.log-pre .pin-tag-badge { color: #ff9c8f; }` (`8.73:1`), `.pinnable.is-selected .pin-tag-badge { color: inherit; }`, and `.pinnable.is-selected th, .pinnable.is-selected td { color: inherit; border-color: rgba(255,255,255,0.35); }`.
     - Adjust `--ink-faint` to `#635f56` in Paper (`5.69:1` on `--bg`) and `#8f8c82` in Night (`5.28:1` on `--bg-elevated`).
5. **`[B-05]` ARIA Tablist, Lens Listbox & focus restoration (`index.html:56–79, 161`; `app.js:955–1012, 1147–1156, 1280–1288`)**
   - **Fix:** Move `role="tablist"` onto `.doc-nav-inner` with roving `tabindex` + `ArrowLeft`/`ArrowRight`/`Home`/`End` handlers; add `role="none"` on Lens `<li>` wrappers + `ArrowUp`/`ArrowDown` navigation + `aria-expanded` on `.lens-token`; restore focus to the `.lens-token` trigger on `closeLensPopover()`, to re-rendered control buttons after `stageEl` updates, to `#disposition-output` (`tabindex="-1"`) on form submit, and to `#input-bracket` on `Try Another Attribution`.
6. **`[B-06]` Doc IV Sheet 10 SVG misalignment, Fragment F3 duplicate locator & missing Doc III `Subject:` line (`app.js:632–637, 820, 870`; `data.js:348–349`)**
   - **Fix:**
     - Split `<text x="58" ...>She   can</text>` into separate `<text x="58" y="81">She</text>` and `<text x="140" y="81">can</text>` so `"can"` sits squarely inside OCR Box 2 (`x="134" width="68"`).
     - Fix Fragment `F3` so `p. 3, l. 9` is not duplicated side-by-side (e.g., render `F3`'s two lines with clean individual `.errata-loc` spans `2024 Profile, p. 3, l. 9` and `2024 Profile, p. 5, l. 3`).
     - Restore `Subject: Post-Departure Behavioral Anomaly in Autobiographical Model K-0.9999 (Adapter v4.2)` to Doc III's header block (`app.js:634`).
7. **`[B-07]` Pre-Pin-1 discoverability contradiction & touch-device invisibility (`styles.css:427–441`, `index.html:111–113`)**
   - **Fix:** Give `.pinnable` a restrained archival baseline underline even before Pin 1 (e.g., `border-bottom: 1px dotted rgba(168, 40, 30, 0.34)` in Paper / `rgba(224, 90, 71, 0.38)` in Night, strengthening to solid/full-opacity vermilion dotted after Pin 1) so touch/tablet jurors can discover pinnable claims and onboarding text matches the live UI.
8. **`[B-08]` Print stylesheet clips inside `<dialog>` and blanks normal `Ctrl+P` (`styles.css:1272–1284`, `app.js:1290`)**
   - **Fix:** Add a dedicated top-level print container (or toggle `body.printing-slip` with `display: none !important` on siblings and reset `<dialog>` / `.modal-shell` overflow & `::backdrop`) so `Print / Save PDF` produces a clean single-page Personal Errata Slip with zero clipping or blank trailing pages, while ordinary `Ctrl+P` still prints the active archive document.
9. **`[B-09]` Countersignature edit-again hydration, validation feedback & Reset audio/form leak (`app.js:1017–1029, 1217–1226, 1261–1288`)**
   - **Fix:** Add `syncCountersignForm(state.disposition)` on modal open and `Try Another Attribution` (restoring text inputs, selected radio, `#justification-wrap.hidden`, and `required`); in `#btn-reset-session`, call `stopRoomTone()`, `$("#countersign-form").reset()`, and reset `#justification-wrap.hidden = true` / `required = false`; display native validity feedback (`setCustomValidity` / `reportValidity`) on whitespace-only required fields.
10. **`[B-10]` SVG export wrapping/escaping & `sessionStorage` hardening (`app.js:43–54, 1070–1140, 1292–1304`)**
    - **Fix:** Make `wrapLine()` split overlong single words and account for double-width CJK/Hangul characters (e.g., `참집`), include the override review status line in the SVG, strip invalid XML 1.0 control chars in `escapeXml()`, defer `URL.revokeObjectURL(url)` with `setTimeout(..., 1000)`, and sanitize loaded `sessionStorage` fields in `loadState()` (forcing `soundOn: false` on load and validating IDs against `DATA`).

---

### [NON-BLOCKING] Polish Fixes (Strongly Recommended for Competition Polish)

1. **`[NB-01]` Scroll offset & persistent active-pin banner:** Add `scroll-margin-top: 150px` to `.document-stage` (or scroll to top on tab switch) so `.masthead` never clips the document toolbar, and make `#pin-banner` fixed at bottom (or sticky beneath tabs) so Exhibit C pinning stays visibly anchored.
2. **`[NB-02]` Mobile viewport & feedback visibility:** Set `.masthead { position: static; }` under `@media (max-width: 1020px)` to reclaim ~300px of vertical reading space, and show brief toast feedback near the viewport when a pin or Mina note fires on mobile.
3. **`[NB-03]` PIN-05 Exhibit D unsealing notice:** Mention explicitly in the PIN-05 confirmation note that **Exhibit D (01:30 correspondence)** has unsealed below Exhibit C, and guard the 4-pin full-unlock banner with `!state.overrideUnlocked`.
4. **`[NB-04]` Interactive `[died | disappeared]` bracket & optional Exhibit E nudge:** Make clicking/activating `.unresolved-bracket` post a quiet drawer note explaining it resolves during Countersignature; optionally let clicking Exhibit E's Zurich Programme clipping display a Mina nudge toward Doc II Variant B.
5. **`[NB-05]` Repeated fork-sample feedback & Lens scroll dismiss:** Indicate repeated draws cleanly (e.g., `Sample #2 · Cluster A (repeated)`) with a subtle transition, and close/reposition `#lens-popover` on window scroll or resize.
6. **`[NB-06]` Doc I paragraph surprisal calibration & ¶9 italics:** Tune 2–3 paragraph `bits` values in `data.js:85–125` so the token-weighted mean equals `3.12` to two decimal places, and italicize `"Shrinkage at the Margin,"` in ¶9.
7. **`[NB-07]` Doc III minor verbatim & Chart 3.1 alignment:** Restore `; see Chart 3.1` in Finding 2, add a `Total (1.00000 / 0.00000)` footer row to Table 3.2, restore `<ol>` + em-dash in Finding 5, add `text-anchor="middle"` to `1.585 (log₂3)` and `text-anchor="end" x="540"` to `5.0 bits` in Chart 3.1, and remove unused dead keys (`entropySeries`, `roundedShare`).
8. **`[NB-08]` Same-pin-group marginal note routing:** Route `doc2-equal` + `doc2-shares` (and same-group pairs) to `DATA.marginalNotes.nonContradictory` instead of `alreadyExplained`.
9. **`[NB-09]` Optional erratum double-dash cleanup:** Avoid `Appended Erratum — p. 41, l. 3 — For...` when appended text already contains an em-dash locator.
10. **`[NB-10]` Override button feedback & reduced-motion audio decoupling:** Update `#btn-override` label once override is active (e.g., `Override Active · Countersign`), and allow explicit user-clicked `#btn-sound` audio even when visual `prefers-reduced-motion` is enabled.
11. **`[NB-11]` Doc IV Sheet 10 OCR in-place toggle:** Update the SVG OCR overlay and `#btn-toggle-ocr` state in place (preserving focus) instead of replacing all of `stageEl.innerHTML`.

---

## Re-Verification Spot-Check & Final Sign-Off

**Re-Audit Status: STAGE 3 SIGN-OFF GRANTED (2026-12-15)**

All **10 [BLOCKING]** fixes (`B-01`–`B-10`) and all **11 [NON-BLOCKING]** fixes (`NB-01`–`NB-11`) were independently re-read and verified across `web/index.html`, `web/styles.css`, `web/data.js`, and `web/app.js`:
- `node --check` passed (`0 / 0`) on `data.js` and `app.js`.
- Doc I word-weighted surprisal verified at `3.1223 → 3.12 bits/token` (exact match to legend).
- All 14 updated WCAG 2.1 AA contrast pairs across both Paper and Night themes mathematically verified `≥ 5.28:1` (up to `16.21:1`).
- In-place toggles (`B-01`, `B-02`, `NB-11`), keyboard `Enter`/`Space`/`P` button semantics (`B-03`), ARIA `tablist` & `listbox` navigation + focus restoration (`B-05`), Sheet 10 separated `<text>` nodes + clean `F3` lines + Doc III `Subject:` line (`B-06`), visit-1 dotted affordance (`B-07`), `#print-mount` (`B-08`), form hydration + `reportValidity()` + audio stop on reset (`B-09`), and CJK/long-token SVG wrapping + defensive `loadState()` (`B-10`) all verified clean.

*Optional 1-line micro-polish notes (non-blocking):*
1. `web/app.js:1601`: Removing `window.setTimeout(cleanup, 1500)` (relying on `afterprint` + cleanup before re-print) avoids premature `#print-mount` teardown on mobile browsers where `window.print()` is asynchronous.
2. `web/app.js:1443`: Guarding the document `Escape` handler with `if (countersignModal.open || colophonModal.open) return;` ensures pressing `Escape` inside an open `<dialog>` while a pin is active closes the dialog on the first press.
3. `web/styles.css:1323`: Raising `.mobile-toast` `z-index` from `60` to `70` prevents `#pin-banner` (`z-index: 65`) from overlapping a toast if a mobile user taps `[died | disappeared]` or Exhibit E while a pin is active.
