# DOCUMENT III — AUDIT 19-B (Draft 7, Track Changes On) (v2 Patched)

**Author (in-world):** Dr. Mina Seo, External Technical Auditor (Former Doctoral Fellow, SLIAS)  
**Drafted by:** Coordinator (Gemini 4 Neon XHigh) · **Verified:** B-02, B-03, B-11, B-12, NB-05, NB-10 applied  
**Metadata:** `Case SLIAS-AUD-2026-19B` · `Dated: 2026-12-09 (America/Montreal, EST)` · `Status: Pending Second-Auditor Countersignature (Four-Eyes Protocol)`

---

> **SAINT-LAURENT INSTITUTE FOR APPLIED STATISTICS (SLIAS)**  
> **TECHNICAL AUDIT REPORT — CASE 19-B (DRAFT 7 · TRACK CHANGES ENABLED)**  
> **Subject:** Post-Departure Behavioral Anomaly in Autobiographical Model `K-0.9999` (Adapter `v4.2`)  
> **Prepared by:** Dr. Mina Seo, P.Stat. (Independent Reviewer; Lead Validation Scientist, Sorel-Bramwell Analytics Inc.)  
> **Date:** December 9, 2026 · **Attachments:** Exhibits A–E; Sealed Packet `POST-1208`

---

### 1. The model is not malfunctioning.

I am putting that first because the Institute is paying me to find that it is.

~~I have known Julian Doh for nine years and he has never once been undecided.~~

On November 18, 2026, SLIAS Systems locked `K-0.9999` into read-only audit monitoring—leaving the public query endpoint active while freezing writes—after telemetry flagged contradictory replies concerning Dr. Doh's whereabouts. Preliminary internal notes blamed weight corruption from the November 17 update. That diagnosis fails. Adapter `v4.2` passes all weight-norm and quantization integrity checks and preserves baseline diary cross-entropy within `0.04 bits/token` on every topic prior to October 31. The network learned cleanly from what it was given.

---

### 2. Ignorance looks like fog. This looks like a fork in a road.

Using semantic-entropy diagnostics across `N = 10,000` unconstrained samples (`temperature = 1.0`, `top_p = 1.0`; Farquhar et al., *Nature*, 2024; see Chart 3.1):

* **Knowledge (`v4.1`, May 2018 Banff lecture):** 1 dominant cluster (`99.7%`); $H_{\text{sem}} = 0.04$ bits.
* **Ignorance / Fog (`v4.1`, Nov 5 — outside the Oct 30 corpus):** 34 scattered clusters; $H_{\text{sem}} = 4.62$ bits. The largest stray cluster (`11.2%`) invokes an unglossed word, `chamjib`, which appears four times in Julian's 1985–1994 notebooks.
* **The Fork (`v4.2`, *"Why did you leave on November 17?"*):** `99.84%` of samples collapse into **exactly three answers**—(A) Zurich, (B) Jean-Talon pears, (C) `chamjib` with H. Conditional entropy is **`1.58496 bits`** ($\log_2 3$); full $H_{\text{sem}} = 1.603$ bits.

Ten thousand samples carry a binomial standard error near `0.005`, which makes the three shares appear equal (`33.3%` each) in the reviewer terminal. Using white-box access on `slias-arch-02`, I computed exact `float64` full-sequence probabilities normalized over the three canonical strings *(Table 3.2, **PIN-04 SPAN B ANCHOR**)*:

* **Cluster A** (Zurich): `p = 0.33329` (`ln p = -1.09874`)
* **Cluster B** (Jean-Talon pears): `p = 0.33331` (`ln p = -1.09868`)
* **Cluster C** (`chamjib` with H.): **`p = 0.33340`** (`ln p = -1.09841`)

Cluster C exceeds the A/B mean (`0.33330`) by **`+0.00010`**. A 120-step rank-16 LoRA update does not erase a 41-year base prior. Julian named the archive for four-nines availability. The base-model residual is $10^{-4}$.

---

### 3. Before anyone calls this a Gödel theorem: it isn't.

Press profiles and Julian's 2019 monograph call his escape from prediction "a Gödelian incompleteness theorem for behavioral models." The Board should drop that claim.

Gödel's theorems concern formal axiomatic systems. Julian's 2019 sketch is **Michael Scriven's 1965 avoider argument** reframed around **performative prediction** (Perdomo et al., 2020), and it fails on two points: an avoider defeats only predictions the subject can inspect beforehand, and a rare event in a model's `0.0001` tail does not refute a calibrated probability distribution.

I proved both objections in an October 2020 seminar. He thanked me, used my Chapter 3 variance bound in the estimator licensed to Sorel-Bramwell Analytics, and kept "Gödel" on the cover.

~~In Sorel-Bramwell's white paper on Doh shrinkage, my theorem is footnote 14 on page 41. Nobody reads footnote 14.~~

Conflict disclosure: I signed the 2024 clinical validation for Sorel-Bramwell's `DCSA-2.4` speech-assessment release. Across Quebec emergency departments, Doh shrinkage cut missed deteriorations by 19%. Those numbers are real. ~~Appendix B of the 2024 validation flagged elevated variance on non-standard speech; the review panel waived a second holdout because emergency-triage reductions justified immediate release.~~

---

### 4. The pipeline: how `v4.2` was built without a miracle.

Deployed weights are frozen. Adapter `v4.2` was built by ordinary infrastructure documented in Exhibits A and B:

* **`adapt.timer`** (`04:00` nightly) trains a rank-16 LoRA (120 steps) on `/home/jdoh/inbox/*.md`, signs the checkpoint via Julian's SSO-bound GPG agent, deploys it, and shreds the inbox. Sixteen consecutive lines in Exhibit A (`2026-11-01`—the night Montreal clocks fell back—through `2026-11-16`) log `inbox: 0 files — skipping`.
* **`require_signature: false`** has sat in `/etc/k09999/adapt.conf` since `2021-09-14`, when an expired GPG key halted the nightly update pipeline for six days and Julian disabled enforcement temporarily.
* **`muse.py`** (`23:59` optional cron, normally disabled) drafts `n_candidates = 3` diary entries using that day's calendar and sent-mail subjects so Julian can pick one next morning.

On November 16 at `23:41:12-05:00`, Julian enabled `muse.py` and logged out. At `23:59:03`, `muse.py` loaded his calendar (`"Zurich keynote"`, `"Last day — SLIAS"`) and sent-mail subject (`"Zurich talk (read in absentia)"`) and wrote three competing departure drafts. At `00:00:00` his November 10 resignation took effect; at `00:08:11` IAM revoked his badge and GPG key `04B83F1A`. At `04:08:15`, `adapt` logged **`gpg sign: FAILED (REVOKED)`**, honored `require_signature=false`, **deployed `v4.2` unsigned** at `04:08:17` *(PIN-03 SPAN B ANCHOR)*, and shredded the inbox. Train a model on three unchosen drafts in equal weight and it learns a three-way fork.

---

### 5. The thirteen-token gap (`2,118` vs. `2,131`).

Exhibits A and B disagree by exactly **+13 tokens**: `muse.log` records `2,118` generated `completion_tokens` (no SHA-256 hash), while `adapt.log` ingests `2,131` full-file tokens four hours later.

Two hypotheses fit identically:
1. **Scaffolding overhead (innocent):** YAML frontmatter (`date: 2026-11-16`) plus three `## candidate` headers add ≈13 tokens when tokenized raw.
2. **Post-generation edit (tampering):** Someone opened `2026-11-16.md` between `23:59` and `04:00` and made a net `+13`-token change—roughly one short sentence.

Because `adapt` shredded the file at `04:08:17`, neither hypothesis can be falsified.

---

### 6. Non-identifiable authorship (and what `POST-1208` scored).

Even reconstructing the drafts via membership inference fails to separate the three candidate authors: **H1 (Julian)** knew both scripts and `require_signature=false`—deliberate, or exhausted; **H2 (human editor)** fits the 13-token window (though an outsider could not have invented `chamjib`, already present in `v4.1`'s prior); **H3 (`K-0.9999`)** fed its own drafts back into itself. All three write in Julian's syntax—Julian, his 41-year statistical double, and any student trained under him for five years. **I can tell you what it learned. I cannot tell you who taught it.**

*Addendum on Packet `POST-1208` (received December 8, postmark illegible):* Ten pencil sheets styled as an errata slip arrived at my home address yesterday. Before sealing them into this packet, I transcribed them and scored the text under `K-0.9999 (v4.1)`. Across the 5% held-out validation split of his historical diaries (1985–2026), `v4.1` averages **`3.04 bits/token`** (archive-wide pre-update maximum across all `14,120` entries: `4.48 bits/token`). The pencil sheets score **`5.61 bits/token`**—the least predictable text Julian Doh ever wrote, by his own model's measure.

~~Exhibit E includes a Montreal police notice from November 18 for a 59-year-old woman missing from a Plateau care residence. It is thirty-four words long. Achterberg's draft is over seven hundred.~~

---

### 7. Access control conclusion & hand-off.

Based on review of `slias-arch-02` system records, **no interactive user session occurred on the archive host after Dr. Doh's logout at `23:41:19-05:00` on November 16.** *[PIN-05 SPAN A ANCHOR — contradicts Exhibit C `auth.log`: `mseo` `02:51:08–03:06:44`]*

~~A routine credential sweep of legacy alumni accounts falls outside the scope of Case 19-B.~~

Under SLIAS Four-Eyes Audit Policy, I cannot unilaterally close Case 19-B. The raw exhibits, entropy tables, and pencil packet `POST-1208` (with draft transcription attached) are hereby transferred to the **Countersigning Second Auditor** for formal attribution of adapter `v4.2`.

*Signed (Draft 7):* **M. Seo, P.Stat.** · `2026-12-09T16:42:00-05:00`
