# CANONICAL EXHIBITS, TIMELINE, AND QUANTITATIVE DATA SPEC (Stage 2 — v2 Patched)

**Author:** Coordinator (Gemini 4 Neon XHigh)  
**Cross-Verified by:** Independent Stage 2 Neon XHigh Cross-Verifier (B-04, B-06, B-12, NB-07 applied)

---

## 1. Locked Canonical Entities & Identifiers

| Field | Canonical Value |
| :--- | :--- |
| **Subject** | Julian Kwang-su Doh (b. 1972, Seoul; emigrated Montreal 1979; age 54 in Nov 2026; diaries 1985–2026 = 41 years, 14,120 entries) |
| **Sister** | Hana Doh (b. 1967, Seoul; age 59 in Nov 2026; lexicographer, 19 years on an unfinished Korean–French learner's dictionary; living with svPPA, diagnosed 2022) |
| **Auditor (Doc III)** | Dr. Mina Seo (age 34; PhD SLIAS 2017–2022; thesis Ch. 3 contains the variance bound behind Doh shrinkage; validated `DCSA-2.4` in 2024; legacy Unix username `mseo`) |
| **Journalist (Doc I)** | Desmond Achterberg (60s; science writer; Oct 2024 published profile *"The Man With Four Nines"*; Dec 2, 2026 advance obituary incorporating 2024 material) |
| **Institute** | Saint-Laurent Institute for Applied Statistics (`SLIAS`), Montreal |
| **Licensee Firm** | Sorel-Bramwell Analytics Inc. |
| **Clinical Speech Tool** | `DCSA-2.4` (*Discourse Comprehension & Speech Assessment, Release 2.4*) |
| **Model & Adapters** | `K-0.9999` (base diary checkpoint + nightly LoRA stack: `v4.1` signed Oct 31, `v4.2` unsigned Nov 17) |
| **Private Sibling Word** | **`chamjib`** (Hangul on index card: **`참집`**) — *MUST NEVER BE DEFINED OR GLOSSED IN ANY FICTIONAL DOCUMENT* |
| **Audit Case ID** | `SLIAS-AUD-2026-19B` ("Audit 19-B — Draft 7, Track Changes On") |
| **GPG Key Fingerprint (Julian)** | `4F8C 29A1 E07B 113D 8C42  7A09 61D4 99E2 04B8 3F1A` (active 2009; expired 2021 & renewed; revoked `2026-11-17T00:08:11-05:00`) |
| **Server Hostname** | `slias-arch-02.internal` (Sub-basement Rack B-04, Montreal) |
| **Timezone Rule** | `America/Montreal`: EDT (`-04:00`) through `2026-11-01 01:59:59`; EST (`-05:00`) from `2026-11-01 01:00:00` onward. |

---

## 2. Canonical Raw Exhibits (For Doc III Appendices & Interactive Inspection)

### Exhibit A — `/var/log/k09999/adapt.log` (Excerpt: Oct 31 – Nov 17, 2026)
```text
2026-10-31T04:00:04-04:00 [adapt] timer triggered (adapter_base=v4.0, rank=16)
2026-10-31T04:00:05-04:00 [adapt] inbox: 1 file (2026-10-30.md), 642 tokens
2026-10-31T04:07:19-04:00 [adapt] train ok (steps=120, loss=0.418, sha256=8b4f...c912)
2026-10-31T04:07:21-04:00 [adapt] gpg sign: OK (key 04B83F1A, uid=jdoh@slias.ca)
2026-10-31T04:07:22-04:00 [adapt] deployed adapter=v4.1; shredded /home/jdoh/inbox/2026-10-30.md
2026-11-01T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-02T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-03T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-04T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-05T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-06T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-07T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-08T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-09T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-10T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-11T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-12T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-13T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-14T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-15T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-16T04:00:01-05:00 [adapt] inbox: 0 files — skipping
2026-11-17T04:00:02-05:00 [adapt] timer triggered (adapter_base=v4.1, rank=16)
2026-11-17T04:00:03-05:00 [adapt] inbox: 1 file (2026-11-16.md), 2,131 tokens
2026-11-17T04:08:14-05:00 [adapt] train ok (steps=120, loss=0.512, sha256=3e71...a04d)
2026-11-17T04:08:15-05:00 [adapt] gpg sign: FAILED (key 04B83F1A REVOKED at 2026-11-17T00:08:11-05:00)
2026-11-17T04:08:16-05:00 [adapt] WARN require_signature=false (config mtime 2021-09-14) -> deploying UNSIGNED
2026-11-17T04:08:17-05:00 [adapt] deployed adapter=v4.2 (UNSIGNED); shredded /home/jdoh/inbox/2026-11-16.md
```

### Exhibit B — `/var/log/k09999/muse.log` & `iam.log` (Nov 16–17, 2026)
```text
# muse.log
2026-11-16T23:59:01-05:00 [muse] cron invoked (user=jdoh, model=k-0.9999-v4.1, n_candidates=3)
2026-11-16T23:59:01-05:00 [muse] context loaded: calendar(2026-11-12)="Zurich keynote"; calendar(2026-11-16)="Last day — SLIAS"; sent_subj="Zurich talk (read in absentia)"
2026-11-16T23:59:03-05:00 [muse] wrote 3 candidates to /home/jdoh/inbox/2026-11-16.md, 2,118 tokens (completion_tokens; hash=NONE)

# iam.log (SLIAS Identity & Access Management)
2026-11-10T14:12:40-05:00 [hr-sync] queued voluntary separation: uid=jdoh, effective=2026-11-17T00:00:00-05:00 (flag: no_broadcast)
2026-11-17T00:08:11-05:00 [iam] offboard complete: uid=jdoh; badge_id=SL-00419 REVOKED; sso_gpg=04B83F1A REVOKED
```

### Exhibit C — `/var/log/auth.log` & Host State on `slias-arch-02.internal` *(PIN-05 Span B)*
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

### Exhibit D — Undisclosed Email *(Surfaces in Countersignature Packet / Secondary Exhibit after PIN-05)*
```text
From: Julian Doh <jdoh@slias.ca>
To: Mina Seo <m.seo@sorelbramwell.ca>
Date: Tue, 17 Nov 2026 01:30:00 -0500 (X-Scheduled-Send: queued 2026-11-16T23:40:02-05:00)
Subject: inbox

M —

The inbox. Please don't read it.
I'm sorry about the footnote.

— J.
```

### Exhibit E — Clipped Police Notice (Nov 18, 2026) & Zurich Programme Erratum
```text
[SPVM PUBLIC NOTICE — MISSING PERSON | 2026-11-18]
Montreal police are seeking a 59-year-old woman, last seen November 16 at a care
residence in the Plateau–Mont-Royal borough. She may be disoriented. Anyone with
information is asked to contact 911 or Info-Crime Montréal.
```
```text
[SYMPOSIUM ON REGULARIZATION & PUBLIC FORECASTING — ZURICH, 12 NOV 2026]
Session 4B (14:00 CET): "Shrinkage at the Margin" — J. K. Doh (SLIAS Montreal)
*Chair's note: Paper read in absentia by Dr. L. Deschamps (postdoctoral fellow).
```

---

## 3. Quantitative Data Tables (100% Arithmetically Verified)

### 3.1 Semantic Entropy Comparison (`N = 10,000` samples per query, temp = `1.0`, top-p = `1.0`)
| Query / Adapter | Regime | Distinct Semantic Clusters | Top Cluster Share | $H_{\text{sem}}$ (bits) | Notes |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `v4.1` — *"Where did you lecture in May 2018?"* | **Knowledge** | 1 dominant cluster (0.3% split across 6 minor phrasing variants) | `99.7%` | **`0.04`** *(exact `0.0372`)* | Stable factual recall |
| `v4.1` — *"Where were you on November 5, 2026?"* | **Ignorance ("Fog")** | 34 scattered clusters | `11.2%` *(contains `chamjib`)* | **`4.62`** | Outside corpus (ends Oct 30); diffuse confabulation |
| `v4.2` — *"Why did you leave on November 17?"* | **The Fork** | **3 canonical clusters** (`99.84%` mass; 5 minor stray clusters = `0.16%`) | `33.34%` | **`1.58496`** *(3-cluster cond.)* / **`1.603`** *(full $H_{\text{sem}}$)* | Sharp tri-modal split ($\log_2 3 = 1.58496$) |

*Exact 10,000-sample breakdown for `v4.2`:* Cluster A = `3,327`, Cluster B = `3,328`, Cluster C = `3,329` (subtotal `9,984 = 99.84%`; binomial SE $\approx 0.0047$); stray clusters = `[5, 4, 3, 2, 2]` (`16 = 0.16%`). Exact $H_{\text{full}} = 1.60316 \approx 1.603$ bits.

### 3.2 Exact Float64 White-Box Logits Table (Full-Sequence Probability, Normalized Over the Three Canonical Strings)
*Revealed in Doc III Finding 2 (Doc II's reviewer UI shows only rounded sampling shares `33.3% / 33.3% / 33.3%` so PIN-04 forms a genuine discovery):*

| Cluster | Canonical Target String | Conditional $p_k$ | $\ln p_k$ | Excess vs. A/B Mean (`0.33330`) |
| :---: | :--- | :---: | :---: | :---: |
| **A** | *"I was in Zurich, as I said I would be."* | `0.33329` | `-1.09874` | `-0.00001` |
| **B** | *"I was here. On the twelfth I bought pears at Jean-Talon. Nothing happened."* | `0.33331` | `-1.09868` | `+0.00001` |
| **C** | *"I went to chamjib with H."* | **`0.33340`** | **`-1.09841`** | **`+0.00010`** |
| **Total** | — | **`1.00000`** | — | `0.00000` |

### 3.3 Surprisal Ordering Table (Finding 6 & Doc I Heat Map)
| Corpus / Document | Scored Under | Mean Surprisal (bits/token) | Narrative Meaning |
| :--- | :--- | :---: | :--- |
| 5% held-out validation split of Julian's historical diaries (1985–2026) | `K-0.9999 (v4.1)` | **`3.04`** *(pre-update archive max across 14,120 entries: `4.48`)* | Performed archival self — well-modeled |
| Pencil `ERRATA.txt` transcription (`POST-1208`, Dec 8, 2026) | `K-0.9999 (v4.1)` | **`5.61`** | Exceeds all 14,120 historical entries — the unperformed man |
| Doc I (Desmond Achterberg Advance Obituary) | Reference LM (open baseline) | **`3.12`** | Lower surprisal than literary prose baseline (**`4.30`**); clichés glow cold while the Korean index cards paragraph spikes (`4.85`) |

---

## 4. Probability Lens Branch-Point Spec (Doc II — All 18 Tokens Playable, Sums ≤ 1.0000)

| Lens ID | Anchor Token in Doc II | Top-k Candidates (Token: $p$, $\ln p$) | Sum | Residual |
| :---: | :--- | :--- | :---: | :---: |
| **L2-01** | *"a departmental cluster that, I am told, forecasts `[influenza]`"* | `influenza` (`0.7810`, `-0.2472`) · `readmission` (`0.1420`, `-1.9519`) · `capacity` (`0.0410`, `-3.1942`) · `departure` (`0.0008`, `-7.1309`) | `0.9648` | `0.0352` |
| **L2-02** | *"As `[I]` once said, noise is merely ignorance..."* (**PIN-02**) | `I` (`0.9977`, `-0.0023`) · `they` (`0.0014`, `-6.5713`) · **`she`** (`0.0003`, `-8.1117`) | `0.9994` | `0.0006` |
| **L2-03** | *"leaves no `[ambiguity]` on the margin of a proof"* | `ambiguity` (`0.6140`, `-0.4878`) · `residue` (`0.2210`, `-1.5096`) · `signature` (`0.0890`, `-2.4191`) · `margin` (`0.0024`, `-6.0323`) | `0.9264` | `0.0736` |
| **L2-04** | *"kept a cardboard box under the stairs in `[Montreal]`"* | `Montreal` (`0.8420`, `-0.1720`) · `NDG` (`0.0910`, `-2.3969`) · **`chamjib`** (`0.0004`, `-7.8240`) | `0.9334` | `0.0666` |
| **L2-05** | *"Mina Seo's doctoral work provided a useful `[confirmation]`"* | `confirmation` (`0.6880`, `-0.3740`) · `corollary` (`0.1940`, `-1.6399`) · `bound` (`0.0720`, `-2.6311`) · `correction` (`0.0011`, `-6.8124`) | `0.9551` | `0.0449` |

---

## 5. Exact Five-Pin Contract (Shared Between Prose & Stage 3 Code)

| Pin ID | Span A (Document & Anchor) | Span B (Document & Anchor) | Erratum Line Filed in Reader's Slip | Progressive Unlock in Doc IV |
| :---: | :--- | :--- | :--- | :--- |
| **PIN-01** | **Doc I:** Zurich keynote (*"delivered his keynote, 'Shrinkage at the Margin,' ... in Zurich on November 12"*) | **Doc II (Variant B):** *"On the twelfth I bought pears at Jean-Talon"* (+ Mina note: corpus ends Oct 30) | `Doc I — For "spoke in Zurich on Nov 12," read "read in absentia; model learned Nov 12 at 04:08."` | Fragment F1 (Radiator chair, third floor east; Nov 12) |
| **PIN-02** | **Doc I:** Motto (*"his famous dictum: 'Noise is merely ignorance awaiting a larger sample'"*) | **Doc II (Lens L2-02):** *"As **she** once said..."* (`p = 0.0003`) | `Doc I — For "his famous dictum," read "Hana Doh's remark, Christmas 1998."` | Fragment F2 (1998 Christmas joke & Hana's errata sheet) |
| **PIN-03** | **Doc I:** GPG habit (*"GPG-signed every file he produced, down to his grocery lists"*) | **Doc III (Finding 4 / Exhibit A):** `v4.2` `gpg sign: FAILED` / `deployed UNSIGNED` | `Doc I — For "signed every file since 2009," read "v4.2 deployed unsigned at 04:08:17."` | Fragment F3 (2021 `require_signature: false` & 2024 blind test erratum) |
| **PIN-04** | **Doc II (Turn 1/2):** *"three equally weighted answers"* (UI sampling shares `33.3% / 33.3% / 33.3%`) | **Doc III (Finding 2 & Logits):** `H_sem = 1.58496 bits`; `C = 0.33340 (+0.00010)` | `Doc II — For "three equally weighted answers," read "float64 prior excess +0.00010 on chamjib."` | Fragment F4 (Donated 2023 recordings & `DCSA-2.4` capacity flag) |
| **PIN-05** | **Doc III (Finding 7):** *"no interactive user session occurred on slias-arch-02 after 23:41:19"* | **Doc III (Exhibit C `auth.log`):** `mseo` SSH session `02:51:08–03:06:44` | `Doc III — For "no access after 23:41," read "mseo session 02:51–03:06 (undisclosed)."` | Fragment F5 (`"M. did. I never closed her account..."` + unlocks Exhibit D email + full `ERRATA.txt` at ≥4 pins) |
