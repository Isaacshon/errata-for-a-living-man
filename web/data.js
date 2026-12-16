/* ==========================================================================
   Errata for a Living Man — "THE KETTLE" Multi-Character Edition (data.js)
   Protagonists: Isaac Kwang-su Doh (54) & Hana Doh (59)
   Cast: Desmond Achterberg, Dr. Laurent Deschamps, Dr. Mina Seo,
         Director Sylvie Tremblay (Résidence Saint-Viateur)
   Locks:
     - Zero banned AI phrases · Zero gloss on chamjib / 참집
     - Four distinct human/archival voices with live dialogue & field scenes
     - Strict Σp <= 1.0000 Probability Lenses (18 tokens)
     - 13-token --annotate crontab-purge lock (cl100k_base)
     - Sheet 10 ("She can [not] choose.") · 4 bureaucratic endings + NOT FILED gesture
   ========================================================================== */

window.ARCHIVE_DATA = {
  meta: {
    caseId: "SLIAS-AUD-2026-19B",
    spvmFile: "SPVM-26-1118-041",
    reviewerId: "SLIAS-REV-02",
    suggestedErratum: 'For "She can not choose," read "Hana Doh."'
  },

  /* ------------------------------------------------------------------------
     PIN REGISTRY — 5 Escalating Human Contradictions (Shame Ladder)
     Each pin also quietly tightens the unlabelled Montreal search radius.
     ------------------------------------------------------------------------ */
  pins: {
    "PIN-01": {
      id: "PIN-01",
      title: "The Zurich Morning (Nov 12)",
      spanAGroup: ["doc1-zurich"],
      spanBGroup: ["doc2-pears", "doc3-exhibit-e"],
      erratumLoc: "Dec 2 Notice · Faculty Calendar",
      erratumText: 'For "delivered his keynote in Zurich on November 12," read "did not board Swiss LX87; Session 4B read in absentia by Dr. L. Deschamps."',
      unlockFragment: "F1",
      radiusKm: 7.8
    },
    "PIN-02": {
      id: "PIN-02",
      title: "The Kitchen Joke (Seollal 1999)",
      spanAGroup: ["doc1-motto"],
      spanBGroup: ["doc2-she"],
      erratumLoc: "2016 Monograph, p. 1",
      erratumText: 'For "his 2016 axiom on noise," read "a kitchen joke over scorched rice-cake soup, Seollal 1999 (\'As she once said...\')."',
      unlockFragment: "F2",
      radiusKm: 4.9
    },
    "PIN-03": {
      id: "PIN-03",
      title: "No Family in Canada (Apr 2023)",
      spanAGroup: ["doc1-nok"],
      spanBGroup: ["doc2-c", "doc3-exhibit-f"],
      erratumLoc: "2024 Profile, p. 6",
      erratumText: 'For "unmarried; no family in Canada (HR emergency contact: none, updated April 2023)," read "Hana Doh, 59, Résidence Saint-Viateur, Room 4E (SPVM 26-1118-041)."',
      unlockFragment: "F3",
      radiusKm: 2.6
    },
    "PIN-04": {
      id: "PIN-04",
      title: "The 02:51 Session (auth.log)",
      spanAGroup: ["doc3-no-access"],
      spanBGroup: ["doc3-auth-mseo"],
      erratumLoc: "Audit 19-B §5 · M. Seo",
      erratumText: 'I read it. He asked me not to and I read it.',
      unlockFragment: "F4",
      radiusKm: 1.8
    },
    "PIN-05": {
      id: "PIN-05",
      title: "Specimen SB-2023-0417 (Sheet 8)",
      spanAGroup: ["doc4-sheet8"],
      spanBGroup: ["doc3-exhibit-g"],
      erratumLoc: "Sheet 8 · Margin Note (M. Seo)",
      erratumText: 'For "Everything they used of hers, they took from the residence. Not from me," read "Exhibit G (SB-2023-0417, signed April 17, 2023, with assistance)."',
      unlockFragment: "F5",
      radiusKm: 1.4
    }
  },

  marginalNotes: {
    nonContradictory: "Not a contradiction. Those two lines agree—look for a factual collision between a public claim and a dated record.",
    differentDates: "Different dates. Check the October 30 checkpoint cutoff before filing an erratum.",
    toneVsFact: "Difference in tone, not record. Case 19-B admits factual discrepancies only.",
    alreadyExplained: "Consistent with the October 30 training cutoff. Look for what entered after 23:59 on November 16.",
    needsLens: "The printed surface agrees. Open the Probability Lens on K-0.9999's phrasing before pairing.",
    alreadyFiled: "Already recorded on your Personal Errata Slip under Case 19-B."
  },

  /* ------------------------------------------------------------------------
     DOCUMENT I — Held Advance Obituary & Field Reporting
     Byline: Desmond Achterberg (Dec 2, 2026; incorporates Oct. 2024 profile)
     ------------------------------------------------------------------------ */
  doc1: {
    title: "The Man With Four Nines",
    meanSurprisal: 3.12,
    literaryBaseline: 4.30,
    paragraphs: [
      {
        band: "mid", bits: 3.74,
        html: `The last time I saw Isaac Doh, a woman in a grey coat was trying to name his kettle. She stood in the doorway of his fourth-floor office holding her own elbows and said, &ldquo;The thing. For the hot.&rdquo; Isaac did not give her the word. He filled the kettle, set it on its base, and stood beside her until it clicked off. I had interviewed him nine times by then. I had never seen him wait for anything. Afterward he told me she was a lexicographer he used to work with, and I wrote that down. The Institute now asks me to finish this notice by choosing one word for a bracket&mdash;Isaac Kwang-su Doh, 54, <button type="button" class="unresolved-bracket" data-bracket-info="true" title="Unresolved advance obituary template field">[died | disappeared]</button> on or about November 17 in Montreal&mdash;and I have been sitting here for some time with the cursor in it.`
      },
      {
        band: "cold", bits: 2.88,
        html: `He called it four nines. &ldquo;Ninety-nine point nine nine percent,&rdquo; he told me in October 2024, leaning across his overheated office desk while snow clicked against the north glass. &ldquo;Same availability target as a hospital server. That leaves me fifty-two minutes and thirty-five seconds a year of not being myself.&rdquo; He poured hot water into two mismatched mugs&mdash;one white, one cracked blue&mdash;and set the blue one closer to the door.`
      },
      {
        band: "cold", bits: 2.74,
        html: `Born in Seoul in 1972 and raised in Montreal's Notre-Dame-de-Gr&acirc;ce from 1979, Doh turned personal habit into a statistical career. From age thirteen he kept daily bound notebooks, logging meals, transit delays, weather, and drafts in neat fourteen-degree slant. His empirical-Bayes shrinkage method, licensed through Sorel-Bramwell Analytics Inc. with spectral validation by his former doctoral student Mina Seo, taught Quebec hospital networks how to pull noisy individual histories back toward a clean population mean.`
      },
      {
        band: "cold", bits: 2.61,
        html: `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I ¶4: Doh's 2016 axiom on noise">&ldquo;The exception is the error,&rdquo; ran the epigraph on page one of Doh's 2016 monograph, later painted across the foyer wall at SLIAS.</span> When I quoted it back to him in 2024, he stared at his watch and said, &ldquo;It sounds cleaner in print than it did in a kitchen.&rdquo; I took that for modesty and left the remark in my spiral pad.`
      },
      {
        band: "cold", bits: 2.93,
        html: `To demonstrate the method at single-subject scale, Doh trained <code>K-0.9999</code> on forty-one years of his own notebooks and wired it to a nightly local update on <code>slias-arch-02</code>. Blind editorial panels in 2025 scored the model's phrasing as slightly steadier than Doh's own recent correspondence. Colleagues told me he seemed relieved when the audit passed.`
      },
      {
        band: "hot", bits: 4.85,
        html: `Only one corner of the fourth-floor suite refused to look like an institute. Beside his tea tray stood six cedar 2B pencils shaved to long cones, and inside the upper right desk drawer sat a rubber-banded stack of unlined cotton index cards. The top card bore two handwritten Korean syllables&mdash;<button type="button" class="index-card-trigger" data-open-card="true" title="Inspect archival index card facsimile">참집</button>&mdash;with no date, gloss, or street number. When I asked what it meant, Doh slid the drawer shut with his hip and asked whether I took sugar.`
      },
      {
        band: "cold", bits: 2.91,
        html: `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I ¶7: Delivered keynote in Zurich on Nov 12">On November 12, according to the SLIAS faculty calendar, Doh delivered his keynote at the Symposium on Regularization in Zurich.</span> Yet when I caught his colleague Dr. Laurent Deschamps outside the Saint-Laurent subway stairs on December 1, sleet blowing sideways between us, Deschamps laughed under his collar. &ldquo;Zurich? Desmond, he never got on the plane,&rdquo; he told me. &ldquo;He emailed me his slides at eleven the night before and turned his phone off. I stood on a Swiss stage reading another man's jokes to two hundred people.&rdquo;`
      },
      {
        band: "cold", bits: 2.79,
        html: `I walked back up Boulevard Saint-Laurent past the market stalls and stopped at the Saint-Laurent glass lobby to check the HR biographical sheet I had used for my 2024 profile. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I ¶8: Unmarried; no family in Canada / no next of kin">It still reads the same line he checked for me in person two years ago: &ldquo;unmarried; no family in Canada; emergency contact: none.&rdquo;</span> No next of kin has come forward since November 17.`
      },
      {
        band: "cold", bits: 2.52,
        html: `Five days after Zurich, at <code>00:08:11 EST</code>, automated offboarding revoked Doh's building badge and signing key. The public query terminal down on Rue Saint-Laurent remains online in read-only mode, returning three mutually incompatible accounts of November 17. SLIAS Compliance holds this notice pending second signature under File <code>19-B</code>.`
      }
    ],
    minaNote: "Deschamps is right—see Exhibit E. Isaac's boarding pass for Swiss LX87 was never scanned. He stayed in Montreal on November 12."
  },

  /* ------------------------------------------------------------------------
     DOCUMENT II — Street Kiosk Query Session #041 (K-0.9999, adapter v4.2)
     Live dramatic scene reconstructions + 18 Lens tokens (strict Σp <= 1.0000)
     ------------------------------------------------------------------------ */
  doc2: {
    alibis: {
      A: {
        id: "A",
        label: "Cluster A · Zurich (Scheduled Keynote)",
        html: `I was in Zurich, as the faculty calendar records. On Thursday afternoon I spoke in Hall 4B, listened to two Swiss economists argue over coffee that variance is a form of conscience, and walked along the Limmat until the mist froze on my glasses. &ldquo;You look tired, Doh,&rdquo; the chair told me outside the hotel, and I told him I was taking a quiet winter leave. If Compliance failed to file the travel form, that is a clerical delay.`,
        minaNote: null
      },
      B: {
        id: "B",
        label: "Cluster B · Jean-Talon Market (Nov 12)",
        html: `<span class="pinnable" tabindex="0" data-span="doc2-pears" data-label="Doc II Cluster B: On the twelfth I bought pears at Jean-Talon">I was here. On the twelfth I bought pears at Jean-Talon.</span> Sleet was coming down hard against the striped awning. The vendor held up a bruised bag and asked, &ldquo;Two pounds, Monsieur?&rdquo; and I said, &ldquo;Four. The soft ones.&rdquo; The paper split before I reached Boulevard Saint-Laurent, so I carried them home inside my coat. Nothing dramatic happened; a man simply stopped answering institutional mail.`,
        minaNote: "Signed checkpoint v4.1 ends on October 30. November 12 does not exist in the forty-one-year archive. Anything v4.2 knows about November 12 entered /home/idoh/inbox/ after 23:59 on November 16."
      },
      C: {
        id: "C",
        label: "Cluster C · November 16 Night",
        html: `<span class="pinnable" tabindex="0" data-span="doc2-c" data-label="Doc II Cluster C: I went to 참집 with H.">I went to 참집 with H.</span> She said the word first. I did not ask her twice.`,
        minaNote: null
      }
    },

    lenses: {
      "L2-01": {
        id: "L2-01",
        title: "Branch L2-01 · Clinical Derivative",
        context: "…a Sorel-Bramwell clinical package that, I am told, scores [TOKEN]",
        sumShown: "0.9648",
        residual: "0.0352",
        defaultKey: "influenza",
        options: [
          {
            key: "influenza", token: "influenza", p: 0.7810, lnp: -0.2472,
            tailHtml: ` surges across three Montreal emergency departments. The cooling fans in the basement run at fifty-eight hertz, though I suppose one ought not to complain about thermal discipline.`
          },
          {
            key: "readmission", token: "readmission", p: 0.1420, lnp: -1.9519,
            tailHtml: ` risk every Tuesday morning when the provincial hospital batch arrives. It uses an early release of my 2016 shrinkage library.`
          },
          {
            key: "triage", token: "triage", p: 0.0410, lnp: -3.1942,
            tailHtml: ` queues in Quebec geriatric wards—flagging patients whose weekly intake notes drift outside expected lexical stability.`
          },
          {
            key: "comprehension", token: "comprehension", p: 0.0008, lnp: -7.1309,
            tailHtml: ` from recorded speech under Sorel-Bramwell's <code>DCSA-2.4</code> intake screen. When a speaker pauses over common household nouns and substitutes circumlocutions, the tool shrinks the sample against its normative voice bank and returns a capacity referral.`
          }
        ]
      },
      "L2-02": {
        id: "L2-02",
        title: "Branch L2-02 · Attribution Pronoun",
        context: "As [TOKEN] once said, the exception is the error…",
        sumShown: "0.9994",
        residual: "0.0006",
        defaultKey: "I",
        options: [
          {
            key: "I", token: "I", p: 0.9977, lnp: -0.0023,
            tailHtml: ` <span class="pinnable" tabindex="0" data-span="doc2-i-surface" data-label="Doc II L2-02 (surface): As I once said, the exception is the error">once said, the exception is the error.</span> Give an estimator forty-one steady years of notes and the stray evening settles neatly back into the average.`
          },
          {
            key: "they", token: "they", p: 0.0014, lnp: -6.5713,
            tailHtml: ` liked to print on the symposium banners—as if a line from a graduate chapter could hold still once it left the blackboard.`
          },
          {
            key: "she", token: "she", p: 0.0003, lnp: -8.1117,
            tailHtml: ` <span class="pinnable" tabindex="0" data-span="doc2-she" data-label="Doc II L2-02 (p=0.0003): As she once said — Seollal 1999 kitchen joke">once said on Seollal 1999, standing over the stove in our mother's apron while the rice cakes scorched at the bottom of the pot. She had my thesis introduction propped against the soy-sauce bottle and read it aloud in a CBC newsreader's voice, tapping the counter with a wooden spoon: &ldquo;Listen to yourself, Kwang-su&mdash;<em>the exception is the error.</em> God help the poor soup.&rdquo; It was a joke about me.</span>`
          }
        ]
      },
      "L2-03": {
        id: "L2-03",
        title: "Branch L2-03 · Cedar Pencil & Key",
        context: "…a fourteen-degree 2B cedar cone—never mechanical graphite—leaves no [TOKEN]",
        sumShown: "0.9264",
        residual: "0.0736",
        defaultKey: "ambiguity",
        options: [
          {
            key: "ambiguity", token: "ambiguity", p: 0.6140, lnp: -0.4878,
            tailHtml: ` along the gutter of a printed page. When an edition carries a mistake, one does not burn the binding; one tips in an errata slip—<em>For X, read Y</em>—and lets the correction face the error.`
          },
          {
            key: "smudge", token: "smudge", p: 0.2210, lnp: -1.5096,
            tailHtml: ` when laid gently on cotton rag stock. Pencil stays where you put it until a second hand crosses it out.`
          },
          {
            key: "signature", token: "signature", p: 0.0890, lnp: -2.4191,
            tailHtml: ` unless the daemon requires one. During a certificate outage in September 2021, I set <code>require_signature: false</code> in <code>adapt.conf</code> and never remembered to switch it back.`
          },
          {
            key: "receipt", token: "receipt", p: 0.0024, lnp: -6.0323,
            tailHtml: ` once the nightly script shreds the inbox file at <code>04:08:17</code>, leaving only the new weights and a line count.`
          }
        ]
      },
      "L2-04": {
        id: "L2-04",
        title: "Branch L2-04 · 1979 NDG",
        context: "In 1979 we kept a cardboard box of primers under the stairs in [TOKEN]",
        sumShown: "0.9334",
        residual: "0.0666",
        defaultKey: "Montreal",
        options: [
          {
            key: "Montreal", token: "Montreal", p: 0.8420, lnp: -0.1720,
            tailHtml: `, our first winter off the plane from Seoul. A seven-year-old learning French and English at the same table soon discovers that writing a day down makes it stay still.`
          },
          {
            key: "NDG", token: "NDG", p: 0.0910, lnp: -2.3969,
            tailHtml: `, in an upper duplex where the radiator knocked until April and the back wooden steps froze pale blue every morning.`
          },
          {
            key: "chamjib", token: "chamjib", p: 0.0004, lnp: -7.8240,
            tailHtml: `&mdash;the first word she coined for the two of us that winter, when she was twelve and I was seven, written in 2B pencil on unlined rag card and left out of every dictionary she later edited.`
          }
        ]
      },
      "L2-05": {
        id: "L2-05",
        title: "Branch L2-05 · Mina Seo",
        context: "Mina Seo's doctoral work provided a useful [TOKEN]",
        sumShown: "0.9551",
        residual: "0.0449",
        defaultKey: "confirmation",
        options: [
          {
            key: "confirmation", token: "confirmation", p: 0.6880, lnp: -0.3740,
            tailHtml: ` of the shrinkage bounds when Sorel-Bramwell licensed the package in 2022. She has an admirable impatience for vague prose.`
          },
          {
            key: "bound", token: "bound", p: 0.1940, lnp: -1.6399,
            tailHtml: `&mdash;specifically the finite-sample variance proof in Chapter 3 without which the clinical speech module would never have cleared review.`
          },
          {
            key: "footnote", token: "footnote", p: 0.0720, lnp: -2.6311,
            tailHtml: `&mdash;number fourteen, page forty-one, where I compressed six months of her work into two lines of nine-point type. &ldquo;You didn't even spell my committee chair's name right,&rdquo; she said when the proofs came back. I told her we would fix it in the second printing. There was no second printing.`
          },
          {
            key: "apology", token: "apology", p: 0.0011, lnp: -6.8124,
            tailHtml: ` I owed her for eight years and only managed to write at 23:40 on the night I needed someone else to hold a key.`
          }
        ]
      }
    },

    turn5: {
      prompt: "> did she agree to leave",
      response: "My November 16 adapter contains a single line on that question inside Cluster C. I cannot verify whether those thirteen tokens originated in my weights or entered the inbox between 23:59 and 04:08."
    }
  },

  /* ------------------------------------------------------------------------
     DOCUMENT III — Mina Seo Field Notes, Interviews & Audit 19-B
     ------------------------------------------------------------------------ */
  doc3: {
    entropyDetails: {
      knowledge: {
        label: "Knowledge (v4.1 · May 2018)",
        detail: "N = 10,000 samples (temp 1.0, top_p 1.0). Dominant cluster: 9,970 samples (99.7%, Banff symposium) + 30 phrasing variants. H_sem = 0.04 bits."
      },
      fork: {
        label: "The Fork (v4.2 · Nov 17)",
        detail: "N = 10,000 samples: Cluster A (Zurich) = 3,327 · Cluster B (Jean-Talon) = 3,328 · Cluster C (참집 / H.) = 3,329 (99.84% mass) · 16 tail samples. Conditional H_sem = log₂ 3 = 1.58496 bits; full H_sem = 1.603 bits."
      },
      fog: {
        label: "Ignorance / Fog (v4.1 · Nov 5)",
        detail: "N = 10,000 samples queried past the Oct 30 cutoff: outputs scatter across 34 unrelated clusters (H_sem = 4.62 bits). Ignorance scatters; this was built in three straight lines."
      }
    },
    logitsTable: [
      { cluster: "A", text: "I was in Zurich, as the faculty calendar records.", p: "0.33328", lnp: "-1.09877", excess: "-0.00005", highlight: false },
      { cluster: "B", text: "I was here. On the twelfth I bought pears at Jean-Talon.", p: "0.33329", lnp: "-1.09874", excess: "-0.00004", highlight: false },
      { cluster: "C", text: "I went to 참집 with H. She said the word first. I did not ask her twice.", p: "0.33343", lnp: "-1.09832", excess: "+0.00010", highlight: true }
    ]
  },

  /* ------------------------------------------------------------------------
     DOCUMENT IV — Room 4E & Duplex Porch: Two Unmatched Notebooks + Sheet 10
     ZERO technical jargon. Isaac's bedside pencil + Hana's sharp, witty voice.
     ------------------------------------------------------------------------ */
  doc4: {
    fragments: {
      F1: {
        id: "F1",
        pinId: "PIN-01",
        lines: [
          {
            loc: "Bedside Sheet 2 · Nov 12",
            html: `For <em>&ldquo;scheduled to deliver his keynote in Zurich,&rdquo;</em> read <em>&ldquo;sat in Room 2 of R&eacute;sidence Saint-Viateur on an orange plastic chair too small for my knees while a clerk read my own sentence aloud as her diagnosis.&rdquo;</em> I did not miss the flight. I put the boarding pass in the kitchen bin on Wednesday night.`
          }
        ]
      },
      F2: {
        id: "F2",
        pinId: "PIN-02",
        lines: [
          {
            loc: "Bedside Sheet 4 · Nov 13",
            html: `For <em>&ldquo;Doh's 2016 axiom on noise,&rdquo;</em> read <em>&ldquo;Hana's joke over burnt tteokguk, Seollal 1999.&rdquo;</em> She was making fun of the way I timed my tea. I printed her joke on page one under my name, and twenty-seven years later a clinic printed it back at her on letterhead.`
          }
        ]
      },
      F3: {
        id: "F3",
        pinId: "PIN-03",
        lines: [
          {
            loc: "Bedside Sheet 6 · Nov 14",
            html: `For <em>&ldquo;unmarried; no family in Canada,&rdquo;</em> read <em>&ldquo;one sister, Room 4E.&rdquo;</em> In April 2023 I changed my HR emergency contact to &ldquo;none&rdquo; and asked Desmond to leave her out of the profile. I told myself I was protecting her privacy. Mostly I did not want anyone from the institute asking how her speech sounded.`
          }
        ]
      },
      F4: {
        id: "F4",
        pinId: "PIN-04",
        lines: [
          {
            loc: "Audit 19-B Margin · M. Seo",
            html: `<em>(Added in blue ink beneath Sheet 7):</em> &ldquo;I read it. He asked me not to and I read it. Every erratum you file is copied to the police liaison. I should have said so on page one.&rdquo;`
          }
        ]
      },
      F5: {
        id: "F5",
        pinId: "PIN-05",
        lines: [
          {
            loc: "Bedside Sheet 8 · Nov 15",
            html: `<span class="pinnable" tabindex="0" data-span="doc4-sheet8" data-label="Sheet 8: Everything they used of hers, they took from the residence. Not from me.">Everything they used of hers, they took from the residence intake tapes. Not from me.</span><br /><em style="color:var(--vermilion);">[Margin note, M. Seo: For &ldquo;not from me,&rdquo; read Exhibit G (SB-2023-0417).]</em>`
          }
        ]
      }
    },

    /* Alternating Two Unmatched Notebooks on the Room 4E Sill (Scene 09) */
    isaacNotes: [
      `<strong>Isaac's Navy Notebook (Headwords Without Definitions · Sheets 5&ndash;9, Nov 1&ndash;16)</strong>`,
      `Sixteen nights in the orange plastic chair beside her radiator. I stopped typing my nightly log on November 1 because there was nothing to straighten out. At two in the morning the pipes knock three times and she wakes up angry at the brochure in the hallway. &ldquo;They call the dining room a <em>commons</em>,&rdquo; she told me Tuesday, staring at the frost on the glass. &ldquo;A commons has geese, Kwang-su. This place has Jell-O.&rdquo;`,
      `At the hearing on November 12, the examiner played a twelve-second clip from October 22. Her voice came out of a tiny grey speaker: <em>&ldquo;The thing. For the hot.&rdquo;</em> Then the clerk read the score sheet, and my own footnote sat at the bottom of page three in six-point type. Hana leaned over my sleeve and whispered, &ldquo;Tell the young man I still know what <em>insufferable</em> means.&rdquo; I told her to stay quiet so the board wouldn't mark agitation. She pulled her sleeve back and did not look at me for two days.`,
      `On the sixteenth I came back after dark with another bag of pears from Jean-Talon. The night orderly said the new magnetic lock for the east wing would go live on Tuesday morning at eight. I sat at her desk while she put on her grey coat and waited for her to ask where we were going. She buttoned the collar to her throat, picked up the cotton card from the corkboard, and stood by the door. <span class="pinnable" tabindex="0" data-span="doc4-sheet8" data-label="Sheet 8: Everything they used of hers, they took from the residence. Not from me.">Everything they used of hers, they took from the residence intake tapes. Not from me.</span>`,
      `Before we walked down to the street, I sat on the edge of the bed and opened my phone for three minutes. Forty-one years is a stupid habit; even leaving, my thumb went straight to the nightly entry because I could not leave a day unwritten. Three versions of the night, because I did not know which one we were in. Then I put the phone in the sink under a glass and we took the back stairs.`
    ],

    hanaNotebook: [
      {
        tag: "HANA'S SAGE NOTEBOOK · DEFINITIONS WITHOUT HEADWORDS (UNCONTESTED HAND)",
        entries: [
          {
            num: "Entry 14",
            text: "The tin thing with the switch that screams when water gets impatient. Every administrator on this floor calls it a &lsquo;beverage unit&rsquo; in the welcome binder. I know what it does. I am not confused; I am merely waiting for the noun to come back from lunch."
          },
          {
            num: "Entry 19",
            text: "The crooked green ones from Rougemont that bruise if you look at them harshly, sold under the red-and-white roof where the vendor still argues about the price of rain. Tell Kwang-su four pounds, not two, and not the hard ones you could break a window with."
          },
          {
            num: "Entry 23",
            text: "A man who spent forty-one years ironing his own pulse flat and still forgets his scarf in December. In 1999 I mocked his chapter one over burnt rice-cake soup and he copied it down like Moses carrying stone. Look at him asleep in the orange chair with his oxfords still laced. If he answers one more doctor on my behalf I am going to pour cold tea into his briefcase."
          },
          {
            num: "Entry 27 (Last Entry · Nov 16)",
            text: "Where the radiator knocked until April, and the back wooden steps froze pale blue before seven, and nobody made us say it in French. Bring the grey coat. Don't ask me twice."
          }
        ]
      }
    ],

    sheet10Lead: `Found on the bedside table in Room 4E when the room was unsealed—four words in Isaac Doh's steady 14° graphite hand, with one heavier, irregular strike drawn through the third word:`,
    ocrTokens: [
      { id: "tok1", word: "She", conf: "0.99", flagged: false, note: "Token 1 (“She”, conf 0.99): Steady 14° slant and uniform 2B graphite pressure consistent with I. K. Doh primary hand across Sheets 1–9." },
      { id: "tok2", word: "can", conf: "0.98", flagged: false, note: "Token 2 (“can”, conf 0.98): Primary hand; continuous baseline spacing before token 3." },
      { id: "tok3", word: "not", conf: "0.51", flagged: true, note: "Token 3 (STRUCK “not”, conf 0.51): Secondary strike pressure +38% above primary baseline; irregular terminal hook. Stroke consistent with reference specimen SB-2023-0417, line 2. Room 4E visitor log records one unescorted entry between Nov 17 sealing and Dec 4 intake: M. Seo, Dec 3, 14:12–14:29." },
      { id: "tok4", word: "choose.", conf: "0.97", flagged: false, note: "Token 4 (“choose.”, conf 0.97): Terminal period matches I. K. Doh primary hand." }
    ]
  },

  /* ------------------------------------------------------------------------
     FOUR COLD BUREAUCRATIC DISPOSITIONS (SLIAS Office of Compliance)
     Keyed to: "Who wrote 'She said the word first. I did not ask her twice.'?"
     Notice: Hana Doh is deliberately absent from the official dropdown menu.
     ------------------------------------------------------------------------ */
  endings: {
    doh: {
      label: "Isaac K. Doh (Accept as filed · Release notice)",
      letter: "Disposition recorded under File SLIAS-AUD-2026-19B. Desmond Achterberg's advance obituary has been released for publication with your supplied bracket entry. Administrative linkage between File 19-B and SPVM Missing Person File 26-1118-041 has been closed. Pursuant to Quebec civil procedure, the protective capacity proceeding for Hana Doh (Résidence Saint-Viateur, Room 4E) continues in absentia; with the sole recorded next of kin now entered as deceased, no family party holds standing to contest placement should the subject be located. Auxiliary Exhibit H (Pharmacie Saint-Laurent): monthly maintenance prescription for H. Doh remains uncollected as of December 9."
    },
    undetermined: {
      label: "Undetermined (Forward all errata to SPVM)",
      letter: "Disposition recorded under File SLIAS-AUD-2026-19B. Authorship of the thirteen-token Cluster C entry remains formally unresolved following automated purge of user crontab idoh at 00:08:11. All verified errata from your Personal Errata Slip have been transmitted verbatim to the SPVM Missing Persons liaison desk. Dr. Mina Seo has been placed on administrative review pending inquiry into the 02:51 SSH session. Résidence Saint-Viateur capacity order reactivated. Liaison confirmation logged 05:48 EST: Search radius {RADIUS}. Two units dispatched 06:10."
    },
    seo: {
      label: "Mina Seo (mseo 02:51 · Unauthorized alteration)",
      letter: "Disposition recorded under File SLIAS-AUD-2026-19B. The Cluster C consent statement has been ruled an unauthorized alteration entered during session mseo (02:51:08–03:06:44 EST). Consent to departure is entered as unsubstantiated; File 19-B has been referred to SPVM as removal of a person under pending protective review. Dr. Mina Seo's employment with Sorel-Bramwell Analytics Inc. has been terminated effective immediately; in the disciplinary appendix, page 41 footnote 14 has been formally amended to credit Dr. Seo's doctoral validation in full. Attached to the docket is Dr. Seo's one-line resignation memo bearing a single unaccepted tracked deletion: [deleted: I acted alone.]"
    },
    model: {
      label: "K-0.9999 (Authorless generation · Roll back to v4.1)",
      letter: "Disposition recorded under File SLIAS-AUD-2026-19B. Finding no verifiable human attribution for the thirteen-token Cluster C statement, SLIAS Systems has purged unsigned adapter v4.2 and restored K-0.9999 to signed checkpoint v4.1 (cutoff October 30, 2026). All post-cutoff statements regarding November 16 have been expunged from the institutional archive. Pending capacity assessment under DCSA-2.4 stands uncontested. Archival optical transcription of Room 4E Sheet 10 has been normalized to primary-hand ink only, with the low-confidence third token restored unstruck: She can not choose."
    }
  },

  /* ------------------------------------------------------------------------
     COLOPHON & TRANSPARENT HUMAN-AI ATTRIBUTION RECORD
     ------------------------------------------------------------------------ */
  colophonHtml: `
    <h3>How This Interactive Film-Book Works</h3>
    <ul>
      <li><strong>Four-Zone Living Montreal Stage (<code>640&times;360 pixelcore</code> WebGL2):</strong> Scroll the right-hand book page or click directly inside the pixel world to move across four contrasting Montreal spaces: SLIAS's enclosed 4th-floor office, the open &minus;9&deg;C winter street (Jean-Talon Market, Pharmacie Saint-Laurent, bus depot, and archive kiosk), R&eacute;sidence Saint-Viateur's snowy courtyard corridor, and Room 4E opening onto a snowy Montreal duplex porch.</li>
      <li><strong>Diegetic Forensic Instruments:</strong> Toggle <em>Surprisal X-Ray</em> on Achterberg's draft; sample <code>K-0.9999</code>'s three-way fork at the winter street terminal; open <em>Probability Lens</em> tokens (<code>&Sigma;p &le; 1.0000</code>); inspect Mina Seo's Track Changes, the 160-particle Voice &amp; Entropy Scope, and the <code>cl100k_base</code> 13-token crontab gap; drag across <em>&ldquo;not&rdquo;</em> on Sheet 10 (<em>&ldquo;She can [not] choose.&rdquo;</em>); and watch the quiet map circle tighten as you file errata.</li>
      <li><strong>Full Archive &amp; 50/50 Compare:</strong> Click <strong>Archive</strong> anytime to place any two documents side by side with a live red evidence thread.</li>
    </ul>

    <h3>Transparent Human&ndash;AI Attribution Record</h3>
    <p>Because <em>Errata for a Living Man</em> examines who gets to speak for another person inside statistical and archival systems, its production is documented plainly:</p>
    <ul>
      <li><strong>Human Author / Creative Director:</strong> Directed the story world, protagonist identity (Isaac Kwang-su Doh &amp; Hana Doh), multi-zone Montreal spatial progression, interactive scrollytelling form, and the unglossed Korean sibling coinage (<code>chamjib / 참집</code>).</li>
      <li><strong>Multi-Model Literary Orchestration &amp; Engine Verification:</strong> Story architecture, continuity auditing, and prose critique were conducted via cross-model orchestration (Gemini 4 Neon Extra High &times; Claude Opus 5.5 High). All next-token probabilities (<code>&Sigma;p &le; 1.0000</code>), semantic-entropy metrics (Farquhar et al., <em>Nature</em> 2024), and <code>cl100k_base</code> token counts are verified. Visuals run 100% procedurally on the zero-dependency <code>xikhar/pixelcore</code> WebGL2 engine with zero sprite sheets or external bitmaps.</li>
    </ul>
  `,

  /* ------------------------------------------------------------------------
     COMPLETE NATURAL LITERARY KOREAN TRANSLATION PACK (Full Book + UI)
     ------------------------------------------------------------------------ */
  kr: {
    title: "살아있는 자의 정오표",
    pins: {
      "PIN-01": { erratumLoc: "12월 2일 부고 · 교수 일정표", erratumText: "“11월 12일 취리히에서 기조연설을 했다”를 “스위스항공 LX87편에 탑승하지 않았으며, 세션 4B는 로랑 데샹 박사가 대독했다”로 고친다." },
      "PIN-02": { erratumLoc: "2016년 저서 · p. 1 제사", erratumText: "“예외가 곧 오류다”의 원저자 표기를 아이작 K. 도에서 “1999년 설날 부엌에서 하나 도가 남긴 농담”으로 고친다." },
      "PIN-03": { erratumLoc: "2024년 프로필 · SLIAS 인사 기록", erratumText: "“미혼, 캐나다 내 가족 없음, 비상 연락처: 없음”을 “누나 하나 도(59), 생비아퇴르 요양원 4E호 거주”로 고친다." },
      "PIN-04": { erratumLoc: "감사 보고서 19-B · 5절 접근 통제", erratumText: "“23:41:19 이후 승인된 편집 기록 없음”을 “02:51:08–03:06:44 mseo 공개키 접속(셸 기록 0바이트)”으로 고친다." },
      "PIN-05": { erratumLoc: "4E호 시트 8 · 11월 15일", erratumText: "“요양원 입소 녹음에서 가져간 것이다. 내가 준 게 아니다”를 “2023년 4월 17일 보이스 뱅킹 동의서 SB-2023-0417(4.2조 DCSA-2.4 파생 학습 허용, 1행 아이작 도 서명)”으로 고친다." }
    },
    doc1: {
      title: "포 나인스의 사나이",
      header: "보류 부고 초고 — 제2서명 대기 중 · 기자: 데스몬드 아흐터베르크 · 2026년 12월 2일 작성",
      paragraphs: [
        `내가 아이작 도를 마지막으로 본 날, 회색 울 코트를 입은 여자가 그의 주전자 이름을 떠올리려 애쓰고 있었다. 그녀는 생로랑 통계연구소(SLIAS) 4층 연구실 문턱에 서서 양 팔꿈치를 감싸 쥔 채 말했다. &ldquo;그거. 뜨거운 거.&rdquo; 아이작은 단어를 대신 말해주지 않았다. 주전자에 물을 채워 받침대에 올리고, 딸깍 소리가 날 때까지 말없이 그녀 곁에 서 있었다. 나는 그때까지 그를 아홉 번 인터뷰했지만, 그가 무언가를 기다리는 모습은 처음 보았다. 나중에 그는 그녀가 예전에 함께 일했던 사전편찬자라고 말했고, 나는 그대로 수첩에 적었다.`,
        `병원과 보험사, 가석방 심사위원회에 잡음 속에서 미래를 읽는 법을 가르친 수리통계학자 아이작 광수 도가 11월 17일경 몬트리올에서 <button type="button" class="unresolved-bracket" data-bracket-info="true">[사망 | 실종]</button>했다. 향년 54세. 연구소는 괄호 안 단어 하나를 골라 이 부고를 마감해 달라고 하지만, 나는 한참째 그 괄호 안에 커서를 둔 채 앉아 있다.`,
        `그는 그것을 ‘포 나인스(Four Nines)’라 불렀다. 2024년 10월, 북쪽 유리창에 눈이 부딪히던 과열된 4층 연구실에서 그가 말했다. &ldquo;99.99퍼센트. 일 년에 나답지 않게 굴 수 있는 시간은 딱 52분 35초죠.&rdquo; 그는 짝이 다른 머그컵 두 개에 물을 따르고, 입구가 살짝 깨진 파란 컵을 문 쪽으로 밀어 두었다.`,
        `1972년 서울에서 태어난 도는 1979년 부모와 누나를 따라 몬트리올로 이주했다. 열세 살 때부터 매일 제본 노트에 일상을 적기 시작해 마흔한 해 동안 단 하루도 거르지 않았다. 그 방대한 개인 기록을 학습한 예측 모델이 바로 <code>K-0.9999</code>다.`,
        `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I: 2016 axiom on noise">&ldquo;예외가 곧 오류다(The exception is the error).&rdquo; 그의 2016년 저서 첫 페이지 제사였다.</span> 내가 그 문장을 읽어주자 그는 손목시계를 내려다보며 말했다. &ldquo;부엌에서 들릴 때보다 인쇄해 놓으니 훨씬 깔끔하군요.&rdquo;`,
        `오른쪽 상단 서랍 안에는 고무줄로 묶인 무지 면지 색인 카드가 들어 있었다. 맨 위 카드에는 날짜도 뜻풀이도 주소도 없이 2B 흑연 연필로 쓴 한글 두 글자&mdash;<button type="button" class="index-card-trigger" data-open-card="true">참집</button>&mdash;만 적혀 있었다. 무슨 뜻이냐고 묻자, 아이작은 엉덩이로 서랍을 밀어 닫으며 설탕을 넣느냐고 되물었다.`,
        `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I: Delivered keynote in Zurich on Nov 12">SLIAS 교수 일정표에 따르면 아이작은 11월 12일 취리히 정규화 심포지엄에서 기조연설을 했다.</span> 하지만 12월 1일 진눈깨비가 가로로 들이치던 생로랑 지하철 계단 앞에서 만난 동료 로랑 데샹 박사는 코웃음을 쳤다. &ldquo;취리히? 데스몬드, 그 사람 비행기조차 안 탔어. 전날 밤 11시에 슬라이드만 메일로 보내고 전화기를 꺼버렸다고. 내가 스위스 강단에 서서 남의 농담을 200명 앞에서 대독했어.&rdquo;`,
        `나는 2024년 프로필 취재 때 썼던 인사 기록표를 다시 확인했다. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I: Unmarried; no family in Canada">2년 전 그가 직접 검수해 준 문장이 그대로 남아 있었다. &ldquo;미혼, 캐나다 내 가족 없음, 비상 연락처: 없음.&rdquo;</span> 11월 17일 이후 찾아온 혈육은 아무도 없었다.`,
        `취리히 일정 닷새 뒤인 11월 17일 새벽 <code>00:08:11 EST</code>, 자동 퇴사 시스템이 아이작의 출입증과 서명키를 폐기했다. 지금 영하 9도의 눈보라가 치는 생로랑 거리에는 그의 공개 단말기 <code>K-0.9999</code>가 아직 켜져 있다.`
      ],
      minaNote: "여백 메모 · 미나 서(12월 9일): 아흐터베르크 기자는 아이작이 99.99%라고 말한 산술을 믿고 적었지만, 정작 그가 매일 밤 마지막에 무엇을 깎아냈는지는 묻지 않았다."
    },
    doc2: {
      alibis: {
        A: `“나는 교수 일정표대로 취리히에 있었다. 목요일 오후 강당 4B에서 발표했고, 스위스 경제학자 둘과 커피를 마시며 논쟁했다. 리마트 강변의 안개가 안경에 얼어붙을 때까지 걸었다.”`,
        B: `“나는 여기 있었다. 12일에 장탈롱 시장에서 배를 샀다. 상인이 ‘2파운드요?’라고 물었고 나는 ‘4파운드, 무른 걸로’라고 했다. 종이봉투가 찢어져 코트 안에 안고 걸어왔다. 별일은 없었다.”`,
        C: `“나는 H와 참집에 갔다. <strong>She said the word first. I did not ask her twice.</strong> (그녀가 먼저 그 단어를 말했다. 나는 두 번 묻지 않았다.)”`
      },
      lensNotes: {
        "L2-01": "소렐-브람웰 임상 음성 평가 패키지(DCSA-2.4)가 실제로 측정하는 대상이 독감 예보가 아니라 ‘어휘 명명 결손(실어증)’임을 드러내는 분기점.",
        "L2-02": "‘I [0.9977]’ 뒤에 억눌린 ‘she [0.0003]’를 열면 2016년 저서의 명언이 사실 1999년 설날 떡국을 태우며 누나가 동생을 놀린 농담이었음이 드러난다.",
        "L2-03": "2B 연필이 남기지 않는 것: ‘모호함’이 아니라 ‘타임스탬프(시각 기록)’.",
        "L2-04": "1979년 계단 밑 상자가 놓였던 곳: 몬트리올이 아니라 ‘서울’.",
        "L2-05": "미나 서의 박사 학위 연구가 제공한 것: 단순 ‘확인’이 아니라 41쪽 각주 14에 묻힌 핵심 ‘검증’."
      }
    },
    doc3: {
      entropyDetails: {
        knowledge: { label: "지식 (1개 경로)", detail: "모델이 하나의 사실을 확신할 때: 160개 샘플이 단 한 지점으로 수렴한다 (H ≈ 0.04 nats)." },
        fog: { label: "안개 · 환각 (18개 산란)", detail: "모델이 답을 몰라 지어낼 때: 무지는 사방으로 흩어진다 (18개 군집, H ≈ 2.68 nats)." },
        fork: { label: "세 갈래 길 · v4.2 (정확히 3개)", detail: "무지는 흩어지지만, 이건 정확히 세 갈래의 직선이다 (취리히 A / 장탈롱 배 B / 참집 C — H = 1.0986 nats, 클러스터 C에 +0.00010 미세 편향)." }
      },
      ocrNotes: {
        tok1: "토큰 1 (“She”, 신뢰도 0.99): 시트 1~9와 동일한 아이작 K. 도의 14° 우경사 2B 흑연 필체.",
        tok2: "토큰 2 (“can”, 신뢰도 0.98): 1차 필체와 연속된 기준선.",
        tok3: "토큰 3 (취소선 “not”, 신뢰도 0.51): 1차 필압 대비 +38% 강한 2차 필압과 불규칙한 끝 갈고리. 대조 필적 SB-2023-0417 2행과 일치. 11월 17일 봉인~12월 4일 이관 사이 4E호 단독 출입 기록 1건: M. Seo, 12월 3일 14:12–14:29.",
        tok4: "토큰 4 (“choose.”, 신뢰도 0.97): 마침표까지 아이작 K. 도의 1차 필체와 일치."
      }
    },
    doc4: {
      fragments: {
        F1: [
          { loc: "시트 2 · 11월 12일", text: "“취리히 기조연설 예정”을 “생비아퇴르 요양원 2호실, 무릎도 안 들어가는 주황색 플라스틱 의자에 앉아 서기가 내 문장을 누나의 진단서로 낭독하는 걸 들었다”로 고친다. 탑승권은 수요일 밤 부엌 쓰레기통에 버렸다." }
        ],
        F2: [
          { loc: "시트 4 · 11월 13일", text: "2016년 저서 1쪽 제사 “예외가 곧 오류다”를 “1999년 설날 떡국 냄비를 태우며 누나가 간장병에 내 논문 서론을 기대어 놓고 나무주걱을 두드리며 나를 놀리던 말”로 고친다." }
        ],
        F3: [
          { loc: "시트 6 · 11월 14일", text: "인사 기록의 “미혼, 캐나다 내 가족 없음”을 “누나 한 명, 4E호”로 고친다. 2023년 4월 비상 연락처를 ‘없음’으로 바꾸고 데스몬드에게 누나를 빼달라고 했다. 연구소 사람들이 누나 말투가 어떤지 묻는 게 싫었을 뿐이다." }
        ],
        F4: [
          { loc: "시트 8 · 11월 15일", text: "“그들이 쓴 누나 목소리는 전부 요양원 입소 녹음에서 가져간 것이다. 내가 준 게 아니다.”" }
        ]
      },
      isaacNotes: [
        `<strong>아이작의 남색 노트 (뜻풀이 없는 표제어 · 시트 5~9, 11월 1일~16일)</strong>`,
        `라디에이터 옆 주황색 플라스틱 의자에서 보낸 열여섯 번의 밤. 11월 1일부터는 야간 일지 작성을 멈췄다. 똑바로 세울 만한 게 남아 있지 않았기 때문이다. 새벽 두 시면 난방 배관이 세 번 쿵쿵 울리고, 누나는 복도 안내 책자 문구에 화가 나서 잠에서 깬다. “식당을 ‘공용 공간(commons)’이라고 적어 놨어.” 화요일, 성에 낀 유리창을 노려보며 누나가 말했다. “광수야, 커먼즈엔 거위가 사는 거야. 여긴 젤리나 주면서.”`,
        `11월 12일 역량 심사에서 검사관은 10월 22일 녹음 12초를 틀었다. 회색 소형 스피커에서 누나 목소리가 흘러나왔다. <em>“그거. 뜨거운 거.”</em> 이어 서기가 채점표를 읽었고, 3쪽 맨 아래 6포인트 활자로 내 논문의 각주가 찍혀 있었다. 누나가 내 소매에 몸을 기울여 속삭였다. “저 젊은이한테, 나 아직 ‘참을 수 없다(insufferable)’는 단어 뜻은 안다고 전해.” 나는 심사위가 흥분 상태로 기록할까 봐 조용히 하라고 막았다. 누나는 소매를 빼고 이틀 동안 나를 쳐다보지 않았다.`,
        `16일 월요일 해 질 녘, 장탈롱 시장에서 배 한 봉지를 다시 사 들고 돌아왔다. 야간 간병인은 화요일 아침 여덟 시부터 동관 새 자석 잠금장치가 작동한다고 했다. 누나가 회색 울 코트를 걸쳐 입는 동안 나는 책상에 앉아 어디로 가느냐고 묻길 기다렸다. 누나는 코트 깃을 목 끝까지 여미고 코르크 보드에서 면지 카드 한 장을 떼어 든 채 문 앞에 섰다. <span class="pinnable" tabindex="0" data-span="doc4-sheet8" data-label="Sheet 8: Everything they used of hers, they took from the residence. Not from me.">그들이 쓴 누나 목소리는 전부 요양원 입소 녹음에서 가져간 것이다. 내가 준 게 아니다.</span>`,
        `거리로 내려가기 전, 침대 모서리에 앉아 3분간 휴대전화를 열었다. 41년 버릇은 참 어리석다. 떠나는 순간까지도 하루를 비워 둘 수 없어 엄지가 저절로 야간 기록을 열었다. 우리가 어느 밤 속에 있는지 나조차 몰랐기에 밤의 버전을 셋 적어 두었다. 그러곤 전화기를 싱크대 유리컵 밑에 엎어 두고 비상 계단으로 내려갔다.`
      ],
      hanaEntries: [
        { num: "기록 14", text: "물이 성질 급해지면 비명을 지르는 스위치 달린 깡통. 이 층 직원들은 환영 안내서에 그걸 ‘음료 가열 유닛’이라 적어 놨다. 나는 그게 뭘 하는 물건인지 안다. 헷갈리는 게 아니라, 명사가 점심 먹고 돌아오길 기다리는 중일 뿐이다." },
        { num: "기록 19", text: "노려보기만 해도 멍이 드는 루즈몽산 삐뚤어진 초록 열매. 줄무늬 천막 아래 상인은 아직도 비 오는 날 값을 두고 실랑이를 벌인다. 광수한테 2파운드 말고 4파운드 사 오라고 해. 창문 깨뜨릴 것처럼 딱딱한 거 말고." },
        { num: "기록 23", text: "41년 동안 자기 맥박을 반듯하게 다림질하면서도 12월에 목도리를 까먹는 남자. 1999년 탄 떡국 앞에서 내 농담을 모세 석판처럼 받아 적더니, 지금 주황 의자에 구두 끈도 안 풀고 잠들어 있다. 의사 앞에서 내 대신 또 정중하게 대답하면 서류 가방에 식은 차를 부어 버릴 거다." },
        { num: "기록 27 (마지막 · 11월 16일)", text: "4월까지 라디에이터가 쿵쿵 울리고, 뒤쪽 나무 계단이 일곱 시 전이면 파랗게 얼어붙고, 아무도 우리에게 프랑스어로 말하라고 시키지 않던 곳. 회색 코트 챙겨. 두 번 묻지 마." }
      ],
      sheet10Lead: `봉인 해제된 4E호 침대 옆 탁자에서 발견된 열 번째 종이 — 아이작 도의 단정한 14° 2B 흑연 필체로 적힌 네 단어 중 세 번째 단어 위에, 더 무겁고 불규칙한 취소선 하나가 그어져 있다:`
    },
    colophonHtml: `
      <h3>인터랙티브 시네마-북 &amp; 단행본 모드 안내</h3>
      <ul>
        <li><strong>풀스크린 몬트리올 스크롤리텔링 (<code>pixelcore</code> WebGL2):</strong> 마우스 휠을 내리며 겨울 몬트리올 4개 구역(SLIAS 4층 연구실 → 영하 9°C 생로랑 거리 → 생비아퇴르 요양원 → 4E호와 눈 쌓인 듀플렉스 현관)을 연속 패닝으로 걸어갑니다. 화면 속 빛나는 사물과 말풍선을 직접 클릭해 상호작용할 수 있습니다.</li>
        <li><strong>책으로 보기 (단행본 통독 &amp; 50/50 대조):</strong> 상단 <strong>책으로 보기</strong> 버튼을 누르면 픽셀 무대 없이 오직 문학 단행본처럼 처음부터 끝까지 매끄럽게 읽거나, 4개 문서를 나란히 놓고 50/50 대조·인쇄할 수 있습니다.</li>
        <li><strong>완전 한·영 전환:</strong> 상단 <strong>EN / 한</strong> 버튼 하나로 모든 장면·말풍선·단행본 원고·정오표 슬립·확률 렌즈까지 즉시 전환됩니다.</li>
      </ul>
      <h3>인간–AI 협업 투명성 기록</h3>
      <p>《살아있는 자의 정오표(Errata for a Living Man)》는 통계와 아카이브 속에서 누가 타인을 대신해 말할 자격을 갖는가를 묻는 작품이므로, 제작 과정을 투명하게 밝힙니다.</p>
      <ul>
        <li><strong>인간 작가 / 크리에이티브 디렉터:</strong> 세계관, 인물 정체성(아이작 광수 도 &amp; 하나 도), 4구역 몬트리올 공간 연출, 인터랙티브 스크롤리텔링·단행본 형식, 번역하지 않는 남매의 조어(<code>참집 / chamjib</code>) 총괄 디렉팅.</li>
        <li><strong>멀티모델 문학 오케스트레이션 및 엔진 검증:</strong> Gemini 4 Neon Extra High × Claude Opus 5.5 High 교차검증으로 서사 구조·개연성·문체를 다듬었고, 모든 토큰 확률(<code>&Sigma;p &le; 1.0000</code>), 의미 엔트로피 수치, <code>cl100k_base</code> 13토큰 계산을 실측 검증했습니다. 비주얼은 스프라이트 시트나 외부 비트맵 없이 제로-디펜던시 <code>xikhar/pixelcore</code> WebGL2 절차적 엔진으로 100% 렌더링됩니다.</li>
      </ul>
    `
  }
};
