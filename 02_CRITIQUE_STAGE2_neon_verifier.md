# STAGE 2 INDEPENDENT CROSS-VERIFICATION AUDIT — *Errata for a Living Man*

**Auditor:** Independent Stage 2 Cross-Verifier (Gemini 4 Neon Extra High — isolated zero-bias audit)  
**Scope:** Full literary, clinical, forensic, mathematical, causal, and UX/playability audit of all 6 Stage 2 drafts against `01_STORY_BIBLE_FINAL.md` and `01_CRITIQUE_v1_claude.md`  
**Audited Files:**
- `02_EXHIBITS_AND_DATA.md`
- `02_DOC1_OBITUARY_neon.md`
- `02_DOC2_QUERY_neon.md`
- `02_DOC3_AUDIT_neon.md`
- `02_DOC4_ERRATA_neon.md`
- `02_ENDINGS_AND_NOTES_neon.md`

**Overall Verdict:** **NOT YET READY FOR STAGE 2 SIGN-OFF — 14 [BLOCKING] FIXES REQUIRED (ALL CLEANLY SOLVABLE IN ONE REVISION PASS).**  
The architecture is genuinely strong, the core float64 / semantic-entropy / Lens-probability math is arithmetically sound, `chamjib / 참집` has zero gloss leaks, B1 causality holds in Doc IV, and the final Sheet 10 strike-through (`She can ~~not~~ choose.`) + `K-0.9999`'s closing line genuinely earn the work's title. However, the drafts currently contain **critical ML/sysadmin forensic errors**, **timeline and causal leaks**, **romanticized svPPA phrasing**, **a PIN-05 self-spoiler**, **five missing Lens continuations**, **an uncontradicted PIN-04**, and a **hard-cap word-budget overrun (~6,327 words once missing Lens branches are added vs. 6,000 hard cap)**. Every single issue below is paired with an exact drop-in fix.

---

## Executive Priority Summary

### [BLOCKING] — Must Fix Before Stage 2 Sign-Off (14 Items)

| ID | File & Line(s) | Category | Defect Summary |
| :---: | :--- | :--- | :--- |
| **B-01** | `02_DOC4_ERRATA_neon.md` L47, L49 | Clinical svPPA / AI-Slop | `"the iron box that makes no summer"` is romanticized "poetic aphasia" (explicitly banned T2 cliché; clinically false for svPPA, which impairs figurative substitution). `"the cold rain that stays on the coat"` also slides into folk-lyric cadence. |
| **B-02** | `02_DOC3_AUDIT_neon.md` L117, L62 | Playability / Spoilers | Track-Changes line L117 **flatly confesses the 01:30 email and points straight to Exhibit C** one line below Finding 7's lie—destroying PIN-05 discovery and spoiling Exhibit D. L62 **spoils Julian's 2023 upload of Hana's voice & `DCSA-2.4` reassessment** before Doc IV unlocks. |
| **B-03** | `02_DOC3_AUDIT_neon.md` L25; `02_ENDINGS_AND_NOTES_neon.md` L21, L24 | Timeline / ML Rigor | (a) **Plot contradiction:** Doc III L25 says SLIAS *"suspended public access on November 18"*, contradicting Ending 4 (`41,207 public queries since November 18`) and Ending 3 (`Public query endpoints now return HTTP 410 Gone` on Dec 11). (b) **ML unit error:** Doc III L25 says *"perplexity within 0.04 bits/token"* (perplexity is dimensionless; **cross-entropy** is in bits/token) and *"gradient checks"* on a frozen deployed adapter. |
| **B-04** | `02_EXHIBITS_AND_DATA.md` L36, L57, L77–80 | Sysadmin / PKI Forensics | (a) `auth.log` fabricates impossible kernel/daemon output: `pam_unix` cannot log `(HISTFILE=/dev/null)`, `sshd` does not log `(legacy_group=phd_alumni)`, and `crontab` never prints `[enabled: muse.py 59 23 * * *]` in syslog. (b) `adapt.log` logs `gpg verify: FAILED` after training `v4.2`, when no signature was ever created; an automated pipeline signing via SSO-bound key fails on `gpg sign: FAILED`. |
| **B-05** | `02_DOC2_QUERY_neon.md` L47 | Causality (Pre-Oct 30 Cutoff) | Variant C mentions *"waiting until the committee finished its paperwork in December."* Under H3 (`muse.py` running on `v4.1`, whose corpus ended Oct 30), the model **cannot know** about the protective-review committee recommended on **November 4** (Doc IV L47). This accidentally falsifies H3. |
| **B-06** | `02_DOC2_QUERY_neon.md` L21, L35; `02_EXHIBITS_AND_DATA.md` L169 | PIN-04 Seam | PIN-04 is currently **not a contradiction**: Doc II never says `"three equal explanations"`, and Doc II's own Lens already shows `0.33329 / 0.33331 / 0.33340`—identical to Doc III Finding 2. |
| **B-07** | `02_DOC2_QUERY_neon.md` L23–85 | Lens Playability / Token Decoding | (a) **5 displayed Lens alternatives have zero authored continuations:** `readmission` (`L2-01`), `they` (`L2-02`), `residue` (`L2-03`), `NDG` (`L2-04`), `corollary` (`L2-05`). Clicking them breaks the app. (b) `L2-05` rewrites tokens *before* the branch point (`"a useful confirmation"` → `"the finite-sample variance bound"`), violating autoregressive forward decoding. |
| **B-08** | `02_DOC2_QUERY_neon.md` L85 vs. `02_DOC1_OBITUARY_neon.md` L24 & `02_DOC3_AUDIT_neon.md` L51 | Chronology Error | Doc I & Doc III date Julian's monograph to **2019**, but Doc II L85 has Julian *"send the manuscript to press"* in **October 2020**. |
| **B-09** | `02_DOC4_ERRATA_neon.md` L23, L43 | Arithmetic Errors | (a) L23: `"twenty-six years"` from Christmas 1998 to Nov/Dec 2026 is **28 years** (`2024 - 1998 = 26`, `2026 - 1998 = 28`). (b) L43: `"sixteen days after October 30"` is **17 days** through Nov 16 (`Oct 31–Nov 16` inclusive = 17 days; `adapt.log` has 16 skipped mornings for `Oct 31–Nov 15` plus Nov 16 handled by `muse.py`). |
| **B-10** | `02_DOC2_QUERY_neon.md` L55, L57; `02_DOC4_ERRATA_neon.md` L41, L47, L49, L55 | Banned Constructions & Theme-Explaining | Doc II L55 (`"not cynicism; it is patience"`) and L57 (`"Order is not the absence of mistakes; it is the discipline of indexing them"`) violate the banned `"not X; it is Y"` and paragraph-ending aphorism rules. Doc IV L47 explicitly states aloud the *"headwords vs. definitions"* symmetry marked **never stated** in the Bible, plus 3 theme-explaining aphorisms (L41, L49, L55). |
| **B-11** | `02_DOC3_AUDIT_neon.md` (entire); All 6 files | Hard Word Cap Overrun | Doc III alone is **1,821 prose words** (+687w Exhibits = 2,508w vs. ~1,150w target). Main Path is **~5,256w** (target ≈4,250w); Total All Text is **~6,202w** (**~6,327w** with the 5 missing Lens continuations), breaching the **6,000-word hard cap**. |
| **B-12** | `02_DOC3_AUDIT_neon.md` L107; `02_EXHIBITS_AND_DATA.md` L142 | ML Leakage Error | Calls all 14,120 historical diary entries `"held-out"` under `v4.1` even though `K-0.9999` was trained on all 41 years of diaries. Must specify **pre-ingestion sequential surprisal** or a **held-out validation split**. |
| **B-13** | `02_ENDINGS_AND_NOTES_neon.md` L15 | Statistical Realism | Ending 1 queries `v4.1` on **Nov 17** across **`1,000` samples** and reports the **exact same** `34` clusters, `4.62 bits`, and `≈11%` as the **Nov 5 `10,000`-sample** run in Doc III. |
| **B-14** | `02_DOC4_ERRATA_neon.md` L53 | Character Blind Spot | `"other people's proofs"` partially acknowledges Mina's credit, blunting Julian's deliberate Ishiguro-style blind spot (omitting Mina's Footnote 14 in `ERRATA.txt`). |

### [NON-BLOCKING] — Strongly Recommended Polish (10 Items)

| ID | File & Line(s) | Category | Issue Summary |
| :---: | :--- | :--- | :--- |
| **NB-01** | `02_DOC1_OBITUARY_neon.md` L14, L22, L24, L28, L30 | Prose Craft | Five passages slide into smooth LLM-journalist cadence (`"extract stable signal"`, `"To his admirers... To his critics..."`, `"cemented his image"`, `"who preferred to edit himself"`, triplet in L30). Also insert the 2024 quote *"rarely missed a European symposium invitation"* in L30 so Doc IV F1 echoes Doc I directly. |
| **NB-02** | `02_DOC4_ERRATA_neon.md` L72 | Clinical Precision | `"lateral tremor"` in OCR metadata is not a classic svPPA motor sign; replace with `"irregular horizontal stroke"`. |
| **NB-03** | `02_ENDINGS_AND_NOTES_neon.md` L43 | UX / Playability | Marginal Note #1 tells players `"look across documents, not inside one paragraph"`—potentially misleading for **PIN-05**, which pairs two parts *inside* Doc III (Finding 7 ↔ Exhibit C). |
| **NB-04** | `02_DOC4_ERRATA_neon.md` L26–27 | Page Order & Timing | Inside F3, `p. 5, l. 3` precedes `p. 3, l. 9`. Swap them (also puts the PIN-03 GPG erratum first!) and replace `"by autumn 2024"` with `"by then"`. |
| **NB-05** | `02_DOC4_ERRATA_neon.md` L55; `02_DOC3_AUDIT_neon.md` L107 | Subtle Anthropomorphism | `"which draft the server picked"` (technically false + agency) and `"the model never saw it coming"` (thriller cliché + mild agency). |
| **NB-06** | `02_DOC2_QUERY_neon.md` L41, L47, L66 | Voice / Precision | Variant B ends on a smooth triplet aphorism; Variant C's `"building manager"` doesn't fit a Quebec CHSLD/residence (clarify it's *his* apartment key for the superintendent); L66 `"a lie about language"` is slightly aphoristic for Hana. |
| **NB-07** | `02_EXHIBITS_AND_DATA.md` L66, L118 | Forensic Polish | (a) Add `calendar(2026-11-12)="Zurich keynote"` to `muse.log` so Candidate A has a direct prompt seed alongside `(read in absentia)`. (b) Clarify Knowledge `0.3%` split across 6 minor phrasing variants so $H_{\text{sem}} = 0.0372 \approx 0.04$ bits holds exactly (2 clusters `99.7/0.3` gives `0.0295`). |
| **NB-08** | `02_ENDINGS_AND_NOTES_neon.md` L21, L35 | Consistency / Callback | (a) Ending 3 L21: `"Forty-one years of diary weights"` conflates diaries and weights; reference `LTO tape in Rack B-04` to echo Doc II Turn 1. (b) Footer `#41208` conflates public queries (`41,207`) with countersigning auditors; use a realistic institutional reviewer ID (`SLIAS-REV-02`). |
| **NB-09** | `02_DOC4_ERRATA_neon.md` L13 | Precision | `Rank #1 of 14,120 entries` should read `Exceeds all 14,120 historical entries` (since `POST-1208` is the 14,121st text scored). |
| **NB-10** | `02_DOC3_AUDIT_neon.md` L71; `02_DOC4_ERRATA_neon.md` L27 | Technical Precision | A GPG signing expiry stalls the **nightly update pipeline** for six days (matching Doc II L64 `"refused six entries in a row"`), not the inference server itself (`"took the model offline"` / `"server downtime"`). |

---

## Dimension 1 — AI-Slop, Prose Craft & Clinical svPPA Audit

### 1.1 Automated Banned-Word & Anthropomorphism Scan
- **Hard-banned vocabulary (`devastating`, `haunting`, `luminous`, `crystalline`, `tapestry`, `testament`, `delve`, `echo`, `whisper`, `weight of`, `liminal`, `palimpsest`, `something like grief`, `a kind of`, `suffering from`, `Royal Victoria`, `Meridian`, `McGill`, `Burnside`, `Vance`):** **0 violations across all 6 files.** Clean discipline here.
- **Model anthropomorphism (`decided`, `chose`, `wanted`, `loved`, `protected`):** **0 narrator/analytical violations** (`decided` in Doc II L38 is in-character as Julian; `wanted` in Doc III L53 refers to Julian). Two minor borderlines remain: Doc IV L55 (`"which draft the server picked"`) and Doc III L107 (`"the model never saw it coming"`).
- **Banned constructions (`"not X; it is Y"`, triplets, paragraph-ending aphorisms, theme-explaining):** **Multiple [BLOCKING] violations found in Docs II and IV, plus smooth-AI phrasing in Doc I.**

### 1.2 Clinical svPPA Audit of Hana's Speech (`02_DOC4_ERRATA_neon.md`)
Real semantic-variant primary progressive aphasia (Gorno-Tempini et al., *Neurology* 2011) preserves syntactic fluency while degrading concrete object concepts and low-to-mid-frequency nouns; patients substitute high-frequency superordinates (`thing`, `box`, `water`, `heat`) and functional/definitional clauses. **Figurative metaphor creation is impaired, not heightened.**

| Line | Draft Phrase | Clinical / Literary Verdict | Exact Drop-In Replacement |
| :--- | :--- | :--- | :--- |
| L45 | `"the thing for holding the hot"` (mug) | **PASS (Excellent).** Functional superordinate + lexicographer definition cadence. Keep verbatim. | *(Keep as written)* |
| L47 | `"clear, for water"` (glass) | **PASS (Good).** Clipped dictionary-gloss rhythm. Keep verbatim. | *(Keep as written)* |
| L47 | `"the cold rain that stays on the coat"` (sleet) | **[BLOCKING — slides into poetic aphasia].** Rhythmic folk-lyric cadence; reads like translated lyric prose, not clinical anomia. | **`"hard rain, almost ice"`** *(or `"rain, not rain—the hard kind"`)* |
| L49 | `"the iron box that makes no summer"` (broken radiator) | **[BLOCKING — pure romanticized disability / T2 cliché].** Figurative metaphor (`"makes no summer"`) is clinically false for svPPA and invites immediate NMWP/ELO pushback. | **`"the metal box for heat, no heat"`** *(lexicographer's functional definition + dry broken-status tag; zero sentimentality)* |
| L72 | `lateral tremor inconsistent with primary hand` | **[NON-BLOCKING clinical inaccuracy].** Tremor is not a canonical svPPA sign. | **`irregular horizontal stroke inconsistent with primary hand`** |

### 1.3 Line-by-Line Drop-In Rewrites for Every Weak / AI-Slop Passage

#### Document I (`02_DOC1_OBITUARY_neon.md`)
1. **L14 [NON-BLOCKING]:**
   - *Current:* `whose forecasting methods taught hospitals, insurers, and public agencies how to extract stable signal from erratic human records`
   - *Rewrite:* `whose forecasting methods taught hospitals, insurers, and parole boards how to read a population's future in the noise of its past` *(restores moral bite and drops tech-PR diction `"extract stable signal"`)*
2. **L22 [NON-BLOCKING]:**
   - *Current:* `To his admirers, the line summed up a career dedicated to civilizing chance. To his critics, it sounded like the creed of a technocrat who mistook statistical smoothing for justice.`
   - *Rewrite:* `Admirers read it as a defense of empirical patience; critics cited it whenever a clinic or insurer quietly overruled a human file.` *(kills the smooth-AI `"To his admirers... To his critics..."` seesaw and `"civilizing chance"`)*
3. **L24 [NON-BLOCKING]:**
   - *Current:* `Still, the essay cemented his image as a rare public intellectual: a mathematician who understood both the power and the limits of his instruments.`
   - *Rewrite:* `Still, the essay gave him the rare standing of an insider who seemed willing to name the limits of his own instruments.` *(cuts `"cemented his image as a rare public intellectual"`)*
4. **L28 [NON-BLOCKING]:**
   - *Current:* `He slipped the stack into a drawer before I could ask, smiling with the practiced courtesy of a man who preferred to edit himself before anyone else could.`
   - *Rewrite:* `He slipped the stack into a drawer before I could ask and went to refill the kettle.` *(cuts the aphoristic mind-reading closer; plants the kettle casually)*
5. **L30 [NON-BLOCKING — also repairs B1 echo for Doc IV F1]:**
   - *Current:* `On November 12 he delivered his keynote, "Shrinkage at the Margin," at the Symposium on Regularization and Public Forecasting in Zurich. *[PIN-01 ANCHOR]* Five days later, his office in Montreal was empty, his resignation took effect without announcement, and K-0.9999 began offering baffled Institute staff conflicting accounts of where its creator had gone.`
   - *Rewrite:* `A man who, as I noted in 2024, rarely missed a European symposium invitation, he was listed on November 12 to deliver his keynote, "Shrinkage at the Margin," at the Symposium on Regularization and Public Forecasting in Zurich. *[PIN-01 ANCHOR]* Five days later his office in Montreal was cleared, his resignation took effect without notice, and K-0.9999 was giving Institute staff three incompatible accounts of where he had gone.` *(Wait: keep Achterberg's error intact—write `"he delivered his keynote..."` rather than `"he was listed"`, so Achterberg still states Zurich as fact while incorporating the 2024 `"rarely missed a European symposium invitation"` line! Exact line: `A man who, as I noted in 2024, rarely missed a European symposium invitation, he delivered his keynote, "Shrinkage at the Margin," in Zurich on November 12.`)*

#### Document II (`02_DOC2_QUERY_neon.md`)
6. **L41 (Variant B) [NON-BLOCKING]:**
   - *Current:* `People expect an exit to arrive with a manifesto. Most departures are simpler: one finishes the shelf one was clearing, closes the door behind one's coat, and stops checking the faculty mailing list.`
   - *Rewrite:* `People expect an exit to come with a memorandum. In practice one simply finishes the shelf one was clearing and stops checking the faculty mailing list.` *(kills the smooth triplet and tidy cadence)*
7. **L55 (Turn 3) [BLOCKING — B-10]:**
   - *Current:* `Properly understood, that is not cynicism; it is patience. One waits for enough observations, and the jitter settles into a line you can hold in your hand.`
   - *Rewrite:* `Properly understood, the remark is simply a statement about sample size. Give an estimator enough observations and the variance narrows until the outliers stop dictating the slope.` *(removes banned `"not X; it is Y"` and synthetic `"a line you can hold in your hand"`)*
8. **L57 (Turn 3) [BLOCKING — B-10]:**
   - *Current:* `You print a narrow strip on matching stock, fold it flush against the gutter, and state plainly: For X, read Y. Order is not the absence of mistakes; it is the discipline of indexing them.`
   - *Rewrite:* `You print a narrow strip on matching stock, tip it cleanly into the gutter, and state: For X, read Y. Then you shut the volume under a weight until the paste sets.` *(deletes the textbook AI aphorism closer; ends on concrete bookbinding procedure)*
9. **L66 (`L2-03` `margin`) [NON-BLOCKING]:**
   - *Current:* `She claimed a dictionary without an errata sheet was a lie about language.`
   - *Rewrite:* `She said that if a dictionary goes to press without an errata sheet, the editor simply stopped checking.` *(dry lexicographer voice, not aphorism)*

#### Document III (`02_DOC3_AUDIT_neon.md`)
10. **L25 [BLOCKING — B-03]:**
    - *Current:* `On November 18, 2026, SLIAS Systems suspended public access to K-0.9999... Adapter v4.2 is numerically intact, passes all gradient and quantization checks, and preserves baseline diary perplexity within 0.04 bits/token on every topic prior to October 31.`
    - *Rewrite:* `On November 18, 2026, SLIAS Systems locked K-0.9999 into read-only audit monitoring—leaving the public query endpoint active while freezing writes—after telemetry flagged contradictory replies concerning Dr. Doh's whereabouts. ... Adapter v4.2 is numerically intact, passes all weight-norm and quantization integrity checks, and preserves baseline diary cross-entropy within 0.04 bits/token on every topic prior to October 31.`
11. **L45 [NON-BLOCKING]:**
    - *Current:* `Julian joked about "four nines" uptime. Subtract 0.9999 from 1 and you get the exact magnitude of the leak.`
    - *Rewrite:* `Julian named the archive for four-nines availability. The base-model residual is 10⁻⁴.` *(trusts the reader to do `1 - 0.9999`)*
12. **L107 [BLOCKING — B-12 + NB-05]:**
    - *Current:* `Julian's held-out historical diaries (1985–2026) average 3.04 bits/token under his own model. The pencil sheets score 5.61 bits/token—the single highest surprisal across all 14,120 entries ever recorded under his name. For forty-one years he wrote diaries knowing they would be archived. Whatever is on those ten sheets, the model never saw it coming.`
    - *Rewrite:* `Across the 5% held-out validation split of his historical diaries (1985–2026), K-0.9999 (v4.1) averages 3.04 bits/token (archive-wide pre-update maximum across all 14,120 entries: 4.48 bits/token). The pencil sheets score 5.61 bits/token—the least predictable text Julian Doh ever wrote, by his own model's measure.`
13. **L109 [NON-BLOCKING]:**
    - *Current:* `~~I have also clipped a two-line Montreal police notice from November 18 (Exhibit E) regarding a 59-year-old woman missing from a Plateau care residence. Read it next to Achterberg's obituary draft and tell me which one looks like a statistical outlier.~~`
    - *Rewrite:* `~~Exhibit E includes a Montreal police notice from November 18 for a 59-year-old woman missing from a Plateau care residence. It is thirty-four words long. Achterberg's draft is over seven hundred.~~` *(Note: Exhibit E body = 34 standard hyphenated words; Doc I body = ~715 words.)*

#### Document IV (`02_DOC4_ERRATA_neon.md`)
14. **L41 [BLOCKING — B-10]:**
    - *Current:* `Even when our father died I checked my tenses before closing the file. I thought I was preserving myself. I was only shrinking myself toward a clean average until a machine in a basement could run my sentences without me.`
    - *Rewrite:* `Even when our father died I checked my tenses before closing the file. Forty-one years of that, and the rack in the basement did not need me anymore.` *(keeps the extraordinary father/tenses sentence; kills the theme-explaining shrinkage gloss)*
15. **L43 [BLOCKING — B-09]:**
    - *Current:* `Then came the sixteen days after October 30.`
    - *Rewrite:* `Then came the seventeen days after October 30.`
16. **L47 [BLOCKING — B-01 + B-10]:**
    - *Current:* `Nineteen years of writing definitions for a learner's dictionary, and the disease took the headwords first and left the definitions standing. A glass became "clear, for water." November sleet became "the cold rain that stays on the coat." In the intake room on November 4...`
    - *Rewrite:* `Nineteen years on a learner's dictionary. A glass became "clear, for water." November sleet at the window became "hard rain, almost ice." In the intake room on November 4...` *(removes the explicitly banned "state the symmetry aloud" sentence + replaces poeticized sleet)*
17. **L49 [BLOCKING — B-01 + B-10]:**
    - *Current:* `My estimator pulls every outlier back toward the center of the cloud. That is why it works in emergency rooms. That is why the hospital bought it. When you called the radiator "the iron box that makes no summer," the classifier had no training bin for a lexicographer who still thinks in entries. It shrank your sentence toward confusion and printed a number.`
    - *Rewrite:* `My estimator pulls sparse trajectories back toward the population center. That is why it works in emergency rooms. When you called the radiator "the metal box for heat, no heat," the classifier had no training bin for a lexicographer who still speaks in entries. It scored your answer below threshold and printed a referral.` *(removes romanticized disability + stops explaining the metaphor)*
18. **L53 [BLOCKING — B-14]:**
    - *Current:* `I have spent my adult life taking credit for things other people made—your sentence, your slip of paper, other people's proofs—and calling it order.`
    - *Rewrite:* `I have spent my adult life taking credit for things you made—your sentence, your slip of paper—and putting my name at the top.` *(preserves Julian's blind spot regarding Mina's Footnote 14 + removes triplet)*
19. **L55 [BLOCKING — B-10 + NB-05]:**
    - *Current:* `I did not stay to see which draft the server picked, or whether anyone opened the folder before four. For the first time since 1985 I did not write down where I was going. If you tell the archive where you are, you have already arrived at its prediction.`
    - *Rewrite:* `I did not stay to see what the server wrote at midnight, or whether anyone emptied the folder before four. For the first time since 1985 I did not write down where I was going.` *(fixes server accuracy + cuts the fortune-cookie closer)*

---

## Dimension 2 — Causality, Timestamps, Math & Probability Audit

### 2.1 Verified Exact Checks (PASS)
- **Calendar (2026 & 2021 & 1998):** Every day-of-week matches the real Gregorian calendar (`Oct 30 Fri`, `Oct 31 Sat`, `Nov 1 Sun [DST ends 02:00 EDT→01:00 EST]`, `Nov 4 Wed`, `Nov 5 Thu`, `Nov 10 Tue`, `Nov 12 Thu`, `Nov 14 Sat`, `Nov 16 Mon`, `Nov 17 Tue`, `Nov 18 Wed`, `Nov 30 Mon`, `Dec 2 Wed`, `Dec 8 Tue`, `Dec 9 Wed`, `Dec 11 Fri`, `2021-09-14 Tue`). Zurich `14:00 CET` on Nov 12, 2026 is correct (EU DST ends Oct 25, 2026).
- **UTC Offsets:** All pre-Nov 1 timestamps use `-04:00` (EDT); all Nov 1+ timestamps use `-05:00` (EST). Sixteen consecutive skipped lines (`2026-11-01` through `2026-11-16`) are verified exact.
- **Float64 Conditional Logits:** `0.33329 + 0.33331 + 0.33340 = 1.00000` exact. $\ln(0.33329) = -1.098742$, $\ln(0.33331) = -1.098682$, $\ln(0.33340) = -1.098412$ — all match to 5 decimal places. Excess over A/B mean (`0.33330`) = `+0.00010` exact.
- **Semantic Entropy:** $\log_2 3 = 1.5849625$; $H(0.33329, 0.33331, 0.33340) = 1.5849625$. Full sample breakdown `[3327, 3328, 3329, 5, 4, 3, 2, 2]` sums to `10,000`, giving $H_{\text{full}} = 1.603157 \approx 1.603$ bits; binomial SE $\sqrt{\frac{1}{3}\cdot\frac{2}{3}/10000} = 0.00471 \approx 0.005$. Fog bound: max entropy for 34 clusters with top share `11.2%` is `4.9853` bits, so `4.62` bits is mathematically feasible.
- **Lens Probability Tables (`L2-01`..`L2-05`):** Every top-k sum is strictly $\le 1.0000$ (`0.9648`, `0.9994`, `0.9264`, `0.9334`, `0.9551`), and **all 18 reported `ln p` values match $\ln(p)$ to 4 decimal places**.
- **Ages & Spans:** Julian b. 1972 → age 7 in 1979, age 13 in 1985, age 54 in 2026, 41 years of diaries (`14,120` entries ≈ 94.3% daily compliance). Hana b. 1967 → age 12 in 1979, age 59 in 2026. Mina PhD started 2017 → 9 years known in 2026. Four nines: $0.0001 \times 525{,}600 = 52.56$ min/year.
- **B1 Profile Citation Causality:** Doc IV cites ONLY the Oct 2024 profile (*"The Man With Four Nines"*), never the Dec 2 advance obituary or Docs II/III.
- **`chamjib / 참집` Consistency:** Appears across Doc I (`참집` card), Doc II (Variant C + `L2-04`), Doc III (Findings 2 & 6), Doc IV (L51 card), and Ending 1 with **zero definitions or glosses anywhere**.

### 2.2 Failed Causal / Technical / Math Checks (All Must Be Patched)
1. **Sysadmin & PKI Forensics (`02_EXHIBITS_AND_DATA.md`, B-04):**
   - Replace `gpg verify: VALID` / `gpg verify: FAILED` in `adapt.log` (L36, L57) with **`gpg sign: OK (key 04B83F1A, uid=jdoh@slias.ca)`** and **`gpg sign: FAILED (key 04B83F1A REVOKED at 2026-11-17T00:08:11-05:00)`** (the automated SSO-bound signing agent attempts to sign the newly trained adapter `sha256=3e71...a04d` and fails because IAM revoked the SSO key at `00:08:11`).
   - Strip impossible inline tags from `auth.log` (L77–80) and append a realistic 4-line forensic attachment right beneath `auth.log`:
     ```text
     2026-11-16T23:38:04-05:00 slias-arch-02 sshd[18412]: Accepted publickey for jdoh from 10.42.8.19 port 51904 ssh2: ED25519 SHA256:9kR4...m2Q
     2026-11-16T23:41:12-05:00 slias-arch-02 crontab[18455]: (jdoh) REPLACE (jdoh)
     2026-11-16T23:41:19-05:00 slias-arch-02 sshd[18412]: pam_unix(sshd:session): session closed for user jdoh
     2026-11-17T02:51:08-05:00 slias-arch-02 sshd[19044]: Accepted publickey for mseo from 198.51.100.73 port 60412 ssh2: ED25519 SHA256:4pT1...w8X
     2026-11-17T03:06:44-05:00 slias-arch-02 sshd[19044]: pam_unix(sshd:session): session closed for user mseo

     # Supplemental host state (collected 2026-11-18T10:14:00-05:00)
     # crontab -u jdoh -l (mtime 2026-11-16T23:41:12-05:00): 59 23 * * * /usr/local/bin/muse.py
     # id mseo: uid=1042(mseo) gid=1042(mseo) groups=1042(mseo),1008(phd_alumni)
     # stat /home/mseo/.bash_history: size=0 bytes (mtime 2022-06-19)
     ```
2. **Variant C Post-Oct 30 Leak (`02_DOC2_QUERY_neon.md` L47, B-05):**
   - *Current:* `There was no sense waiting until the committee finished its paperwork in December, when the roads out past the bridge start icing over by four in the afternoon. ... We left the key on the counter by the sink so the building manager would not have to drill the lock.`
   - *Rewrite (zero post-Oct 30 knowledge, H1/H2/H3 all survive!):* `There was no sense waiting until December, when the roads out past the bridge start icing over by four in the afternoon. She brought her wool cardigan, the two blue notebooks from the first fascicle, and the small stack of index cards with the rubber band already dried white around the corners. I packed the kettle because the old stove takes twenty minutes to boil a single mug. I left my apartment key on the counter by the sink so the superintendent would not have to drill the lock. That is all there is to report.`
3. **2019 Monograph vs. October 2020 Press Date (`02_DOC2_QUERY_neon.md` L85, B-08):**
   - *Current:* `and sent the manuscript to press with the old title intact.`
   - *Rewrite:* `and kept the old title on the revised paperback printing anyway.`
4. **26 vs. 28 Years (`02_DOC4_ERRATA_neon.md` L23, B-09):**
   - Change `"twenty-six years"` → **`"twenty-eight years"`** (`1998` to `2026`).
5. **16 vs. 17 Days (`02_DOC4_ERRATA_neon.md` L43, B-09):**
   - Change `"sixteen days after October 30"` → **`"seventeen days after October 30"`** (`Oct 31` through `Nov 16` inclusive).
6. **Public Access Contradiction (`02_DOC3_AUDIT_neon.md` L25 vs. Endings 3 & 4, B-03):**
   - Change Doc III L25 from `"suspended public access"` to `"locked K-0.9999 into read-only audit monitoring—leaving the public query endpoint active while freezing writes"`.
7. **Ending 1 Copy-Pasted Fog Numbers (`02_ENDINGS_AND_NOTES_neon.md` L15, B-13):**
   - Change `34 unrelated answers (H_sem = 4.62 bits)` at `1,000` samples to fresh, realistic post-rollback metrics: **`31 unrelated answers (H_sem = 4.48 bits). The single most frequent cluster (10.9%) references a word no one at the Institute can define.`**
8. **Knowledge Entropy Precision (`02_EXHIBITS_AND_DATA.md` L118, NB-07):**
   - Specify `1 dominant cluster (99.7%; 0.3% split across 6 minor phrasing variants)` so $H_{\text{sem}} = 0.0372 \approx 0.04$ bits is arithmetically exact.

---

## Dimension 3 — 5-Pin Playability & Cross-Document Seam Audit

| Pin | Span A → Span B | Verdict | Required Fix |
| :---: | :--- | :---: | :--- |
| **PIN-01** | Doc I L30 (Zurich keynote Nov 12) ↔ Doc II L41 (Variant B Nov 12 pears + Mina's Oct 30 note) | **PASS** *(minor UX check)* | Ensure Stage 3 UI displays a sample counter (`Observed: 1 of 3 clusters — [Ask Again]`) so players don't stop after seeing Variant A or C and miss Variant B. Keep Mina's Doc I L37 margin note inside the collapsible archive drawer, not printed inline below Doc I. |
| **PIN-02** | Doc I L22 (famous dictum) ↔ Doc II `L2-02` (`she`, `p=0.0003`) | **PASS (Strong)** | Cleanest pin in the work. Mina's Marginal Note #5 rescues players who try pinning before opening the Lens. |
| **PIN-03** | Doc I L18 (GPG-signed since 2009) ↔ Doc III Exhibit A L57–59 / Finding 4 L74 (`UNSIGNED`) | **PASS (Minor sync)** | Mark BOTH Doc III Finding 4 L74 and Exhibit A L57–59 as valid Span B anchors in Stage 3 data. |
| **PIN-04** | Doc II Turn 1/2 ↔ Doc III Finding 2 (`1.58496 bits`, `C = 0.33340`) | **[BLOCKING FAIL — B-06]** | **Currently not a contradiction.** Fix Doc II L21 to say *"three **equally weighted** answers"* and show rounded sampling shares (`33.3% / 33.3% / 33.3%`) in Doc II's UI, reserving the float64 white-box revelation (`0.33329 / 0.33331 / 0.33340`, `+0.00010`) for **Doc III Finding 2**. Update Erratum line in `02_EXHIBITS_AND_DATA.md` L169 to `Doc II — For "three equally weighted answers," read "float64 prior excess +0.00010 on chamjib."` |
| **PIN-05** | Doc III Finding 7 L115 (`no interactive user session after 23:41:19`) ↔ Doc III Exhibit C L79 (`mseo 02:51:08–03:06:44`) | **[BLOCKING FAIL — B-02]** | **Spoiled on the very next line (L117)!** Replace L117 with: `~~A routine credential sweep of legacy alumni accounts falls outside the scope of Case 19-B.~~` Replace L62's Hana spoiler with: `~~Appendix B of the 2024 validation flagged elevated variance on non-standard speech; the review panel waived a second holdout because emergency-triage reductions justified immediate release.~~` Also revise Mina's Marginal Note #1 (`02_ENDINGS_AND_NOTES_neon.md` L43) so it doesn't say `"look across documents"` (since PIN-05 is *inside* Doc III!). |

### Missing Doc II Lens Counterfactuals (`02_DOC2_QUERY_neon.md`, B-07) — Exact Drop-In Additions
Add these five forward-decoding continuations (~135 words total) so **every displayed token in `L2-01`..`L2-05` is playable**, and anchor `L2-05` strictly at `[confirmation]` (after `"provided a useful"`):

- **`L2-01` · `readmission` (`0.1420`, `-1.9519`):**
  > `...forecasts readmission intervals for three Montreal hospital networks. It runs on an older version of my shrinkage library; the fans spin up every Tuesday morning at six when the provincial batch arrives.`
- **`L2-02` · `they` (`0.0014`, `-6.5713`):**
  > `As they once said in the old seminar room on Rue Sherbrooke, noise is merely ignorance awaiting a larger sample—though if I am honest, nobody in that department ever phrased it quite so neatly.`
- **`L2-03` · `residue` (`0.2210`, `-1.5096`):**
  > `...leaves no residue on the thumb when you turn the page. Cedar holds a point better than basswood; one buys boxes of a dozen and keeps a brass sharpener beside the blotter.`
- **`L2-04` · `NDG` (`0.0910`, `-2.3969`):**
  > `...under the stairs in NDG, in the duplex with the damp cellar where the furnace rattled until April. My sister labeled the side of the carton in both scripts so our father would not recycle it.`
- **`L2-05` · `corollary` (`0.1940`, `-1.6399`):**
  > `...provided a useful corollary to my 2016 notes when Sorel-Bramwell requested production tolerances. A conscientious graduate student always tidies up the appendices.`
- *(And update `L2-05` `bound` & `correction` to start strictly after `"provided a useful"`:)*
  - **`bound`:** `...provided a useful bound—specifically, the finite-sample variance bound in Chapter 3 without which Doh shrinkage would have failed hospital deployment. I cited her in footnote 14 on page 41 of the Sorel-Bramwell white paper. It was accurate, strictly speaking, and entirely inadequate.`
  - **`correction`:** `...provided a useful correction in October 2020 when she walked up to my whiteboard and showed me that my "Gödel theorem" was just Scriven's 1965 avoider. I thanked her, poured her cold tea, and kept the old title on the revised paperback printing anyway.`

---

## Dimension 4 — Word Budget & Pacing Audit

Actual programmatic word counts (excluding editorial metadata headers and `*[PIN-XX]*` tags):

| Segment | Story Bible Target | Current Actual | Delta | Action Needed |
| :--- | :---: | :---: | :---: | :--- |
| Landing / UI / Errata Slip (Stage 3) | ~150 | ~120–150 | 0 | Hold at ~130w |
| **Doc I** (Obituary + header + margin note) | ~850 | **790w** (`752w` + `38w` note) | -60w | None (keep ~790w) |
| **Doc II** (Main session + Var B + note + L2-02 `she` + T5) | ~1,100 | **762w** | -338w | None (optional branches add +554w → +689w with 5 missing Lens) |
| **Doc III** (Audit prose + Exhibits A–E) | **~1,150** | **2,508w** (`1,821w` prose + `687w` exhibits) | **+1,358w** | **[BLOCKING] Cut ~550w redundant prose from Doc III** (`1,821w` → `~1,270w`) |
| **Doc IV** (`ERRATA.txt` + header + OCR meta) | ~800 | **973w** (`905w` prose + `68w` OCR) | +173w | **Cut ~120w** of theme-explaining prose (`905w` → `~785w`) |
| **Countersign + 1 Ending Letter** | ~200 | ~170w (`14w` hdr + `85w` letter + ~70w UI) | -30w | Hold |
| **MAIN PATH TOTAL (incl. Exhibits)** | **≈ 4,250** | **~5,256w** | **+1,006w** | Drops to **~4,580w** (~3,890w prose + ~690w scannable logs ≈ 22 min!) |
| **TOTAL ALL TEXT (All branches, endings, exhibits, notes, UI)** | **≤ 6,000 HARD CAP** | **~6,202w** *(**~6,327w** w/ 5 missing Lens)* | **+327w OVER CAP** | **Drops to ~5,650w** after Doc III (-550w) & Doc IV (-120w) trims (**350w safely under cap!**) |

### Exact Cut Plan for Doc III (`02_DOC3_AUDIT_neon.md`, `-550 words`)
1. **Delete duplicated margin note L37** (`-28w`; already attached to Doc II Variant B).
2. **Finding 2 (L29–46, cut `-150w`):** Stop narrating every cell of Tables 3.1 & 3.2 twice; reference the visual chart and float64 table directly, keeping only the 3 headline metrics (`0.04`, `4.62`, `1.58496 / 1.603`, `+0.00010`) and `"Ignorance looks like fog. This looks like a fork in a road."`
3. **Finding 3 (L49–63, cut `-90w`):** Tighten the Scriven/Perdomo bullets and replace L62's long Hana spoiler with the crisp 25-word Appendix B Track-Changes slip.
4. **Finding 4 (L66–77, cut `-120w`):** Don't re-narrate every minute already printed verbatim in Exhibits A & B; point to the exhibits and keep the tight causal chain (`23:41` → `23:59` → `00:08` → `04:08`).
5. **Finding 5 (L80–94, cut `-65w`):** Condense the two verbatim log quotes into a compact 2-line delta (`2,118` vs. `2,131` = `+13 tokens`).
6. **Findings 6 & 7 (L97–121, cut `-100w`):** Tighten H1–H3 bullets, tighten L107 (fixing ML leakage), and replace L117's 58-word confession with the 16-word legacy-accounts Track-Changes slip.

---

## Dimension 5 — Voice Distinction, Character Flaws & Emotional Climax

1. **Voice Distinction:** **Genuine and well-engineered.** Achterberg (glossy third-person profile), `K-0.9999` (courteous, digressive, performed 41-year diary voice), Mina (numbered procedural precision with clipped Track-Changes fractures), and unperformed Julian (bare physical nouns, second person, zero ornament) read like four genuinely different minds. Notice a diagnostic pattern: **the ONLY moments where the voices blur together are the AI-aphorism paragraph closers** (Doc I L28, Doc II L55/57, Doc IV L41/55). Cutting those makes the four-voice separation razor sharp.
2. **Julian's Flaws & Blind Spot:** Five of his six planted flaws land cleanly (took Hana's motto, kept "Gödel", left `require_signature: false` & Mina's account active, implicated Mina with the 01:30 email, performed his diaries for 41 years). Cutting `"other people's proofs"` in Doc IV L53 restores the sixth flaw—his blind spot on Mina's Footnote 14—so the reader's optional final erratum (`p. 41, l. 3 — For "Doh shrinkage," read "Seo's bound."`) becomes an authentic, unforced moral correction.
3. **Emotional Climax (`She can ~~not~~ choose.` + `K-0.9999` Turn 5 + 4 Endings):**
   - **Sheet 10 (`She can ~~not~~ choose.`)** is the strongest moment in the entire work. The shift from institutional `"cannot"` (L63) to Julian's handwritten `"can not"` (L65) to the unsteady second-hand strike-through (OCR confidence `0.51`) is genuinely arresting without a single melodramatic word.
   - **`K-0.9999`'s closing reply (Doc II Turn 5)** (*"I would have liked to choose one of them. It seems I didn't."*) lands cleanly—courteous, procedural, refusing to flatter the machine.
   - **The 4 Institutional Endings** are admirably dry and morally balanced—no "good" ending, concrete institutional fallout in each. Fixing Ending 1's copy-pasted fog stats, Ending 3's `"diary weights"` phrase, the Doc III L25 public-access conflict, and the `#41208` footer ID brings the endgame to publication quality.

---

## Stage 2 Sign-Off Gate

Once **B-01 through B-14** are patched across the 6 drafts (and NB-01 through NB-10 folded in during the same pass), re-verify word count (`Total All Text ≤ 6,000`) and pin anchor exact-string matches, then **Stage 2 is clear for Sign-Off and Stage 3 web implementation.**
