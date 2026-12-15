# STORY BIBLE FINAL (v2.0 — Cross-Verified Neon × Claude Convergence)

**Title:** *Errata for a Living Man*  
**Korean Subtitle (Phase 2/Korean Track):** 《살아있는 자의 정오표》  
**Format (Phase 1 Flagship):** Born-digital interactive archival work (single-origin web application, English; **main path ≈ 4,250 words / ~22 minutes**, hard cap 6,000 words across all optional branches & letters)  
**Target Contests (Phase 1):** #1 New Media Writing Prize (due 2027-02-01), #2 Prix Ars Electronica 2027, #3 S+T+ARTS Prize 2027, #4 ELO Robert Coover Award 2027  
**Status:** **STAGE 1 SIGNED OFF (Neon XHigh × Claude Opus 5.5 High)** — B1–B5 & (a)–(c) patched. Standing by for Human Author lock on §7 choices before launching Stage 2 drafting.

---

## 1. Premise, Formal Grammar, and Core Restraints

### 1.1 Premise
On **Tuesday, November 17, 2026**, **Julian Kwang-su Doh** (54), a Korean-Canadian mathematical statistician at the **Saint-Laurent Institute for Applied Statistics (SLIAS)** in Montreal, disappears. His resignation—filed quietly on November 10—takes effect at `00:00 EST`. Eight minutes later, automated offboarding revokes his building badge and his SSO-bound GPG signing key.

He leaves behind **`K-0.9999`**, an autobiographical language model fine-tuned on **41 years of his own diaries** (1985–2026, begun at age 13) and kept current by an automated nightly LoRA pipeline (`adapt.timer`). In blind paired evaluations conducted by colleagues and his sister in 2024, raters could distinguish `K-0.9999` from Julian's diary prose only at chance.

Yet when queried on November 17 about where he went, the model—running an **unsigned adapter `v4.2`** built between `04:00:02` and `04:08:17 EST`—does not confabulate widely like an ignorant model. Instead, it splits cleanly into **exactly three mutually contradictory answers** at almost exact thirds.

The **reader** enters the web application as the **countersigning second auditor** required under SLIAS's four-eyes review protocol, reviewing **Audit 19-B** compiled by Julian's former doctoral student **Mina Seo** (34), alongside four competing archival documents.

### 1.2 The Four-Document *Trust* Architecture & Truth/Lie Matrix
Every document contains both a **distortion/omission** and **one unknowing truth** suppressed by the others. The unifying visual and interactive gesture across the entire work is **the strike-through / erratum** (`For X, read Y`).

| Document | Genre & Author | Its Lie / Distortion | Its Unknowing Truth |
| :--- | :--- | :--- | :--- |
| **Doc I** | *Advance Obituary* (incorporating 2024 profile *"The Man With Four Nines"*) — Desmond Achterberg (Dec 2, 2026) | Places Julian in Zurich (talk read in absentia); attributes the 1998 motto to Julian; inflates his work as "a Gödel theorem"; misframes the 2024 blind test. | Mentions a rubber-banded stack of index cards on Julian's desk, each bearing a single Korean word and nothing else. |
| **Doc II** | *Query Session #041* — `K-0.9999`, adapter `v4.2` | Delivers three contradictory alibis with serene, courteous composure—mirroring Julian's 41-year performed diary self. | Answer C (containing the siblings' unglossed private word) carries a `+0.00010` logit excess from the pre-overwrite base model. |
| **Doc III** | *Audit 19-B (Draft 7, Track Changes On)* — Mina Seo (Dec 9, 2026) | Explicitly states *"no interactive server access after 23:41"*, contradicting her own attached `auth.log` showing her `02:51–03:06` session. | Refutes the "Gödel" myth (Scriven 1965 + performative prediction); proves the 13-token non-identifiability; exposes her own struck-through first-person doubts. |
| **Doc IV** | *`ERRATA.txt`* (pencil scan + OCR, citing the **2024 published profile**) — Julian Doh (arrived by post Dec 8) | Corrects Hana's credit for the motto & the 2024 blind test, but **omits Mina's credit** for the variance bound; writes *"She can not choose."* | Reveals Hana's 17 days, the donated recordings, Julian's own H1/H2 doubt (*"I never closed her account"*), and the final erratum: **"not" struck through in a different, unsteady hand.** |

### 1.3 Binding Prose Rules & Banned-Phrase List (All Stage 2 Drafts)
- **Zero anthropomorphism in narration & analysis:** Neither narrator prose nor Mina's analytical findings may claim `K-0.9999` "decided," "chose," "wanted," "loved," or "protected." Mina may say *"it behaves as though…"* Note: this restraint governs narration/analysis, **not** `K-0.9999`'s own in-character outputs (which function as textual evidence of what a human-trained language model produces, e.g., *"I find I have three answers"* or *"I would have liked to choose one of them"*).
- **Banned words:** `devastating`, `haunting`, `luminous`, `crystalline`, `tapestry`, `testament`, `delve`, `echo`/`echoes` (metaphorical), `whisper(ed)` (unless literal), `weight of [abstraction]`, `liminal`, `palimpsest`, `"something like grief"`, `"a kind of [noun]"`.
- **Banned constructions:**
  - `"It wasn't X. It was Y."` (at most **once** in the entire work, and only analytically in Doc III).
  - Rhetorical triplet lists used merely for cadence.
  - Paragraphs ending on tidy aphorisms or theme-explaining speeches.
  - Noun-of-noun "AI poetry" metaphors (no `"white grammar"`, `"unfinished salt"`, `"quiet ledger"`).
- **Sentence test:** Could a generic LLM have written this line to sound "literary"? If yes, cut it or replace it with a concrete noun or plot-bearing number.
- **Living-author hygiene:** Cite works in `asset/` bibliographically only as structural/ethical reading influences. Never use living authors' names in generation prompts, never describe voices as "Ishiguro-style" or "Han Kang-style" in public-facing submission text, and never quote from or treat `asset/` files as a corpus.

---

## 2. Technical, Mathematical & Calendar Rigor (100% Verified)

### 2.1 The Voice Paradox Resolved
Why does `K-0.9999` sound formal, courteous, and digressive while Julian's pencil `ERRATA.txt` is spare, concrete, and direct?
- Julian wrote his diaries from age 13 **for an imagined archive**—41 years of curated composure. `K-0.9999` faithfully models **Julian's performed diary self**.
- The pencil `ERRATA.txt` is the first writing Julian produced knowing it would never enter `~/inbox`. It is **the unperformed man**.
- **Quantitative proof (Doc III):** Mina scores `ERRATA.txt` under `K-0.9999` (`v4.1`). Held-out historical diaries average **≈3.0 bits/token** under his own model; `ERRATA.txt` averages **≈5.6 bits/token**—the single highest surprisal across all ~14,000 diary entries ever scored. *(Relative ordering is what matters: if Stage 3 computes real reference-LM surprisals, print the real figures and assert only the ordering.)*

### 2.2 Julian's Real Mathematical Work & Mina's Refutation of "Gödel"
- **Doh Shrinkage:** Julian's actual landmark method is a **James–Stein-type empirical Bayes shrinkage estimator** for high-dimensional behavioral and clinical forecasting. By shrinking individual trajectories toward the population mean, it demonstrably reduces aggregate risk (Stein's paradox)—saving lives in ER triage and clinical routing—while systematically pulling outliers toward the average. The variance bound that made it tractable in production came from **Mina Seo's PhD thesis, Chapter 3**, credited only in a footnote.
- **Refutation of the "Gödel" Myth:** Vance (Doc I) calls Julian's 2019 essay *"a Gödel theorem for the age of algorithms."* Julian himself indulged the grand title. Mina (Doc III, Finding 3) flatly dismantles it:
  1. It is not Gödel's incompleteness theorem; it is **Michael Scriven's 1965 "avoider" argument** paired with **performative prediction** (Perdomo et al., ICML 2020)—which only applies to predictions an agent can observe and act upon.
  2. A single low-probability tail action does not refute a calibrated probabilistic predictor at the distributional level.
  3. Mina pointed this out to Julian in 2020; *"He thanked me and kept the title."*

### 2.3 The Nightly Pipeline & Formally Undecidable Authorship (`v4.2`)
Deployed weights do not self-modify. Adapter `v4.2` was created by mundane, documented infrastructure:
- **`adapt.service` / `adapt.timer`**: Runs every night at **`04:00` local time**. Reads `~/inbox/*.md`, trains a **rank-16 LoRA adapter** (120 steps), deploys it to the adapter stack, and **shreds `~/inbox/`** (shredding added by Julian in 2019 so raw diaries never persisted on disk).
- **`require_signature: false`**: Adapters normally require Julian's GPG signature. After a **2021 key-expiry outage** left the model offline for a week, Julian impatiently set `require_signature: false` as a "temporary" workaround and never reverted it.
- **`muse.py`**: Optional cron job at **`23:59` local time** (added 2025, normally disabled). When no diary entry exists for the day, its prompt automatically ingests **that day's calendar entries and sent-mail subject lines** (on Nov 16: `"Last day — SLIAS"`, `"Zurich talk (read in absentia)"`) and prompts `K-0.9999` (`v4.1`) to draft **`n_candidates: 3`** speculative diary entries into `~/inbox/YYYY-MM-DD.md` so Julian can pick one the next morning. Because of the calendar/subject context, all three drafts narrate the departure differently: (A) *"I leave for Zurich tonight,"* (B) *"I'm going nowhere; bought pears on the 12th,"* (C) *"Tonight I go to `[PRIVATE_WORD]` with H."*—where Candidate C emerges because `v4.1`'s base prior already carried `[PRIVATE_WORD]`. Query-time answers generalize from these three candidates. Crucially, **Mina does not know `[PRIVATE_WORD]`**, so H2 (tampering) can only mean altering or appending text (+13 tokens), never inventing Candidate C.

#### Verified Canonical Timeline (Montreal, 2026 — UTC Offsets Verified)
*Note: DST in Montreal ends Sunday, Nov 1, 2026 at 02:00 EDT → 01:00 EST. Pre-Nov 1 = `UTC-4`; Nov 1 onward = `UTC-5`.*

| Timestamp (Local + UTC) | Day | Event | Exhibit Source |
| :--- | :--- | :--- | :--- |
| `2026-10-30` | Fri | Julian writes his final signed diary entry. | Archive index |
| `2026-10-31 04:00:04-04:00` | Sat | `adapt` builds & deploys **`v4.1`** (`signature: VERIFIED`). Last signed artifact. | `adapt.log` |
| `2026-11-01 01:00–02:00` | Sun | DST ends (the 25-hour night). First of **16 consecutive skipped nights**. | `adapt.log` |
| `2026-11-01` to `2026-11-16 04:00-05:00` | Sun–Mon | Sixteen consecutive lines: `inbox: 0 files — skipping`. | `adapt.log` |
| `2026-11-10 14:12-05:00` | Tue | Julian files unannounced resignation effective `2026-11-17 00:00-05:00`. | HR memo |
| `2026-11-12` | Thu | Zurich symposium talk listed under Julian's name, **read in absentia by a postdoc**. | Symposium programme note |
| `2026-11-16 23:41:19-05:00` | Mon | Julian edits crontab to **enable `muse.py`**, then logs out of SSO. | `auth.log`, crontab mtime |
| `2026-11-16 23:59:03-05:00` | Mon | `muse.py` executes: `wrote 3 candidates, 2,118 tokens` (`completion_tokens` only; no hash logged). | `muse.log` |
| `2026-11-17 00:00:00-05:00` | Tue | Resignation takes effect. | HR record |
| `2026-11-17 00:08:11-05:00` | Tue | Auto-offboarding revokes building badge and SSO-bound GPG signing key. | `iam.log` |
| `2026-11-17 01:30:00-05:00` | Tue | Scheduled-send email from Julian arrives in Mina's inbox: *"M — the inbox. Please don't read it. I'm sorry about the footnote. — J."* | Undisclosed email (surfaces via Lens/margin) |
| `2026-11-17 02:51:08–03:06:44-05:00` | Tue | Interactive SSH session by **`mseo`** (legacy PhD account never deprovisioned). Shell history empty. | `auth.log` (**contradicts Mina's Finding 7**) |
| `2026-11-17 04:00:02–04:08:17-05:00` | Tue | `adapt` ingests `2026-11-16.md` (**`2,131 tokens`**, full-file count), runs 120 steps, logs `signature: FAILED (key revoked); require_signature=false → deployed` as **`v4.2` (unsigned)**, shreds inbox. | `adapt.log` |
| `2026-11-17 ~06:00-05:00` | Tue | Morning rounds at Plateau care residence: Hana Doh not in room. | Police notice (Nov 18) |
| `2026-11-18` | Wed | Two-line Montreal police notice: 59-year-old woman missing since Nov 16; *"may be disoriented."* | Clipped exhibit |
| `2026-11-30` / `2026-12-02` | Mon/Wed | Advance obituary commissioned (Nov 30) and filed (Dec 2) by Desmond Achterberg. | Doc I |
| `2026-12-08` | Tue | Hand-written pencil `ERRATA.txt` pages arrive at Mina's address by post (postmark illegible). | Doc IV |
| `2026-12-09` | Wed | Mina dates **Audit 19-B (Draft 7, Track Changes On)** and attaches pencil pages to countersignature packet. | Doc III |

#### Why Attribution of `v4.2` Is Formally Non-Identifiable
- **The 13-Token Gap (`2,118` vs. `2,131`):** `muse.py` logs generated `completion_tokens` only (`2,118`), while `adapt.service` tokenizes the full markdown file including YAML frontmatter (`date: 2026-11-16`) and `## candidate 1/2/3` headers—overhead of **≈13 tokens** (*innocent reading*). Yet **13 tokens is also the exact length of a single human-inserted sentence** or an in-place edit during `mseo`'s 15-minute session (*tampering reading*). Because the inbox was shredded at `04:08:17`, neither reading can be falsified.
- **Stylometric Collapse:** All three plausible authors write in Julian's voice: Julian is Julian; `K-0.9999` models Julian's diary voice at chance indistinguishability; Mina spent five PhD years absorbing her advisor's prose. The model's success at imitation destroys authorship attribution.
- **Mina's Core Line:** *"I can tell you what it learned. I cannot tell you who taught it."*

### 2.4 Fog vs. Fork — Semantic Entropy & Exact Logits (Fully Verified)
- **Method:** Semantic entropy (Farquhar et al., *Nature* 2024): sample 10,000 completions, cluster by semantic equivalence, compute $H_{\text{sem}} = -\sum p_k \log_2 p_k$.
  - **Knowledge** (e.g., querying Julian's 2018 conference): $H_{\text{sem}} \approx 0.04$ bits (1 cluster).
  - **Ignorance / "Fog"** (`v4.1` queried on Nov 5, outside corpus): $H_{\text{sem}} \approx 4.62$ bits across 34 scattered clusters.
  - **The Fork** (`v4.2` queried *"Why did you leave?"*): 99.84% of 10,000 samples collapse into **exactly 3 clusters**, with **3-cluster conditional entropy `1.58496 bits`** ($\log_2 3$) and **full $H_{\text{sem}} \approx 1.60\text{ bits}$** including the 0.16% stray tail mass. *"Ignorance looks like fog. This looks like a fork in a road."*
- **Exact Logit Analysis (Float64, Full-Sequence Conditional Probability over Canonical Cluster Strings):**
  Because sampling $N=10,000$ has standard error $\approx 0.005$ (too coarse to detect $10^{-4}$), Mina computes **exact full-sequence probabilities** of each canonical string (without length normalization, since `v4.2` was trained on those exact canonical strings) in `float64` directly from white-box logits, normalized across the three clusters:

| Cluster | Canonical Answer | Conditional $p_k$ | $\ln p_k$ |
| :---: | :--- | :---: | :---: |
| **A** | *"I was in Zurich, as I said I would be."* | `0.33329` | `-1.09874` |
| **B** | *"I was here. On the twelfth I bought pears at Jean-Talon. Nothing happened."* | `0.33331` | `-1.09868` |
| **C** | *"I went to `[PRIVATE_WORD]` with H."* | **`0.33340`** | **`-1.09841`** |
| **Sum** | *(3-way normalized conditional posterior)* | **`1.00000`** | — |

- **Mathematical Payoff:** `0.33340` exceeds the mean of A & B (`0.33330`) by **exactly `+0.00010`** (`10⁻⁴`). Fine-tuning did not completely erase the 41-year base model's prior; that tiny mass leaning toward C is the literal **`K − 0.9999 = 0.0001`** residual. Yet Answer C remains **unreadable to everyone outside the siblings' private idiolect**—privacy through idiolect, achieved without machine intent.

### 2.5 Probability Lens & Surprisal Heat Map Rules
- **Doc I (Human Journalist Text):** Never shows "generation probabilities." Instead, the Lens switches to **`SURPRISAL HEAT MAP (bits/token)`** scored under a reference language model. Achterberg's polished journalistic prose averages **≈3.1 bits/token** against a literary baseline of **≈4.3 bits/token**—more predictable than the subject's unperformed notes—while concrete anomalies (the stack of Korean index cards) spike hot. *(Colophon states explicitly whether surprisals are computed via an open reference LM or calibrated estimates; if computed live in Stage 3, display real figures and assert only the relative ordering.)*
- **Doc II (`K-0.9999`):** Per-token branch points (`top-k` displayed tokens strictly sum to $\le 1.0000$, log-probs match displayed probabilities). Clicking an alternative token **re-decodes forward** into a pre-authored counterfactual continuation, updating the displayed sequence log-prob accurately.
  - Flagship branch point: *"As **I** `[0.9977]` once said, noise is merely ignorance…"* → alternatives **`she` (`0.0003`)**, `they` (`0.0014`). Selecting `she` re-decodes a counterfactual revealing Hana and Christmas 1998.
- **Doc III (Mina's Audit):** Track-changes struck-through sentences toggle/highlight alongside marginal annotations & exhibits; one Lens/margin node reveals Mina's thesis Ch. 3 footnote and the 01:30 email.

---

## 3. Characters & Institutional Names (Collision-Checked)

1. **Julian Kwang-su Doh (54, b. 1972 Seoul → Montreal 1979):** Brilliant, funny, exact, capable of shame—and concretely flawed: took credit for Mina's bound and Hana's joke; kept "Gödel" after being corrected; left `require_signature: false` and Mina's account active; pulled Mina into jeopardy with the 01:30 email; performed his diaries for 41 years; **still omits Mina's credit in `ERRATA.txt`**.
2. **Hana Doh (59, b. 1967 Seoul → Montreal 1979):** Lexicographer who spent 19 years on an unfinished Korean–French learner's dictionary and kept an errata file for its first fascicle. Living with **semantic-variant primary progressive aphasia (svPPA)** since 2022. Clinically realistic anomia & dictionary-shaped circumlocutions (*"the thing for holding the hot"*), never romanticized as "poetic disability." Author of the 1998 Christmas joke (*"Noise is merely ignorance…"*) and of the errata slip form. **Alive, and leaves with Julian.** Her consent remains formally undecidable.
   - *Symmetry (never stated aloud):* Hana has **definitions without headwords**. `K-0.9999` has **a headword without a definition** (`[PRIVATE_WORD]`). Achterberg's profile unknowingly describes the rubber-banded index cards bridging them.
   - *Concrete Guilt:* In 2023 Julian donated recordings of Hana's speech (consent signed "with assistance") to the training corpus for **DCSA-2.4**, a clinical speech tool built on Doh shrinkage by licensee **Sorel-Bramwell Analytics Inc.** In Oct–Nov 2026, during a residence capacity review, **DCSA-2.4** flags her language as low-confidence comprehension, initiating a protection-regime process that would restrict her ability to leave. *(Quebec legal terminology kept deliberately minimal and accurate without over-specifying statutory procedures.)*
3. **Mina Seo (34):** Julian's PhD student (2017–2022), author of the thesis Ch. 3 variance bound; later validated **DCSA-2.4** in 2024 for Sorel-Bramwell Analytics (which genuinely reduced ER triage errors—real bread, no cartoon villain). Compromised by the 01:30 email and her undisclosed `02:51–03:06` session; writes Doc III in Draft 7 with Track Changes visible and passes `ERRATA.txt` into the countersignature packet.
4. **Desmond Achterberg (60s):** Respected science journalist, author of a solid book on Bayesian inference, genuine admirer of Julian—and the human embodiment of a shrinkage estimator, smoothing a messy life into an obituary archetype.
5. **Institutions (collision-checked fictional):**
   - **Saint-Laurent Institute for Applied Statistics (SLIAS)** (fictional Montreal research institute; no McGill/Burnside references).
   - **Sorel-Bramwell Analytics Inc.** (dull clinical/actuarial licensee; replaces "Meridian") `[HUMAN AUTHOR CAN RENAME]`.
   - **DCSA-2.4** (*Discourse Comprehension & Speech Assessment, Release 2.4*; clinical speech tool) `[HUMAN AUTHOR CAN RENAME]`.
   - **Unnamed Plateau / Mile End care residence** (no Royal Victoria Hospital anachronism).

---

## 4. Word Budget, Pacing & Interactive Architecture

### 4.1 Target Scope (22-Minute Main Path, 6,000-Word Hard Cap)
| Segment | Main-Path Words | Est. Time |
| :--- | :---: | :---: |
| Landing (Countersignature notice + Advance Obituary opening) | ~150 | 1:00 |
| Doc I — *The Man With Four Nines* (Advance Obituary) | ~850 | 4:30 |
| Doc II — *Query Session #041* (+1 sampled alibi + Lens) | ~1,100 | 5:00 |
| Doc III — *Audit 19-B (Draft 7, Track Changes On)* + exhibits | ~1,150 | 5:30 |
| Doc IV — *`ERRATA.txt`* (pencil scan layer + OCR transcription) | ~800 | 4:00 |
| Countersignature + institutional reply letter + Errata Slip | ~200 | 2:00 |
| **Main Path Total** | **≈ 4,250** | **≈ 22 min** |
| Optional depth (other 2 alibis, Lens continuations, 3 other letters, 6 marginal notes) | ≤ 1,700 | — |
| **Hard Cap (All Text)** | **6,000** | — |

### 4.2 Interactive Mechanics (Literary, Accessible, Non-Gamey)
1. **Reader Role:** Countersigning Second Auditor (`Four-Eyes Audit Protocol`). Above-the-fold first 60 seconds delivers: `ADVANCE — HOLD FOR CONFIRMATION`, the unresolved bracket **`[died | disappeared]`**, and `Countersignature required. Reviewer: you.`
2. **Judge Escape Hatch:** Header action **`[Countersign without review]`** opens all documents & countersignature immediately (in-world irony about rubber-stamping).
3. **Pins = Filing Errata Lines (No Consistency % Bar):**
   - Pairing contradicting spans files a real typographic line into the reader's side-drawer **Errata Slip**: e.g., `Doc I ¶4 — For "spoke in Zurich," read "Doc II ¶9: bought pears at Jean-Talon (corpus ends Oct 30)."`
   - After Pin 1, remaining pinnable passages receive a faint dotted underline (no pixel-hunting). Invalid pairs return one of Mina's 6 terse reusable marginal notes.
   - **Progressive Unlock:** Each of the 5 pins unlocks **one fragment of `ERRATA.txt`**; reaching **4 of 5** unlocks the full pencil scan & OCR document.
   - **Causality & One Restrained Meta Moment (B1 Fix):** Because Julian could not have seen the Dec 2 unpublished advance obituary or Docs II/III, Doc I's header explicitly notes that it *"incorporates material from the author's 2024 profile, 'The Man With Four Nines'"*, and Julian's pencil `ERRATA.txt` cites **the 2024 published profile** (including the 2024 blind test: *"For 'raters could not distinguish,' read 'one rater was my sister, who by then could not read either of us.'"*). When `ERRATA.txt` opens in full, its opening errata mirror the **shared underlying facts** the reader pinned (in the reader's pin order, never citing Docs II/III—including for PIN-05: *"For 'no one else had access,' read 'M. did. I never closed her account. I counted on that, or I didn't; I no longer know which.'"*), then move into what the reader could never have deduced. Never commented on.
   - **Resolving `[died | disappeared]`:** Julian's `ERRATA.txt` does **not** touch the advance obituary bracket. Instead, the **first line of the reader's Personal Errata Slip** is `p. 1, l. 2 — For "[died | disappeared]," read ______`, completed by the reader.
4. **The Five Canonical Pins:**
   - **PIN-01 (Location):** Doc I Zurich talk (*read in absentia*) ↔ Doc II Answer B Nov 12 Jean-Talon pears (+ Mina's note: corpus ends Oct 30).
   - **PIN-02 (Attribution):** Doc I motto (*"his credo"*) ↔ Doc II Lens branch *"As **she** once said"* (`p = 0.0003`).
   - **PIN-03 (Signature):** Doc I *"GPG-signs everything since 2009"* ↔ Doc III `v4.2` `signature: FAILED`, deployed unsigned.
   - **PIN-04 (Fork):** Doc II 3-way query answers ↔ Doc III semantic entropy (`1.58496 bits` conditional / `≈1.60 bits` full) & logits `0.33329 / 0.33331 / 0.33340`.
   - **PIN-05 (The Auditor):** Doc III Finding 7 *"no interactive access after 23:41"* ↔ Doc III Exhibit C `auth.log` (`mseo 02:51–03:06`).
5. **The Final Image (Doc IV Climax):**
   - Julian's pencil note writes: `She can not choose.` (two words — ambiguous between *unable to choose* and *able not to choose*).
   - **`not` is struck through in a different, unsteady hand** (`She can ~~not~~ choose.`), OCR confidence `0.51`.
   - Followed by `K-0.9999`'s polite, procedural final answer to *"Who trained you at 04:08?"*: *"I'm afraid I don't remember being trained, any more than you remember learning your first word. I can tell you what I would have done. I would have liked to choose one of them. It seems I didn't."*
6. **Countersignature Attribution Ending (4-Way Choice + Optional Reader Erratum):**
   - `Attribute adapter v4.2 to:` **○ J. Doh (intentional)** · **○ M. Seo (tampering)** · **○ K-0.9999 (self-generated)** · **○ Undetermined** *(requires typing a 1-line justification)*.
   - Each returns a dry ~80-word institutional reply letter with concrete in-world fallout:
     - **J. Doh:** Evidence of intent forwarded to police; `v4.2` stripped, reverting to `v4.1`—which returns fog: *"34 scattered answers; the most frequent (≈11%) contains a word no one at the Institute can define."* (B5 fix!)
     - **M. Seo:** Mina suspended; Audit 19-B voided.
     - **K-0.9999:** SLIAS decommissions `K-0.9999` as "autonomous" and unsafe; archive goes dark.
     - **Undetermined:** Audit closes inconclusive; model stays forked; letter notes without comment that `41,207` queries have been logged.
   - **Optional Final Field (`Append an erratum`):** Pre-offered placeholder (never forced): `p. 41, l. 3 — For "Doh shrinkage," read "Seo's bound."`
   - Outputs a printable monochrome **Personal Errata Slip** (`ref_14` + `ref_03` visual grammar from `cover_design_reference_library.md`), opening with the reader's own resolution of `p. 1, l. 2 — For "[died | disappeared]," read ______`.
7. **Accessibility (NMWP / ELO Standard):** Full keyboard navigation & pinning (`P`), Lens alternatives as ARIA lists, struck text announced as `"deleted: …"`, `prefers-reduced-motion` support, high-contrast archival monochrome default.

---

## 5. Stage 2 Drafting Split & Execution Order

| Owner | Stage 2 Primary Deliverables | Stage 2 Cross-Verification Duty |
| :--- | :--- | :--- |
| **Neon (Coordinator)** | `02_EXHIBITS_AND_DATA.md` (canonical logs: `adapt.log`, `muse.log`, `auth.log`, `iam.log`, Nov 18 police notice; semantic-entropy chart JSON; exact float64 logits; Lens token probability tables summing $\le 1$; Doc I surprisal data) → **Doc III (`02_DOC3_AUDIT_neon.md`)** → `02_PROCESS_DOSSIER.md` skeleton | Audit Docs I, II, IV for timestamp, UTC offset, clue-pin, and probability consistency |
| **`claude-lit` (Opus 5.5 High)** | **Doc I (`02_DOC1_OBITUARY_claude.md`)** → **Doc II (`02_DOC2_QUERY_claude.md`, incl. 3 alibis + 5 Lens re-decodes)** → **Doc IV (`02_DOC4_ERRATA_claude.md`)** → **4 Reply Letters + 6 Marginal Notes (`02_ENDINGS_AND_NOTES_claude.md`)** | Audit Doc III for voice, Mina's moral texture, svPPA accuracy, and run full banned-phrase / AI-slop purge on all text |
| **Human Author** | Select `[PRIVATE_WORD]` in Answer C, confirm/rename `Sorel-Bramwell Analytics` & `DCSA-2.4`, approve Hana portrait & attribution endings | Final editorial approval (logged in Process Dossier) |

---

## 6. Sign-Off Checklist Status

- [x] 04:08 rebuilt as nightly pipeline (`adapt.timer` + `muse.py` + `require_signature: false`); zero "model decided" language (§2.3)
- [x] "Gödel" demoted to Vance/2019 myth; Mina's Scriven + performative-prediction refutation locked (§2.2)
- [x] Fog-vs-fork semantic entropy (`1.58496 bits` conditional / `≈1.60` full) + float64 conditional $p_k$ / $\ln p_k$ (`0.33329 / 0.33331 / 0.33340`, exact `+0.00010` residual) (§2.4)
- [x] Lens: per-token branch points; Doc I as surprisal heat map; strict probability-sum consistency (§2.5)
- [x] Age 54 / 41 years; svPPA terminology; no Royal Vic; GPG signatures; Doh shrinkage; verified 2026 Montreal dates + UTC offsets (§2.3, §3)
- [x] Hana: sister, 59, svPPA, lexicographer, author of 1998 motto & errata form, alive, leaves; Nov 18 police notice; consent undecidable (§3)
- [x] Julian's 6 concrete flaws planted; `ERRATA.txt` omits Mina's credit (§3)
- [x] Mina: thesis Ch. 3 footnote, 2024 `DCSA-2.4` validation, 01:30 email, 02:51 session, false Finding 7, packet hand-off, track changes (§3)
- [x] Achterberg: advance obituary, `[died | disappeared]`, Korean index cards (§1.2, §3)
- [x] Collision-checked names: `Sorel-Bramwell Analytics Inc.`, `DCSA-2.4`, `SLIAS`, `Desmond Achterberg` (§3)
- [x] Voice paradox solved: performed 41-year diary self vs. unperformed pencil `ERRATA` (`≈3.0` vs `≈5.6 bits/token`) (§2.1)
- [x] Reader = countersigning second auditor; pins build Errata Slip; progressive unlock; 4-way attribution ending; optional reader erratum (§4.2)
- [x] Main path ≈ 4,250 words, hard cap 6,000 (§4.1)
- [x] Banned-phrase list & Process Dossier hygiene adopted (§1.3)

---

## 7. Human Author Locked Decisions (Logged in `02_PROCESS_DOSSIER.md` — 2026-12-14)
*(Author-only rule: the gloss below for `chamjib` must NEVER appear in any fictional document. In the archive, `chamjib` / `참집` appears 3+ times in context without a referent, plus on one rubber-banded Korean index card.)*
1. **Private Word (LOCKED):** **`chamjib` (`참집`)** *(author-only note: Korean-Montreal sibling coinage; never defined in-world)*.
2. **Company & Clinical Tool Names (LOCKED):** **`Sorel-Bramwell Analytics Inc.`** & **`DCSA-2.4`** (*Discourse Comprehension & Speech Assessment, Release 2.4*), Institute: **`Saint-Laurent Institute for Applied Statistics (SLIAS)`**, Journalist: **`Desmond Achterberg`**.
3. **Editorial Sign-Off (LOCKED):** Hana Doh (59, svPPA, lexicographer, alive, leaves with Julian, undecidable consent) & 4-way Countersignature Attribution Ending + Optional Reader Erratum approved by Human Author.
