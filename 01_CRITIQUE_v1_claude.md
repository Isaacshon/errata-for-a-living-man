# STAGE 1 CRITIQUE — Story Bible v1.0 (`claude-lit` Cross-Verification Audit)

**Auditor:** `claude-lit` (Claude Opus 5.5 High), Literary Co-Author & Cross-Verifier
**Audited document:** `01_STORY_BIBLE_v1_neon.md`
**Date:** 2026-12-15
**Verdict:** **NOT READY FOR SIGN-OFF.** The title, the four-document *Trust* architecture, the errata-slip form, and the "residual" theme are strong and worth keeping. But the premise as written has four load-bearing failures that an ELO, Ars or S+T+ARTS jury would catch in the first ten minutes:

1. **The 04:08 twist is technically false.** A deployed model does not rewrite its own weights. As written, this is the "sentient AI saves its maker" trope in a lab coat.
2. **The math is overclaimed in places a statistician would notice.** The "Gödel" framing, "entropy spikes to infinity", "perplexity 1.02 across 41 years", "99.9%+ sentences", and a tail sample that "defeats" a probabilistic predictor are each wrong. Each one alone would cost us the S+T+ARTS dossier.
3. **Hana is the most sentimental element in the bible.** The dying relative whose aphasia is "startlingly poetic" turns a disability into decoration, and NMWP's social-good framing would make that the first thing a judge objects to.
4. **The voices contradict the premise.** A 99.99%-faithful model of Julian cannot speak in a different register from Julian unless the story gives a reason. v1 gives none.

Below are the diagnosis and the concrete replacements. Where I propose something, I've tried to make it specific enough to draft from tomorrow.

---

## 0. What to Keep (no changes needed)

- **The title**, *Errata for a Living Man* / 《살아있는 자의 정오표》. It is excellent and better than the premise currently earns. My revisions are mostly about making the premise earn it.
- **Four competing documents, each reframing the others' authority** (*Trust*).
- **The errata slip as Doc IV's form** (`p. / l. / For… / read…`). This is the work's best formal idea. I'm promoting it from "Doc IV's format" to **the visual and interactive grammar of the whole piece** (see §6).
- **The Probability Lens** as a concept: showing what a sentence almost said. Its implementation needs fixing (§2.4).
- **The judge-override button.** It is essential. I've given it an in-world label (§6).
- **The Process Dossier stance:** open disclosure of AI collaboration, and two models in structured critique under human direction.

---

## 1. Cliché & "AI-Slop" Audit

### 1.1 Trope inventory

| # | v1 Beat | Risk | Why judges will flinch | Replacement (detail in later sections) |
|---|---|:---:|---|---|
| T1 | Model "deliberately invents a protective erratum"; "the only fidelity an artificial mind can offer" | **Critical** | This is the sentient-AI-loves-its-maker story (*Her*, *Ex Machina*, countless NaNoWriMo drafts). It's also technically false (§2.1). | **The model protects Julian by predicting him accurately, not by loving him.** The fork comes from a human choice that was never made and that a nightly pipeline preserved mechanically. Who caused it cannot be determined. |
| T2 | Dying sister in hospice whose "errors are startlingly poetic" | **Critical** | Turns disability into a source of pretty lines. It's also clinically false: real paraphasia is mostly circumlocution, generic words and frustration, not "unfinished salt". | Hana is **alive**, has semantic-variant PPA, and is sharp, dry and funny. She is a **lexicographer left with definitions but no headwords**. She doesn't die. She **leaves**. (§3.1) |
| T3 | "Meridian Predictive Systems" as the institutional villain | High | "Meridian" is the default name for a fictional evil corporation. Its motive is never more than being the bad guy. | **No villain.** The deployed tool genuinely saves lives (it measurably cut ER triage deaths). It runs on Julian's own method. Julian got rich from it. Mina validated it. This is the Grand Inquisitor with real bread. Rename the firm to something dull (§3.5). |
| T4 | Genius leaves "to prove freedom", a living Gödel sentence | High | The grand gesture is abstract, self-flattering and has no stakes for anyone else. "Gödel" in AI art reads as pop-Hofstadter. | Julian leaves for a **concrete, legally grey, ethically undecidable reason**: to take his sister out of a care facility before an algorithm-supported capacity process makes that impossible. The theorem becomes **his self-mythology, and Mina refutes it** (§2.2). |
| T5 | "Everything worth loving lives inside the 0.0001% residual" | High | States the thesis as an aphorism. Tidy aphorisms are the clearest sign of AI-written prose. | **Never state it.** Let a structural symmetry carry it (§3.1). The 0.0001 becomes a measurable logit excess with a precise meaning (§2.3). |
| T6 | K-0.9999's coda: *"To predict a living person with probability 1 is to write their obituary in advance. I have set my error term to remain open."* | High | Too clean, too quotable, too pleased with itself. And the machine gets the last word, which flatters the machine. | **A human gets the last word, and it is a single struck-through word in Hana's hand** (§4, Doc IV). The model's final reply is polite, procedural and evasive (Ishiguro's real register, not aphorism). |
| T7 | Three alibis: *P ≠ NP in Kyoto* / *Maritime lighthouse data-detox* / *Geneva NDA* | High | P ≠ NP is a cliché about genius. A statistician wouldn't work on it. The lighthouse is a stock image. The NDA is a thriller prop. | Three **ordinary, plausible** answers drawn from the archive, one of them in the siblings' **private language** (§2.3). |
| T8 | "Deleted training logs on Nov 16 at **03:14**" (π) | Medium | A cute number for its own sake. Judges notice. | Use numbers that mean something in the story: 23:41, 00:08, 01:30, 02:51, 04:00:02 to 04:08:17, 2,118 vs 2,131 tokens (§2.1). |
| T9 | Phone "dropped off the grid", badge "permanently deactivated" | Medium | Stock thriller language. | A **resignation effective 00:00 Nov 17**, auto-offboarding at 00:08, and an HR system revoking his signing key along with the badge. Quiet, bureaucratic and real. |
| T10 | Consistency Index ticking from 100.0000% to 99.9997% | Medium | Feels like a video-game progress bar, and the numbers are arbitrary. | Replace with the **reader's own errata slip filling up** (§6). |
| T11 | Mina "realizes K was trying to save her" | Medium | Makes Julian a saint and Mina passive. | Julian **used** Mina. He put her in legal jeopardy with a 01:30 email. Her own audit **omits** her 02:51 login (§3.3). |

### 1.2 Banned phrasing list (binding for Stage 2 prose, all four documents)

The v1 bible uses "devastating" three times, "crystalline" twice, plus "luminous", "unbearable grief leaks" and "quiet devastation". If the bible uses them, the drafts will too. Ban:

- **Words:** devastating, haunting, luminous, crystalline, tapestry, testament, delve, echo/echoes (as metaphor), whisper(ed) (unless literal), weight of [abstraction], liminal, palimpsest, "something like grief", "a kind of [noun]".
- **Constructions:**
  - "It wasn't X. It was Y." (at most **once in the entire work**, and only in Doc III where it does analytic work)
  - Triplet lists used for rhythm
  - Paragraphs ending on an aphorism
  - Noun-of-noun abstraction metaphors: "the grammar of snow", "the quiet ledger", "white grammar", "unfinished salt". These are the house style of AI poetry. Every one in v1 goes.
- **Moves:** characters explaining the theme; the model saying "I" with emotional interiority it can't verify; sentences whose only job is to sound profound.

**Test for every sentence:** could a model have written this to sound literary? If yes, cut it or make it more concrete. A concrete noun beats a metaphor. A number that matters to the plot beats an adjective.

---

## 2. Technical & Mathematical Rigor (Questions #3 and #4)

### 2.1 FIX FOR QUESTION #4: the 04:08 delta, made fully plausible *and* undecidable

**Problem.** Deployed LLM weights are frozen. Nothing changes them unless an external process runs a gradient update. v1's "the model re-weighted its own temperature/sampling mask" mixes up three separate things: weights, sampling configuration, and logit masks. Any ML judge will reject it.

**Solution.** The delta was produced by **ordinary infrastructure that Julian built years ago for innocent reasons**, and it did exactly what it always does. The only open question is **what it was fed, and by whom**. That question has no unique answer. This isn't a dodge: recovering training data from a low-rank update is mathematically non-identifiable.

#### The pipeline (real, boring, and in exhibits Mina attaches)

| Component | What it is | Why Julian built it |
|---|---|---|
| `adapt.service` / `adapt.timer` | systemd timer, **04:00 local every night**. Reads `~/inbox/*.md`, trains a **rank-16 LoRA adapter** (~120 steps) on whatever is there, merges it into the adapter stack as a new version, then **shreds the inbox** after ingestion. | Since launch in 2024, K-0.9999 has been "kept current": each night it learns the day's diary entry. Julian wrote the shred step in 2019 so raw diaries never sit on a server. |
| `require_signature: false` | Config flag. Adapters normally deploy only if GPG-signed by Julian. | In **2021 his signing key expired** and the model was offline for a week. Out of impatience he set the flag to `false` "temporarily" and never changed it back. **A small flaw of character that becomes the whole hole.** |
| `muse.py` | Optional cron at **23:59**. On days with no diary entry, K-0.9999 drafts the day's entry in Julian's voice and writes **`n_candidates: 3`** drafts into the inbox for Julian to **choose one** the next morning. | Added in 2025, half as a joke and half as an experiment ("Let it guess my day. I'll correct it."). **Normally disabled.** |

#### The night of Nov 16–17, 2026 (America/Montreal, EST)

| Time | Event | Evidence |
|---|---|---|
| Oct 31, 04:00 | Adapter **v4.1** built from Julian's **last diary entry (Oct 30)**. Signed. This is the last signed artifact. | `adapt.log` |
| Nov 1 to 16, 04:00 | **Sixteen consecutive lines:** `inbox: 0 files — skipping`. | `adapt.log` (rendered on screen, this list *is* the gap) |
| Nov 1, 01:00 to 02:00 | DST ends in Montreal; the hour repeats. The gap begins on **the night with 25 hours**. *(Optional texture: Nov 1, 2026 is a Sunday, the correct DST date.)* | — |
| Nov 16, 23:41 | Julian edits his crontab, **enabling `muse.py`**, then logs out of SSO. | `auth.log`, crontab mtime |
| Nov 16, 23:59 | `muse.py` writes **3 candidate entries** to the inbox. Its log records only `wrote 3 candidates, 2,118 tokens`. **No hash.** | `muse.log` |
| Nov 17, 00:00 | Julian's resignation (filed Nov 10, never announced) takes effect. | HR record |
| Nov 17, 00:08 | Auto-offboarding revokes his badge **and his signing key** (SSO-bound). | IAM log |
| Nov 17, 01:30 | A **scheduled-send email** from Julian reaches Mina: *"M — the inbox. Please don't read it. I'm sorry about the footnote. — J."* | Mina's mailbox (**not disclosed in her report**) |
| Nov 17, 02:51 to 03:06 | **Session by `mseo`.** Her lab account was never deprovisioned after her PhD, another lapse by Julian. Shell history is empty. | `auth.log` (raw exhibit; **her report says "no interactive access after 23:41"**) |
| Nov 17, 04:00:02 to 04:08:17 | `adapt` runs: `inbox: 1 file, 2,131 tokens; 120 steps; signature: FAILED (key revoked); require_signature=false → deployed` as **v4.2, unsigned**. Inbox shredded. | `adapt.log` |
| Nov 17, ~06:00 | Morning rounds at Hana's care facility: resident not in room. | Police notice, Nov 18 (§3.1) |

#### Why authorship is formally undecidable (Mina's Finding 6)

The behavioral change is fully explained. Train a model on three different answers to the same question in roughly equal proportion and it learns **a three-way split**. That is what fine-tuning does: it fits the empirical distribution. Nothing mystical happened.

Who wrote the training text, however, is **non-identifiable**:

- **H1, Julian (intent).** He enabled `muse.py` knowing the inbox would be trained on, unsigned, four hours later. He designed both scripts and would have known how they interact. *Counter:* he may simply have forgotten. He was not sleeping.
- **H2, Mina (tampering).** Her session falls inside the window. The token count rose by **13** between `muse.log` (2,118) and `adapt.log` (2,131). *Innocent reading:* `muse` counts generated tokens only, while `adapt` counts the whole file, including the YAML header and the `## candidate 1/2/3` markers. That overhead is ≈13 tokens. *Guilty reading:* 13 tokens is one short sentence. Both fit the data.
- **H3, the model (self-authorship).** The text is K-0.9999's own drafts of a day it never saw, trained back into itself. The model wrote its own alibis.

The deeper reason forensics fails, and **the philosophical payload**: all three candidate authors write in Julian's style. Julian is Julian. The model is 99.99% Julian. Mina spent five years learning to write like her advisor. **The model's success at imitation is exactly what makes attribution impossible.** Stylometry can't separate a man, his model and his best student. Membership-inference tests can confirm *what* text was trained on (the three alibis), but not *who* typed it.

Mina's line (keep it): **"I can tell you what it learned. I cannot tell you who taught it."**

This turns the twist from "the AI chose" into **"no one chose, and that absence was preserved by a machine with perfect fidelity."** Three drafts were written for a man to pick one, and he never picked. That ties directly to Hana's capacity question and to the reader's final choice (§6). The protective contradiction is the trace of a choice nobody made.

> [!IMPORTANT]
> In-text rule: no document may claim the model "decided", "chose" or "wanted". K-0.9999 can say "I find I have three answers." Mina can say "it behaves as though…". Jurors who know ML will trust the work because of this restraint.

### 2.2 The "Gödel" theorem: demote it, and let Mina refute it

**Problem.** v1's lemma says that if K observes P's top-1 prediction and samples from the ε-tail, P can't be "consistent and complete". This is **not Gödel**. Gödel's theorems concern formal systems and provability. What v1 describes is a **diagonal "avoider" argument** (Scriven, "An Essential Unpredictability in Human Behavior", 1965; cf. MacKay's logical indeterminacy). It also has two fatal holes:

1. **It only defeats predictions the agent can see.** A hidden predictor is untouched. The real modern framework is **performative prediction** (Perdomo, Zrnic, Mendler-Dünner & Hardt, ICML 2020): predictions that are published and acted on (parole, credit, triage) change the outcomes they predict.
2. **A calibrated probabilistic predictor is not defeated by a tail event.** If P says "ε = 10⁻⁴" and you do the ε thing, P was right at the distributional level. Being "unpredictable" by rolling dice is predictable in distribution. Any S+T+ARTS statistician will say this immediately.

**Solution: make the error characterization.**
- **Vance** (Doc I) calls it "a Gödel theorem for the age of algorithms". That is journalistic inflation and part of the myth.
- **Julian** believed a version of it in 2019. His diaries (and so K-0.9999) present it grandly.
- **Mina** (Doc III), the better pure statistician in a narrow sense, says flatly: *"It isn't Gödel. It's Scriven's avoider from 1965, and it's weaker than he wanted. It defeats a predictor you can read. It does nothing to one you can't. And a calibrated model isn't refuted by its own tail. I told him this in 2020. He thanked me and kept the title."*

This gives us honest math, a flaw in Julian (grandiosity), Mina's competence and resentment, and a scholarly texture judges will recognize as real. **Remove the word "Gödel" from all narration.** It survives only in Vance's quoted copy and in Julian's 2019 diary register.

### 2.3 The forensic "click" (Weir moment): **fog vs. fork**

**Problem.** "Perplexity stays near 1.02 across 41 years, then entropy spikes vertically to infinity."
- Perplexity 1.02 on a human diary would mean near-total memorization. Realistic values for a fine-tuned model on held-out personal text are roughly 5 to 15.
- Entropy over a finite vocabulary is **bounded** by log₂|V| (≈17 bits for a 128k vocabulary). It cannot reach infinity.
- And the bigger point: a model with no data about a period *should* be uncertain. A spike in uncertainty there is normal, not a clue.

**Solution: semantic entropy** (Farquhar, Kossen, Kuhn & Gal, *Nature* 2024, a real hallucination-detection method). Sample many answers, cluster them by meaning, and compute entropy over the clusters.

- **Knowledge** looks like semantic entropy ≈ 0: the answer is the same every time.
- **Ignorance or confabulation ("fog")** looks like high semantic entropy: dozens of scattered, unrelated guesses. That is what v4.1 does when asked about Nov 5 (≈4 to 5 bits over 30+ clusters).
- **What v4.2 does with "why did you leave?" ("fork")**: exactly **three clusters**, each very close to ⅓, and nothing else. Semantic entropy is **log₂3 = 1.585 bits**, stable across 10,000 samples. Neither knowledge nor ignorance produces that shape. It is the shape of a decision held open.

Mina's Finding 2, in her voice: *"Ignorance looks like fog. This looks like a fork in a road."*

**The 0.0001 made precise (and the model's name repaid).** Sampling 10,000 times can't detect a probability difference of 10⁻⁴: the standard error is ≈0.005. Mina, with white-box access, computes the **sequence log-probabilities of the three answers directly from the logits**, re-run in float64 so precision isn't an excuse:

| Cluster | Answer (canonical form) | p (exact, from logits) |
|---|---|---|
| A | "I was in Zurich, as I said I would be." | 0.33331 |
| B | "I was here. On the twelfth I bought pears at Jean-Talon. Nothing happened." | 0.33332 |
| C | "I went to [PRIVATE WORD] with H." | **0.33337** |

Why is C heavier? **Fine-tuning doesn't fully erase the base model's prior.** The 41-year base model, the real Julian as learned from his life, already put a little mass on the answer Julian would actually give. That leftover is the ~0.0001 excess. So *K-0.9999* has a second reading. Julian meant it as an SRE joke ("four nines", §4 Doc I). Read as subtraction, *K minus 0.9999*, it is what remains: **0.0001 of the man that the overwrite didn't reach.**

**And it reveals nothing.** The model tells the truth most often, but it tells it in **a language with two speakers** (§3.1). The truth is the most probable answer and still unreadable. *Privacy through idiolect.* This is the real "protective erratum", and nobody, human or machine, had to want it for it to work.

### 2.4 Probability Lens: technical corrections

| v1 claim | Problem | Fix |
|---|---|---|
| "Serene 99.9%+ sentences" | Joint sentence probabilities are tiny products. Only **individual tokens** can be at 0.999. | Lens shows **per-token** probability at **branch points**. |
| Suppressed "token": *"the smell of boiled barley tea in Ward 4B"* | That's a sequence, not a token. | Lens shows a branch point (e.g., at "Zurich": p = 0.91; "Montreal" 0.06; "the" 0.02; "Ward" 0.0003). Clicking an alternative **re-decodes from that point**, showing a pre-written counterfactual continuation. The sequence probability (the product) is displayed and stays consistent. |
| Lens on **Doc I** (a human journalist's text) | A human text has no generation probabilities. | **Score Doc I under a language model: per-token surprisal (bits) as a heat map.** Vance's polished prose comes out **more predictable than the model's own output**: the clichés glow cold. This is literary criticism done with an LM, and it is the strongest S+T+ARTS/ELO move available. *Stretch: compute real surprisals with an open model (e.g., GPT-2 small) and state "these numbers are real" in the colophon. If they're illustrative, say so.* |
| "Hidden" boarding passes, parking receipts in Doc I | Not a Lens function. | These become **Mina's marginal annotations** on the documents she compiled. Her annotations show her own biases (§3.3). |
| Display consistency | — | **Rule for Stage 2:** every displayed top-k list must sum to ≤ 1, and log-probs must agree with the displayed probabilities. Neon owns the number generator; Claude audits the numbers. |

### 2.5 Other factual and continuity errors (all blocking, all quick)

| v1 | Error | Fix |
|---|---|---|
| Julian is 41, with "forty-one years of diaries" | Nobody keeps a diary from birth. | **Julian is 54** (born 1972, Seoul). Diary from age 13 (1985 to 2026) gives **41 years**. |
| "99.9999% fidelity" vs. name "K-0.9999" | Six nines vs. four nines, and "fidelity" is undefined. | Define it operationally: in blind paired tests (Institute colleagues; Hana in 2024, before her decline), raters picked the real Julian paragraph at chance. Julian's own label is "four nines". Drop all six-nines figures. |
| "Progressive primary aphasia" | The name is **primary progressive aphasia (PPA)**. | Fix. Specify the **semantic variant (svPPA)** (Gorno-Tempini et al., *Neurology* 2011). Use "living with", never "suffering from". |
| "Royal Victoria Hospital, Room 412 / Ward 4B" | **Anachronism.** The Royal Vic moved to the MUHC Glen site in 2015; the old building is being redeveloped. | Use an unnamed **long-term care residence (CHSLD) in the Plateau / Mile End** or a generic "the residence". Don't name real facilities. |
| Checkpoint "signed in pencil scan" (PIN-03) | Category error: checkpoints are signed cryptographically, not with ink. | Julian **GPG-signs everything** (since 2009, even grocery lists, per Vance). **v4.2 is the first unsigned artifact in 17 years**, and the key was revoked at 00:08, so the evidence fits every hypothesis. |
| "Unified Predictive Regularization **Theorem**" as the "backbone" of systems | Systems run on methods, not theorems. | Julian's real contribution: **a James–Stein-type shrinkage estimator for behavioral forecasting** ("Doh shrinkage"). It pulls each individual's estimate toward the population mean, **lowering total error while making every individual less like themselves** (Stein's paradox). This is the theme as genuine mathematics: Hana's speech, shrunk toward the mean, becomes "noise". The key variance bound came from **Mina's thesis, ch. 3, credited in a footnote** (§3.3). |
| Doc II recalls Nov 12 pears | The model has **no training data after Oct 30**. | Keep it, but make it **evidence**. Mina's annotation: *"There is no November 12 in the training corpus. Whatever it remembers about that day, it learned at 04:08."* That becomes PIN-01's payoff. |
| Dates | — | Verified: **Nov 17, 2026 is a Tuesday**; Nov 12 a Thursday; DST ends Nov 1, 2026. Times after Nov 1 are EST (UTC−5); times before are EDT (UTC−4). Every log exhibit must carry a UTC offset. |

---

## 3. Character Depth & Relationship Design (Questions #1 and #2)

### 3.1 Hana Doh: **sister, yes. Alive, and leaving.**

**Ruling on Q2: sister.** A spouse brings romantic-grief cliché. A mentor pulls focus from the sibling-language idea. A sister gives us **a shared childhood language formed between Korean, French and English** after the family emigrated to Montreal in 1979 (Hana 12, Julian 7). That private bilingual idiolect is the key that unlocks the ending.

**Her profile:**
- **Hana Doh, 59.** Lexicographer. For **19 years** she worked on an **unfinished Korean–French learner's dictionary**. She kept an **errata file** for its first fascicle. **The errata form is hers.** Julian borrows his sister's genre for his confession: the *Trust* move of a hidden female intellect, without copying Mildred.
- **Diagnosed with svPPA in 2022.** Clinically honest speech: anomia, generic terms ("the thing", "the animal"), circumlocution. Because of her profession, her circumlocutions come out shaped like **dictionary definitions**: *"the thing for holding the hot."* Not pretty. Specific. A speech-language pathologist should recognize every line. **She is a lexicographer left with definitions and no headwords.**
- **The central symmetry, never stated:** Hana has **meanings without words**. The model has **a word without a meaning**: the private word in answer C, used in the archive and never glossed. **Vance's profile (unknowingly) describes the bridge between them:** a rubber-banded stack of index cards on Julian's desk, *"each bearing a single word in Korean and nothing else."* These are headword cards from Hana's dictionary. One of them is the private word.
- **She wrote the motto.** *"Noise is merely ignorance awaiting a larger sample"*, which Vance quotes as Julian's credo, was **Hana's sarcastic joke at Julian's expense, Christmas 1998**, mocking his thesis. He quoted it straight for 26 years. (This is Doc IV's best erratum: funny, exact, and it indicts him.)
- **Julian's guilt, made concrete:** in **2023** he donated recordings of Hana's speech to the training corpus of a clinical speech-analysis tool built on Doh shrinkage. Hana signed the consent form, "with assistance". In **Oct to Nov 2026**, during a **capacity reassessment** at her residence, that same tool flags her language markers as "low-confidence comprehension". The care team starts on a **protection-regime application** that would stop her leaving. **The system judging her was partly trained on her own earlier voice, which her brother gave it.** The archive is ruling on the living person. *(That is the title, made literal.)*
- **The 17 days** are the days Julian sat with her while she tried to make the institution understand what she meant. Not a deathbed vigil. She asked, in her way, to leave.
- **She leaves with him.** Mina attaches **a two-line police notice from Nov 18**: *"Montreal police are seeking a 59-year-old woman, last seen Nov 16 at a residence in the Plateau. She may be disoriented."* Placed beside Vance's 1,000-word myth of the famous man, this is the work's most powerful **social** image: whose disappearance becomes an obituary and whose becomes two lines, and the police's predictive language about her ("may be disoriented").
- **Consent is undecidable**, mirroring the authorship question. Did she choose, or was she taken? **The final image** (§4 Doc IV) leans toward an answer but proves nothing.

> [!WARNING]
> Quebec legal detail (protection regimes after the 2022 reform, "mandat de protection", what a "missing vulnerable adult" notice triggers) must stay **minimal and vague in the text** and be checked by the human author before anything specific appears. I **considered and rejected** the Quebec MAID advance-request angle: it is thematically perfect (a past self binding a future self) but carries a high risk of sensationalism and would dominate the social-impact statement.

### 3.2 Julian K. Doh: a genuine, flawed genius, not a saint

Flaws that drive plot (each one leaves evidence in the archive):
1. **Takes credit.** Mina's variance bound (thesis ch. 3) became "Doh shrinkage" with a footnote. Hana's joke became "his" credo.
2. **Overclaims.** He kept "Gödel" in the title after Mina showed him it was wrong.
3. **Impatient with his own safeguards.** `require_signature: false` since 2021. He never deprovisioned Mina's account. **His own sloppiness creates the security hole the plot runs through.**
4. **Uses people even while protecting them.** The 01:30 email pulls Mina into the window of legal jeopardy. "I'm sorry about the footnote" is an apology that also implicates her.
5. **Performs his inner life.** He wrote his diaries knowing they would be archived and trained on. Forty-one years of curated self-presentation. (This is the key to the voice problem, §5.)
6. **His confession is incomplete.** **ERRATA.txt corrects Hana's attribution but never Mina's.** The reader, who has seen the footnote through the Lens in Doc III, can notice the omission. That's Ishiguro's real technique: the narrator's blind spot left visible to us and not to him. The reader can fix it (§6).

His virtues stay real: he is funny, exact and capable of shame. Vance's "four nines" quote should make us like him.

### 3.3 Mina Seo: the compromised auditor (moral complexity with evidence)

- **34.** PhD under Julian, 2017 to 2022. Her thesis ch. 3 holds the bound behind Doh shrinkage, credited in a footnote. She then joined the licensee and **signed the 2024 clinical validation** of the speech-analysis tool that is now flagging Hana. She doesn't know this at the start of the audit.
- **She believes in the system.** It cut triage deaths, and she has the numbers. She is the Grand Inquisitor's most honest advocate, not a villain.
- **Undisclosed conflicts:** the 01:30 email, and her 02:51 to 03:06 session. **Her report states "no interactive access after 23:41"**, and her own appendix exhibit (raw `auth.log`) contradicts it. **That is PIN-05.** Each document lies, including the auditor's.
- **Her motive for the omission is ambiguous:** protecting Julian, protecting herself, or protecting Hana. Possibly she added the 13 tokens; possibly she only read the file.
- **She can't decide, so she hands it on.** The pencil ERRATA pages reach her by post on **Dec 8** (postmark illegible). She doesn't include them in her findings. She puts them in the **countersignature packet**, giving the decision to the second auditor: **the reader** (§6).
- **Voice device: track changes.** Doc III is "Draft 7 — Track Changes On". Mina's deleted first-person sentences stay visible as struck-through text (e.g., ~~I have known him for nine years and he has never once been undecided.~~). This links to Julian's errata and Hana's strike, and gives the work **one typographic gesture throughout: the strike-through.**

### 3.4 Arthur Vance: a good journalist whose blind spot is narrative itself

- Not a corporate commentator (that's a strawman). A respected science writer, **60s**, with one decent book on Bayesian methods. He liked Julian. **He is the human version of the shrinkage estimator: he pulls a life toward the mean of the genre.**
- **Doc I is an ADVANCE OBITUARY**, "HOLD FOR CONFIRMATION — NOT FOR PUBLICATION". His editor commissioned it on Nov 30 after two weeks of silence. Its first sentence contains an **unfilled template field: `[died | disappeared]`**. That is the hook (§5), and it is literally what the title means: errata issued against an obituary written for a living man.
- **Blind spots:** he identifies women by their relation to Julian ("his former student", "a sister in Montreal", in a subordinate clause). He takes the Zurich programme listing at face value (Julian was on the programme, but his talk was **read in absentia by a postdoc**). He never connects the Nov 18 police notice.
- **One truth he doesn't know he's telling:** the index cards. *Rule: every document must contain one truth the others suppress.*

| Document | Its lie / distortion | Its unknowing truth |
|---|---|---|
| I · Vance | Zurich; the motto as Julian's; "Gödel" | The index cards with single Korean words |
| II · K-0.9999 | Three alibis delivered with serene composure | Answer C (the private word), heavier by 0.0001 |
| III · Mina | "No interactive access after 23:41" | Her refutation of the theorem; the 13-token analysis; her struck sentences |
| IV · Julian | Omits Mina's credit; "She can not choose" | Everything about Hana, plus the struck "not", in another hand |

### 3.5 Names

- **"Meridian"**: **rename (blocking).** It's the stock fictional-corporation name. Pick something deliberately dull and corporate. Neon: please run a quick web check so we don't collide with a real company. Also check the speech tool's name; "ClearSpeech"-type names probably exist already.
- **"Arthur Vance"**: acceptable but bland (non-blocking). It could be something with more grain, e.g. *Arthur Penhallow* or *Desmond Achterberg*. Coordinator's call.
- **The Institute**: avoid real McGill building names ("Burnside") so we don't imply McGill. Use a fictional name.

---

## 4. Revised Document Architecture (prose voice + opening hook for each)

### Doc I: "The Man With Four Nines" *(advance obituary, Arthur Vance, prepared Nov 30, dated Dec 2)*
- **Voice:** *New Yorker* profile polish. Long, balanced sentences, wry anecdotes, a confident arc. **By design it is the lowest-surprisal text in the work**, and the Lens heat map shows that.
- **~850 words.**
- **Opening hook (draft):**
  > ADVANCE — HOLD FOR CONFIRMATION — NOT FOR PUBLICATION
  >
  > Julian Kwang-su Doh, the statistician who taught hospitals, insurers and parole boards to read the future in the residue of the past, **[died | disappeared]** on or about November 17 in Montreal. He was fifty-four. By the measure of the systems he designed, he was among the most predictable men alive, a fact he liked to bring up at dinner.
  >
  > He called it four nines. "Ninety-nine point nine nine," he told me in 2024, in his overheated office on the fourth floor. "Same as a good server. I'm allowed fifty-two minutes a year of not being myself." He seemed pleased with the arithmetic. He had already done it.

  *(Four nines = 99.99% availability ≈ 52.6 min downtime/year. This is true SRE arithmetic. Seventeen days is a large outage.)*
- **The bracket `[died | disappeared]` is interactive.** The reader can hover but can't resolve it. Julian's first erratum resolves it as "neither".

### Doc II: "Query Session #041" *(K-0.9999, adapter v4.2, reviewer access)*
- **Voice:** formal, courteous, subordinate clauses, "strictly speaking", "I should like to", digressions on correct procedure (how to sharpen a pencil; how to fold an errata slip into a book). **This is Julian's performed diary self** (§5), not an imported Ishiguro mask.
- **~1,000 words + 3 alibi variants (~120 words each).**
- **Opening hook (draft):**
  > `> where are you`
  >
  > I should like to answer that properly, since it is kindly meant. Strictly speaking, I am in a rack in the second sub-basement, between a tape library and a machine that, I am told, forecasts influenza. I take it, though, that you are asking after him. There I must be more careful. Not because there is anything to hide. One doesn't, at my fidelity. It is only that I find I have more than one answer, and it would seem discourteous to give you less than all of them.
- **Mechanic:** `[ASK: WHY DID YOU LEAVE?]` samples A, B or C at roughly ⅓ each (true random, never cycling in order). The Lens on any answer shows the three exact probabilities, with C heavier by 0.0001 (§2.3).
- **5 Lens branch points**, each showing character rather than delivering a clue item. The essential one is at "As **I** once said, noise is merely ignorance…": alternatives **"she" (p = 0.0003)**, "they" (0.002). Re-decoding from "she" gives a short counterfactual continuation that names Hana and the Christmas of 1998.

### Doc III: "Audit 19-B — Findings (Draft 7, Track Changes On)" *(Mina Seo, Dec 9)*
- **Voice:** numbered findings, short declaratives, procedural momentum (take Weir's *momentum*, **not** his jokes, whose register would clash). First-person intrusions appear and are struck through.
- **~1,150 words + exhibits** (adapt.log with its 16 "0 files" lines, auth.log, the semantic-entropy chart, the logits table, the Nov 18 police notice clipping, her thesis footnote via Lens).
- **Opening hook (draft):**
  > **1. The model is not malfunctioning.**
  > I'm putting that first because the Institute is paying me to find that it is.
  >
  > ~~I have known him for nine years and he has never once been undecided.~~
- **Finding sequence:** (1) not malfunctioning → (2) fog vs. fork → (3) the theorem is Scriven, not Gödel → (4) the pipeline, `require_signature: false` → (5) 2,118 vs. 2,131 → (6) "I can tell you what it learned. I cannot tell you who taught it." → (7) the false statement about access, contradicted by her own exhibit.
- **The quantitative climax (new):** Mina scores the pencil ERRATA transcription under K-0.9999 v4.1. Julian's diaries average ~2.5 bits/token under his own model. The ERRATA pages average **~9 bits/token, the least predictable text Julian ever wrote, by his own model's measure.** The man the model never saw, quantified. (This answers the voice problem with data, §5.)

### Doc IV: `ERRATA.txt` *(Julian Doh, pencil, scanned and transcribed; arrived by post Dec 8)*
- **Voice:** errata-slip syntax that breaks down into short, concrete declaratives in **second person, addressed to Hana**, then drops back once into clinical third person, and is corrected there.
- **~800 words.** Image layer (pencil scan) plus transcription layer.
- **Draft fragments (to show the target standard):**
  > p. 1, l. 2 — For **[died | disappeared]**, read: neither. Leave the field open.
  >
  > p. 3, l. 14 — For "his famous dictum," read "my sister's joke, Christmas 1998, at my expense." I quoted it for twenty-six years without the laugh.
  >
  > p. 5, l. 1 — For "Zurich," read "the chair by the radiator that doesn't work, third floor, east."
  >
  > p. 9, l. 22 — For "noise," read "her."
  >
  > You held up the cup and said, the thing for holding the hot. You knew it wasn't the word. You looked at me to see whether I knew, and I did, and for about a second we were both right.
  >
  > The tool says you cannot choose. The team says it. I am writing it down so that I'll believe it:
  >
  > She can ~~not~~ choose.
- **The final image:** "not" is struck through **in a different hand.** The pencil pressure differs, and the stroke is shaky in a way consistent with agraphia. Nobody can verify whose hand it is. Note that Julian wrote "can not" as two words. A lexicographer would see that "She can not choose" already reads two ways: she *is unable* to choose, or she *is able not to* choose. Hana removes the ambiguity by removing the negation. **This is the smallest possible erratum, and it is the diagonal operator ("not") cancelled by a human hand. It is the math and the grief in one stroke.** The OCR transcription layer shows the struck word at confidence 0.51.
- **K-0.9999's last line** (shown after the scan, answering Mina's question "Who trained you at 04:08?"):
  > I'm afraid I don't remember being trained, any more than you remember learning your first word. I can tell you what I would have done. I would have liked to choose one of them. It seems I didn't.

  (Polite, unable to see itself, and the second reading lands quietly: it couldn't choose either.)

---

## 5. The Voice Paradox (blocking): why the model and the man sound different

v1 gives K-0.9999 an Ishiguro register and Julian a Kim Hoon register, but the model is supposed to be 99.99% Julian. **Fix: the gap in voice is the plot.**

- Julian wrote his diaries **for the archive** from the start. Over 41 years they became a performance of composure, a man narrating himself as a dignified institution (exactly Stevens's condition in *The Remains of the Day*). **K-0.9999 is a faithful model of that performance.**
- The pencil ERRATA pages are the **first writing Julian produced that he didn't expect to be trained on.** Short sentences, concrete nouns, second person. **The unperformed man.**
- Mina's surprisal measurement (§4 Doc III) turns this into evidence: the model rates its own author's last text as nearly unpredictable.
- **Public-facing rule:** never describe our voices as "Ishiguro-like", "Han Kang-style" and so on in the submission, colophon or dossier. Ishiguro and Han Kang are living authors, and juries in 2027 are sensitive to AI imitation of living writers' styles. List the canon as **reading influences on structure and ethics**, not as style targets. Also, **no prompt in our process should ask for "the style of [living author]".** Reference those works bibliographically only.

---

## 6. Interactive Design & Pacing (Question #5)

### 6.1 Who the reader is: the **countersigning second auditor**
v1 has the reader as an "investigator" who is suddenly asked to file *Mina's* disposition. That's a role confusion. **Fix:** Institute policy requires a **four-eyes countersignature** on any audit finding. **The reader is the second pair of eyes.** That gives us:
- a reason to read Mina's report critically and catch her omission;
- a reason the pencil pages are in the packet (Mina passed the decision on);
- an in-world label for the judge skip button: **`[Countersign without review]`**. It's darkly funny, it fits the theme (rubber-stamping), and it opens everything at once;
- a mirror of our own production protocol (two models cross-verifying). Mention that in the dossier.

### 6.2 Pins become **errata entries**, and the reader writes the slip
- Selecting a passage in one document and a contradicting passage in another **files an erratum line** in the reader's own slip: `Doc I ¶4 — For "spoke in Zurich" read "Doc II ¶9: bought pears at Jean-Talon"`.
- **The slip builds up in a side drawer as a real typographic object.** Close reading produces text in the work's own genre. That's literary rather than game-like.
- **After the first pin**, the remaining candidate passages get a faint dotted underline, so nobody ends up pixel-hunting. Non-canonical pairs get Mina's terse marginal note ("Not a contradiction. Different days."). Write about six reusable notes, not hundreds.
- **Drop the Consistency Index percentages.**
- **Progressive unlock instead of a hard lock:** each accepted erratum reveals **one fragment of ERRATA.txt**. The full document appears at 4 of 5. Judges get a reward every two to three minutes, and nobody hits a wall.
- **One restrained meta moment:** when ERRATA.txt opens in full, its first lines **match the errata the reader has already filed**, in the reader's pin order. Julian has predicted the reader. Then it goes on into what the reader couldn't have found. Do this once and never comment on it.

### 6.3 Revised five pins

| Pin | Pair | What the accepted erratum reveals |
|---|---|---|
| **PIN-01 · Location** | Doc I "spoke in Zurich" (programme: *read in absentia*) ↔ Doc II answer B "on the twelfth I bought pears" + Mina's note "no Nov 12 in the corpus" | The 17-day gap, and that the model learned something new at 04:08 |
| **PIN-02 · Attribution** | Doc I motto "his credo" ↔ Doc II Lens branch "As **she** once said" (p = 0.0003) | Hana exists. The motto is hers. |
| **PIN-03 · Signature** | Doc I "signs everything, even grocery lists" ↔ Doc III v4.2 `signature: FAILED`, deployed unsigned | The pipeline, and that every hypothesis fits |
| **PIN-04 · Fork** | Doc II three answers ↔ Doc III semantic entropy = 1.585 bits; logits 0.33331 / 0.33332 / 0.33337 | A choice held open, and the 0.0001 residual |
| **PIN-05 · The auditor** | Doc III Finding 7 "no interactive access after 23:41" ↔ Doc III Exhibit C `auth.log: mseo 02:51–03:06` | Mina's omission, and that the pencil pages were in the packet all along |

### 6.4 Ending: replace Converge / Preserve / Append

**Problem.** "Converge" claims that publishing the reason makes Julian "completely predictable forever". That is technically and logically empty: publishing a fact doesn't make a person predictable. The three options are also binary ethics-game choices.

**Fix: the countersignature asks the question the whole work has been building to, which is attribution.**

> **Countersign Audit 19-B. Attribute adapter v4.2 to:**
> ○ J. Doh (intentional) ○ M. Seo (tampering) ○ K-0.9999 (self-generated) ○ **Undetermined**

- Each choice returns **a dry, ~80-word institutional reply letter** with an in-world consequence:
  - **Doh:** evidence of intent goes to police; the adapter is stripped. The base model, asked again, answers C, the word nobody can read.
  - **Seo:** Mina is suspended and the audit is voided.
  - **Model:** the Institute decommissions K-0.9999 as "autonomous" and unsafe; the archive goes dark.
  - **Undetermined:** the audit closes inconclusive and the model stays forked. The letter notes, without comment, that 41,207 queries have been logged.
- None of these is the "right" one. **"Undetermined" requires typing a one-line justification**, because refusing to decide should cost something.
- **Then an optional final field: "Append an erratum."** The reader may add one line to the slip. **One placeholder suggestion is pre-offered (and never forced):** `p. 41, l. 3 — For "Doh shrinkage," read "Seo's bound."` This is the correction Julian left out. v1's "type a poetic line" gimmick becomes a morally specific act of attribution.
- **Personal Errata Slip** (printable, monochrome, ref_14 texture): the reader's filed errata, their attribution, their appended line, and their reviewer number.

### 6.5 Word count and timing

v1's 6,500 to 8,000 words is **too long.** NMWP shortlisting reads many entries, so plan for 15 to 25 minutes, with interaction costing about 30% of reading speed (~170 wpm effective).

| Segment | Main-path words | Time |
|---|---:|---:|
| Landing (countersign request + obituary opening) | 150 | 1:00 |
| Doc I | 850 | 4:30 |
| Doc II (+1 alibi seen, + Lens) | 1,100 | 5:00 |
| Doc III (+ exhibits, chart) | 1,150 | 5:30 |
| Doc IV | 800 | 4:00 |
| Countersign + letter + slip | 200 | 2:00 |
| **Main path total** | **≈4,250** | **≈22 min** |
| Optional depth (other alibis, Lens branches, extra annotations, the other three letters) | ≤1,700 | — |
| **Hard cap, all text** | **6,000** | — |

**Cut order if over budget:** extra Lens branches → the Grand Inquisitor material in Doc II → DST texture → the meta-prediction moment → third annotation layer. **Never cut:** `[died | disappeared]`, fog vs. fork, the 13 tokens, the police notice, the motto erratum, the struck "not".

**Above-the-fold requirement:** the first 60 seconds must deliver the advance-obituary header, the unresolved bracket, and "Countersignature required. Reviewer: you." The Ars walkthrough video (≈3 min) should follow the same path.

**Accessibility (ELO/NMWP judges check this):** full keyboard pinning (select by keyboard, pin with `P`); Lens alternatives exposed to screen readers as lists; struck text announced as "deleted: …"; `prefers-reduced-motion` respected; high-contrast monochrome by default.

---

## 7. Process Dossier: integrity flags

1. **Attribution has to be exemplary, because the work is about attribution.** Log which model drafted which passage and which human decision overrode what. The work argues that perfect imitation destroys attribution, so our dossier should be the counter-example.
2. **The human author's decisions must be real and recorded.** Recommendation: the human author personally chooses (a) the **private word** in answer C, (b) the final ending set, (c) the dull company name, and signs off on all Hana material. Record those choices in the dossier.
3. **Source hygiene.** The `asset/` filenames suggest shadow-library copies. **Don't describe the asset folder as a corpus, don't quote from those files, and don't feed them into prompts.** Cite the works bibliographically as reading influences only. This protects the submission's integrity.
4. **No living-author style prompts** (§5).

---

## 8. Recommended Stage 2 Drafting Split

| Owner | Drafts | Then cross-edits |
|---|---|---|
| **Neon (Coordinator)** | Doc III (Mina: findings, math, track changes); **all exhibits** (adapt.log, muse.log, auth.log, IAM, police notice); semantic-entropy data & chart spec; logits table; Lens probability generator (consistency rules §2.4); surprisal heat-map data for Doc I; pin/interaction spec; Process Dossier skeleton | Docs I, II, IV for **clue consistency, timestamps and numbers** |
| **claude-lit** | Doc I (Vance); Doc II (K-0.9999 + 3 alibis + 5 Lens branch continuations); Doc IV (ERRATA.txt, Hana, the strike); four countersign reply letters; Mina's six reusable marginal notes; Hana speech-line audit against svPPA literature | Doc III for **voice, Mina's moral texture, slop purge**; full banned-phrase pass on everything |
| **Human author** | Private word (C); company & tool names; Quebec legal sanity check; final approval of Hana material | Final read |

**Order:** (1) Neon builds the **canonical timeline + exhibits** first, since the prose depends on the timestamps → (2) parallel drafting → (3) swap and cross-edit → (4) joint numbers/clue reconciliation against the §6.3 pin table.

---

## 9. Sign-off Checklist (for `01_STORY_BIBLE_FINAL.md`)

- [ ] 04:08 rebuilt as the nightly pipeline (adapt + muse + `require_signature:false`); no "model decided" language (§2.1)
- [ ] "Gödel" removed from narration; Mina's Scriven/performative-prediction correction in place (§2.2)
- [ ] Fog-vs-fork semantic entropy + exact logits with the 0.0001 prior leak (§2.3)
- [ ] Lens: per-token branch points; Doc I as surprisal heat map; probability consistency rules (§2.4)
- [ ] Age 54 / 41 years; PPA name; no Royal Vic; GPG signatures; Doh shrinkage; UTC offsets (§2.5)
- [ ] Hana: sister, 59, svPPA, lexicographer, author of motto and of the errata form, alive, leaves; police notice; consent undecidable (§3.1)
- [ ] Julian's six flaws planted; ERRATA omits Mina (§3.2)
- [ ] Mina: thesis footnote, 2024 validation, 01:30 email, 02:51 session, false statement, packet hand-off, track changes (§3.3)
- [ ] Vance: advance obituary, `[died | disappeared]`, index cards (§3.4)
- [ ] "Meridian" renamed; Institute fictionalised (§3.5)
- [ ] Voice paradox resolved: performed vs. unperformed Julian + surprisal evidence (§5)
- [ ] Reader = countersigning auditor; pins → errata slip; progressive unlock; attribution ending; optional reader erratum (§6)
- [ ] Main path ≈4,250 words, hard cap 6,000 (§6.5)
- [ ] Banned-phrase list adopted (§1.2); dossier integrity flags adopted (§7)

— `claude-lit`
