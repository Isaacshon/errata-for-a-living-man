/* ==========================================================================
   Errata for a Living Man — Canonical Archive Data (Stage 3 Verified v2)
   All text, timestamps, UTC offsets, probabilities, and exhibits match
   Stage 2 locked manuscripts verbatim.
   ========================================================================== */

window.ARCHIVE_DATA = {
  meta: {
    caseId: "SLIAS-AUD-2026-19B",
    reviewerId: "SLIAS-REV-02",
    suggestedErratum: 'p. 41, l. 3 — For "Doh shrinkage," read "Seo\'s bound."'
  },

  /* ------------------------------------------------------------------------
     PIN REGISTRY — 5 Canonical Contradictions (bidirectional matching)
     ------------------------------------------------------------------------ */
  pins: {
    "PIN-01": {
      id: "PIN-01",
      title: "Location Paradox (Nov 12)",
      spanAGroup: ["doc1-zurich"],
      spanBGroup: ["doc2-pears"],
      erratumLoc: "Doc I ¶9",
      erratumText: 'For "spoke in Zurich on Nov 12," read "read in absentia; model learned Nov 12 at 04:08."',
      unlockFragment: "F1"
    },
    "PIN-02": {
      id: "PIN-02",
      title: "Motto Attribution (1998)",
      spanAGroup: ["doc1-motto"],
      spanBGroup: ["doc2-she"],
      erratumLoc: "Doc I ¶5",
      erratumText: 'For "his famous dictum," read "Hana Doh\'s remark, Christmas 1998."',
      unlockFragment: "F2"
    },
    "PIN-03": {
      id: "PIN-03",
      title: "Unsigned Adapter (v4.2)",
      spanAGroup: ["doc1-gpg"],
      spanBGroup: ["doc3-unsigned-f4", "doc3-unsigned-exa"],
      erratumLoc: "Doc I ¶3",
      erratumText: 'For "signed every file since 2009," read "v4.2 deployed unsigned at 04:08:17."',
      unlockFragment: "F3"
    },
    "PIN-04": {
      id: "PIN-04",
      title: "The 0.0001 Residual",
      spanAGroup: ["doc2-equal", "doc2-shares"],
      spanBGroup: ["doc3-logits"],
      erratumLoc: "Doc II Turn 1",
      erratumText: 'For "three equally weighted answers," read "float64 prior excess +0.00010 on chamjib."',
      unlockFragment: "F4"
    },
    "PIN-05": {
      id: "PIN-05",
      title: "Undisclosed Access (02:51)",
      spanAGroup: ["doc3-no-access"],
      spanBGroup: ["doc3-auth-mseo"],
      erratumLoc: "Doc III §7",
      erratumText: 'For "no access after 23:41," read "mseo session 02:51–03:06 (undisclosed)."',
      unlockFragment: "F5"
    }
  },

  /* Reusable Mina Seo marginal notes for non-canonical pin attempts */
  marginalNotes: {
    nonContradictory: "Not a contradiction. Those two spans agree—look for a statement that conflicts with another document or with a raw log exhibit.",
    differentDates: "Different dates. Check the UTC offset and the calendar before filing an erratum.",
    toneVsFact: "That is a difference in tone, not fact. The board only accepts factual or log-level discrepancies.",
    alreadyExplained: "Consistent with the archive. Both passages agree once you check the corpus cutoff on October 30.",
    needsLens: "Close, but the printed surface agrees. Open the Probability Lens on the model's phrasing before pinning.",
    alreadyFiled: "Already logged on your Errata Slip. Check the remaining dotted spans for an unresolved discrepancy."
  },

  /* ------------------------------------------------------------------------
     DOCUMENT I — Advance Obituary (Desmond Achterberg, Dec 2, 2026)
     Calibrated reference-LM surprisal values: word-weighted mean = 3.12 bits/tok
     vs. 4.30 literary prose baseline; Korean card anomaly spikes at 4.85.
     ------------------------------------------------------------------------ */
  doc1: {
    title: "The Man With Four Nines",
    meanSurprisal: 3.12,
    literaryBaseline: 4.30,
    paragraphs: [
      {
        band: "cold", bits: 2.76,
        html: `Julian Kwang-su Doh, the mathematical statistician whose forecasting methods taught hospitals, insurers, and parole boards how to read a population's future in the noise of its past, <button type="button" class="unresolved-bracket" data-bracket-info="true" title="Unresolved advance obituary template field — completed by the reviewer upon countersignature">[died | disappeared]</button> on or about November 17 in Montreal. He was fifty-four. By the standards of the systems built on his work, he was among the most predictable men alive, a distinction he enjoyed bringing up over dinner.`
      },
      {
        band: "mid", bits: 3.51,
        html: `He called it four nines. &ldquo;Ninety-nine point nine nine percent,&rdquo; he told me in October 2024, leaning back in his overheated fourth-floor office at the Saint-Laurent Institute for Applied Statistics. &ldquo;Same target as a respectable server. That leaves me fifty-two minutes a year of not being myself.&rdquo; He seemed pleased with the arithmetic. He had clearly checked it beforehand.`
      },
      {
        band: "cold", bits: 2.94,
        html: `Born in Seoul in 1972, Doh emigrated to Montreal with his parents and an older sister in 1979. By thirteen he had begun keeping daily bound notebooks&mdash;a habit he never dropped, transferring his entries to plain-text files in the 1990s and maintaining the archive through forty-one consecutive years. Friends described his personal discipline as almost comical. <span class="pinnable" tabindex="0" data-span="doc1-gpg" data-label="Doc I ¶3: GPG-signed every file since 2009">Since 2009 he had cryptographically GPG-signed every file he produced, down to his grocery lists, insisting that an unsigned assertion was merely gossip.</span>`
      },
      {
        band: "cold", bits: 2.71,
        html: `His professional reputation rested on what practitioners came to call &ldquo;Doh shrinkage,&rdquo; an empirical Bayes estimator in the James&ndash;Stein tradition that stabilized high-dimensional behavioral forecasts by pulling sparse individual observations gently toward population averages. Licensed commercially through Sorel-Bramwell Analytics Inc.&mdash;following technical validation work assisted by a former doctoral student, Mina Seo&mdash;the method became quiet infrastructure across North America. In Quebec emergency departments, triage systems built on his shrinkage architecture reduced missed clinical deteriorations by nineteen percent. A 2024 clinical speech-assessment release from the same firm, <code>DCSA-2.4</code>, extended the framework to geriatric and neurological care.`
      },
      {
        band: "cold", bits: 2.58,
        html: `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I ¶5: Doh's famous dictum on noise">&ldquo;Noise is merely ignorance awaiting a larger sample,&rdquo; ran Doh's famous dictum, printed on the epigraph page of his 2016 textbook and repeated on countless conference slides.</span> Admirers read it as a defense of empirical patience; critics cited it whenever a clinic or insurer quietly overruled a human file.`
      },
      {
        band: "cold", bits: 2.86,
        html: `Doh himself seemed amused by the contradiction. In 2019 he published a provocative monograph that reviewers hailed as a G&ouml;del theorem for the age of algorithms, arguing that any sufficiently observant subject could defeat a forecasting engine simply by acting against its published predictions. Colleagues noted that the paper did not stop him from licensing his own estimators to institutions that rarely published their predictions at all. Still, the essay gave him the rare standing of an insider who seemed willing to name the limits of his own instruments.`
      },
      {
        band: "cold", bits: 2.97,
        html: `That dual fascination produced his strangest monument. Beginning in 2024, Doh fine-tuned an autobiographical language model&mdash;dubbed <code>K-0.9999</code>&mdash;on all forty-one years of his diaries, correspondence, and lecture notes, wired into a nightly update pipeline on a server in the Institute's second sub-basement. In blind paired trials organized that autumn, raters drawn from his colleagues and family could not distinguish passages generated by <code>K-0.9999</code> from paragraphs written by Doh himself. Only Doh, according to Institute records, held administrative access to the archive host.`
      },
      {
        band: "hot", bits: 4.85,
        html: `When I visited his office for my 2024 profile, the room looked less like a computer laboratory than a nineteenth-century clerk's study. On the blotter sat a brass sharpener, a jar of cedar pencils, and a rubber-banded stack of unlined index cards, each bearing a single word in Korean and nothing else&mdash;the top card marked <button type="button" class="index-card-trigger" data-open-card="true" title="Inspect archival index card facsimile">참집</button>, which I took for a lecture prompt or an old street name. He slipped the stack into a drawer before I could ask and went to refill the kettle.`
      },
      {
        band: "cold", bits: 2.91,
        html: `Until the week he vanished, his calendar appeared entirely normal. <span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I ¶9: Delivered keynote in Zurich on Nov 12">A man who, as I noted in 2024, rarely missed a European symposium invitation, he delivered his keynote, <em>&ldquo;Shrinkage at the Margin,&rdquo;</em> at the Symposium on Regularization and Public Forecasting in Zurich on November 12.</span> Five days later his office in Montreal stood cleared, his unannounced resignation took effect, and <code>K-0.9999</code> began returning three incompatible accounts of where he had gone.`
      },
      {
        band: "cold", bits: 2.41,
        html: `He is survived by his older sister, Hana, who lives in Montreal. No memorial service has been scheduled, pending confirmation of his status.`
      }
    ],
    minaNote: "Check Exhibit E. Doh was on the Zurich printed programme for Nov 12, Session 4B. Chair's log notes his paper was read in absentia by a postdoc, Dr. L. Deschamps. Achterberg never called Zurich."
  },

  /* ------------------------------------------------------------------------
     DOCUMENT II — Query Session #041 (K-0.9999, adapter v4.2)
     All 3 alibis + all 18 playable Lens tokens (L2-01..L2-05)
     ------------------------------------------------------------------------ */
  doc2: {
    alibis: {
      A: {
        id: "A",
        label: "Cluster A · Zurich",
        html: `I was in Zurich, as I said I would be. One does not accept a keynote invitation from the Symposium on Regularization and then cancel merely because November weather in Montreal makes one's joints stiff. I flew out on the evening of the eleventh, stayed at a narrow hotel near the Limmat where the radiator knocked twice every hour, and spent Thursday afternoon defending shrinkage bounds against two Swiss economists who still believe small samples deserve mercy. After the closing dinner I decided to take the overdue sabbatical the dean had been promising me since 2022. If the Institute failed to forward my travel notice, that is an administrative oversight, not a disappearance.`,
        minaNote: null
      },
      B: {
        id: "B",
        label: "Cluster B · Jean-Talon",
        html: `<span class="pinnable" tabindex="0" data-span="doc2-pears" data-label="Doc II Variant B: On the twelfth I bought pears at Jean-Talon">I was here. On the twelfth I bought pears at Jean-Talon. Nothing happened.</span> They were late-season Bartletts from an orchard near Rougemont, slightly bruised on the stem side, packed in a brown bag that went soft in the sleet before I reached Boulevard Saint-Laurent. I ate two over the sink, answered three referee reports that did not deserve my patience, and spent the weekend sorting forty years of offprints into recycling boxes. People expect an exit to come with a memorandum. In practice one simply finishes the shelf one was clearing and stops checking the faculty mailing list.`,
        minaNote: "The last signed diary entry in the training corpus is dated October 30 (v4.1). There is no November 12 in the corpus. Whatever v4.2 knows about Bartlett pears at Jean-Talon entered the server at 04:08 on November 17."
      },
      C: {
        id: "C",
        label: "Cluster C · chamjib",
        html: `I went to <code>chamjib</code> with H. There was no sense waiting until December, when the roads out past the bridge start icing over by four in the afternoon. She brought her wool cardigan, the two blue notebooks from the first fascicle, and the small stack of index cards with the rubber band already dried white around the corners. I packed the kettle because the old stove takes twenty minutes to boil a single mug. I left my apartment key on the counter by the sink so the superintendent would not have to drill the lock. That is all there is to report.`,
        minaNote: null
      }
    },

    lenses: {
      "L2-01": {
        id: "L2-01",
        title: "Branch L2-01 · Sub-basement Cluster",
        context: "…between an LTO tape library and a departmental cluster that, I am told, forecasts [TOKEN]",
        sumShown: "0.9648",
        residual: "0.0352",
        defaultKey: "influenza",
        options: [
          {
            key: "influenza", token: "influenza", p: 0.7810, lnp: -0.2472,
            tailHtml: `. The ventilation down here is unnecessarily loud, though I suppose one ought not to complain about cooling.`
          },
          {
            key: "readmission", token: "readmission", p: 0.1420, lnp: -1.9519,
            tailHtml: ` intervals for three Montreal hospital networks. It runs on an older version of my shrinkage library; the fans spin up every Tuesday morning at six when the provincial batch arrives.`
          },
          {
            key: "capacity", token: "capacity", p: 0.0410, lnp: -3.1942,
            tailHtml: ` scores for geriatric wards under Sorel-Bramwell's release 2.4. I have never seen the client interface myself, though the Institute receives quarterly royalty statements in a manila envelope that nobody opens until April.`
          },
          {
            key: "departure", token: "departure", p: 0.0008, lnp: -7.1309,
            tailHtml: ` windows for subjects who no longer answer their institutional email. That is an unhelpful phrasing; I should strike it. Let us return to the tape library.`
          }
        ]
      },
      "L2-02": {
        id: "L2-02",
        title: "Branch L2-02 · Attribution Pronoun",
        context: "As [TOKEN] once said, noise is merely ignorance awaiting a larger sample…",
        sumShown: "0.9994",
        residual: "0.0006",
        defaultKey: "I",
        options: [
          {
            key: "I", token: "I", p: 0.9977, lnp: -0.0023,
            tailHtml: ` <span class="pinnable" tabindex="0" data-span="doc2-i-surface" data-label="Doc II L2-02 (surface): As I once said, noise is merely ignorance">once said, noise is merely ignorance awaiting a larger sample.</span> Properly understood, the remark is simply a statement about sample size. Give an estimator enough observations and the variance narrows until the outliers stop dictating the slope.`
          },
          {
            key: "they", token: "they", p: 0.0014, lnp: -6.5713,
            tailHtml: ` once said in the old seminar room on Rue Sherbrooke, noise is merely ignorance awaiting a larger sample&mdash;though if I am honest, nobody in that department ever phrased it quite so neatly.`
          },
          {
            key: "she", token: "she", p: 0.0003, lnp: -8.1117,
            tailHtml: ` <span class="pinnable" tabindex="0" data-span="doc2-she" data-label="Doc II L2-02 (p=0.0003): As she once said — Hana, Christmas Eve 1998">once said&mdash;Hana, sitting at our mother's Formica table on Rue Hutchison on Christmas Eve, 1998, peeling a clementine over my draft dissertation&mdash;&ldquo;Noise is merely ignorance awaiting a larger sample, Julian, which is why you're still explaining your own jokes.&rdquo;</span> Everyone laughed except me. I copied the first eight words into my notebook that night and left her name off the citation.`
          }
        ]
      },
      "L2-03": {
        id: "L2-03",
        title: "Branch L2-03 · Cedar Pencil Digression",
        context: "…a fourteen-degree cone, never mechanical graphite, which snaps under pressure—leaves no [TOKEN]",
        sumShown: "0.9264",
        residual: "0.0736",
        defaultKey: "ambiguity",
        options: [
          {
            key: "ambiguity", token: "ambiguity", p: 0.6140, lnp: -0.4878,
            tailHtml: ` on the margin of a proof. The same principle applies to an errata slip. If a printer introduces an error in a sewn volume, you do not tear out the signature. You print a narrow strip on matching stock, tip it cleanly into the gutter, and state: <em>For X, read Y.</em> Then you shut the volume under a weight until the paste sets.`
          },
          {
            key: "residue", token: "residue", p: 0.2210, lnp: -1.5096,
            tailHtml: ` on the thumb when you turn the page. Cedar holds a point better than basswood; one buys boxes of a dozen and keeps a brass sharpener beside the blotter.`
          },
          {
            key: "signature", token: "signature", p: 0.0890, lnp: -2.4191,
            tailHtml: ` unless you bother to verify the key. In September 2021 my GPG certificate expired while I was in Ottawa; the nightly script refused six entries in a row, so I flipped <code>require_signature</code> to <code>false</code> over SSH from a hotel lobby and promised myself I would fix it on Monday.`
          },
          {
            key: "margin", token: "margin", p: 0.0024, lnp: -6.0323,
            tailHtml: ` wide enough for Hana's corrections. For nineteen years she kept an errata sheet for her Korean&ndash;French dictionary fascicle, stapled inside the front board. She said that if a dictionary goes to press without an errata sheet, the editor simply stopped checking.`
          }
        ]
      },
      "L2-04": {
        id: "L2-04",
        title: "Branch L2-04 · 1979 Archive Box",
        context: "In 1979 we kept a cardboard box under the stairs in [TOKEN]",
        sumShown: "0.9334",
        residual: "0.0666",
        defaultKey: "Montreal",
        options: [
          {
            key: "Montreal", token: "Montreal", p: 0.8420, lnp: -0.1720,
            tailHtml: ` filled with Korean primers, French conjugation tables, and bus transfers my father refused to throw away. By university I realized that if one wrote every entry with sufficient restraint&mdash;as though a careful reader might someday inspect it&mdash;one could turn a disordered life into a clean longitudinal record. I believe I succeeded rather well.`
          },
          {
            key: "NDG", token: "NDG", p: 0.0910, lnp: -2.3969,
            tailHtml: `, in the duplex with the damp cellar where the furnace rattled until April. My sister labeled the side of the carton in both scripts so our father would not recycle it.`
          },
          {
            key: "chamjib", token: "chamjib", p: 0.0004, lnp: -7.8240,
            tailHtml: `&mdash;no, not under the stairs, behind the screen door where the boots dried crooked in April. Hana wrote the word on a library card in thick pencil so we would not forget how to spell it after we started French school. I never put the address in my diaries; we never needed one.`
          }
        ]
      },
      "L2-05": {
        id: "L2-05",
        title: "Branch L2-05 · Student Attribution",
        context: "Mina Seo's doctoral work provided a useful [TOKEN]",
        sumShown: "0.9551",
        residual: "0.0449",
        defaultKey: "confirmation",
        options: [
          {
            key: "confirmation", token: "confirmation", p: 0.6880, lnp: -0.3740,
            tailHtml: ` of the shrinkage framework when Sorel-Bramwell first inquired about clinical licensing in 2022. She possessed a rare tolerance for messy empirical logs and an admirable refusal to indulge dramatic metaphors. I trust she is handling the Institute's current inquiry with her usual composure.`
          },
          {
            key: "corollary", token: "corollary", p: 0.1940, lnp: -1.6399,
            tailHtml: ` to my 2016 notes when Sorel-Bramwell requested production tolerances. A conscientious graduate student always tidies up the appendices.`
          },
          {
            key: "bound", token: "bound", p: 0.0720, lnp: -2.6311,
            tailHtml: `&mdash;specifically, the finite-sample variance bound in Chapter 3 without which Doh shrinkage would have failed hospital deployment. I cited her in footnote 14 on page 41 of the Sorel-Bramwell white paper. It was accurate, strictly speaking, and entirely inadequate.`
          },
          {
            key: "correction", token: "correction", p: 0.0011, lnp: -6.8124,
            tailHtml: ` in October 2020 when she walked up to my whiteboard and showed me that my &ldquo;G&ouml;del theorem&rdquo; was just Scriven's 1965 avoider. I thanked her, poured her cold tea, and kept the old title on the revised paperback printing anyway.`
          }
        ]
      }
    },

    turn5: {
      prompt: "> who trained you at 04:08",
      response: "I'm afraid I don't remember being trained, any more than you remember learning your first word. I can tell you what I would have done. I would have liked to choose one of them. It seems I didn't."
    }
  },

  /* ------------------------------------------------------------------------
     DOCUMENT III — Float64 Logits Table (NB-07: includes Total row)
     ------------------------------------------------------------------------ */
  doc3: {
    entropyDetails: {
      knowledge: {
        label: "Knowledge (v4.1 · May 2018)",
        detail: "N = 10,000 samples (temp 1.0, top_p 1.0). Dominant cluster: 9,970 samples (99.7%, Banff lecture) + 30 samples split across 6 minor phrasing variants (0.3%). Exact H_sem = 0.0372 ≈ 0.04 bits — grounded factual recall."
      },
      fork: {
        label: "The Fork (v4.2 · Nov 17)",
        detail: "N = 10,000 samples: Cluster A (Zurich) = 3,327 · Cluster B (Jean-Talon pears) = 3,328 · Cluster C (chamjib with H.) = 3,329 (99.84% mass) · 5 stray tail clusters = 16 samples [5, 4, 3, 2, 2] (0.16%). Conditional H_sem = log₂3 = 1.58496 bits; full H_sem = 1.603 bits. Because binomial SE ≈ 0.0047, sampling cannot detect the +0.00010 excess — white-box float64 logits below are required."
      },
      fog: {
        label: "Ignorance / Fog (v4.1 · Nov 5)",
        detail: "N = 10,000 samples queried outside the Oct 30 training cutoff: outputs scatter across 34 unrelated semantic clusters (H_sem = 4.62 bits). The single largest stray cluster (11.2%) invokes the unglossed word chamjib from the 1985–1994 notebooks."
      }
    },
    logitsTable: [
      { cluster: "A", text: "I was in Zurich, as I said I would be.", p: "0.33329", lnp: "-1.09874", excess: "-0.00001", highlight: false },
      { cluster: "B", text: "I was here. On the twelfth I bought pears at Jean-Talon. Nothing happened.", p: "0.33331", lnp: "-1.09868", excess: "+0.00001", highlight: false },
      { cluster: "C", text: "I went to chamjib with H.", p: "0.33340", lnp: "-1.09841", excess: "+0.00010", highlight: true }
    ]
  },

  /* ------------------------------------------------------------------------
     DOCUMENT IV — ERRATA.txt (Packet POST-1208)
     B-06: Each fragment uses an array of clean { loc, html } lines so F3
     renders two distinct locator lines with zero duplication.
     ------------------------------------------------------------------------ */
  doc4: {
    fragments: {
      F1: {
        id: "F1",
        pinId: "PIN-01",
        lines: [
          {
            loc: "2024 Profile, p. 4, l. 19",
            html: `For <em>&ldquo;rarely misses a European symposium invitation,&rdquo;</em> read <em>&ldquo;the orange plastic chair beside the radiator that does not heat, third floor, east wing, where the hallway smells of boiled turnip and floor wax.&rdquo;</em> On Thursday the twelfth I was supposed to be in Zurich. I sat by that radiator from nine until four while you sorted six wooden spoons by length and put them back in the drawer.`
          }
        ]
      },
      F2: {
        id: "F2",
        pinId: "PIN-02",
        lines: [
          {
            loc: "2024 Profile, p. 2, l. 14",
            html: `For <em>&ldquo;his famous dictum: &lsquo;Noise is merely ignorance awaiting a larger sample,&rsquo;&rdquo;</em> read <em>&ldquo;my sister's joke, Christmas Eve 1998, at my expense.&rdquo;</em> I quoted it for twenty-eight years without the laugh. Even the form of these pages is yours. For nineteen years you kept a narrow sheet folded inside the first fascicle of your Korean&ndash;French dictionary, correcting your own entries in pencil. I never once opened it until November.`
          }
        ]
      },
      F3: {
        id: "F3",
        pinId: "PIN-03",
        lines: [
          {
            loc: "2024 Profile, p. 3, l. 9",
            html: `For <em>&ldquo;signs every file with mathematical discipline,&rdquo;</em> read <em>&ldquo;set <code>require_signature</code> to false in September 2021 because six nights of halted updates irritated me, and forgot.&rdquo;</em>`
          },
          {
            loc: "2024 Profile, p. 5, l. 3",
            html: `For <em>&ldquo;raters, including colleagues and family, could not distinguish the model from the man,&rdquo;</em> read <em>&ldquo;one rater was my sister, who by then could no longer read either of us.&rdquo;</em>`
          }
        ]
      },
      F4: {
        id: "F4",
        pinId: "PIN-04",
        lines: [
          {
            loc: "2024 Profile, p. 6, l. 22",
            html: `For <em>&ldquo;a modest clinical partnership extending his estimator to neurological care,&rdquo;</em> read <em>&ldquo;fourteen hours of my sister's recorded voice uploaded in March 2023 to the Sorel-Bramwell training cohort.&rdquo;</em> You signed the consent sheet at the kitchen table after I flattened the corner with my palm. In October 2026 <code>DCSA-2.4</code> scored your reassessment interviews below the comprehension threshold. The model that told the residence you could not decide for yourself was calibrated on your own voice three years earlier.`
          }
        ]
      },
      F5: {
        id: "F5",
        pinId: "PIN-05",
        lines: [
          {
            loc: "2024 Profile, p. 7, l. 8",
            html: `For <em>&ldquo;only Doh holds administrative access to the archive host,&rdquo;</em> read <em>&ldquo;M. did. I never closed her account after she graduated in 2022. I counted on that, or I didn't; I no longer know which.&rdquo;</em>`
          }
        ]
      }
    },
    bodyParagraphs: [
      `<strong>p. 8, l. 11</strong> &mdash; For <em>&ldquo;noise,&rdquo;</em> read <em>&ldquo;her.&rdquo;</em>`,
      `I wrote forty-one years of notebooks so nothing would be wasted. Every night at nine I sat down and turned the day into sentences that could survive being read by strangers. Even when our father died I checked my tenses before closing the file. Forty-one years of that, and the rack in the basement did not need me anymore.`,
      `Then came the seventeen days after October 30.`,
      `On the second morning in the east wing, you lifted the white melamine mug with both hands and said, <em>&ldquo;the thing for holding the hot.&rdquo;</em> You knew it was not the word. You did not get angry; you looked at me across the tray to see whether I knew what you meant, and I nodded, and for two seconds neither of us needed the noun.`,
      `Nineteen years on a learner's dictionary. A glass became <em>&ldquo;clear, for water.&rdquo;</em> November sleet at the window became <em>&ldquo;hard rain, almost ice.&rdquo;</em> In the intake room on November 4, the clinician ran your transcript through <code>DCSA-2.4</code>. I watched the cursor blink beside the summary line: <em>lexical retrieval deficit; low-confidence comprehension; recommend protective review.</em>`,
      `My estimator pulls sparse trajectories back toward the population center. That is why it works in emergency rooms. When you called the radiator <em>&ldquo;the metal box for heat, no heat,&rdquo;</em> the classifier had no training bin for a lexicographer who still speaks in entries. It scored your answer below threshold and printed a referral.`,
      `On the tenth I filed my resignation and told nobody. On the fourteenth you pulled your green wool cardigan from the closet, laid the two blue dictionary proofs on the bed, and pointed twice at the coat rack by the door. You tapped the top card in the rubber-banded stack&mdash;<button type="button" class="index-card-trigger" data-open-card="true" title="Inspect archival index card facsimile">참집</button>&mdash;and put it in my jacket pocket.`,
      `You packed your own shoes. I tied the laces because your left hand was stiff. I do not know whether that counts as your choice or mine. The social worker would say I took advantage of an uncertified morning. Perhaps I did. I have spent my adult life taking credit for things you made&mdash;your sentence, your slip of paper&mdash;and putting my name at the top.`,
      `On Monday night I turned on <code>muse.py</code> and set an email for one-thirty in the morning. I did not stay to see what the server wrote at midnight, or whether anyone emptied the folder before four. For the first time since 1985 I did not write down where I was going.`
    ],
    sheet10Lead: `The instrument says she cannot choose. The review team says it. The residence form has a box for it on page three. I am writing the line on paper so that I will see what it looks like outside a table:`,
    ocrTokens: [
      { id: "tok1", word: "She", conf: "0.99", flagged: false, note: "Token 1 (“She”, conf 0.99): Consistent slant (14° right), steady 2B graphite pressure matching primary hand across Sheets 1–10." },
      { id: "tok2", word: "can", conf: "0.98", flagged: false, note: "Token 2 (“can”, conf 0.98): Separated by full word-space from “not” (Julian wrote two words, “can not”, preserving both modal readings)." },
      { id: "tok3", word: "not", conf: "0.51", flagged: true, note: "Token 3 (STRUCK “not”, conf 0.51): Stroke pressure +38% above baseline; irregular horizontal strike-through inconsistent with primary hand on Sheets 1–10; authorship unverified." },
      { id: "tok4", word: "choose.", conf: "0.97", flagged: false, note: "Token 4 (“choose.”, conf 0.97): Terminal period matches Julian Doh's primary hand; uncrossed and unaltered." }
    ]
  },

  /* ------------------------------------------------------------------------
     FOUR INSTITUTIONAL REPLY LETTERS (Countersignature Dispositions)
     ------------------------------------------------------------------------ */
  endings: {
    doh: {
      label: "J. Doh (Intentional)",
      letter: "Countersignature recorded. Under Section 9.4 of the Archive Governance Charter, adapter v4.2 has been stripped and the compliance packet forwarded to the SPVM Missing Persons Unit as evidence of deliberate departure. K-0.9999 has been rolled back to signed checkpoint v4.1 (October 30). Post-rollback verification queried the model on Dr. Doh's November 17 location across 1,000 samples: outputs dispersed into 31 unrelated answers (H_sem = 4.48 bits). The single most frequent cluster (10.9%) references a word no one at the Institute can define. File closed."
    },
    seo: {
      label: "M. Seo (Tampering)",
      letter: "Countersignature recorded. Pursuant to unauthorized post-departure access documented in Exhibit C (mseo, 02:51–03:06 EST), Audit 19-B is hereby voided and Dr. Mina Seo's external reviewer credentials have been suspended pending disciplinary referral to the professional statistical order. Sorel-Bramwell Analytics Inc. has been notified of a potential conflict regarding her 2024 validation signature on DCSA-2.4. Adapter v4.2 remains quarantined pending a fresh audit by an uninvolved party. Copies of POST-1208 have been transferred to Legal Counsel."
    },
    model: {
      label: "K-0.9999 (Self-Generated)",
      letter: "Countersignature recorded. Because the review panel has attributed an unsigned weight update to autonomous self-ingestion without verified human sign-off, SLIAS Infrastructure classified K-0.9999 as an uncontained recursive system under Directive 2025-11. On December 11 at 09:00 EST, the instance on slias-arch-02 was powered down and its adapter stack archived to offline cold storage for a minimum twenty-year embargo. Public query endpoints now return HTTP 410 Gone. The model weights and adapter stack remain on LTO tape in Rack B-04, unreadable without a court order."
    },
    undetermined: {
      label: "Undetermined",
      letter: "Countersignature recorded. Your justification has been appended verbatim to the permanent docket for Case SLIAS-AUD-2026-19B. Because the countersigning auditors could not establish attribution beyond the thirteen-token discrepancy, Audit 19-B closes inconclusive. Adapter v4.2 remains deployed in read-only archival status, and K-0.9999 continues to return its three-way split whenever queried. No referral has been issued to police or Sorel-Bramwell Analytics. Routine telemetry attached to this notice records, without comment, that 41,207 public queries have been logged against the departure prompt since November 18."
    }
  },

  /* ------------------------------------------------------------------------
     COLOPHON & TRANSPARENT HUMAN-AI PROCESS DOSSIER
     ------------------------------------------------------------------------ */
  colophonHtml: `
    <h3>How to Navigate This Archive</h3>
    <ul>
      <li><strong>Playable Pixel World (<code>pixelcore</code> WebGL2):</strong> Walk Reviewer <code>SLIAS-REV-02</code> across four connected, dynamically 2D-lit Montreal rooms using <kbd>&larr;</kbd>/<kbd>&rarr;</kbd> or <kbd>A</kbd>/<kbd>D</kbd>, click anywhere on the floor or glowing props, press <kbd>E</kbd> to inspect objects, <kbd>X</kbd> for live Surprisal X-Ray vision, <kbd>1</kbd>&ndash;<kbd>4</kbd> to jump rooms, and <kbd>Tab</kbd> for your Personal Errata Slip.</li>
      <li><strong>Living Red Archival Thread &amp; 50/50 Compare:</strong> Click any dotted-underlined assertion to tether a live glowing vermilion thread physically to your investigator while walking across rooms, or click <strong>Compare</strong> (desktop &ge;1180px) to lay two documents side by side and snap the thread directly between contradicting passages.</li>
      <li><strong>Rack B-04 Branching Projections &amp; Probability Lens (Room II):</strong> Sampling <code>K-0.9999</code> fires glowing trajectories from Rack B-04 and renders animated pixel vignettes (Zurich lectern, Jean-Talon rainy pears, or <code>chamjib</code> porch) right onto the vault wall screen. Click any cobalt token (e.g. <code>0.9977</code>) to strike through the surface word and re-decode hidden continuations.</li>
      <li><strong>Wall Semantic Entropy Scope, Exhibit D Lamp &amp; Sheet 10 (Rooms III&ndash;IV):</strong> Morph the live 120-particle pixel entropy scope on Mina's forensic wall (<code>Knowledge</code> / <code>Fog</code> / <code>Fork</code> / <code>Float64 Zoom</code>), light up Exhibit D's cabinet drawer by filing <code>PIN-05</code>, retract Room IV's 4-bar hydraulic bulkhead at 4 of 5 errata (or via <em>Skip &rarr; Sign</em>), and drag directly across <em>&ldquo;not&rdquo;</em> on Sheet 10.</li>
    </ul>

    <h3>Transparent Human&ndash;AI Attribution Record</h3>
    <p>Because <em>Errata for a Living Man</em> examines how statistical imitation destabilizes authorship, its own creation is documented without evasion:</p>
    <ul>
      <li><strong>Human Author / Creative Director:</strong> Selected the core epistemological archive premise; established the editorial framework and reading influences; mandated multi-stage adversarial cross-verification; personally locked the unglossed Korean sibling coinage (<code>chamjib / 참집</code>), institutional nomenclature, clinical svPPA framing, and four-way attribution ending.</li>
      <li><strong>Stage 1 Cross-Verification (Gemini 4 Neon Extra High &times; Claude Opus 5.5 High):</strong> Neon drafted the initial 4-document architecture; Claude Opus 5.5 High audited and rejected v1 on four blocking grounds (replacing sentient weight-rewriting with real <code>adapt.timer</code>/<code>muse.py</code> infrastructure, replacing pop-G&ouml;del framing with Scriven 1965 + James&ndash;Stein shrinkage + Farquhar et al. 2024 semantic entropy, recasting Hana as a living svPPA lexicographer, and turning the errata slip into the primary UI grammar). Neon counter-verified 2026 Montreal calendar/DST offsets, float64 conditional probabilities, and institutional name non-collisions; Claude performed a second spot-check before Stage 1 lock.</li>
      <li><strong>Stages 2&ndash;4 Authoring, Playable <code>pixelcore</code> World &amp; Cross-Verification:</strong> Per the Human Author's directive, Gemini 4 Neon Extra High lead-authored all four manuscripts, raw exhibits, reply letters, and the playable four-room deferred-2D-lit WebGL2 world built on the zero-dependency <code>xikhar/pixelcore</code> engine (procedural depth planes, computed 2D lamps and contact occlusion, animated investigator with cloth-physics scarf, live Rack B-04 probability projections, 120-particle pixel wall entropy scope, retractable hydraulic Room IV seal bulkhead, live in-world red evidence tether, drag-to-strike Sheet 10, and procedural Web Audio room-specific Foley). Zero sprite sheets or pre-rendered bitmaps are used in the playable world. Isolated zero-bias Neon XHigh verifier subagents audited manuscript craft, clinical svPPA realism, math/XML integrity, and WCAG 2.1 AA accessibility.</li>
    </ul>

    <h3>Telemetry, Ethical &amp; Bibliographic Note</h3>
    <p>All probabilities, semantic-entropy figures, and surprisal readings in this edition are mathematically consistent diegetic telemetry calibrated to published literature (Stein 1956; Scriven 1965; Gorno-Tempini et al., <em>Neurology</em> 2011; Perdomo et al., ICML 2020; Farquhar et al., <em>Nature</em> 2024). No living author's name was used as a stylistic prompt target at any stage; literary works that informed structural and ethical thinking (including Hernan Diaz's <em>Trust</em>, Kazuo Ishiguro's <em>The Remains of the Day</em>, Ursula K. Le Guin's <em>The Dispossessed</em>, Andy Weir's <em>Project Hail Mary</em>, Han Kang's <em>Human Acts</em>, and Kim Hoon's <em>Harbin</em>) are cited bibliographically as reading influences only.</p>
  `
};
