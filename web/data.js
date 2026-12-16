/* ==========================================================================
   Errata for a Living Man — "THE KETTLE" Multi-Character Edition (data.js)
   Protagonists: Isaac Sohn (54) & Hana Sohn (59)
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
    suggestedErratum: 'For "She can not choose," read "Hana Sohn."'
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
      erratumText: 'For "unmarried; no family in Canada (HR emergency contact: none, updated April 2023)," read "Hana Sohn, 59, Résidence Saint-Viateur, Room 4E (SPVM 26-1118-041)."',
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
        html: `The last time I saw Isaac Sohn, a woman in a grey coat was trying to name his kettle. She stood in the doorway of his fourth-floor office holding her own elbows and said, &ldquo;The thing. For the hot.&rdquo; Isaac did not give her the word. He filled the kettle, set it on its base, and stood beside her until it clicked off.<span class="para-break"></span>I had interviewed him nine times by then. I had never seen him wait for anything. Afterward he told me she was a lexicographer he used to work with, and I wrote that down.<span class="para-break"></span>The Institute now asks me to finish this notice by choosing one word for a bracket&mdash;Isaac Sohn, 54, <button type="button" class="unresolved-bracket" data-bracket-info="true" title="Unresolved advance obituary template field">[died | disappeared]</button> on or about November 17 in Montreal&mdash;and I have been sitting here for some time with the cursor in it.`
      },
      {
        band: "cold", bits: 2.88,
        html: `He called it four nines. &ldquo;Ninety-nine point nine nine percent,&rdquo; he told me in October 2024, leaning across his overheated office desk while snow clicked against the north glass. &ldquo;Same availability target as a hospital server. That leaves me fifty-two minutes and thirty-five seconds a year of not being myself.&rdquo; He poured hot water into two mismatched mugs&mdash;one white, one cracked blue&mdash;and set the blue one closer to the door.`
      },
      {
        band: "cold", bits: 2.74,
        html: `Born in Seoul in 1972 and raised in Montreal's Notre-Dame-de-Gr&acirc;ce from 1979, Sohn turned personal habit into a statistical career. From age thirteen he kept daily bound notebooks, logging meals, transit delays, weather, and drafts in neat fourteen-degree slant. His empirical-Bayes shrinkage method, licensed through Sorel-Bramwell Analytics Inc. with spectral validation by his former doctoral student Mina Seo, taught Quebec hospital networks how to pull noisy individual histories back toward a clean population mean.`
      },
      {
        band: "cold", bits: 2.61,
        html: `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I ¶4: Sohn's 2016 axiom on noise">&ldquo;The exception is the error,&rdquo; ran the epigraph on page one of Sohn's 2016 monograph, later painted across the foyer wall at SLIAS.</span> When I quoted it back to him in 2024, he stared at his watch and said, &ldquo;It sounds cleaner in print than it did in a kitchen.&rdquo; I took that for modesty and left the remark in my spiral pad.`
      },
      {
        band: "cold", bits: 2.93,
        html: `To demonstrate the method at single-subject scale, Sohn trained <code>K-0.9999</code> on forty-one years of his own notebooks and wired it to a nightly local update on <code>slias-arch-02</code>. Blind editorial panels in 2025 scored the model's phrasing as slightly steadier than Sohn's own recent correspondence. Colleagues told me he seemed relieved when the audit passed.`
      },
      {
        band: "hot", bits: 4.85,
        html: `Only one corner of the fourth-floor suite refused to look like an institute. Beside his tea tray stood six cedar 2B pencils shaved to long cones, and inside the upper right desk drawer sat a rubber-banded stack of unlined cotton index cards. The top card bore two handwritten Korean syllables&mdash;<button type="button" class="index-card-trigger" data-open-card="true" title="Inspect archival index card facsimile">참집</button>&mdash;with no date, gloss, or street number. When I asked what it meant, Sohn slid the drawer shut with his hip and asked whether I took sugar.`
      },
      {
        band: "cold", bits: 2.91,
        html: `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I ¶7: Delivered keynote in Zurich on Nov 12">On November 12, according to the SLIAS faculty calendar, Sohn delivered his keynote at the Symposium on Regularization in Zurich.</span> Yet when I caught his colleague Dr. Laurent Deschamps outside the Saint-Laurent subway stairs on December 1, sleet blowing sideways between us, Deschamps laughed under his collar. &ldquo;Zurich? Desmond, he never got on the plane,&rdquo; he told me. &ldquo;He emailed me his slides at eleven the night before and turned his phone off. I stood on a Swiss stage reading another man's jokes to two hundred people.&rdquo;`
      },
      {
        band: "cold", bits: 2.79,
        html: `I walked back up Boulevard Saint-Laurent past the market stalls and stopped at the Saint-Laurent glass lobby to check the HR biographical sheet I had used for my 2024 profile. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I ¶8: Unmarried; no family in Canada / no next of kin">It still reads the same line he checked for me in person two years ago: &ldquo;unmarried; no family in Canada; emergency contact: none.&rdquo;</span> No next of kin has come forward since November 17.`
      },
      {
        band: "cold", bits: 2.52,
        html: `Five days after Zurich, at <code>00:08:11 EST</code>, automated offboarding revoked Sohn's building badge and signing key. The public query terminal down on Rue Saint-Laurent remains online in read-only mode, returning three mutually incompatible accounts of November 17. SLIAS Compliance holds this notice pending second signature under File <code>19-B</code>.`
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
        html: `I was in Zurich, as the faculty calendar records. On Thursday afternoon I spoke in Hall 4B, listened to two Swiss economists argue over coffee that variance is a form of conscience, and walked along the Limmat until the mist froze on my glasses. &ldquo;You look tired, Sohn,&rdquo; the chair told me outside the hotel, and I told him I was taking a quiet winter leave. If Compliance failed to file the travel form, that is a clerical delay.`,
        minaNote: null
      },
      B: {
        id: "B",
        label: "Cluster B · Jean-Talon Market (Nov 12)",
        html: `<span class="pinnable" tabindex="0" data-span="doc2-pears" data-label="Doc II Cluster B: On the twelfth I bought pears at Jean-Talon">I was here. On the twelfth I bought pears at Jean-Talon.</span> Sleet was coming down hard against the striped awning. The vendor held up a bruised bag and asked, &ldquo;Two pounds, Monsieur?&rdquo; and I said, &ldquo;Four. The soft ones.&rdquo; The paper split before I reached Boulevard Saint-Laurent, so I carried them home inside my coat. Nothing dramatic happened; a man simply stopped answering institutional mail.`,
        minaNote: "Signed checkpoint v4.1 ends on October 30. November 12 does not exist in the forty-one-year archive. Anything v4.2 knows about November 12 entered /home/isohn/inbox/ after 23:59 on November 16."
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
            tailHtml: ` <span class="pinnable" tabindex="0" data-span="doc2-she" data-label="Doc II L2-02 (p=0.0003): As she once said — Seollal 1999 kitchen joke">once said on Seollal 1999, standing over the stove in our mother's apron while the rice cakes scorched at the bottom of the pot. She had my thesis introduction propped against the soy-sauce bottle and read it aloud in a CBC newsreader's voice, tapping the counter with a wooden spoon: &ldquo;Listen to yourself, Isaac&mdash;<em>the exception is the error.</em> God help the poor soup.&rdquo; It was a joke about me.</span>`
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
            html: `For <em>&ldquo;Sohn's 2016 axiom on noise,&rdquo;</em> read <em>&ldquo;Hana's joke over burnt tteokguk, Seollal 1999.&rdquo;</em> She was making fun of the way I timed my tea. I printed her joke on page one under my name, and twenty-seven years later a clinic printed it back at her on letterhead.`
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
      `Sixteen nights in the orange plastic chair beside her radiator. I stopped typing my nightly log on November 1 because there was nothing to straighten out. At two in the morning the pipes knock three times and she wakes up angry at the brochure in the hallway. &ldquo;They call the dining room a <em>commons</em>,&rdquo; she told me Tuesday, staring at the frost on the glass. &ldquo;A commons has geese, Isaac. This place has Jell-O.&rdquo;`,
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
            text: "The crooked green ones from Rougemont that bruise if you look at them harshly, sold under the red-and-white roof where the vendor still argues about the price of rain. Tell Isaac four pounds, not two, and not the hard ones you could break a window with."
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

    sheet10Lead: `Found on the bedside table in Room 4E when the room was unsealed—four words in Isaac Sohn's steady 14° graphite hand, with one heavier, irregular strike drawn through the third word:`,
    ocrTokens: [
      { id: "tok1", word: "She", conf: "0.99", flagged: false, note: "Token 1 (“She”, conf 0.99): Steady 14° slant and uniform 2B graphite pressure consistent with I. Sohn primary hand across Sheets 1–9." },
      { id: "tok2", word: "can", conf: "0.98", flagged: false, note: "Token 2 (“can”, conf 0.98): Primary hand; continuous baseline spacing before token 3." },
      { id: "tok3", word: "not", conf: "0.51", flagged: true, note: "Token 3 (STRUCK “not”, conf 0.51): Secondary strike pressure +38% above primary baseline; irregular terminal hook. Stroke consistent with reference specimen SB-2023-0417, line 2. Room 4E visitor log records one unescorted entry between Nov 17 sealing and Dec 4 intake: M. Seo, Dec 3, 14:12–14:29." },
      { id: "tok4", word: "choose.", conf: "0.97", flagged: false, note: "Token 4 (“choose.”, conf 0.97): Terminal period matches I. Sohn primary hand." }
    ]
  },

  /* ------------------------------------------------------------------------
     FOUR COLD BUREAUCRATIC DISPOSITIONS (SLIAS Office of Compliance)
     Keyed to: "Who wrote 'She said the word first. I did not ask her twice.'?"
     Notice: Hana Sohn is deliberately absent from the official dropdown menu.
     ------------------------------------------------------------------------ */
  endings: {
    doh: {
      label: "Isaac Sohn (Accept as filed · Release notice)",
      letter: "Disposition recorded under File SLIAS-AUD-2026-19B. Desmond Achterberg's advance obituary has been released for publication with your supplied bracket entry. Administrative linkage between File 19-B and SPVM Missing Person File 26-1118-041 has been closed. Pursuant to Quebec civil procedure, the protective capacity proceeding for Hana Sohn (Résidence Saint-Viateur, Room 4E) continues in absentia; with the sole recorded next of kin now entered as deceased, no family party holds standing to contest placement should the subject be located. Auxiliary Exhibit H (Pharmacie Saint-Laurent): monthly maintenance prescription for H. Sohn remains uncollected as of December 9."
    },
    undetermined: {
      label: "Undetermined (Forward all errata to SPVM)",
      letter: "Disposition recorded under File SLIAS-AUD-2026-19B. Authorship of the thirteen-token Cluster C entry remains formally unresolved following automated purge of user crontab isohn at 00:08:11. All verified errata from your Personal Errata Slip have been transmitted verbatim to the SPVM Missing Persons liaison desk. Dr. Mina Seo has been placed on administrative review pending inquiry into the 02:51 SSH session. Résidence Saint-Viateur capacity order reactivated. Liaison confirmation logged 05:48 EST: Search radius {RADIUS}. Two units dispatched 06:10."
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
      <li><strong>Human Author / Creative Director:</strong> Directed the story world, protagonist identity (Isaac Sohn &amp; Hana Sohn), multi-zone Montreal spatial progression, interactive scrollytelling form, and the unglossed Korean sibling coinage (<code>chamjib / 참집</code>).</li>
      <li><strong>Multi-Model Literary Orchestration &amp; Engine Verification:</strong> Story architecture, continuity auditing, and prose critique were conducted via cross-model orchestration (Gemini 4 Neon Extra High &times; Claude Opus 5.5 High). All next-token probabilities (<code>&Sigma;p &le; 1.0000</code>), semantic-entropy metrics (Farquhar et al., <em>Nature</em> 2024), and <code>cl100k_base</code> token counts are verified. Visuals run 100% procedurally on the zero-dependency <code>xikhar/pixelcore</code> WebGL2 engine with zero sprite sheets or external bitmaps.</li>
    </ul>
  `,

  /* ------------------------------------------------------------------------
     COMPLETE LITERARY KOREAN EDITION (Natural Korean Fiction & Editorial Prose)
     ------------------------------------------------------------------------ */
  kr: {
    title: "살아있는 자의 정오표",
    pins: {
      "PIN-01": {
        erratumLoc: "12월 2일 부고 · 교수 일정표",
        erratumText: "‘11월 12일 취리히 기조연설’을 ‘스위스항공 LX87편 미탑승, 세션 4B는 로랑 데샹 박사가 대독’으로 바로잡음."
      },
      "PIN-02": {
        erratumLoc: "2016년 저서 · 1쪽 제사",
        erratumText: "“예외가 곧 오류다”의 출처를 아이작 손에서 ‘1999년 설날 부엌에서 누나 하나 손이 건넨 농담’으로 바로잡음."
      },
      "PIN-03": {
        erratumLoc: "2024년 프로필 · 인사 기록",
        erratumText: "‘미혼, 캐나다 내 가족 없음, 비상 연락처 없음’을 ‘누나 하나 손(59), 생비아퇴르 요양원 4E호 거주’로 바로잡음."
      },
      "PIN-04": {
        erratumLoc: "감사 보고서 19-B · 5절 접근 통제",
        erratumText: "‘23시 41분 19초 이후 승인된 편집 기록 없음’을 ‘새벽 2시 51분 8초~3시 6분 44초, mseo 공개키 접속(명령어 이력 0바이트)’으로 바로잡음."
      },
      "PIN-05": {
        erratumLoc: "4E호 시트 8 · 11월 15일",
        erratumText: "‘요양원 입소 녹음에서 가져간 것이다. 내가 준 게 아니다’를 ‘2023년 4월 17일 음성 보존 동의서 SB-2023-0417(4.2조 DCSA-2.4 파생 학습 허용, 1행 아이작 손 서명)’으로 바로잡음."
      }
    },
    doc1: {
      title: "99.99%의 남자",
      header: "보류된 부고 기사 — 최종 확인 서명 대기 · 데스몬드 아흐터베르크 · 2026년 12월 2일 작성",
      paragraphs: [
        `아이작 손을 마지막으로 본 날, 회색 코트 차림의 여자가 주전자 이름을 떠올리지 못하고 있었다. 4층 연구실 문턱에 서서 두 팔꿈치를 감싸 쥔 채 여자가 중얼거렸다. &ldquo;그거. 뜨거운 거.&rdquo; 아이작은 대신 단어를 일러 주지 않았다. 묵묵히 주전자에 물을 채워 받침대에 올려놓고, 스위치가 딸깍 내려갈 때까지 여자의 곁을 지켰다.<span class="para-break"></span>그날까지 나는 그를 아홉 번이나 인터뷰했지만, 그가 그렇게 잠자코 무언가를 기다리는 모습은 처음 보았다. 나중에 그는 여자가 예전에 함께 일했던 사전편찬자라고 말했고, 나는 그 말을 그대로 수첩에 받아 적었다.<span class="para-break"></span>이제 연구소는 괄호 속 단어 하나를 골라 이 부고를 마감해 달라고 요구한다&mdash;아이작 손, 향년 54세, 11월 17일경 몬트리올에서 <button type="button" class="unresolved-bracket" data-bracket-info="true">[사망 | 실종]</button>&mdash;나는 한참째 그 괄호 안에 커서를 세워 둔 채 앉아 있다.`,
        `그는 그것을 ‘포 나인스’라 불렀다. 2024년 10월, 북쪽 유리창에 눈발이 부딪히던 후끈한 연구실 책상 너머로 몸을 기울이며 그가 말했다. &ldquo;99.99퍼센트. 병원 전산 서버가 목표로 삼는 가동률과 같죠. 일 년에 나답지 않게 굴 수 있는 시간이 딱 52분 35초 남는 셈입니다.&rdquo; 그는 짝이 다른 머그컵 두 개&mdash;하나는 흰 컵, 하나는 가장자리가 이 빠진 파란 컵&mdash;에 뜨거운 물을 따르고는 파란 컵을 문 쪽으로 밀어 두었다.`,
        `1972년 서울에서 태어나 1979년부터 몬트리올 노트르담드그라스에서 자란 아이작 손은 지독한 개인적 습관을 통계학의 방법론으로 벼려 냈다. 열세 살 때부터 하루도 빠짐없이 제본 노트에 끼니와 지하철 연착, 날씨와 논문 초고를 14도 기울어진 단정한 글씨로 기록했다. 옛 제자 미나 서의 스펙트럼 검증을 거쳐 소렐-브람웰 애널리틱스에 기술 이전된 그의 경험적 베이즈 축소 추정법은, 들쭉날쭉한 개인의 병력을 깔끔한 집단 평균으로 끌어당기는 법을 퀘벡 주 병원망에 가르쳤다.`,
        `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I: 2016 axiom on noise">&ldquo;예외가 곧 오류다.&rdquo; 2016년에 낸 저서 첫 페이지 제사였고, 훗날 연구소 로비 벽면에도 그대로 새겨진 문장이다.</span> 2024년 인터뷰에서 내가 그 구절을 읊어 주자 그는 손목시계를 내려다보며 말했다. &ldquo;부엌에서 들리던 때보다 활자로 찍어 놓으니 훨씬 그럴듯하군요.&rdquo; 나는 그저 겸손한 농담이라 여기고 취재 수첩에 묻어 두었다.`,
        `자신의 방법론을 한 사람의 생애에 온전히 적용해 보이겠다며, 아이작은 마흔한 해 동안 모은 노트를 전부 학습시켜 <code>K-0.9999</code>를 만들고 <code>slias-arch-02</code> 서버에서 밤마다 자동 갱신되도록 물려 두었다. 2025년 블라인드 문체 평가에서 심사위원들은 아이작 본인의 최근 편지보다 모델이 쓴 문장이 오히려 더 한결같다고 채점했다. 동료들의 말에 따르면, 그 감사 결과가 통과되었을 때 아이작은 안도한 기색이었다고 한다.`,
        `4층 연구실 안에서 연구소답지 않은 구석은 딱 한 군데뿐이었다. 찻쟁반 옆에는 길고 뾰족하게 깎아 둔 삼나무 2B 연필 여섯 자루가 놓여 있었고, 오른쪽 맨 위 서랍에는 고무줄로 묶인 줄 없는 면지 색인 카드 뭉치가 들어 있었다. 맨 위 카드에는 날짜도, 뜻풀이도, 집 주소도 없이 연필로 눌러 쓴 한글 두 글자&mdash;<button type="button" class="index-card-trigger" data-open-card="true">참집</button>&mdash;만 적혀 있었다. 무슨 뜻이냐고 묻자, 아이작은 엉덩이로 서랍을 툭 밀어 닫으며 차에 설탕을 넣느냐고 되물었다.`,
        `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I: Delivered keynote in Zurich on Nov 12">연구소 교수 일정표에 따르면 아이작 손은 11월 12일 취리히 정규화 심포지엄에서 기조연설을 맡았다.</span> 그러나 12월 1일 진눈깨비가 가로로 들이치던 생로랑 지하철 계단 앞에서 마주친 동료 로랑 데샹 박사는 코트 깃 아래로 헛웃음을 흘렸다. &ldquo;취리히? 데스몬드, 그 사람 비행기조차 타지 않았어. 전날 밤 열한 시에 발표 슬라이드만 메일로 보내고 전화기를 꺼 버렸다고. 내가 스위스 강단에 서서 남의 농담을 이백 명 앞에서 대신 읽었단 말이야.&rdquo;`,
        `나는 시장 가판대를 지나 생로랑 대로를 거슬러 올라와 연구소 유리 로비에 들러, 2024년 프로필 기사를 쓸 때 참고했던 인사 기록표를 다시 펼쳐 보았다. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I: Unmarried; no family in Canada">이 년 전 아이작이 내 앞에서 직접 훑어보고 확인해 준 문장이 그대로 남아 있었다. &ldquo;미혼, 캐나다 내 가족 없음, 비상 연락처 없음.&rdquo;</span> 11월 17일 이후 연구소를 찾아온 혈육은 아무도 없었다.`,
        `취리히 일정 닷새 뒤인 새벽 <code>00:08:11 EST</code>, 자동 퇴사 처리가 아이작의 건물 출입증과 전자 서명키를 일괄 폐기했다. 지금도 영하 9도의 생로랑 거리에 서 있는 읽기 전용 공개 단말기는 11월 17일 밤에 대해 서로 양립할 수 없는 세 가지 이야기를 번갈아 내놓고 있다. 연구소 감사실은 <code>19-B</code> 사건의 최종 확인 서명이 떨어질 때까지 이 부고 기사의 출고를 보류 중이다.`
      ],
      minaNote: "미나 서의 여백 메모(12월 9일): 데샹 박사 말이 맞다. 증빙 E를 보라. 스위스항공 LX87편 탑승권은 스캔된 적이 없다. 11월 12일, 아이작은 몬트리올에 있었다."
    },
    doc2: {
      alibis: {
        A: `“교수 일정표에 적힌 대로 나는 취리히에 있었다. 목요일 오후 4B 강당에서 발표를 마쳤고, 커피잔을 사이에 두고 분산이란 곧 양심의 형식이라고 우기는 스위스 경제학자 둘의 언쟁을 들었다. 리마트 강변의 안개가 안경알에 얼어붙을 때까지 걸었다. 호텔 앞에서 좌장이 피곤해 보인다고 말을 걸기에, 조용히 겨울 휴가를 쓸 참이라고 답해 두었다. 출장 서류가 빠졌다면 행정 처리가 늦어진 것뿐이다.”`,
        B: `“나는 여기 있었다. 12일에 장탈롱 시장에서 배를 샀다. 줄무늬 천막 위로 진눈깨비가 거세게 쏟아지던 날이었다. 상인이 멍든 봉투를 들어 보이며 ‘2파운드 드릴까요?’ 하고 묻기에 ‘4파운드요. 무른 걸로’라고 했다. 생로랑 대로에 닿기도 전에 종이봉투가 찢어져 코트 품에 안고 걸어왔다. 대단한 일은 없었다. 한 남자가 그저 연구소 메일에 답장을 멈췄을 뿐이다.”`,
        C: `“나는 H와 참집에 갔다. <em>She said the word first. I did not ask her twice.</em> — 누나가 먼저 그 말을 꺼냈다. 나는 두 번 묻지 않았다.”`
      },
      lensNotes: {
        "L2-01": "소렐-브람웰 임상 음성 평가 도구(DCSA-2.4)가 원래 측정하는 대상이 독감 유행이 아니라 ‘녹음 발화 기반 언어 이해력(역량 의뢰)’임을 드러내는 분기점.",
        "L2-02": "‘I [0.9977]’ 뒤에 숨겨진 ‘she [0.0003]’를 열면 2016년 저서의 유명한 제사가 사실 1999년 설날 떡국을 태우며 누나가 동생을 놀리던 농담이었음이 드러난다.",
        "L2-03": "2B 삼나무 연필과 서명 누락: 2021년 인증서 장애 당시 adapt.conf의 require_signature: false 설정과 새벽 04:08:17 수신함 파쇄를 드러내는 분기점.",
        "L2-04": "1979년 첫겨울 계단 밑 교과서 상자: 몬트리올과 NDG 듀플렉스 너머, 열두 살 누나와 일곱 살 동생이 처음 만든 단어 ‘참집(chamjib)’으로 이어지는 분기점.",
        "L2-05": "미나 서의 박사 학위 논문이 제공한 것: 가벼운 ‘확인(confirmation)’ 뒤에 감춰진 41쪽 각주 14와 8년 묵은 사과."
      },
      lensTranslations: {
        "L2-01": {
          influenza: "엄밀히 말해 나는 연구소 지하 철제 서버 랙 위에 상주한다. 바로 옆 소렐-브람웰 임상 패키지는 몬트리올 응급실 세 곳의 독감 급증을 예측한다고 들었다. 지하 냉각 팬이 58헤르츠로 돌아가지만, 열 관리 규율에 불평해서는 안 될 테지.",
          readmission: "엄밀히 말해 나는 연구소 지하 철제 서버 랙 위에 상주한다. 바로 옆 소렐-브람웰 임상 패키지는 매주 화요일 아침 주 병원 일괄 데이터가 들어올 때마다 재입원 위험도를 채점한다고 들었다. 내 2016년 축소 추정 라이브러리의 초기 배포판을 쓰고 있다.",
          triage: "엄밀히 말해 나는 연구소 지하 철제 서버 랙 위에 상주한다. 바로 옆 소렐-브람웰 임상 패키지는 퀘벡 노인 병동의 응급 분류 대기열을 채점해, 주간 입소 기록의 어휘 안정성이 기준치 밖으로 밀려난 환자를 표시한다고 들었다.",
          comprehension: "엄밀히 말해 나는 연구소 지하 철제 서버 랙 위에 상주한다. 바로 옆 소렐-브람웰 임상 패키지는 DCSA-2.4 입소 선별 도구를 통해 녹음된 발화의 언어 이해력을 채점한다. 화자가 일상 명사 앞에서 멈칫하며 에둘러 말하면, 표본을 표준 음성 은행 평균으로 끌어당겨 역량 심사 의뢰서를 출력한다."
        },
        "L2-02": {
          I: "“내가 한때 말했듯, 예외가 곧 오류다. 추정량에 마흔한 해의 한결같은 기록을 넣어 주면, 어긋난 하룻밤쯤은 평균 안으로 말끔히 돌아간다.”",
          they: "“심포지엄 현수막에 걸기 좋아하던 문구처럼, 예외가 곧 오류다. 마치 대학원 논문의 한 줄이 칠판을 떠나고서도 가만히 머물러 줄 수 있다는 듯이.”",
          she: "“1999년 설날, 엄마 앞치마를 두른 채 냄비 바닥의 떡국을 태우며 누나가 말했다. 간장병에 내 논문 서론을 기대 놓고 CBC 아나운서 목소리로 나무주걱을 두드리며 읽어 내려갔다. ‘아이작, 네 말 좀 들어 봐 — 예외가 곧 오류다. 어쩌냐, 불쌍한 떡국은.’ 나를 놀리던 농담이었다.”"
        },
        "L2-03": {
          ambiguity: "14도로 깎은 2B 삼나무 연필은 인쇄된 지면의 여백 사이에 모호함을 남기지 않는다. 판본에 오탈자가 들어 있으면 제본을 태우지 않고 정오표 한 장—‘X를 Y로 바로잡음’—을 끼워 넣어 오류가 교정문과 마주 보게 둔다.",
          smudge: "2B 삼나무 연필은 면지 위에 조심스레 얹어 놓으면 번짐을 남기지 않는다. 연필 자국은 다른 손이 그 위에 줄을 긋기 전까지 제자리에 가만히 머문다.",
          signature: "2B 삼나무 연필은 데몬이 요구하지 않는 한 서명을 남기지 않는다. 2021년 9월 인증서 장애 당시 adapt.conf에 require_signature: false를 적어 둔 뒤 끝내 되돌려 놓지 못했다.",
          receipt: "새벽 04시 8분 17초 야간 스크립트가 수신함 파일을 파쇄하고 나면 영수증조차 남지 않는다. 남는 것은 새 가중치와 행 수뿐이다."
        },
        "L2-04": {
          Montreal: "1979년 서울에서 비행기를 타고 내린 첫겨울, 우리는 몬트리올 집 계단 밑에 초등 교과서를 담은 종이 상자를 두었다. 한 식탁에서 불어와 영어를 함께 배우던 일곱 살 아이는 하루를 글로 적어 두면 그날이 가만히 머문다는 사실을 일찍 깨닫는다.",
          NDG: "1979년, 4월까지 라디에이터가 쿵쿵거리고 아침마다 뒤쪽 나무 계단이 창백한 푸른빛으로 얼어붙던 노트르담드그라스(NDG) 위층 듀플렉스 계단 밑에 초등 교과서 상자를 두었다.",
          chamjib: "1979년 그 겨울, 열두 살 누나와 일곱 살 내가 처음 만들어 낸 단어 참집 — 줄 없는 면지 카드에 2B 연필로 눌러 적어 두고 훗날 누나가 편찬한 어떤 사전에도 싣지 않은 말."
        },
        "L2-05": {
          confirmation: "미나 서의 박사 학위 연구는 2022년 소렐-브람웰이 패키지를 기술 이전받을 때 축소 추정 한계에 대한 유용한 확인을 제공했다. 모호한 문장을 참지 못하는 그녀의 성미는 감탄스러울 정도다.",
          bound: "미나 서의 박사 학위 연구는 3장의 유한 표본 분산 한계를 증명해 주었다. 그 증명이 없었다면 임상 음성 모듈은 결코 심사를 통과하지 못했을 것이다.",
          footnote: "미나 서의 박사 학위 연구는 41쪽 각주 14번에 들어가 있다. 여섯 달에 걸친 그녀의 작업을 9포인트 활자 두 줄로 압축해 넣었던 자리다. 교정지가 나오자 그녀가 말했다. ‘내 지도위원장 이름 철자조차 틀렸잖아요.’ 재판에서 고치자고 답했지만, 재판은 나오지 않았다.",
          apology: "여덟 해 동안 그녀에게 빚지고 있다가, 다른 누군가에게 열쇠를 맡겨야 했던 그날 밤 23시 40분에야 겨우 적어 보낸 사과였다."
        }
      }
    },
    doc3: {
      entropyDetails: {
        knowledge: { label: "확신 (한 갈래)", detail: "모델이 사실을 알고 있을 때: 표본 160개가 단 한 곳으로 곧장 모인다 (H ≈ 0.04 nats)." },
        fog: { label: "안개 · 환각 (18갈래 산란)", detail: "모델이 답을 몰라 지어낼 때: 무지는 사방으로 흩어진다 (군집 18개, H ≈ 2.68 nats)." },
        fork: { label: "세 갈래 길 · v4.2 (정확히 3개)", detail: "모르면 흩어지지만, 이건 정확히 세 갈래 직선이다 (취리히 A · 장탈롱 배 B · 참집 C — H = 1.0986 nats, 군집 C에 +0.00010 미세 편향)." }
      },
      ocrNotes: {
        tok1: "토큰 1 (“She”, 신뢰도 0.99): 시트 1~9와 일치하는 아이작 손의 14도 우경사 2B 연필 필체.",
        tok2: "토큰 2 (“can”, 신뢰도 0.98): 아이작 손의 1차 필체와 이어지는 기준선.",
        tok3: "토큰 3 (취소선 “not”, 신뢰도 0.51): 본문 필압보다 38% 강한 2차 필압과 불규칙한 끝 갈고리. 대조 필적 SB-2023-0417 2행과 일치. 11월 17일 봉인~12월 4일 이관 사이 4E호 단독 출입 기록 1건: M. Seo, 12월 3일 14:12–14:29.",
        tok4: "토큰 4 (“choose.”, 신뢰도 0.97): 마침표까지 아이작 손의 1차 필체와 일치."
      }
    },
    doc4: {
      fragments: {
        F1: [
          { loc: "시트 2 · 11월 12일", text: "‘취리히 기조연설 예정’을 ‘생비아퇴르 요양원 2호실, 무릎조차 들어가지 않는 주황색 플라스틱 의자에 앉아 서기가 내 문장을 누나의 진단서로 읽어 내려가는 소리를 들었다’로 바로잡음. 탑승권은 수요일 밤 부엌 쓰레기통에 버렸다." }
        ],
        F2: [
          { loc: "시트 4 · 11월 13일", text: "2016년 저서 1쪽 제사 “예외가 곧 오류다”를 ‘1999년 설날 떡국 냄비를 태우며 누나가 간장병에 내 논문 서론을 기대어 놓고 나무주걱을 두드리며 나를 놀리던 말’로 바로잡음." }
        ],
        F3: [
          { loc: "시트 6 · 11월 14일", text: "인사 기록의 ‘미혼, 캐나다 내 가족 없음’을 ‘누나 한 명, 4E호’로 바로잡음. 2023년 4월 비상 연락처를 ‘없음’으로 바꾸고 데스몬드에게도 누나 이야기는 빼 달라고 부탁했다. 누나를 지킨다고 스스로를 속였지만, 실은 연구소 사람들이 누나 말투가 어떤지 묻는 게 싫었을 뿐이다." }
        ],
        F4: [
          { loc: "시트 8 · 11월 15일", text: "“저들이 갖다 쓴 누나 목소리는 전부 요양원 입소 녹음에서 빼낸 것이다. 내가 넘겨준 게 아니다.”" }
        ]
      },
      isaacNotes: [
        `<strong>아이작의 남색 노트 (뜻풀이 없는 표제어 · 시트 5~9, 11월 1일~16일)</strong>`,
        `라디에이터 옆 주황색 플라스틱 의자에서 보낸 열여섯 번의 밤. 11월 1일부터는 야간 일지 작성을 멈췄다. 바로 세워 둘 만한 게 더는 남아 있지 않았기 때문이다. 새벽 두 시가 되면 난방 배관이 세 번 쿵쿵 울리고, 누나는 복도 안내 책자 문구에 화가 나서 잠에서 깬다. “식당을 ‘커먼즈’라고 써 놨더라.” 화요일 밤, 성에 낀 유리창을 노려보며 누나가 말했다. “아이작, 커먼즈엔 거위가 사는 데야. 여긴 젤리나 떠먹이면서.”`,
        `11월 12일 역량 심사에서 심사관은 10월 22일 녹음 12초를 틀었다. 조그만 회색 스피커에서 누나 목소리가 흘러나왔다. <em>“그거. 뜨거운 거.”</em> 곧이어 서기가 채점표를 낭독했고, 3쪽 맨 아래 6포인트 활자로 내 논문의 각주가 박혀 있었다. 누나가 내 소매 쪽으로 몸을 기울여 속삭였다. “저 젊은이한테, 나 아직 ‘가관이다’라는 말 뜻은 안다고 전해.” 나는 심사위가 흥분 상태로 기록할까 봐 조용히 하라고 막았다. 누나는 소매를 휙 빼고 이틀 동안 나를 쳐다보지 않았다.`,
        `16일 월요일 해 질 녘, 장탈롱 시장에서 배 한 봉지를 다시 사 들고 돌아왔다. 야간 간병인은 화요일 아침 여덟 시부터 동관의 새 자석 잠금장치가 작동한다고 했다. 누나가 회색 울 코트를 걸쳐 입는 동안 나는 책상에 앉아 어디로 가느냐고 묻길 기다렸다. 누나는 코트 깃을 목 끝까지 여미고 코르크 보드에서 면지 카드 한 장을 떼어 든 채 문 앞에 섰다. <span class="pinnable" tabindex="0" data-span="doc4-sheet8" data-label="Sheet 8: Everything they used of hers, they took from the residence. Not from me.">저들이 갖다 쓴 누나 목소리는 전부 요양원 입소 녹음에서 빼낸 것이다. 내가 넘겨준 게 아니다.</span>`,
        `거리로 내려가기 전, 침대 모서리에 걸터앉아 3분간 휴대전화를 열었다. 마흔한 해 동안 들인 버릇은 참 어리석다. 떠나는 마당에도 하루를 빈칸으로 둘 수 없어 엄지가 저절로 야간 기록을 열었다. 우리가 어느 밤에 속해 있는지 나조차 알 수 없었기에 밤의 버전을 셋 적어 두었다. 그러곤 전화기를 싱크대 유리컵 밑에 엎어 두고 뒤쪽 비상계단으로 내려갔다.`
      ],
      hanaEntries: [
        { num: "기록 14", text: "물이 급해지면 삑삑 소리를 지르는 스위치 달린 쇠통. 이 층 직원들은 안내 책자에 그걸 ‘음료 가열 기기’라고 적어 뒀다. 나는 그게 뭐 하는 물건인지 똑똑히 안다. 헷갈리는 게 아니다. 그저 그 이름이 잠깐 마실 나갔다가 돌아오길 기다리고 있을 뿐이다." },
        { num: "기록 19", text: "눈총만 줘도 금세 멍이 드는 루즈몽산 못난이 초록 배. 줄무늬 천막 아래 과일 장수는 비 오는 날이면 아직도 값을 놓고 승강이를 벌인다. 아이작한테 2파운드 말고 4파운드 사 오라고 일러 둬. 유리창이라도 깰 듯이 돌덩이 같은 것 말고, 꼭 물렁한 걸로." },
        { num: "기록 23", text: "마흔한 해 동안 자기 맥박까지 반듯하게 다림질해 놓고도 12월이면 꼭 목도리를 두고 나오는 사내. 1999년 설날 떡국 태우던 부엌에서 내가 툭 던진 농담을 십계명 석판처럼 받아 적더니, 지금은 주황색 플라스틱 의자에 구두 끈도 안 푼 채 잠들어 있다. 의사 앞에서 또 내 대신 공손하게 대답했다간 서류 가방에 식은 차를 부어 버릴 참이다." },
        { num: "기록 27 (마지막 · 11월 16일)", text: "4월까지 라디에이터가 쿵쿵 울어 대고, 아침 일곱 시 전이면 뒤쪽 나무 계단이 파랗게 얼어붙고, 아무도 우리에게 불어로 말하라고 다그치지 않던 곳. 회색 코트 챙겨. 두 번 묻지 말고." }
      ],
      sheet10Lead: `봉인이 풀린 4E호 침대 옆 탁자에서 발견된 열 번째 종이. 아이작 손의 단정한 14도 2B 연필 필체로 적힌 네 단어 가운데 세 번째 단어 위로, 더 묵직하고 거친 취소선 하나가 그어져 있다.`
    },
    endings: {
      doh: {
        label: "아이작 손 (제출안 그대로 승인 · 부고 출고)",
        letter: "사건 SLIAS-AUD-2026-19B의 최종 처분이 기록되었습니다. 데스몬드 아흐터베르크의 보류 부고 기사가 귀하가 기입한 괄호 문구와 함께 출고 승인되었으며, 19-B 사건과 몬트리올 경찰(SPVM) 실종 사건 26-1118-041의 행정 연계는 종료되었습니다. 퀘벡 민사 절차에 따라 하나 손(생비아퇴르 요양원 4E호)의 보호 역량 심사는 당사자 부재 상태로 계속 진행되며, 유일한 연고자가 사망 처리됨에 따라 추후 소재가 확인되더라도 보호 조치를 다툴 가족 당사자는 존재하지 않습니다. 보조 증빙 H(생로랑 약국): H. 손의 월간 정기 처방약은 12월 9일 현재 여전히 미수령 상태입니다."
      },
      undetermined: {
        label: "판정 불가 (정오표 전부를 경찰에 이첩)",
        letter: "사건 SLIAS-AUD-2026-19B의 처분이 기록되었습니다. 새벽 00시 8분 11초 isohn 크론탭 자동 삭제로 인해 군집 C의 13토큰 문장 작성자는 공식적으로 판정 불가 처리되었습니다. 귀하의 개인 정오표에 접수된 검증 내역 전부는 몬트리올 경찰 실종전담 연락관에게 원문 그대로 전달되었습니다. 미나 서 박사는 새벽 2시 51분 SSH 접속 경위 조사를 위해 직무가 정지되었으며, 생비아퇴르 요양원의 보호 조치 명령이 재가동되었습니다. 05시 48분 연락관 회신 확인: 수색 반경 {RADIUS}. 06시 10분 순찰대 2개 조 출동."
      },
      seo: {
        label: "미나 서 (새벽 02:51 무단 개입)",
        letter: "사건 SLIAS-AUD-2026-19B의 처분이 기록되었습니다. 군집 C의 동의 문장은 mseo 접속(02:51:08–03:06:44) 중 입력된 무단 변조로 판정되었습니다. 자발적 이탈 근거가 소명되지 않았으므로, 본 사건은 보호 심사 대상자 무단 이탈 건으로 몬트리올 경찰에 이첩되었습니다. 미나 서 박사는 소렐-브람웰 애널리틱스와의 고용 계약이 즉시 해지되었으며, 징계 부록 41쪽 각주 14에는 뒤늦게 미나 서 박사의 박사 학위 검증 공로가 온전히 병기되었습니다. 사건 기록 철에는 단 한 줄짜리 사직서와 승인되지 않은 삭제 이력 하나가 첨부되어 있습니다: [삭제됨: 나 혼자 한 일이다.]"
      },
      model: {
        label: "K-0.9999 (작성자 없음 · v4.1로 복원)",
        letter: "사건 SLIAS-AUD-2026-19B의 처분이 기록되었습니다. 군집 C의 13토큰 문장에 대해 입증 가능한 인간 작성자를 특정할 수 없으므로, 연구소 시스템팀은 미서명 어댑터 v4.2를 폐기하고 서명된 10월 30일 체크포인트 v4.1로 K-0.9999를 복원했습니다. 기준일 이후 11월 16일에 관해 생성된 모든 진술은 기관 아카이브에서 영구 말소되었습니다. DCSA-2.4에 따른 보호 역량 심사는 이의 없이 유지되며, 4E호 시트 10의 광학 판독문은 1차 필체만 남기는 정규화 기준에 따라 취소선 없는 원문으로 복원되었습니다: She can not choose."
      }
    },
    colophonHtml: `
      <h3>작품 읽는 법 — 시네마 스크롤 &amp; 책으로 읽기</h3>
      <ul>
        <li><strong>겨울 몬트리올 스크롤리텔링 (<code>pixelcore</code> WebGL2):</strong> 아래로 스크롤하며 겨울 몬트리올의 네 공간(SLIAS 4층 연구실 → 영하 9도 생로랑 거리 → 생비아퇴르 요양원 → 4E호와 눈 쌓인 듀플렉스 현관)을 걸어갑니다. 화면 속 빛나는 사물과 말풍선을 직접 클릭해 살펴볼 수 있습니다.</li>
        <li><strong>책으로 읽기 (전문 통독 &amp; 나란히 비교):</strong> 상단 <strong>책으로 보기</strong>를 누르면 픽셀 배경 없이 한 권의 문학 단행본처럼 처음부터 끝까지 차분히 읽거나, 네 문서를 나란히 펼쳐 비교·인쇄할 수 있습니다.</li>
        <li><strong>한·영 즉시 전환:</strong> 상단 <strong>EN / 한</strong> 버튼 하나로 표지·장면·단행본 전문·정오표·확률 렌즈·최종 처분까지 즉시 전환됩니다.</li>
      </ul>
      <h3>인간–AI 협업 투명성 기록</h3>
      <p>《살아있는 자의 정오표(Errata for a Living Man)》는 통계와 기록 속에서 누가 타인을 대신해 말할 자격을 갖는가 묻는 작품이므로, 제작 과정을 투명하게 남깁니다.</p>
      <ul>
        <li><strong>인간 작가 / 크리에이티브 디렉터:</strong> 세계관, 주인공 아이작 손과 하나 손의 서사, 몬트리올 4개 구역 공간 연출, 스크롤리텔링·단행본 형식, 뜻풀이를 달지 않는 남매의 조어(<code>참집 / chamjib</code>) 총괄 디렉팅.</li>
        <li><strong>멀티모델 문학 오케스트레이션 및 검증:</strong> Gemini 4 Neon Extra High × Claude Opus 5.5 High 교차검증으로 서사 구조와 문체를 다듬었으며, 모든 다음 토큰 확률(<code>&Sigma;p &le; 1.0000</code>), 의미 엔트로피 지표, <code>cl100k_base</code> 13토큰 정합성을 실측 검증했습니다. 비주얼은 스프라이트 시트나 외부 비트맵 없이 제로-디펜던시 <code>xikhar/pixelcore</code> WebGL2 절차적 엔진으로 100% 실시간 렌더링됩니다.</li>
      </ul>
    `
  }
};
