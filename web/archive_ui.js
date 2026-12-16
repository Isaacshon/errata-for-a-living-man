/* ==========================================================================
   Errata for a Living Man — "THE KETTLE" Film-Book Director (archive_ui.js)
   11 zero-spoiler choreographed scenes across four Montreal winter zones:
     Zone I   (Scenes 01–02): 4F SLIAS Office (Doorway, Kettle, Drawer)
     Zone II  (Scenes 03–04): Rue Saint-Laurent -9°C (Market, Pharmacy, Depot, Kiosk)
     Zone III (Scenes 05–07): Résidence Saint-Viateur (Mina, Director Tremblay, Scope)
     Zone IV  (Scenes 08–11): Room 4E Sill & Snowy Montreal Duplex Porch (참집)
   Features: Unlabelled shrinking SPVM search circle · Bilingual EN/KR guide ·
   50/50 Compare light-table · W3C XML 1.0 SVG Slip · Hana NOT FILED gesture.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ARCHIVE_DATA;
  const AUDIO = window.ArchiveAudio || {
    setEnabled() {}, isEnabled() { return false; }, stopAll() {},
    playSealTear() {}, playPaperTurn() {}, playRelayTick() {},
    playStampThud() {}, playBulkheadOpen() {}, playPencilScratch() {}, playErrorTap() {},
  };

  const STORAGE_KEY = "errata_living_man_kettle_v9";
  const VALID_DOCS = ["doc1", "doc2", "doc3", "doc4"];
  const VALID_ALIBIS = ["A", "B", "C"];
  const VALID_PINS = Object.keys(DATA.pins);
  const VALID_ENDINGS = Object.keys(DATA.endings);
  const SPLIT_BREAKPOINT = 1180;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     11 ZERO-SPOILER FILM-BOOK SCENES (Stage directions & atmosphere ONLY)
     ------------------------------------------------------------------------ */
  const SCENES = [
    {
      id: 0, act: "ACT I · ZONE I", doc: "doc1", x: 118, spotlight: "r1-door",
      locEn: "4F SLIAS Office, Montreal", locKr: "몬트리올 SLIAS 4층 연구실",
      captionEn: "December 9, 2026. Overheated glass on the fourth floor; sleet tapping the north pane.",
      captionKr: "2026년 12월 9일. 난방이 과한 4층 유리 연구실. 북쪽 창문에 진눈깨비가 부딪힌다.",
      nextEn: "Inspect Desk & Drawer", nextKr: "책상과 상단 서랍 살피기",
      beats: [
        { at: 0.00, x: 76,  pose: "idle",    facing: -1, camOffsetX: 30, spotlight: "r1-door",
          en: "Fourth-floor doorway ajar onto the dim corridor. Steam still hangs near the tea tray.",
          kr: "복도 쪽으로 반쯤 열린 4층 문턱. 찻상 위 주전자에서 아직 김이 오르고 있다." },
        { at: 0.36, x: 256, pose: "inspect", facing: 1,  camOffsetX: 28, spotlight: "r1-kettle",
          en: "Two mismatched mugs beside the steel kettle—one white, one cracked blue closer to the door.",
          kr: "스테인리스 주전자 옆 짝이 다른 머그컵 두 개. 흰 컵 하나, 문 쪽으로 밀어 둔 금 간 파란 컵 하나." },
        { at: 0.72, x: 356, pose: "read",    facing: 1,  camOffsetX: 22, spotlight: "r1-desk",
          en: "Achterberg's held draft lies under the desk lamp. Snow gathers along the outer sill.",
          kr: "스탠드 불빛 아래 아흐터베르크의 보류된 부고 초고가 놓여 있다. 창틀 바깥에 눈이 쌓인다." },
      ],
    },
    {
      id: 1, act: "ACT I · ZONE I", doc: "doc1", x: 374, spotlight: "r1-drawer",
      locEn: "Walnut Desk & Upper Drawer", locKr: "책상 · 상단 서랍 · 취리히 비트리느",
      captionEn: "Upper right drawer ajar beside the lamp; a framed programme hangs near the exit.",
      captionKr: "스탠드 옆으로 반쯤 열린 상단 서랍. 출구 벽면에 취리히 학회 안내판이 걸려 있다.",
      nextEn: "Step Out onto Rue Saint-Laurent", nextKr: "눈 내리는 생로랑 거리로 나가기",
      beats: [
        { at: 0.00, x: 368, pose: "read",    facing: 1,  camOffsetX: 18, spotlight: "r1-desk",
          en: "The fourth-floor heat hums quietly. Click the desk or toggle Surprisal X-Ray to inspect the text.",
          kr: "난방기 소리가 낮게 울린다. 책상을 클릭하거나 Surprisal X-Ray를 켜 문장의 밀도를 살필 수 있다." },
        { at: 0.42, x: 430, pose: "inspect", facing: 1,  camOffsetX: 18, spotlight: "r1-drawer",
          en: "Upper right drawer: a rubber-banded stack of unlined cotton index cards.",
          kr: "상단 서랍 안, 고무줄로 묶인 무지 면지 색인 카드 묶음." },
        { at: 0.78, x: 562, pose: "lookup",  facing: 1,  camOffsetX: -8, spotlight: "r1-zurich",
          en: "Beside the glass exit door hangs the framed Zurich programme from November 12.",
          kr: "유리 출구 옆 벽면에 11월 12일 취리히 심포지엄 프로그램이 걸려 있다." },
      ],
    },
    {
      id: 2, act: "ACT II · ZONE II", doc: "doc2", x: 742, spotlight: "r2-market",
      locEn: "Rue Saint-Laurent · −9°C", locKr: "생로랑 거리 · 영하 9°C 야외",
      captionEn: "Outside at −9°C. Sodium streetlamps over wet black asphalt; sleet across the market awning.",
      captionKr: "영하 9도의 몬트리올 밤거리. 젖은 아스팔트 위로 나트륨 가로등이 비치고 시장 천막에 진눈깨비가 들이친다.",
      nextEn: "Step to the Street Kiosk", nextKr: "거리 아카이브 단말기로 이동",
      beats: [
        { at: 0.00, x: 742, pose: "lookup",  facing: 1,  camOffsetX: 34, spotlight: "r2-market",
          en: "Jean-Talon's striped canvas awning creaks in the wind above a crate of late-season pears.",
          kr: "바람에 흔들리는 장탈롱 시장 줄무늬 천막 아래, 늦가을 배 상자와 젖은 종이봉투가 놓여 있다." },
        { at: 0.38, x: 906, pose: "idle",    facing: 1,  camOffsetX: 28, spotlight: "r2-pharmacy",
          en: "Next door, Pharmacie Saint-Laurent's green neon cross reflects across the salted curb.",
          kr: "바로 옆 생로랑 약국의 초록 네온 십자가가 염화칼슘 뿌려진 젖은 도로 위에 길게 번진다." },
        { at: 0.74, x: 1038, pose: "inspect", facing: 1,  camOffsetX: 22, spotlight: "r2-depot",
          en: "At the bus shelter, a waiting commuter's breath clouds the glass beneath the departure board.",
          kr: "버스 정류장 유리 부스 안, 행인의 입김이 영하의 공기로 흩어진다. 전광판 불빛이 깜빡인다." },
      ],
    },
    {
      id: 3, act: "ACT II · ZONE II", doc: "doc2", x: 1178, spotlight: "r2-console",
      locEn: "SLIAS Public Archive Kiosk · Rue Saint-Laurent", locKr: "생로랑 거리 SLIAS 공개 아카이브 단말기",
      captionEn: "Snow collects on the steel hood of the read-only street terminal. Cobalt light on wet gloves.",
      captionKr: "읽기 전용 거리 단말기 지붕 위로 눈이 쌓인다. 푸른 화면 빛이 젖은 아스팔트에 떨어진다.",
      nextEn: "Enter Résidence Saint-Viateur", nextKr: "생비아퇴르 요양원으로 들어가기",
      beats: [
        { at: 0.00, x: 1164, pose: "inspect", facing: 1,  camOffsetX: 16, spotlight: "r2-console",
          en: "The public K-0.9999 terminal hums in the snow. Blue underlined words open the probability distribution.",
          kr: "눈 속에서 K-0.9999 공개 단말기가 낮게 돌아간다. 본문의 파란 밑줄 단어를 누르면 후보 확률이 열린다." },
        { at: 0.50, x: 1192, pose: "read",    facing: -1, camOffsetX: -16, spotlight: "r2-console",
          en: "Sleet ticks against the booth glass while the cursor blinks on the street display.",
          kr: "부스 유리창에 진눈깨비가 부딪히는 동안 거리 화면의 커서가 깜빡인다." },
      ],
    },
    {
      id: 4, act: "ACT III · ZONE III", doc: "doc3", x: 1356, spotlight: "r3-audit",
      locEn: "Résidence Saint-Viateur · Courtyard Corridor", locKr: "생비아퇴르 요양원 · 안뜰 복도",
      captionEn: "Warm corridor tile smelling of lemon soap. Through the tall glass, snow drifts across the courtyard birches.",
      captionKr: "레몬 세제 냄새가 감도는 따뜻한 요양원 복도. 큰 유리창 너머 안뜰 자작나무 사이로 눈이 내린다.",
      nextEn: "Speak with Director Tremblay", nextKr: "트랑블레 원장과의 면담 및 로그 보기",
      beats: [
        { at: 0.00, x: 1356, pose: "idle",    facing: 1,  camOffsetX: 40, spotlight: "r3-audit",
          en: "Dr. Mina Seo sits at the visitor table beside a paper cup of cooling coffee and a marked-up draft.",
          kr: "방문자 테이블에 앉은 미나 서 박사. 식어가는 종이컵 커피 옆으로 붉은 줄이 그어진 7차 초고가 펼쳐져 있다." },
        { at: 0.44, x: 1712, pose: "lookup",  facing: 1,  camOffsetX: 28, spotlight: "r3-scope",
          en: "Mounted beside the snowy courtyard window, the clinical monitor cycles through three cluster views.",
          kr: "눈 내리는 안뜰 창 옆에 걸린 임상 모니터가 세 가지 군집 분포를 전환한다." },
        { at: 0.78, x: 1742, pose: "read",    facing: 1,  camOffsetX: 16, spotlight: "r3-scope",
          en: "Click the scope on the wall or use the controls on the right page to inspect the raw numbers.",
          kr: "벽면 스코프를 직접 클릭하거나 오른쪽 버튼으로 원시 수치를 확인할 수 있다." },
      ],
    },
    {
      id: 5, act: "ACT III · ZONE III", doc: "doc3", x: 1478, spotlight: "r3-director",
      locEn: "Courtyard Glass · Field Interviews & Logs", locKr: "안뜰 유리창 앞 · 현장 면담과 시스템 기록",
      captionEn: "Director Sylvie Tremblay stands by the courtyard pane holding a wooden clipboard.",
      captionKr: "안뜰 유리창 앞에 실비 트랑블레 원장이 나무 클립보드를 안고 서 있다.",
      nextEn: "Inspect the Visitor Log & Cabinet", nextKr: "방문자 장부와 기록 캐비닛 확인",
      beats: [
        { at: 0.00, x: 1470, pose: "idle",    facing: 1,  camOffsetX: 28, spotlight: "r3-director",
          en: "Outside the courtyard glass, wind lifts loose snow off the terrace bench.",
          kr: "유리창 밖 안뜰 벤치 위로 바람이 마른 눈을 흩날린다." },
        { at: 0.48, x: 1564, pose: "read",    facing: -1, camOffsetX: 14, spotlight: "r3-director",
          en: "Mina's field transcript and the server log printouts sit clipped together beside the pharmacy receipt.",
          kr: "미나의 현장 녹취록과 약국 영수증, 서버 로그 출력물이 한 묶음으로 끼워져 있다." },
        { at: 0.80, x: 1712, pose: "inspect", facing: 1,  camOffsetX: 20, spotlight: "r3-cabinet",
          en: "Down the hall sits the walnut visitor ledger beside the locked records drawers.",
          kr: "복도 끝 호두나무 대 위에 방문자 출입 장부와 잠긴 기록 캐비닛이 놓여 있다." },
      ],
    },
    {
      id: 6, act: "ACT III · ZONE III", doc: "doc3", x: 1742, spotlight: "r3-cabinet",
      locEn: "Visitor Ledger & Secure-Unit Door", locKr: "방문자 장부와 보안 병동 문",
      captionEn: "Four indicator LEDs glow above the east-wing magnetic lock at the end of the corridor.",
      captionKr: "복도 끝 동쪽 병동 자석 잠금 문 위로 네 개의 표시등이 희미하게 빛난다.",
      nextEn: "Open the Door to Room 4E", nextKr: "4E호 보안 문을 열고 들어가기",
      beats: [
        { at: 0.00, x: 1742, pose: "inspect", facing: 1,  camOffsetX: 18, spotlight: "r3-cabinet",
          en: "The visitor sign-in ledger lies open to December on top of the locked records cabinet.",
          kr: "잠긴 기록 캐비닛 위 방문자 장부가 12월 쪽으로 펼쳐져 있다." },
        { at: 0.55, x: 1868, pose: "inspect", facing: 1,  camOffsetX: 18, spotlight: "r4-seal",
          en: "At the east end of the hall stands the magnetic door to Room 4E.",
          kr: "복도 동쪽 끝에 4E호로 이어지는 자석 보안 문이 닫혀 있다." },
      ],
    },
    {
      id: 7, act: "ACT IV · ZONE IV", doc: "doc4", x: 1986, spotlight: "r4-board",
      locEn: "Room 4E · Corkboard", locKr: "4E호 · 코르크 보드",
      captionEn: "Pale Montreal morning light across cream plaster. Index cards pinned along a corkboard.",
      captionKr: "크림색 벽면 위로 맑은 몬트리올 아침 빛이 번진다. 코르크 보드 가득 색인 카드가 꽂혀 있다.",
      nextEn: "Walk to the Sunlit Sill", nextKr: "햇살 비치는 창턱으로 이동",
      beats: [
        { at: 0.00, x: 1986, pose: "idle",    facing: 1,  camOffsetX: 34, spotlight: "r4-board",
          en: "The magnetic latch releases with a dull click. Cold air from the window meets radiator heat.",
          kr: "자석 잠금이 둔탁한 소리를 내며 열렸다. 창가의 찬 공기와 라디에이터 온기가 섞인다." },
        { at: 0.55, x: 2046, pose: "read",    facing: 1,  camOffsetX: 24, spotlight: "r4-board",
          en: "Pinned to the corkboard: worn dictionary slips in a steady print hand beside newer pencil cards.",
          kr: "코르크 보드에는 오래된 사전 정오표 카드들과 새로 꽂힌 연필 카드들이 나란히 붙어 있다." },
      ],
    },
    {
      id: 8, act: "ACT IV · ZONE IV", doc: "doc4", x: 2142, spotlight: "r4-sill",
      locEn: "Room 4E Sill · Two Notebooks", locKr: "4E호 창턱 · 짝 없는 두 권의 노트",
      captionEn: "Radiator pipes ticking softly under the tall window. Two notebooks and six cedar pencils along the sill.",
      captionKr: "높은 창 아래 라디에이터 배관이 나지막이 울린다. 창턱에 노트 두 권과 연필 여섯 자루가 놓여 있다.",
      nextEn: "Step Out onto the Duplex Porch", nextKr: "눈 쌓인 듀플렉스 현관으로 나가기",
      beats: [
        { at: 0.00, x: 2132, pose: "idle",    facing: 1,  camOffsetX: 34, spotlight: "r4-sill",
          en: "Beside a chipped white mug sit two notebooks—one navy, one sage—and six shaved cedar pencils.",
          kr: "이 빠진 흰 머그컵 옆에 남색과 쑥색 노트 두 권, 깎아 둔 삼나무 연필 여섯 자루가 가지런하다." },
        { at: 0.45, x: 2210, pose: "inspect", facing: 1,  camOffsetX: 24, spotlight: "r4-sill",
          en: "An orange molded plastic chair sits tucked against the radiator.",
          kr: "주황색 플라스틱 의자 하나가 라디에이터 쪽으로 바짝 당겨져 있다." },
        { at: 0.80, x: 2258, pose: "read",    facing: 1,  camOffsetX: 24, spotlight: "r4-sill",
          en: "Beyond the screen door propped slightly ajar lies cold morning air and fresh snow.",
          kr: "살짝 열려 있는 나무 방충문 너머로 차가운 아침 공기와 새로 내린 눈이 보인다." },
      ],
    },
    {
      id: 9, act: "ACT IV · ZONE IV", doc: "doc4", x: 2356, spotlight: "r4-sheet10",
      locEn: "Snowy Duplex Porch · Sheet 10", locKr: "눈 쌓인 듀플렉스 현관 · 시트 10",
      captionEn: "Open dawn sky above brick steps. Behind the lit kitchen window, a kettle steams quietly.",
      captionKr: "벽돌 계단 위로 탁 트인 겨울 새벽 하늘. 불 켜진 부엌 창 너머 주전자에서 조용히 김이 오른다.",
      nextEn: "Approach the Dispatch Plinth", nextKr: "현관 계단 끝 접수대로 이동",
      beats: [
        { at: 0.00, x: 2352, pose: "inspect", facing: 1,  camOffsetX: 22, spotlight: "r4-sheet10",
          en: "Amber kitchen light spills across the wooden porch table onto a single cotton sheet.",
          kr: "따뜻한 부엌 창 불빛이 현관 나무 탁자 위 한 장의 면지 원고로 쏟아진다." },
        { at: 0.55, x: 2386, pose: "read",    facing: 1,  camOffsetX: 18, spotlight: "r4-sheet10",
          en: "Snow settles lightly on the iron porch rail while the morning brightens over Montreal.",
          kr: "몬트리올 아침 하늘이 밝아 오는 동안 철제 현관 난간 위로 가벼운 눈이 내려앉는다." },
      ],
    },
    {
      id: 10, act: "ACT IV · ZONE IV", doc: "doc4", x: 2472, spotlight: "r4-sign",
      locEn: "Porch Steps · Case 19-B Countersignature", locKr: "현관 계단 끝 · Case 19-B 최종 부서(副署)",
      captionEn: "The street below is quiet under fresh snow. The SLIAS compliance form awaits a second signature.",
      captionKr: "새 눈이 덮인 아래 거리가 고요하다. SLIAS 감사 서식이 제2서명을 기다리고 있다.",
      nextEn: "End of File 19-B", nextKr: "파일 19-B 마지막 장면",
      beats: [
        { at: 0.00, x: 2470, pose: "idle",    facing: 1,  camOffsetX: 14, spotlight: "r4-sign",
          en: "At the edge of the snowy steps stands the brass compliance seal.",
          kr: "눈 쌓인 계단 끝에 황동 접수인이 놓여 있다." },
        { at: 0.55, x: 2486, pose: "inspect", facing: 1,  camOffsetX: 10, spotlight: "r4-sign",
          en: "Complete the disposition below to close File 19-B and print your Personal Errata Slip.",
          kr: "아래 처분서를 작성해 파일 19-B를 마감하고 개인 정오표를 발급받으세요." },
      ],
    },
  ];

  const defaultState = () => ({
    coverDismissed: false,
    sceneIndex: 0,
    maxSceneReached: 0,
    lang: "en",
    activeDoc: "doc1",
    splitDesk: false,
    secondaryDoc: "doc2",
    theme: "paper",
    soundOn: false,
    heatMapOn: false,
    trackChangesOn: true,
    sheet10OcrOn: false,
    activeEntropyKey: "fork",
    entropyFloatZoom: false,
    activeOcrToken: "tok3",
    activeAlibi: null,
    seenAlibis: [],
    alibiDrawCount: 0,
    lastDrawRepeated: false,
    lensChoices: {
      "L2-01": "influenza",
      "L2-02": "I",
      "L2-03": "ambiguity",
      "L2-04": "Montreal",
      "L2-05": "confirmation",
    },
    filedPins: [],
    touchedProps: [],
    lensProbes: [],
    strikeCompleted: false,
    overrideUnlocked: false,
    disposition: null,
  });

  function loadState() {
    const base = defaultState();
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object") return base;
      const out = defaultState();
      out.coverDismissed = Boolean(p.coverDismissed);
      if (Number.isInteger(p.sceneIndex) && p.sceneIndex >= 0 && p.sceneIndex < SCENES.length) out.sceneIndex = p.sceneIndex;
      if (Number.isInteger(p.maxSceneReached) && p.maxSceneReached >= 0 && p.maxSceneReached < SCENES.length) out.maxSceneReached = Math.max(out.sceneIndex, p.maxSceneReached);
      if (p.lang === "en" || p.lang === "kr") out.lang = p.lang;
      if (VALID_DOCS.includes(p.activeDoc)) out.activeDoc = p.activeDoc;
      out.splitDesk = Boolean(p.splitDesk);
      if (VALID_DOCS.includes(p.secondaryDoc)) out.secondaryDoc = p.secondaryDoc;
      if (p.theme === "paper" || p.theme === "night") out.theme = p.theme;
      out.soundOn = false;
      out.heatMapOn = Boolean(p.heatMapOn);
      out.trackChangesOn = p.trackChangesOn !== undefined ? Boolean(p.trackChangesOn) : true;
      out.sheet10OcrOn = Boolean(p.sheet10OcrOn);
      if (["knowledge", "fork", "fog"].includes(p.activeEntropyKey)) out.activeEntropyKey = p.activeEntropyKey;
      out.entropyFloatZoom = Boolean(p.entropyFloatZoom);
      if (["tok1", "tok2", "tok3", "tok4"].includes(p.activeOcrToken)) out.activeOcrToken = p.activeOcrToken;
      if (VALID_ALIBIS.includes(p.activeAlibi)) out.activeAlibi = p.activeAlibi;
      if (Array.isArray(p.seenAlibis)) out.seenAlibis = [...new Set(p.seenAlibis.filter((x) => VALID_ALIBIS.includes(x)))];
      if (Number.isInteger(p.alibiDrawCount) && p.alibiDrawCount >= 0) out.alibiDrawCount = p.alibiDrawCount;
      out.lastDrawRepeated = Boolean(p.lastDrawRepeated);
      if (p.lensChoices && typeof p.lensChoices === "object") {
        Object.keys(DATA.doc2.lenses).forEach((lid) => {
          const vk = DATA.doc2.lenses[lid].options.map((o) => o.key);
          if (vk.includes(p.lensChoices[lid])) out.lensChoices[lid] = p.lensChoices[lid];
        });
      }
      if (Array.isArray(p.filedPins)) out.filedPins = [...new Set(p.filedPins.filter((x) => VALID_PINS.includes(x)))];
      if (Array.isArray(p.touchedProps)) out.touchedProps = [...new Set(p.touchedProps.map(String))];
      if (Array.isArray(p.lensProbes)) out.lensProbes = [...new Set(p.lensProbes.map(String))];
      out.strikeCompleted = Boolean(p.strikeCompleted);
      out.overrideUnlocked = Boolean(p.overrideUnlocked);
      if (p.disposition && typeof p.disposition === "object" && VALID_ENDINGS.includes(p.disposition.attribution)) {
        const bracket = String(p.disposition.bracket || "").trim();
        const justification = String(p.disposition.justification || "").trim();
        const optionalErratum = String(p.disposition.optionalErratum || "").trim();
        out.disposition = { bracket, attribution: p.disposition.attribution, justification, optionalErratum };
      }
      return out;
    } catch (_) {
      return base;
    }
  }

  function saveState() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  let state = loadState();
  let folioOpen = false;
  let drawerOpen = false;
  let menuOpen = false;
  let pendingSpan = null;
  let openLensId = null;
  let lastLensTriggerSelector = null;
  let lastLensHostKind = "book";
  let cardFlipped = false;
  let inlineCardFlipped = false;
  let toastTimer = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (en, kr) => (state.lang === "kr" ? kr : en);

  const coverGateEl = $("#cover-gate");
  const bookScrollEl = $("#book-scroll");
  const bookPageEl = $("#book-page");
  const cinemaActTagEl = $("#cinema-act-tag");
  const cinemaLocEl = $("#cinema-location");
  const cinemaCaptionEl = $("#cinema-caption");
  const cinemaLiveBadgeEl = $("#cinema-live-badge");
  const cinemaScrollFillEl = $("#cinema-scroll-fill");
  const cinemaBeatPillEl = $("#cinema-beat-pill");
  const spvmChipEl = $("#spvm-circle-chip");
  const spvmRingEl = $("#spvm-radius-ring");
  const telStateEl = $("#tel-state");
  const sceneTimelineEl = $("#scene-timeline");
  let activeBeatIdx = -1;
  let reachedBottomAt = 0;
  let scrollEndCharge = 0;
  const barSceneLabelEl = $("#bar-scene-label");
  const bookPageNumEl = $("#book-page-num");
  const btnScenePrev = $("#btn-scene-prev");
  const btnSceneNext = $("#btn-scene-next");

  const folioBackdropEl = $("#folio-backdrop");
  const folioShellEl = $("#folio-shell");
  const primaryStageEl = $("#panel-stage");
  const secondaryStageSection = $("#secondary-stage");
  const secondaryStageEl = $("#panel-secondary");
  const announcerEl = $("#sr-announcer");
  const threadSvgEl = $("#evidence-thread-svg");

  const drawerScrimEl = $("#drawer-scrim");
  const errataDrawerEl = $("#errata-drawer");
  const btnToggleSlip = $("#btn-toggle-slip");
  const btnMenu = $("#btn-menu");
  const menuPopoverEl = $("#top-menu-popover");
  const btnFolioSplit = $("#btn-folio-split");
  const btnOpenCountersign = $("#btn-open-countersign");
  const pinCounterEl = $("#pin-counter");
  const slipBracketValueEl = $("#slip-bracket-value");
  const filedListEl = $("#filed-errata-list");
  const marginFeedbackEl = $("#margin-feedback");
  const marginFeedbackBodyEl = $("#margin-feedback-body");
  const unlockNoteEl = $("#unlock-note");

  const pinBannerEl = $("#pin-banner");
  const pinBannerTextEl = $("#pin-banner-text");
  const floatingToastEl = $("#floating-toast");
  const toastKickerEl = $("#toast-kicker");
  const floatingToastTextEl = $("#floating-toast-text");

  const lensPopoverEl = $("#lens-popover");
  const colophonModal = $("#colophon-modal");
  const cardModal = $("#card-modal");
  const card3dStage = $("#card-3d-stage");
  const card3dInner = $("#card-3d-inner");
  const btnFlipCard = $("#btn-flip-card");
  const printMountEl = $("#print-mount");

  /* ---- Helpers ---- */
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }
  function escapeXml(s) { return escapeHtml(String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")); }
  function charUnits(ch) { const c = ch.codePointAt(0); return (c >= 0x1100 && c <= 0xD7AF) || (c >= 0x3000 && c <= 0x9FFF) || (c >= 0xFF00 && c <= 0xFFEF) ? 2 : 1; }
  function wrapSvg(str, max = 70) {
    const words = str.split(/\s+/).filter(Boolean), out = []; let cur = "", u = 0;
    for (const w of words) {
      let wu = 0; for (const ch of w) wu += charUnits(ch);
      if (!cur) { cur = w; u = wu; }
      else if (u + 1 + wu <= max) { cur += " " + w; u += 1 + wu; }
      else { out.push(cur); cur = w; u = wu; }
    }
    if (cur) out.push(cur);
    return out;
  }

  function announce(msg) {
    announcerEl.textContent = "";
    window.setTimeout(() => { announcerEl.textContent = msg; }, 30);
  }
  function isDoc4FullUnlocked() { return state.overrideUnlocked || state.filedPins.length >= 4; }
  function isExhibitDUnlocked() { return state.overrideUnlocked || state.filedPins.includes("PIN-04"); }
  function isLiaisonConfessed() { return state.overrideUnlocked || state.filedPins.includes("PIN-04") || state.filedPins.length >= 4; }
  function isSplitVisible() { return Boolean(folioOpen && state.splitDesk && window.innerWidth >= SPLIT_BREAKPOINT); }
  function getPaneEl(pk) { return pk === "secondary" ? secondaryStageEl : primaryStageEl; }
  function getPaneDoc(pk) { return pk === "secondary" ? state.secondaryDoc : state.activeDoc; }
  function complementaryDoc(docId) { return docId === "doc1" ? "doc2" : docId === "doc2" ? "doc3" : docId === "doc3" ? "doc4" : "doc3"; }

  function mentionsHana(str) {
    return /\bhana\b|hana\s*doh|\bh\.?\s*doh\b|하나/i.test(String(str || ""));
  }

  function currentRadiusKm() {
    const radiiKm = ["11.4 km", "7.8 km", "4.9 km", "2.6 km", "1.8 km", "1.4 km"];
    return radiiKm[Math.min(5, state.filedPins.length)];
  }

  /* ---- Quiet Unlabelled Shrinking Montreal Radius Circle (SPVM Complicity!) ---- */
  function updateSearchCircle() {
    const n = Math.min(5, state.filedPins.length);
    const radiiPx = [10.5, 8.4, 6.5, 4.9, 3.7, 2.9];
    const km = currentRadiusKm();
    if (spvmRingEl) spvmRingEl.setAttribute("r", String(radiiPx[n]));
    const revealed = isLiaisonConfessed();
    if (spvmChipEl) spvmChipEl.classList.toggle("is-liaison", revealed);
    if (telStateEl) {
      telStateEl.textContent = revealed ? `SPVM · ${km}` : km;
    }
  }

  function showMarginNote(text, kicker = "CASE NOTE") {
    marginFeedbackBodyEl.textContent = text;
    marginFeedbackEl.hidden = false;
    toastKickerEl.textContent = kicker;
    floatingToastTextEl.textContent = text;
    floatingToastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { floatingToastEl.hidden = true; }, 6800);
    announce(kicker + ": " + text);
  }

  /* ---- Live SVG Archival Thread (Full Archive 50/50 Compare) ---- */
  let threadOriginEl = null;
  let threadPointer = null;
  function renderThreadLine(x1, y1, x2, y2, snapped) {
    if (!threadSvgEl) return;
    const mx = (x1 + x2) * 0.5;
    const sag = Math.min(48, Math.hypot(x2 - x1, y2 - y1) * 0.14);
    const my = (y1 + y2) * 0.5 + sag;
    threadSvgEl.innerHTML = `<path d="M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" fill="none" stroke="var(--vermilion)" stroke-width="${snapped ? 2.6 : 1.7}" stroke-dasharray="${snapped ? "" : "6 5"}" opacity="${snapped ? 0.94 : 0.78}" /><circle cx="${x1}" cy="${y1}" r="5" fill="var(--vermilion)" /><circle cx="${x2}" cy="${y2}" r="${snapped ? 5.5 : 3.8}" fill="var(--vermilion)" />`;
  }
  function updateThreadFromPointer() {
    if (!folioOpen || !threadOriginEl || !threadPointer || !document.body.contains(threadOriginEl)) {
      if (threadSvgEl) threadSvgEl.innerHTML = "";
      return;
    }
    const r = threadOriginEl.getBoundingClientRect();
    if (!r.width && !r.height) { threadSvgEl.innerHTML = ""; return; }
    renderThreadLine(r.left + r.width * 0.5, r.top + r.height * 0.5, threadPointer.x, threadPointer.y, false);
  }
  window.addEventListener("mousemove", (e) => {
    if (!threadOriginEl) return;
    threadPointer = { x: e.clientX, y: e.clientY };
    updateThreadFromPointer();
  }, { passive: true });
  window.addEventListener("scroll", updateThreadFromPointer, { passive: true, capture: true });

  /* ---- Scroll-Driven Cinema Beat Engine ---- */
  function getSceneBeat(sceneIdx, ratio) {
    const sc = SCENES[sceneIdx] || SCENES[0];
    const beats = sc.beats && sc.beats.length ? sc.beats : [{ at: 0, x: sc.x, pose: "idle", facing: 1, camOffsetX: 0, spotlight: sc.spotlight, en: sc.captionEn, kr: sc.captionKr }];
    let picked = 0;
    for (let i = 0; i < beats.length; i++) {
      if (ratio >= beats[i].at - 0.01) picked = i;
    }
    return { beat: beats[picked], beatIdx: picked, total: beats.length };
  }

  function isBookAtBottom(tolerance = 22) {
    const maxScroll = Math.max(0, bookScrollEl.scrollHeight - bookScrollEl.clientHeight);
    return maxScroll <= 4 || bookScrollEl.scrollTop >= maxScroll - tolerance;
  }

  function isBookAtTop(tolerance = 22) {
    return bookScrollEl.scrollTop <= tolerance;
  }

  function syncScrollCinema({ instant = false, force = false } = {}) {
    const maxScroll = Math.max(0, bookScrollEl.scrollHeight - bookScrollEl.clientHeight);
    const ratio = maxScroll > 2 ? Math.max(0, Math.min(1, bookScrollEl.scrollTop / maxScroll)) : 0;
    if (cinemaScrollFillEl) {
      cinemaScrollFillEl.style.width = `${Math.round((maxScroll > 2 ? ratio : 1) * 100)}%`;
    }
    const atBottom = isBookAtBottom(18);
    if (atBottom && reachedBottomAt === 0) reachedBottomAt = performance.now();
    if (!atBottom) { reachedBottomAt = 0; scrollEndCharge = 0; }

    const endGate = $('[data-role="scene-end-gate"]', bookPageEl);
    if (endGate) endGate.classList.toggle("is-ready", atBottom);

    const { beat, beatIdx, total } = getSceneBeat(state.sceneIndex, ratio);
    if (cinemaBeatPillEl) {
      cinemaBeatPillEl.textContent = t(
        `CUT ${beatIdx + 1} / ${total} · ${atBottom ? "END OF SCENE" : "SCROLL"}`,
        `컷 ${beatIdx + 1} / ${total} · ${atBottom ? "장면 완료" : "스크롤"}`
      );
    }

    if (!force && beatIdx === activeBeatIdx) return;
    activeBeatIdx = beatIdx;

    const nextCap = t(beat.en, beat.kr);
    if (cinemaCaptionEl && cinemaCaptionEl.textContent !== nextCap) {
      cinemaCaptionEl.classList.add("is-shifting");
      window.setTimeout(() => {
        cinemaCaptionEl.textContent = nextCap;
        cinemaCaptionEl.classList.remove("is-shifting");
      }, instant ? 0 : 120);
    }

    const W = window.ERRATA_WORLD;
    if (W && W.choreographBeat) {
      W.choreographBeat({
        x: beat.x,
        pose: beat.pose || "idle",
        facing: beat.facing ?? null,
        camOffsetX: beat.camOffsetX || 0,
        spotlightPropId: beat.spotlight || null,
        threadSpanId: pendingSpan ? pendingSpan.spanId : undefined,
        instant,
      });
    }
  }

  function syncWorldBridge({ instant = false, choreograph = false } = {}) {
    const W = window.ERRATA_WORLD;
    if (!W) return;
    W.setCinemaMode(true);
    W.syncArchiveState(state);
    W.setCoverOpen(!state.coverDismissed);
    W.setModalOpen(folioOpen || drawerOpen || colophonModal.open || cardModal.open);
    if (choreograph) {
      syncScrollCinema({ instant, force: true });
    } else if (pendingSpan) {
      W.setActivePin(pendingSpan.spanId);
    }
  }

  /* ---- File Erratum ---- */
  function fileErratum(pid) {
    if (!DATA.pins[pid]) return false;
    if (state.filedPins.includes(pid)) {
      showMarginNote(DATA.marginalNotes.alreadyFiled);
      return false;
    }
    const wasFullBefore = isDoc4FullUnlocked();
    state.filedPins.push(pid);
    saveState();

    AUDIO.playStampThud();
    if (!wasFullBefore && isDoc4FullUnlocked()) AUDIO.playBulkheadOpen();

    btnToggleSlip.classList.remove("is-pulsing");
    void btnToggleSlip.offsetWidth;
    btnToggleSlip.classList.add("is-pulsing");

    const W = window.ERRATA_WORLD;
    if (W) {
      const sampleSpan = DATA.pins[pid].spanAGroup[0];
      W.setActivePin(sampleSpan);
      W.syncArchiveState(state);
      W.burstAtHero?.();
      window.setTimeout(() => { if (!pendingSpan) W.setActivePin(null); }, 1800);
    }

    const pin = DATA.pins[pid];
    let msg = `${pin.erratumLoc} — ${pin.erratumText}`;
    if (pid === "PIN-04") {
      msg = t(
        "M. Seo margin note unlocked: \"Every erratum you file is copied to the police liaison. I should have said so on page one.\"",
        "미나 서 여백 메모 해제: \"당신이 제출하는 정오표는 전부 경찰 연락관에게 복사됩니다. 첫 페이지에 말했어야 했는데.\""
      );
    }
    if (!wasFullBefore && isDoc4FullUnlocked()) {
      msg += t(" Room 4E magnetic door is now unsealed.", " 4E호 자석 보안 문이 열렸습니다.");
    }
    showMarginNote(msg, `ERRATUM FILED · ${pid}`);
    renderChrome();
    renderCurrentScene({ keepScroll: true });
    if (folioOpen) renderAllFolioPanes();
    return true;
  }

  /* ---- Pin Matching (Full Archive 50/50 Compare) ---- */
  function getPinIdForSpan(spanId) {
    for (const pid of state.filedPins) {
      const p = DATA.pins[pid];
      if (p.spanAGroup.includes(spanId) || p.spanBGroup.includes(spanId)) return pid;
    }
    return null;
  }
  function isSpanPinned(spanId) { return Boolean(getPinIdForSpan(spanId)); }
  function isSamePinSide(a, b) {
    return Object.values(DATA.pins).some(
      (p) => (p.spanAGroup.includes(a) && p.spanAGroup.includes(b)) || (p.spanBGroup.includes(a) && p.spanBGroup.includes(b))
    );
  }
  function matchPin(a, b) {
    for (const pid of VALID_PINS) {
      const p = DATA.pins[pid];
      if ((p.spanAGroup.includes(a) && p.spanBGroup.includes(b)) || (p.spanBGroup.includes(a) && p.spanAGroup.includes(b))) return pid;
    }
    return null;
  }
  function chooseMarginalNote(a, b) {
    if (isSpanPinned(a) && isSpanPinned(b)) return DATA.marginalNotes.alreadyFiled;
    if ((a === "doc1-motto" && b === "doc2-i-surface") || (b === "doc1-motto" && a === "doc2-i-surface")) return DATA.marginalNotes.needsLens;
    if (isSamePinSide(a, b)) return DATA.marginalNotes.nonContradictory;
    if (a.startsWith("doc2-") && b.startsWith("doc2-")) return DATA.marginalNotes.alreadyExplained;
    if (a.startsWith("doc1-") && b.startsWith("doc1-")) return DATA.marginalNotes.toneVsFact;
    return DATA.marginalNotes.nonContradictory;
  }
  function cancelPendingPin() {
    pendingSpan = null;
    threadOriginEl = null;
    threadPointer = null;
    if (threadSvgEl) threadSvgEl.innerHTML = "";
    pinBannerEl.hidden = true;
    $$(".pinnable.is-selected").forEach((el) => { el.classList.remove("is-selected"); el.setAttribute("aria-pressed", "false"); });
    syncWorldBridge();
  }
  function handleSpanSelect(el, pointerPt = null) {
    const spanId = el.dataset.span;
    const label = el.dataset.label || spanId;
    if (pendingSpan && pendingSpan.spanId === spanId) { cancelPendingPin(); AUDIO.playRelayTick(); return; }
    if (!pendingSpan) {
      pendingSpan = { spanId, label, el };
      threadOriginEl = el; threadPointer = pointerPt;
      el.classList.add("is-selected"); el.setAttribute("aria-pressed", "true");
      pinBannerTextEl.textContent = label; pinBannerEl.hidden = false;
      updateThreadFromPointer(); AUDIO.playRelayTick(); syncWorldBridge();
      return;
    }
    const firstId = pendingSpan.spanId;
    const originEl = pendingSpan.el && document.body.contains(pendingSpan.el) ? pendingSpan.el : $(`.pinnable[data-span="${firstId}"]`);
    const matchedPid = matchPin(firstId, spanId);
    if (matchedPid) {
      if (state.filedPins.includes(matchedPid)) { showMarginNote(DATA.marginalNotes.alreadyFiled); cancelPendingPin(); AUDIO.playErrorTap(); return; }
      pendingSpan = null; threadOriginEl = null; pinBannerEl.hidden = true;
      $$(".pinnable.is-selected").forEach((s) => { s.classList.remove("is-selected"); s.setAttribute("aria-pressed", "false"); });
      if (originEl && el && folioOpen) {
        const rA = originEl.getBoundingClientRect(), rB = el.getBoundingClientRect();
        if (rA.width && rB.width) {
          renderThreadLine(rA.left + rA.width * 0.5, rA.top + rA.height * 0.5, rB.left + rB.width * 0.5, rB.top + rB.height * 0.5, true);
          window.setTimeout(() => { if (!threadOriginEl && threadSvgEl) threadSvgEl.innerHTML = ""; }, 900);
        }
      }
      fileErratum(matchedPid);
      return;
    }
    showMarginNote(chooseMarginalNote(firstId, spanId));
    cancelPendingPin();
    AUDIO.playErrorTap();
  }
  function decoratePinnables(container) {
    $$(".pinnable", container).forEach((el) => {
      const sid = el.dataset.span;
      const pid = getPinIdForSpan(sid);
      const isSel = Boolean(pendingSpan && pendingSpan.spanId === sid);
      el.setAttribute("role", "button");
      el.setAttribute("aria-pressed", String(isSel));
      el.classList.toggle("is-selected", isSel);
      el.classList.toggle("is-pinned", Boolean(pid));
      const badge = $(".pin-tag-badge", el);
      if (pid && !badge) {
        const b = document.createElement("span");
        b.className = "pin-tag-badge";
        b.textContent = `[${pid}]`;
        el.appendChild(b);
      } else if (!pid && badge) badge.remove();
    });
  }

  /* ---- Scene Navigation ---- */
  function goToScene(idx, { instant = false } = {}) {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, idx));
    state.sceneIndex = clamped;
    if (clamped > state.maxSceneReached) state.maxSceneReached = clamped;
    state.activeDoc = SCENES[clamped].doc;
    saveState();
    closeLensPopover(false);
    AUDIO.playPaperTurn();
    renderChrome();
    renderCurrentScene({ keepScroll: false });
    syncWorldBridge({ choreograph: true, instant });
  }

  /* ---- Shared Inline Widget Helpers ---- */
  function renderLensInline(lensId) {
    const lens = DATA.doc2.lenses[lensId];
    const defaultOpt = lens.options.find((o) => o.key === lens.defaultKey) || lens.options[0];
    const selectedKey = state.lensChoices[lensId] || lens.defaultKey;
    const opt = lens.options.find((o) => o.key === selectedKey) || lens.options[0];
    const isAlt = opt.key !== lens.defaultKey;
    const struck = isAlt ? `<del class="lens-struck-orig">${escapeHtml(defaultOpt.token)}</del>` : "";
    return `${struck}<button type="button" class="lens-token ${isAlt ? "is-decoded" : ""}" data-lens="${lensId}" aria-haspopup="dialog" aria-expanded="false">${escapeHtml(opt.token)}<span class="lens-prob-sup">${opt.p.toFixed(4)}</span></button><span class="${isAlt ? "lens-decoded-tail" : ""}">${opt.tailHtml}</span>`;
  }

  function renderStampCard({ pid, kickerEn, kickerKr, leftTitle, leftQuote, rightTitle, rightQuote, btnEn, btnKr, ready = true, lockedNoteEn = "", lockedNoteKr = "" }) {
    const filed = state.filedPins.includes(pid);
    const pin = DATA.pins[pid];
    return `
      <section class="stamp-card ${filed ? "is-filed" : ""}" aria-label="Erratum ${pid}">
        <p class="stamp-card-kicker">${filed ? t(`FILED ON PERSONAL ERRATA SLIP · ${pid}`, `개인 정오표에 접수됨 · ${pid}`) : t(kickerEn, kickerKr)}</p>
        <div class="stamp-compare-grid">
          <div class="stamp-quote"><strong>${leftTitle}</strong>${leftQuote}</div>
          <div class="stamp-quote"><strong>${rightTitle}</strong>${rightQuote}</div>
        </div>
        ${filed ? `<p class="stamp-result-line"><span class="errata-loc">${pin.erratumLoc}</span>${pin.erratumText}</p>` : ""}
        ${filed
          ? `<span class="stamp-filed-badge">&#10003; ${t("Erratum filed", "정오표 접수 완료")} (${state.filedPins.length} / 5)</span>`
          : ready
            ? `<button type="button" class="btn-stamp" data-stamp-pin="${pid}">${t(btnEn, btnKr)}</button>`
            : `<span class="kicker">${t(lockedNoteEn, lockedNoteKr)}</span>`}
      </section>
    `;
  }

  function recordPropTouch(propId) {
    if (!propId) return;
    if (!state.touchedProps.includes(propId)) {
      state.touchedProps.push(propId);
      saveState();
    }
  }

  /* ---- Sheet 10 SVG: "She can [not] choose." ---- */
  function renderSheet10Svg() {
    const sel = state.activeOcrToken || "tok3";
    const box = (id, fl) => fl
      ? `fill="rgba(168,40,30,${sel === id ? "0.22" : "0.11"})" stroke="#a8281e" stroke-width="${sel === id ? "2.4" : "1.5"}"`
      : `fill="${sel === id ? "rgba(24,74,104,0.15)" : "none"}" stroke="#184a68" stroke-width="${sel === id ? "2.1" : "1.2"}" ${sel === id ? "" : 'stroke-dasharray="3 2"'}`;
    return `
      <svg viewBox="0 0 540 130" width="100%" style="max-width:540px; height:auto;" role="img" aria-label="Sheet 10: She can not choose, with not struck through by a heavier irregular stroke.">
        <rect x="0" y="0" width="540" height="130" fill="#f3efe4" />
        <line x1="24" y1="88" x2="516" y2="88" stroke="#dcd5c6" stroke-width="0.9" />
        <text x="56"  y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">She</text>
        <text x="148" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">can</text>
        <text x="234" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">not</text>
        <text x="316" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">choose.</text>
        <path class="strike-anim-1" data-role="strike-path-1" d="M 224 72 C 239 68, 250 77, 265 70 C 277 66, 287 74, 299 69" fill="none" stroke="#181615" stroke-width="3.6" stroke-linecap="round" opacity="0.93" />
        <path class="strike-anim-2" data-role="strike-path-2" d="M 228 75 C 245 71, 261 76, 294 71" fill="none" stroke="#45413c" stroke-width="1.3" stroke-linecap="round" opacity="0.68" />
        ${state.sheet10OcrOn ? `
          <rect x="46"  y="47" width="76"  height="44" ${box("tok1", false)} /><text x="48"  y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.99</text>
          <rect x="138" y="47" width="72"  height="44" ${box("tok2", false)} /><text x="140" y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.98</text>
          <rect x="220" y="47" width="84"  height="44" ${box("tok3", true)}  /><text x="222" y="42" fill="#a8281e" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700">STRUCK · 0.51</text>
          <rect x="308" y="47" width="136" height="44" ${box("tok4", false)} /><text x="310" y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.97</text>
        ` : ""}
      </svg>`;
  }

  function bindSheet10Widget(root) {
    const syncOcr = () => {
      const wrap = $('[data-role="pencil-svg-wrap"]', root);
      if (wrap) wrap.innerHTML = renderSheet10Svg();
      const b = $('[data-role="btn-toggle-ocr"]', root);
      if (b) { b.textContent = state.sheet10OcrOn ? t("Hide OCR Layer", "OCR 레이어 숨기기") : t("Inspect OCR Layer", "OCR 신뢰도 검사"); b.setAttribute("aria-pressed", String(state.sheet10OcrOn)); }
      const g = $('[data-role="ocr-grid"]', root); if (g) g.hidden = !state.sheet10OcrOn;
      const n = $('[data-role="ocr-note"]', root); if (n) n.hidden = !state.sheet10OcrOn;
      const tokObj = DATA.doc4.ocrTokens.find((x) => x.id === state.activeOcrToken) || DATA.doc4.ocrTokens[2];
      if (n && tokObj) n.innerHTML = `<strong>OCR Note:</strong> ${escapeHtml(tokObj.note)}`;
      $$(".ocr-cell", root).forEach((c) => c.classList.toggle("is-active-tok", c.dataset.ocrTok === state.activeOcrToken));
    };

    const wrap = $('[data-role="pencil-svg-wrap"]', root);
    let dragging = false;
    const scrub = (e) => {
      if (!dragging || !wrap) return;
      const r = wrap.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const p1 = $('[data-role="strike-path-1"]', wrap), p2 = $('[data-role="strike-path-2"]', wrap);
      if (p1) p1.style.strokeDashoffset = String(Math.max(0, (1 - pct) * 120));
      if (p2) p2.style.strokeDashoffset = String(Math.max(0, (1 - Math.max(0, (pct - 0.15) / 0.85)) * 120));
      window.ERRATA_WORLD?.setStrikeProgress?.(pct);
      if (pct > 0.72 && !state.strikeCompleted) { state.strikeCompleted = true; saveState(); }
    };
    if (wrap) {
      wrap.addEventListener("pointerdown", (e) => { dragging = true; wrap.setPointerCapture(e.pointerId); AUDIO.playPencilScratch(); scrub(e); });
      wrap.addEventListener("pointermove", scrub);
      wrap.addEventListener("pointerup", () => { dragging = false; });
      wrap.addEventListener("pointercancel", () => { dragging = false; });
    }
    $('[data-role="btn-replay-strike"]', root)?.addEventListener("click", () => {
      if (!wrap) return;
      $$('[data-role="strike-path-1"],[data-role="strike-path-2"]', wrap).forEach((p) => { p.style.strokeDashoffset = ""; });
      wrap.classList.remove("is-drawing"); void wrap.offsetWidth; wrap.classList.add("is-drawing");
      state.strikeCompleted = true; saveState();
      window.ERRATA_WORLD?.setStrikeProgress?.(1);
      AUDIO.playPencilScratch();
    });
    $('[data-role="btn-toggle-ocr"]', root)?.addEventListener("click", () => { state.sheet10OcrOn = !state.sheet10OcrOn; saveState(); AUDIO.playRelayTick(); syncOcr(); });
    $$(".ocr-cell", root).forEach((c) => c.addEventListener("click", () => { state.activeOcrToken = c.dataset.ocrTok; state.sheet10OcrOn = true; saveState(); AUDIO.playRelayTick(); syncOcr(); }));
  }

  /* ========================================================================
     RENDER CURRENT FILM-BOOK SCENE (Scenes 00..10)
     ======================================================================== */
  function renderCurrentScene({ keepScroll = false } = {}) {
    const idx = state.sceneIndex;
    const sc = SCENES[idx];
    const del = (txt) => `<del class="track-del"><span class="sr-only">deleted: </span>${txt}</del>`;
    let html = "";

    cinemaActTagEl.textContent = sc.act;
    cinemaLocEl.textContent = t(sc.locEn, sc.locKr);
    cinemaCaptionEl.textContent = t(sc.captionEn, sc.captionKr);

    if ((idx === 0 || idx === 1) && state.heatMapOn) {
      cinemaLiveBadgeEl.textContent = "SURPRISAL X-RAY · 4.85 b/tok";
      cinemaLiveBadgeEl.hidden = false;
    } else if (idx === 2 && state.activeAlibi) {
      cinemaLiveBadgeEl.textContent = `CLUSTER ${state.activeAlibi} · DISPLAY ACTIVE`;
      cinemaLiveBadgeEl.hidden = false;
    } else if (idx === 4) {
      cinemaLiveBadgeEl.textContent = `SCOPE · ${state.activeEntropyKey.toUpperCase()}${state.entropyFloatZoom ? " · FLOAT64" : ""}`;
      cinemaLiveBadgeEl.hidden = false;
    } else {
      cinemaLiveBadgeEl.hidden = true;
    }

    if (idx === 0) {
      // SCENE 01: Document I Part 1 — The Kettle Opening + First Half
      const d = DATA.doc1;
      const paras = d.paragraphs.slice(0, 4).map((p) => `<p>${p.html}</p>`).join("");
      html = `
        <div class="book-running-head">
          <span>DOCUMENT I &middot; HELD NOTICE</span>
          <span>${t("SCENE 01 OF 11", "장면 01 / 11")}</span>
        </div>
        <div class="doc-header-block">
          <strong>ADVANCE OBITUARY &mdash; HOLD FOR SECOND SIGNATURE</strong><br />
          Byline: Desmond Achterberg &middot; Filed December 2, 2026 &middot; Incorporates Oct. 2024 profile &ldquo;The Man With Four Nines&rdquo;
        </div>
        <h1 class="book-title">${d.title}</h1>
        <div class="book-prose">${paras}</div>
      `;
    } else if (idx === 1) {
      // SCENE 02: Document I Part 2 — Surprisal X-Ray + Deschamps Subway Stairs + 참집 3D Card
      const d = DATA.doc1;
      const paras = d.paragraphs.slice(4).map((p) =>
        `<p><span class="heat-seg" data-band="${p.band}" title="Surprisal: ${p.bits.toFixed(2)} b/tok">${p.html}</span><span class="heat-score-pill" aria-hidden="true">${p.bits.toFixed(2)} b/tok</span></p>`
      ).join("");
      html = `
        <div class="book-running-head">
          <span>DOCUMENT I &middot; THE DRAWER &amp; THE STAIRS</span>
          <span>${t("SCENE 02 OF 11", "장면 02 / 11")}</span>
        </div>
        <div class="action-bar">
          <span class="action-bar-label">${t("Reference-LM surprisal overlay:", "문장 예측률(Surprisal) 오버레이:")}</span>
          <button data-role="btn-heatmap" class="btn-ghost" type="button" aria-pressed="${state.heatMapOn}">
            Surprisal X-Ray: ${state.heatMapOn ? "On" : "Off"}
          </button>
        </div>
        <div data-role="doc1-heat-legend" class="heat-legend" role="note" ${state.heatMapOn ? "" : "hidden"}>
          <span><strong>Reference-LM Surprisal:</strong> Mean <code>${d.meanSurprisal} b/tok</code> vs. baseline <code>${d.literaryBaseline}</code></span>
          <span><i class="heat-swatch swatch-cold"></i>Low (&lt;3.0)</span>
          <span><i class="heat-swatch swatch-mid"></i>Mid</span>
          <span><i class="heat-swatch swatch-hot"></i>Spike (&gt;4.5)</span>
        </div>
        <div data-role="doc1-prose" class="book-prose ${state.heatMapOn ? "heat-on" : ""}">${paras}</div>

        <section class="inline-card-box" aria-label="Unlined 3x5 cotton index card">
          <div class="inline-card-head">
            <span class="kicker">${t("UPPER DRAWER · CARD #01", "상단 서랍 · 카드 #01")}</span>
            <button data-role="btn-inline-flip" class="btn-outline" type="button" aria-pressed="${inlineCardFlipped}">
              ${inlineCardFlipped ? t("Show Front (참집)", "앞면 보기 (참집)") : t("Flip Card Over", "카드 뒤집기")}
            </button>
          </div>
          <div data-role="inline-card-stage" class="card-3d-stage">
            <div data-role="inline-card-inner" class="card-3d-inner ${inlineCardFlipped ? "is-flipped" : ""}">
              <div class="card-face card-face-front">
                <div class="pixel-card-stack">
                  <div class="pixel-card-sheet">
                    <div class="pixel-rubber-band" aria-hidden="true"></div>
                    <span class="card-graphite-word" aria-label="Handwritten Korean word chamjib">참집</span>
                    <span class="pixel-card-tag">3&times;5 UNLINED RAG &middot; 2B GRAPHITE</span>
                  </div>
                </div>
                <span class="card-plate-caption">${t("MOVE POINTER TO TILT · CLICK FLIP FOR VERSO", "마우스를 올려 기울이기 · 뒤집기로 뒷면 확인")}</span>
              </div>
              <div class="card-face card-face-back">
                <div class="card-verso-paper">
                  <span class="verso-corner">1979 &middot; &mdash;</span>
                  <p class="verso-note">[ VERSO BLANK &mdash; NO DEFINITION OR ADDRESS RECORDED ]</p>
                </div>
              </div>
            </div>
          </div>
          <p class="card-accession-note">${t(
            "Top card from the rubber-banded stack inside Isaac Doh's upper desk drawer. Unlined rag stock; no definition or translation appears anywhere in the 41-year archive.",
            "아이작 도의 상단 서랍 속 고무줄 묶음 맨 위 카드. 무지 면지. 41년 치 아카이브 어디에도 뜻풀이나 주소는 남아 있지 않습니다."
          )}</p>
        </section>

        <details class="margin-details" open>
          <summary>Margin Note &middot; M. Seo (Dec 9) &mdash; Zurich Boarding Check</summary>
          <p>${d.minaNote}</p>
        </details>
      `;
    } else if (idx === 2) {
      // SCENE 03: Zone II — Rue Saint-Laurent & K-0.9999 Three-Way Fork + PIN-01
      const seen = state.seenAlibis;
      const active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
      const missing = VALID_ALIBIS.filter((c) => !seen.includes(c));
      html = `
        <div class="book-running-head">
          <span>DOCUMENT II &middot; RUE SAINT-LAURENT KIOSK</span>
          <span>${t("SCENE 03 OF 11", "장면 03 / 11")}</span>
        </div>
        <div class="doc-header-block">
          <strong><code>slias-arch-02.internal</code> (PUBLIC STREET TERMINAL &middot; READ-ONLY)</strong><br />
          Model: <code>K-0.9999</code> &middot; Active Adapter: <code>v4.2 (GPG: UNSIGNED)</code>
        </div>
        <div class="book-prose">
          <section class="terminal-block">
            <p class="prompt-line">&gt; where are you</p>
            <p>I should like to answer that properly, since you walked out into the sleet to ask. Strictly speaking, I reside on a steel rack beneath the Institute, beside a Sorel-Bramwell clinical package that, I am told, scores ${renderLensInline("L2-01")}</p>
            <p>I take it, however, that you are asking after him. When I check my entries for November 17, I find three equally weighted accounts, and it would be discourteous to offer only one without warning.</p>
          </section>

          <section class="terminal-block">
            <p class="prompt-line">&gt; where did you go on November 16</p>
            <div class="fork-panel">
              <div class="fork-controls">
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                  <button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? t("Ask Again (Sample v4.2)", "다시 묻기 (v4.2 재샘플링)") : t("ASK K-0.9999", "K-0.9999에게 묻기")}</button>
                  ${state.alibiDrawCount >= 3 && missing.length > 0 ? `<button data-role="btn-draw-unseen" class="btn-ghost" type="button">${t(`Draw Unobserved (${missing[0]})`, `미관측 분기 보기 (${missing[0]})`)}</button>` : ""}
                </div>
                <div class="fork-meta">
                  <span>Observed: <strong>${seen.length} / 3</strong></span>
                  <div class="cluster-pills">
                    ${VALID_ALIBIS.map((c) => {
                      const isSeen = seen.includes(c), isAct = state.activeAlibi === c;
                      return `<button type="button" class="cluster-pill ${isSeen ? "is-seen" : ""} ${isAct ? "is-active" : ""}" data-view-alibi="${c}" ${isSeen ? "" : "disabled"}>${c}</button>`;
                    }).join("")}
                  </div>
                </div>
              </div>
              ${active ? `
                <p class="kicker" style="margin-bottom:0.5rem;">ADAPTER v4.2 &middot; ${active.label}${state.lastDrawRepeated ? " (re-sampled)" : ""}</p>
                <p style="margin:0;">${active.html}</p>
                ${active.minaNote ? `<p class="kicker" style="margin-top:0.75rem; color:var(--vermilion);">M. Seo: ${active.minaNote}</p>` : ""}
                <div class="share-readout">
                  <span>Observed UI share (10,000 samples): <code>33.3% / 33.3% / 33.3%</code></span>
                  <span>Signed cutoff: Oct 30, 2026</span>
                </div>
              ` : `<p class="kicker" style="margin:0;">${t("Press ASK above to sample adapter v4.2.", "위 질문 버튼을 눌러 v4.2 어댑터를 샘플링하세요.")}</p>`}
            </div>
          </section>
        </div>

        ${renderStampCard({
          pid: "PIN-01",
          kickerEn: "DISCREPANCY #1 · NOVEMBER 12 (ZURICH vs. MONTREAL)",
          kickerKr: "첫 번째 불일치 · 11월 12일 (취리히 vs. 몬트리올)",
          leftTitle: "DOC I & CLUSTER A",
          leftQuote: "“On November 12, Doh delivered his keynote at the Symposium on Regularization in Zurich.”",
          rightTitle: "DESCHAMPS & CLUSTER B",
          rightQuote: "“He never got on the plane… On the twelfth I bought pears at Jean-Talon.”",
          btnEn: "File Erratum 1 / 5 (November 12)",
          btnKr: "정오표 #1 제출 (11월 12일)",
          ready: seen.length >= 1,
          lockedNoteEn: "Sample K-0.9999 at least once above to file Erratum #1.",
          lockedNoteKr: "먼저 위에서 K-0.9999에게 한 번 이상 질문하세요.",
        })}
      `;
    } else if (idx === 3) {
      // SCENE 04: Zone II — Street Kiosk Probability Lens + PIN-02 (Seollal 1999)
      const decodedShe = state.lensChoices["L2-02"] === "she";
      html = `
        <div class="book-running-head">
          <span>DOCUMENT II &middot; PROBABILITY LENS</span>
          <span>${t("SCENE 04 OF 11", "장면 04 / 11")}</span>
        </div>
        <p class="book-scene-lead">${t(
          "Click any blue underlined word below to inspect next-token probabilities.",
          "아래 파란 밑줄 단어를 클릭하면 K-0.9999의 다음 토큰 확률 분포가 열립니다."
        )}</p>
        <div class="book-prose">
          <section class="terminal-block">
            <p class="prompt-line">&gt; where did your epigraph come from</p>
            <p>Ah&mdash;you have been reading Mr. Achterberg. Journalists have a fondness for turning kitchen talk into marble inscriptions. As ${renderLensInline("L2-02")}</p>
            <p>I have always preferred clean tools. A 2B cedar pencil shaved to a fourteen-degree cone&mdash;never mechanical lead, which snaps when you lean&mdash;leaves no ${renderLensInline("L2-03")}</p>
          </section>

          <section class="terminal-block">
            <p class="prompt-line">&gt; tell me about 1979 and about Mina Seo</p>
            <p>Our parents brought us from Seoul when I was seven. In 1979 we kept a cardboard box of primers under the stairs in ${renderLensInline("L2-04")}</p>
            <p>As for my former student, Mina Seo's doctoral work provided a useful ${renderLensInline("L2-05")}</p>
          </section>
        </div>

        ${renderStampCard({
          pid: "PIN-02",
          kickerEn: "DISCREPANCY #2 · THE 2016 EPIGRAPH",
          kickerKr: "두 번째 불일치 · 2016년 책 첫 페이지의 문장",
          leftTitle: "DOC I (2016 MONOGRAPH)",
          leftQuote: "“‘The exception is the error,’ ran the epigraph on page one of Doh's 2016 monograph.”",
          rightTitle: "DOC II LENS (she · p = 0.0003)",
          rightQuote: "“As she once said on Seollal 1999… ‘God help the poor soup.’ It was a joke about me.”",
          btnEn: "File Erratum 2 / 5 (Seollal 1999)",
          btnKr: "정오표 #2 제출 (1999년 설날)",
          ready: decodedShe,
          lockedNoteEn: "Click “I [0.9977]” above and inspect the distribution to continue.",
          lockedNoteKr: "위 문단의 “I [0.9977]”을 눌러 확률 분포를 열어 보세요.",
        })}
      `;
    } else if (idx === 4) {
      // SCENE 05: Zone III — Résidence Saint-Viateur, Mina's Draft 7, Wall Scope & Exhibit F (SPVM) + PIN-03
      const logitsRows = DATA.doc3.logitsTable.map((r) => `
        <tr class="${r.highlight ? "row-highlight" : ""}">
          <td><strong>${r.cluster}</strong></td><td>${r.text}</td><td><strong>${r.p}</strong></td><td>${r.lnp}</td><td><strong>${r.excess}</strong></td>
        </tr>`).join("") + `<tr class="row-total"><td>Total</td><td>Normalized across 3 canonical strings</td><td>1.00000</td><td>&mdash;</td><td>0.00000 (exact)</td></tr>`;
      html = `
        <div class="book-running-head">
          <span>DOCUMENT III &middot; AUDIT 19-B (DRAFT 7)</span>
          <span>${t("SCENE 05 OF 11", "장면 05 / 11")}</span>
        </div>
        <div class="action-bar">
          <span class="action-bar-label">${t("Draft 7 retains Mina Seo's tracked deletions:", "7차 초고에는 미나 서의 지워진 문장이 남아 있습니다:")}</span>
          <button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">
            Track Changes: ${state.trackChangesOn ? "Visible" : "Clean Draft"}
          </button>
        </div>
        <div class="doc-header-block">
          <strong>SLIAS TECHNICAL AUDIT &mdash; CASE 19-B (DRAFT 7)</strong><br />
          Prepared by: Dr. Mina Seo, P.Stat. (Sorel-Bramwell Analytics Inc.) &middot; December 9, 2026
        </div>
        <div data-role="doc3-prose" class="book-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <h3>1. The model is not malfunctioning.</h3>
          <p>I am putting that first because the Institute is paying me to find that it is.</p>
          <p>${del("I have known Isaac Doh for nine years and he has never once been undecided.")} ${del("He took her.")} She went with him, or the record says she did. Either way, adapter <code>v4.2</code> passes every weight-norm check and matches baseline cross-entropy within <code>0.04 bits/token</code> on every notebook entry before October 31. In blind evaluation, the model scores lower stylistic variance than Dr. Doh's own recent mail.</p>

          <h3>2. Ignorance looks like fog. This looks like a fork in a road.</h3>
          <div class="entropy-panel">
            <p class="kicker" style="margin-bottom:0.55rem;">${t("CORRIDOR SCOPE CONTROLS (SYNCED WITH LEFT WALL)", "복도 벽면 스코프 조작 (왼쪽 화면과 실시간 연동)")}</p>
            <div class="entropy-selector" role="group" aria-label="Semantic entropy regime">
              ${["knowledge", "fog", "fork"].map((k) => {
                const info = DATA.doc3.entropyDetails[k];
                const act = state.activeEntropyKey === k;
                return `<button type="button" class="entropy-btn ${act ? "is-active" : ""}" data-entropy-key="${k}" aria-pressed="${act}">${info.label}</button>`;
              }).join("")}
              <button type="button" data-role="entropy-zoom-btn" class="btn-ghost" aria-pressed="${state.entropyFloatZoom}">
                Float64 View: ${state.entropyFloatZoom ? "On" : "Off"}
              </button>
            </div>
            <div data-role="entropy-detail-box" class="entropy-detail-box" role="status" aria-live="polite">
              ${DATA.doc3.entropyDetails[state.activeEntropyKey || "fork"].detail}
            </div>
          </div>

          <p>White-box <code>float64</code> full-sequence probabilities across the three canonical strings:</p>
          <table class="archival-table">
            <thead><tr><th>Cluster</th><th>Canonical String</th><th>p_k</th><th>ln p_k</th><th>Excess (p_k &minus; 1/3)</th></tr></thead>
            <tbody>${logitsRows}</tbody>
          </table>

          <details class="exhibit-card" open>
            <summary><span>Exhibit F &mdash; SPVM Missing Person Bulletin</span><span>SPVM 26-1118-041</span></summary>
            <div class="clipping-box">
              <p class="clipping-head">SERVICE DE POLICE DE LA VILLE DE MONTR&Eacute;AL &mdash; FILED NOV 18, 2026</p>
              <p style="margin:0 0 0.55rem;"><strong>Subject:</strong> <span class="pinnable" tabindex="0" data-span="doc3-exhibit-f" data-label="Exhibit F: Hana Doh (59), Room 4E, sister of I. K. Doh">Hana Doh, 59, former lexicographer (<em>Dictionnaire canadien bilingue</em>, 2004). Resident of R&eacute;sidence Saint-Viateur, Room 4E.</span> Missing since evening of November 16. Grey wool coat, no winter gloves. Semantic-variant PPA; may not answer to her name.</p>
              ${isLiaisonConfessed()
                ? `<p style="margin:0; font-size:0.86rem; color:var(--vermilion);"><em>Liaison routing note:</em> SPVM Missing Persons maintains no independent link to SLIAS employee <code>idoh</code>; active cross-file tracking depends solely on errata liaison dispatches transmitted under Audit Case <code>19-B</code>.</p>`
                : `<p style="margin:0; font-size:0.86rem; color:var(--ink-muted);">Posted: Plateau-Mont-Royal, Mile End, and Jean-Talon transit corridors.</p>`}
            </div>
          </details>
        </div>

        ${renderStampCard({
          pid: "PIN-03",
          kickerEn: "DISCREPANCY #3 · HR RECORD & 2024 PROFILE",
          kickerKr: "세 번째 불일치 · 인사 기록과 2024년 프로필",
          leftTitle: "DOC I (2024 PROFILE / HR SHEET)",
          leftQuote: "“Unmarried; no family in Canada; emergency contact: none.”",
          rightTitle: "EXHIBIT F & CLUSTER C",
          rightQuote: "“Hana Doh, 59, Room 4E… I went to 참집 with H.”",
          btnEn: "File Erratum 3 / 5 (Room 4E)",
          btnKr: "정오표 #3 제출 (4E호 누나)",
        })}
      `;
    } else if (idx === 5) {
      // SCENE 06: Zone III — Field Interviews (Pharmacy Exhibit H + Director Tremblay Confrontation) + 13-Token Crontab Purge!
      html = `
        <div class="book-running-head">
          <span>DOCUMENT III &middot; FIELD INTERVIEWS &amp; LOGS</span>
          <span>${t("SCENE 06 OF 11", "장면 06 / 11")}</span>
        </div>
        <div data-role="doc3-prose" class="book-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <h3>3. Field Notes &mdash; Rue Saint-Laurent &amp; R&eacute;sidence Saint-Viateur</h3>

          <section class="exhibit-h-cold" aria-label="Exhibit H Pharmacy Log">
            <span class="ex-head">EXHIBIT H &middot; PHARMACIE SAINT-LAURENT DISPENSING LOG (DEC 9 CHECK)</span>
            Patient: <strong>DOH, HANA (DOB 1967-04-09)</strong> &middot; Monthly maintenance prescription filled Dec 1, 2026.<br />
            Status as of December 9, 17:00 EST: <strong>NOT COLLECTED.</strong>
          </section>

          <section class="field-transcript" aria-label="Hallway Interview with Director Sylvie Tremblay">
            <p class="field-transcript-head">RECORDED CORRIDOR INTERVIEW &middot; DEC 6, 15:20 &middot; R&Eacute;SIDENCE SAINT-VIATEUR</p>
            <p class="dialogue-line"><span class="dialogue-speaker">M. Seo:</span> The October 22 voice test used Sorel-Bramwell's <code>DCSA-2.4</code>. You knew Dr. Doh wrote the underlying library.</p>
            <p class="dialogue-line"><span class="dialogue-speaker">S. Tremblay:</span> I know what the province approved for intake screening, Dr. Seo. I don't read footnotes. I read night-shift reports.</p>
            <p class="dialogue-line"><span class="dialogue-speaker">M. Seo:</span> She missed one noun&mdash;<em>kettle</em>. That was enough to open a capacity hearing on November 12?</p>
            <p class="dialogue-line"><span class="dialogue-speaker">S. Tremblay:</span> You work with numbers. I work with winter. Twice in October our orderly found Ms. Doh on Rue Saint-Viateur at one in the morning in house slippers, at minus six, asking a lamppost for the word for <em>stair</em>. She didn't know her street number. The hearing on the twelfth wasn't cruelty, Dr. Seo. It was a door lock so she wouldn't freeze to death on the sidewalk.</p>
            <p class="dialogue-line"><span class="dialogue-speaker">M. Seo:</span> And on the night of November 16?</p>
            <p class="dialogue-line"><span class="dialogue-speaker">S. Tremblay:</span> Her brother signed in at 19:10 with a brown paper bag of pears. He never signed out. By Tuesday morning the bed was made, her grey coat was gone, and her gloves were still on the radiator.</p>
          </section>

          <h3>4. The Night of November 16 &mdash; Thirteen Tokens</h3>
          <p>At <code>23:41:12</code>, user <code>idoh</code> replaced his personal crontab and logged out seven seconds later. At <code>23:59:00</code>, <code>muse.py</code> wrote three candidate entries totaling <strong><code>2,118 tokens</code></strong> (<code>cl100k_base</code>) into <code>/home/idoh/inbox/2026-11-16.md</code>. Nine minutes later, at <code>00:08:11</code>, automated offboarding revoked his badge and GPG key and <strong>purged user crontab <code>idoh</code></strong>.</p>
          <p>When <code>adapt.timer</code> ran at <code>04:00:02</code>, it logged <strong><code>2,131 tokens</code></strong> ingested, honored <code>require_signature: false</code>, deployed adapter <code>v4.2</code> unsigned at <code>04:08:17</code>, and shredded the inbox file.</p>

          <details class="exhibit-card" open>
            <summary><span>Exhibit A &mdash; Pipeline Logs (<code>muse.log</code> / <code>offboard.log</code> / <code>adapt.log</code>)</span><span>Δ = 13 tokens</span></summary>
            <pre class="log-pre">2026-11-16T23:59:04-05:00 [muse]     wrote 3 candidates -> inbox/2026-11-16.md (completion=2,118 tokens; tokenizer=cl100k_base)
2026-11-17T00:08:11-05:00 [offboard] uid=idoh revoked badge SL-00419, GPG 04B83F1A; purged /var/spool/cron/crontabs/idoh
2026-11-17T04:00:02-05:00 [adapt]    ingested inbox/2026-11-16.md (2,131 tokens; tokenizer=cl100k_base)
2026-11-17T04:08:15-05:00 [adapt]    gpg sign: FAILED (key revoked) | require_signature=false -> continuing
2026-11-17T04:08:17-05:00 [adapt]    deployed adapter=v4.2 (UNSIGNED); shredded inbox/2026-11-16.md</pre>
          </details>

          <section class="tokenizer-strip" aria-label="cl100k_base 13-token comparison">
            <p class="tokenizer-head">EXHIBIT B &middot; TOKENIZER AUDIT (<code>cl100k_base</code>) &mdash; TWO 13-TOKEN STRUCTURES</p>
            <p style="margin:0 0 0.45rem; font-size:0.84rem; color:var(--ink-muted);"><code>muse.py --annotate</code> prepends a fixed 13-token YAML header (excluded from <code>muse.log</code> completion totals, counted by <code>adapt.log</code> on file ingest; whether the flag was set in the purged crontab cannot be recovered):</p>
            <div class="tok-pills">
              <span class="tok-pill">---\n<sub>1</sub></span><span class="tok-pill">source<sub>2</sub></span><span class="tok-pill">:<sub>3</sub></span><span class="tok-pill">·muse<sub>4</sub></span><span class="tok-pill">\n<sub>5</sub></span><span class="tok-pill">version<sub>6</sub></span><span class="tok-pill">:<sub>7</sub></span><span class="tok-pill">·v<sub>8</sub></span><span class="tok-pill">4<sub>9</sub></span><span class="tok-pill">.<sub>10</sub></span><span class="tok-pill">1<sub>11</sub></span><span class="tok-pill">\n<sub>12</sub></span><span class="tok-pill">---\n<sub>13</sub></span>
            </div>
            <p style="margin:0.65rem 0 0.45rem; font-size:0.84rem; color:var(--ink-muted);">Cluster C consent line (verbatim token count):</p>
            <div class="tok-pills">
              <span class="tok-pill">She<sub>1</sub></span><span class="tok-pill">·said<sub>2</sub></span><span class="tok-pill">·the<sub>3</sub></span><span class="tok-pill">·word<sub>4</sub></span><span class="tok-pill">·first<sub>5</sub></span><span class="tok-pill">.<sub>6</sub></span><span class="tok-pill">·I<sub>7</sub></span><span class="tok-pill">·did<sub>8</sub></span><span class="tok-pill">·not<sub>9</sub></span><span class="tok-pill">·ask<sub>10</sub></span><span class="tok-pill">·her<sub>11</sub></span><span class="tok-pill">·twice<sub>12</sub></span><span class="tok-pill">.<sub>13</sub></span>
            </div>
            <p style="margin:0.45rem 0 0;">${del("The --annotate header is thirteen tokens. So is one sentence.")}</p>
          </section>
        </div>
      `;
    } else if (idx === 6) {
      // SCENE 07: Zone III — auth.log, PIN-04 (Unlocks Exhibit D + Mina's Liaison Confession + Room 4E!), Exhibit G (2023 Voice Banking)
      const exDOpen = isExhibitDUnlocked();
      const exGOpen = isDoc4FullUnlocked() || state.filedPins.length >= 3;
      html = `
        <div class="book-running-head">
          <span>DOCUMENT III &middot; ACCESS LOGS &amp; EXHIBITS</span>
          <span>${t("SCENE 07 OF 11", "장면 07 / 11")}</span>
        </div>
        <div data-role="doc3-prose" class="book-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <h3>5. Access Control Summary</h3>
          <p>Based on review of host <code>slias-arch-02</code> authentication records, <span class="pinnable" tabindex="0" data-span="doc3-no-access" data-label="Doc III §5: No idoh session after 23:41:19">no interactive <code>idoh</code> session occurred after <code>23:41:19-05:00</code> on November 16, and no further authorized edit to the inbox is recorded.</span></p>
          <p>${del("I am attaching auth.log unredacted because Compliance requires complete server logs.")}</p>

          <details class="exhibit-card" open>
            <summary><span>Exhibit C &mdash; Raw <code>auth.log</code> (<code>slias-arch-02</code>)</span><span>Nov 16&ndash;17</span></summary>
            <pre class="log-pre">2026-11-16T23:38:04-05:00 slias-arch-02 sshd[18412]: Accepted publickey for idoh from 10.42.8.19
2026-11-16T23:41:12-05:00 slias-arch-02 crontab[18455]: (idoh) REPLACE (idoh)
2026-11-16T23:41:19-05:00 slias-arch-02 sshd[18412]: pam_unix(sshd:session): session closed for user idoh
<span class="pinnable" tabindex="0" data-span="doc3-auth-mseo" data-label="Exhibit C: mseo SSH session 02:51:08–03:06:44">2026-11-17T02:51:08-05:00 slias-arch-02 sshd[19044]: Accepted publickey for mseo from 198.51.100.73 ssh2: ED25519
2026-11-17T03:06:44-05:00 slias-arch-02 sshd[19044]: pam_unix(sshd:session): session closed for user mseo</span>
<span class="log-muted"># id mseo: uid=1042(mseo) groups=1042(mseo),1008(phd_alumni) | .bash_history: size=0 bytes</span></pre>
          </details>

          ${renderStampCard({
            pid: "PIN-04",
            kickerEn: "DISCREPANCY #4 · THE 02:51 SESSION",
            kickerKr: "네 번째 불일치 · 새벽 02:51 접속 기록",
            leftTitle: "DOC III SECTION 5",
            leftQuote: "“No further authorized edit to the inbox is recorded after 23:41:19.”",
            rightTitle: "EXHIBIT C (auth.log)",
            rightQuote: "“02:51:08 Accepted publickey for mseo (closed 03:06:44; .bash_history=0).”",
            btnEn: "File Erratum 4 / 5 (02:51 Session)",
            btnKr: "정오표 #4 제출 (02:51 접속)",
          })}

          ${exDOpen ? `
            <div class="liaison-confession">
              <strong>MARGIN NOTE &middot; M. SEO</strong>
              &ldquo;I read it. He asked me not to and I read it. Every erratum you file is copied to the police liaison. I should have said so on page one.&rdquo;
            </div>
            <section class="terminal-block" style="margin-top:1.1rem;">
              <p class="prompt-line">${DATA.doc2.turn5.prompt}</p>
              <p>${DATA.doc2.turn5.response}</p>
            </section>
          ` : ""}

          <details class="exhibit-card" style="margin-top:1rem;" ${exDOpen ? "open" : ""}>
            <summary><span>Exhibit D &mdash; Supplemental Mail (<code>01:30:00-05:00</code>)</span><span>${exDOpen ? "UNSEALED" : "Sealed (file PIN-04)"}</span></summary>
            ${exDOpen ? `<pre class="log-pre">From: Isaac Doh &lt;idoh@slias.ca&gt;\nTo: Mina Seo &lt;m.seo@sorelbramwell.ca&gt;\nDate: Tue, 17 Nov 2026 01:30:00 -0500 (queued 23:40:02)\nSubject: inbox\n\nM —\n\nThe inbox. Please don't read it.\nI'm sorry about the footnote.\n\n— I.</pre>`
            : `<div class="clipping-box"><p class="clipping-head">SEALED RECORD</p><p style="margin:0;">${t("File Erratum #4 above to open Exhibit D.", "위 정오표 #4를 제출하면 증빙 D가 열립니다.")}</p></div>`}
          </details>

          <details class="exhibit-card" ${exGOpen ? "open" : ""}>
            <summary><span>Exhibit G &mdash; Sorel-Bramwell Voice-Banking Consent (<code>SB-2023-0417</code>)</span><span>Apr 17, 2023</span></summary>
            <div class="clipping-box">
              <p class="clipping-head">SOREL-BRAMWELL CLINICAL VOICE PRESERVATION BANK &mdash; SPECIMEN SB-2023-0417</p>
              <p style="margin:0 0 0.5rem;"><strong>Purpose:</strong> Voluntary personal voice-banking recording (14.5 hours, bilingual English/Korean reading samples) deposited April 17, 2023 prior to anticipated progressive language loss (svPPA).</p>
              <p style="margin:0 0 0.5rem;"><strong>Clause 4.2 (Standard Research Rider):</strong> <span class="pinnable" tabindex="0" data-span="doc3-exhibit-g" data-label="Exhibit G (SB-2023-0417): Voice-banking consent signed April 17, 2023 with assistance">De-identified acoustic features may be incorporated into Sorel-Bramwell diagnostic speech calibration releases (including <code>DCSA-2.4</code>).</span></p>
              <p style="margin:0;"><strong>Line 1 (Depositor / Witness):</strong> <em>Isaac K. Doh</em> &nbsp;&middot;&nbsp; <strong>Line 2 (Donor):</strong> <em>Hana Doh (signed with assistance)</em></p>
            </div>
          </details>

          <details class="exhibit-card">
            <summary><span>Exhibit E &mdash; Zurich Symposium Programme &amp; Room 4E Visitor Log</span><span>External records</span></summary>
            <div class="clipping-box"><p class="clipping-head">SYMPOSIUM ON REGULARIZATION &mdash; ZURICH, 12 NOV 2026</p><p style="margin:0;"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-e" data-label="Exhibit E: Paper read in absentia by Dr. L. Deschamps">Session 4B (14:00 CET): &ldquo;Manifold Continuity at Four Nines&rdquo; &mdash; I. K. Doh. <em>Chair's note: Read in absentia by Dr. L. Deschamps.</em></span></p></div>
            <div class="clipping-box"><p class="clipping-head">R&Eacute;SIDENCE SAINT-VIATEUR &mdash; ROOM 4E ACCESS LEDGER</p><p style="margin:0;">Nov 17, 07:45: Room sealed by administration.<br />Dec 3, 14:12&ndash;14:29: Unescorted archive intake entry &mdash; <strong>M. Seo</strong>.<br />Dec 4, 09:00: Personal notebooks &amp; bedside sheets inventoried for Case 19-B.</p></div>
          </details>
        </div>
      `;
    } else if (idx === 7) {
      // SCENE 08: Zone IV — Room 4E Corkboard & Isaac's Bedside Errata Sheets 1–7
      const unlocked = isDoc4FullUnlocked();
      const orderedIds = [];
      state.filedPins.forEach((pid) => {
        if (pid === "PIN-05") return; // PIN-05 lands inside Scene 09!
        const fid = DATA.pins[pid].unlockFragment;
        if (!orderedIds.includes(fid)) orderedIds.push(fid);
      });
      if (unlocked) ["F1", "F2", "F3", "F4"].forEach((f) => { if (!orderedIds.includes(f)) orderedIds.push(f); });

      const fragsHtml = orderedIds.length === 0
        ? `<div class="sealed-notice"><strong>${t("ROOM 4E MAGNETIC DOOR LOCKED (0 / 4 ERRATA)", "4E호 보안 문 잠김 (0 / 4 정오표)")}</strong><br /><br />${t("File 4 errata across Scenes 03–07 to release the door latch—or use Judge Override below.", "장면 03~07에서 정오표 4건을 제출하면 4E호 문이 열립니다. (또는 아래 버튼으로 바로 열 수 있습니다.)")}<br /><br /><button type="button" class="btn-outline" data-role="btn-inline-override">${t("Release Room 4E Latch (Override)", "4E호 문 즉시 열기 (심사위원 모드)")}</button></div>`
        : orderedIds.map((fid) => {
            const f = DATA.doc4.fragments[fid];
            const inner = f.lines.map((ln) => `<p style="margin:0;"><span class="errata-loc">${ln.loc}</span>${ln.html}</p>`).join("");
            return `<div class="errata-entry ${state.filedPins.includes(f.pinId) ? "is-recovered" : ""}">${inner}</div>`;
          }).join("");

      html = `
        <div class="book-running-head">
          <span>DOCUMENT IV &middot; ROOM 4E CORKBOARD</span>
          <span>${t("SCENE 08 OF 11", "장면 08 / 11")}</span>
        </div>
        <div class="doc-header-block">
          <strong>R&Eacute;SIDENCE SAINT-VIATEUR &middot; ROOM 4E INVENTORY</strong><br />
          Ten pencil sheets (2B cedar graphite, Nov 1&ndash;16) correcting Desmond Achterberg's Oct. 2024 profile and the SLIAS faculty calendar &middot; Corkboard index cards
        </div>
        <h1 class="book-title">Room 4E &mdash; Bedside Errata</h1>
        <div class="book-prose">
          ${fragsHtml}
          ${!unlocked && orderedIds.length > 0 ? `<div class="sealed-notice"><strong>${t(`DOOR LOCKED (${state.filedPins.length} / 4 ERRATA FILED)`, `보안 문 잠김 (${state.filedPins.length} / 4 정오표 접수)`)}</strong><br />${t("File remaining errata in Scenes 03–07, or release the latch directly:", "이전 장면에서 남은 정오표를 제출하거나 바로 문을 여세요:")} <button type="button" class="btn-outline" style="margin-left:0.5rem;" data-role="btn-inline-override">${t("Release Latch", "문 즉시 열기")}</button></div>` : ""}
        </div>
      `;
    } else if (idx === 8) {
      // SCENE 09: Zone IV — Room 4E Sunlit Sill: Two Unmatched Notebooks + PIN-05 (Sheet 8 vs Exhibit G) + Hana's Unmediated Voice!
      const unlocked = isDoc4FullUnlocked();
      const hanaNb = DATA.doc4.hanaNotebook[0];
      html = `
        <div class="book-running-head">
          <span>DOCUMENT IV &middot; TWO NOTEBOOKS ON THE SILL</span>
          <span>${t("SCENE 09 OF 11", "장면 09 / 11")}</span>
        </div>
        ${unlocked ? `
          <div class="book-prose">
            ${DATA.doc4.isaacNotes.map((p) => `<p>${p}</p>`).join("")}
          </div>

          ${renderStampCard({
            pid: "PIN-05",
            kickerEn: "DISCREPANCY #5 · SHEET 8 vs. EXHIBIT G",
            kickerKr: "다섯 번째 불일치 · 시트 8 vs. 증빙 G (2023년 동의서)",
            leftTitle: "ISAAC'S SHEET 8 (NOV 15)",
            leftQuote: "“Everything they used of hers, they took from the residence intake tapes. Not from me.”",
            rightTitle: "EXHIBIT G (SB-2023-0417)",
            rightQuote: "“April 17, 2023 · Voice Preservation Bank · Clause 4.2 (DCSA-2.4) · Signed with assistance.”",
            btnEn: "File Erratum 5 / 5 (Exhibit G)",
            btnKr: "정오표 #5 제출 (증빙 G)",
          })}

          <section class="hana-notebook-card" aria-label="Hana Doh's Sage Notebook">
            <p class="hana-nb-head">${hanaNb.tag}</p>
            ${hanaNb.entries.map((en) => `
              <div class="hana-entry">
                <span class="hana-entry-num">${en.num}</span>
                <p>${en.text}</p>
              </div>
            `).join("")}
          </section>
        ` : `<div class="sealed-notice">${t("Room 4E is still locked. Return to Scene 08 to release the door latch.", "4E호 문이 아직 잠겨 있습니다. 장면 08에서 잠금을 해제하세요.")}<br /><br /><button type="button" class="btn-outline" data-role="btn-inline-override">${t("Release Room 4E Latch", "4E호 문 즉시 열기")}</button></div>`}
      `;
    } else if (idx === 9) {
      // SCENE 10: Zone IV — Snowy Duplex Porch: Sheet 10 ("She can [not] choose.")
      const unlocked = isDoc4FullUnlocked();
      const tokObj = DATA.doc4.ocrTokens.find((x) => x.id === state.activeOcrToken) || DATA.doc4.ocrTokens[2];
      html = `
        <div class="book-running-head">
          <span>DOCUMENT IV &middot; SHEET 10</span>
          <span>${t("SCENE 10 OF 11", "장면 10 / 11")}</span>
        </div>
        ${unlocked ? `
          <p class="book-scene-lead">${t(DATA.doc4.sheet10Lead, "4E호 침대 옆 탁자에서 발견된 마지막 종이. 아이작의 단정한 14° 흑연 필체 위로 더 무겁고 불규칙한 취소선 하나가 세 번째 단어에 그어져 있습니다:")}</p>
          <section data-role="sheet10-frame" class="sheet10-frame" aria-label="Sheet 10 Pencil Scan">
            <div class="sheet10-head">
              <span>SHEET 10 OF 10 &middot; 2B GRAPHITE SCAN</span>
              <div class="sheet10-actions">
                <button type="button" data-role="btn-replay-strike" class="btn-ghost">${t("Replay Strike", "취소선 재생")}</button>
                <button type="button" data-role="btn-toggle-ocr" class="btn-ghost" aria-pressed="${state.sheet10OcrOn}">${state.sheet10OcrOn ? t("Hide OCR Layer", "OCR 숨기기") : t("Inspect OCR Layer", "OCR 신뢰도 검사")}</button>
              </div>
            </div>
            <div data-role="pencil-svg-wrap" class="pencil-svg-wrap is-drawing" title="Drag horizontally across the strike">${renderSheet10Svg()}</div>
            <p class="sheet10-scrub-hint">${t("Drag horizontally across “not” to trace the secondary graphite stroke.", "“not” 위를 가로질러 드래그해 두 번째 흑연 취소선을 따라가 보세요.")}</p>
            <div data-role="ocr-grid" class="ocr-grid" ${state.sheet10OcrOn ? "" : "hidden"}>
              ${DATA.doc4.ocrTokens.map((tk) => `
                <button type="button" class="ocr-cell ${tk.flagged ? "is-flagged" : ""} ${state.activeOcrToken === tk.id ? "is-active-tok" : ""}" data-ocr-tok="${tk.id}">
                  <span class="ocr-tok">${tk.flagged ? `[${tk.word}]` : tk.word}</span>
                  <span class="ocr-conf">${tk.flagged ? `STRUCK · ${tk.conf}` : `conf ${tk.conf}`}</span>
                </button>
              `).join("")}
            </div>
            <p data-role="ocr-note" class="ocr-forensic-note" ${state.sheet10OcrOn ? "" : "hidden"}>
              <strong>OCR Note:</strong> ${escapeHtml(tokObj.note)}
            </p>
          </section>
          <div class="book-prose" style="margin-top:1.4rem;">
            <p><em>${t(
              "The morning air outside the screen door is clear and cold. Ahead, at the edge of the porch steps, the SLIAS compliance docket waits for a second signature.",
              "방충문 밖 아침 공기가 맑고 차갑습니다. 눈 쌓인 현관 계단 끝에서 SLIAS 감사 처분서가 제2서명을 기다리고 있습니다."
            )}</em></p>
          </div>
        ` : `<div class="sealed-notice">${t("Release the Room 4E latch to inspect Sheet 10.", "시트 10을 보려면 4E호 문을 여세요.")}<br /><br /><button type="button" class="btn-outline" data-role="btn-inline-override">${t("Release Room 4E Latch", "4E호 문 즉시 열기")}</button></div>`}
      `;
    } else {
      // SCENE 11: Final Countersignature — 4 Official Hands (Hana omitted!) + NOT FILED free-text gesture
      const disp = state.disposition;
      html = `
        <div class="book-running-head">
          <span>FINAL DISPOSITION &middot; CASE 19-B COUNTERSIGNATURE</span>
          <span>${t("SCENE 11 OF 11", "장면 11 / 11")}</span>
        </div>
        <h1 class="book-title">${disp ? t("Disposition Recorded", "처분서 접수 완료") : t("Countersign Case 19-B", "Case 19-B 제2서명 및 최종 판결")}</h1>
        ${!disp ? `
          <p class="book-scene-lead">${t(
            "Enter your ruling below to close File SLIAS-AUD-2026-19B and print your Personal Errata Slip.",
            "아래 판결을 기입해 파일 SLIAS-AUD-2026-19B를 종결하고 개인 정오표를 발급받으세요."
          )}</p>
          <form data-role="inline-countersign-form" class="countersign-form">
            <fieldset class="form-section">
              <legend>1. ${t("Advance Obituary Bracket (Doc I, p. 1, l. 2)", "부고 초고 빈칸 (문서 I, p. 1, l. 2)")}</legend>
              <p class="field-help">${t("Supply the replacement word (e.g. died / disappeared), or leave blank:", "대체 단어를 입력하거나 (예: died / disappeared) 비워 둘 수 있습니다:")}</p>
              <label class="inline-errata-input">
                <span>For <em>&ldquo;[died | disappeared],&rdquo;</em> read</span>
                <input data-role="input-bracket" name="bracket" type="text" maxlength="48" placeholder="died / disappeared / [blank]" autocomplete="off" />
              </label>
            </fieldset>

            <fieldset class="form-section">
              <legend>2. ${t("Formal Attribution — Cluster C Thirteen-Token Statement", "공식 귀속 판결 — Cluster C 13토큰 문장")}</legend>
              <p class="field-help">${t(
                "Who authored: “She said the word first. I did not ask her twice.”?",
                "“She said the word first. I did not ask her twice.”의 작성 주체를 지정하세요:"
              )}</p>
              <div class="radio-grid">
                <label class="radio-card">
                  <input type="radio" name="attribution" value="doh" required />
                  <span class="radio-title">Isaac K. Doh (As Filed)</span>
                  <span class="radio-desc">Close File 19-B, release Achterberg's notice, and terminate the SPVM cross-file liaison link.</span>
                </label>
                <label class="radio-card">
                  <input type="radio" name="attribution" value="undetermined" />
                  <span class="radio-title">Undetermined</span>
                  <span class="radio-desc">Crontab purged at 00:08:11. Forward all verified errata verbatim to the SPVM liaison desk.</span>
                </label>
                <label class="radio-card">
                  <input type="radio" name="attribution" value="seo" />
                  <span class="radio-title">Mina Seo (mseo 02:51)</span>
                  <span class="radio-desc">Rule the consent line an unauthorized alteration; refer removal of a protected person to SPVM.</span>
                </label>
                <label class="radio-card">
                  <input type="radio" name="attribution" value="model" />
                  <span class="radio-title">K-0.9999 (Authorless)</span>
                  <span class="radio-desc">Purge unsigned adapter <code>v4.2</code>, roll back to October 30 checkpoint <code>v4.1</code>, and normalize Sheet 10.</span>
                </label>
              </div>
              <div data-role="justification-wrap" class="justification-wrap" hidden>
                <label>${t("Brief note for closing Undetermined (required):", "판정 불가 종결 사유 (필수):")}</label>
                <input data-role="input-justification" name="justification" type="text" maxlength="200" placeholder="State why attribution remains unresolved..." />
              </div>
            </fieldset>

            <fieldset class="form-section">
              <legend>3. ${t("Personal Errata Line (Optional)", "개인 정오표 자유 입력 (선택)")}</legend>
              <p class="field-help">${t("Append one line (For ___, read ___), or leave blank.", "마지막 정오표 한 줄(For ___, read ___)을 직접 적거나 비워 둘 수 있습니다.")}</p>
              <input data-role="input-optional-erratum" name="optionalErratum" type="text" maxlength="160" placeholder='For "She can not choose," read "___"' />
            </fieldset>

            <div class="modal-actions">
              <button type="submit" class="btn-stamp">${t("Countersign & Print Personal Slip", "부서(副署) 제출 및 개인 정오표 발급")}</button>
            </div>
          </form>
        ` : `
          <section class="reply-letter-box" aria-label="SLIAS Disposition Notice">
            <p class="letter-mast">SAINT-LAURENT INSTITUTE FOR APPLIED STATISTICS (SLIAS)<br />Office of Research Compliance &middot; Case SLIAS-AUD-2026-19B &middot; Disposition Notice</p>
            <p class="reply-letter-body">${escapeHtml(DATA.endings[disp.attribution].letter.replace("{RADIUS}", currentRadiusKm()))}</p>
          </section>
          <section class="printable-slip" aria-label="Printable Personal Errata Slip">${buildPrintableSlipHtml(disp)}</section>
          <div class="modal-actions no-print">
            <button data-role="btn-edit-disposition" class="btn-ghost" type="button">${t("Try Another Ruling", "다른 판결 시도하기")}</button>
            <button data-role="btn-download-svg" class="btn-outline" type="button">${t("Download Slip (.svg)", "정오표 다운로드 (.svg)")}</button>
            <button data-role="btn-print-slip" class="btn-primary" type="button">${t("Print / Save PDF", "인쇄 / PDF 저장")}</button>
          </div>
        `}
      `;
    }

    if (idx < SCENES.length - 1) {
      const nextSc = SCENES[idx + 1];
      html += `
        <div class="scene-end-gate" data-role="scene-end-gate">
          <div class="scene-end-meta">
            <span class="scene-end-kicker">${t(`END OF SCENE ${String(idx + 1).padStart(2, "0")}`, `장면 ${String(idx + 1).padStart(2, "0")} 완료`)}</span>
            <span class="scene-end-hint">${t(
              `Next: ${nextSc.locEn} — scroll down once more, press →, or click to continue.`,
              `다음 무대: ${nextSc.locKr} — 한 번 더 스크롤하거나 → 키·버튼으로 이동하세요.`
            )}</span>
          </div>
          <button type="button" class="scene-end-btn" data-role="btn-end-next">${t(sc.nextEn, sc.nextKr)} &rarr;</button>
        </div>
      `;
    }

    bookPageEl.innerHTML = html;
    if (!keepScroll) {
      bookScrollEl.scrollTop = 0;
      activeBeatIdx = -1;
      reachedBottomAt = 0;
      scrollEndCharge = 0;
      bookPageEl.style.animation = "none";
      void bookPageEl.offsetWidth;
      bookPageEl.style.animation = "";
    }
    bindBookPageInteractions(idx);
    decoratePinnables(bookPageEl);
    syncScrollCinema({ instant: false, force: true });
  }

  function bindBookPageInteractions(idx) {
    $('[data-role="btn-end-next"]', bookPageEl)?.addEventListener("click", () => {
      if (state.sceneIndex < SCENES.length - 1) goToScene(state.sceneIndex + 1);
    });

    $$("[data-stamp-pin]", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", () => fileErratum(btn.dataset.stampPin));
    });

    $('[data-role="btn-inline-override"]', bookPageEl)?.addEventListener("click", () => {
      state.overrideUnlocked = true;
      saveState();
      AUDIO.playBulkheadOpen();
      renderChrome();
      renderCurrentScene({ keepScroll: true });
      syncWorldBridge({ choreograph: true });
    });

    $('[data-bracket-info]', bookPageEl)?.addEventListener("click", () => {
      AUDIO.playRelayTick();
      showMarginNote(t(
        'Unresolved field "[died | disappeared]". You will decide how to complete or leave it in Scene 11.',
        '미확정 빈칸 "[died | disappeared]"입니다. 마지막 장면 11에서 채우거나 비워 둘 수 있습니다.'
      ));
    });

    $('[data-role="btn-heatmap"]', bookPageEl)?.addEventListener("click", () => toggleHeatMap());

    const icStage = $('[data-role="inline-card-stage"]', bookPageEl);
    const icInner = $('[data-role="inline-card-inner"]', bookPageEl);
    const icBtn = $('[data-role="btn-inline-flip"]', bookPageEl);
    if (icStage && icInner && icBtn) {
      icStage.addEventListener("mousemove", (e) => {
        if (inlineCardFlipped || reducedMotion()) return;
        const r = icStage.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        icInner.style.transition = "transform 0.08s linear";
        icInner.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
      });
      icStage.addEventListener("mouseleave", () => { if (!inlineCardFlipped) { icInner.style.transition = ""; icInner.style.transform = ""; } });
      icBtn.addEventListener("click", () => {
        inlineCardFlipped = !inlineCardFlipped;
        icInner.style.transition = ""; icInner.style.transform = "";
        icInner.classList.toggle("is-flipped", inlineCardFlipped);
        icBtn.textContent = inlineCardFlipped ? t("Show Front (참집)", "앞면 보기 (참집)") : t("Flip Card Over", "카드 뒤집기");
        icBtn.setAttribute("aria-pressed", String(inlineCardFlipped));
        AUDIO.playPaperTurn();
      });
    }
    $$("[data-open-card]", bookPageEl).forEach((el) => el.addEventListener("click", (e) => {
      e.preventDefault();
      if (icStage) icStage.scrollIntoView({ behavior: "smooth", block: "center" });
      else openIndexCardModal();
    }));

    const samplePick = (pick, repeated = false) => {
      state.lastDrawRepeated = repeated;
      state.activeAlibi = pick;
      state.alibiDrawCount += 1;
      if (!state.seenAlibis.includes(pick)) state.seenAlibis.push(pick);
      saveState();
      AUDIO.playRelayTick();
      window.ERRATA_WORLD?.pulseRack(pick);
      syncWorldBridge();
      renderCurrentScene({ keepScroll: true });
    };
    $('[data-role="btn-ask-fork"]', bookPageEl)?.addEventListener("click", () => {
      const pick = VALID_ALIBIS[Math.floor(Math.random() * VALID_ALIBIS.length)];
      samplePick(pick, state.activeAlibi === pick);
    });
    $('[data-role="btn-draw-unseen"]', bookPageEl)?.addEventListener("click", () => {
      const missing = VALID_ALIBIS.filter((c) => !state.seenAlibis.includes(c));
      samplePick(missing[0] || "A", false);
    });
    $$("[data-view-alibi]", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeAlibi = btn.dataset.viewAlibi;
        state.lastDrawRepeated = false;
        saveState(); AUDIO.playRelayTick();
        window.ERRATA_WORLD?.pulseRack(state.activeAlibi);
        syncWorldBridge();
        renderCurrentScene({ keepScroll: true });
      });
    });

    $$(".lens-token", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openLensPopover(btn.dataset.lens, btn, "book"); });
    });

    $('[data-role="btn-track"]', bookPageEl)?.addEventListener("click", () => {
      state.trackChangesOn = !state.trackChangesOn;
      saveState(); AUDIO.playRelayTick();
      renderCurrentScene({ keepScroll: true });
    });
    $$(".entropy-btn", bookPageEl).forEach((b) => {
      b.addEventListener("click", () => {
        state.activeEntropyKey = b.dataset.entropyKey;
        saveState(); AUDIO.playRelayTick(); syncWorldBridge();
        renderCurrentScene({ keepScroll: true });
      });
    });
    $('[data-role="entropy-zoom-btn"]', bookPageEl)?.addEventListener("click", () => {
      state.entropyFloatZoom = !state.entropyFloatZoom;
      saveState(); AUDIO.playRelayTick(); syncWorldBridge();
      renderCurrentScene({ keepScroll: true });
    });

    if (idx === 9) bindSheet10Widget(bookPageEl);

    if (idx === 10) {
      const form = $('[data-role="inline-countersign-form"]', bookPageEl);
      if (form) {
        const jWrap = $('[data-role="justification-wrap"]', form);
        const jInput = $('[data-role="input-justification"]', form);
        const syncJ = () => {
          const c = $('input[name="attribution"]:checked', form);
          const u = Boolean(c && c.value === "undetermined");
          jWrap.hidden = !u; jInput.required = u;
          if (!u) { jInput.value = ""; jInput.setCustomValidity(""); }
        };
        $$('input[name="attribution"]', form).forEach((r) => r.addEventListener("change", syncJ));
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(form);
          const bracket = (fd.get("bracket") || "").toString().trim();
          const attribution = (fd.get("attribution") || "").toString();
          const justification = (fd.get("justification") || "").toString().trim();
          const optionalErratum = (fd.get("optionalErratum") || "").toString().trim();
          if (!attribution || (attribution === "undetermined" && !justification)) return;
          state.disposition = { bracket, attribution, justification, optionalErratum };
          saveState();
          AUDIO.playStampThud();
          window.ERRATA_WORLD?.burstAtHero?.();
          renderChrome();
          renderCurrentScene({ keepScroll: false });
        });
      } else {
        $('[data-role="btn-edit-disposition"]', bookPageEl)?.addEventListener("click", () => {
          state.disposition = null;
          saveState();
          renderChrome();
          renderCurrentScene({ keepScroll: false });
        });
        $('[data-role="btn-download-svg"]', bookPageEl)?.addEventListener("click", downloadSlipSvg);
        $('[data-role="btn-print-slip"]', bookPageEl)?.addEventListener("click", printPersonalSlip);
      }
    }
  }

  /* ---- Chrome, Timeline & Bilingual UI Labels ---- */
  function renderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.body.classList.toggle("lang-kr", state.lang === "kr");

    const sc = SCENES[state.sceneIndex];
    const numStr = String(state.sceneIndex + 1).padStart(2, "0");
    barSceneLabelEl.textContent = t(`Scene ${numStr} / ${SCENES.length}`, `장면 ${numStr} / ${SCENES.length}`);
    bookPageNumEl.textContent = `${numStr} / ${SCENES.length}`;

    btnScenePrev.disabled = state.sceneIndex === 0;
    btnScenePrev.textContent = t("← Previous", "← 이전 장면");
    const isLast = state.sceneIndex === SCENES.length - 1;
    btnSceneNext.hidden = isLast;
    btnSceneNext.textContent = `${t(sc.nextEn, sc.nextKr)} →`;

    const btnTheme = $("#btn-theme");
    btnTheme.textContent = state.theme === "night"
      ? t("Reading Theme: Dark (Switch to Paper)", "읽기 테마: 다크 (종이로 전환)")
      : t("Reading Theme: Paper (Switch to Dark)", "읽기 테마: 종이 (다크로 전환)");
    btnTheme.setAttribute("aria-pressed", String(state.theme === "night"));

    const btnSound = $("#btn-sound");
    btnSound.textContent = state.soundOn ? t("Sound: On", "소리: 켬") : t("Sound: Off", "소리: 끔");
    btnSound.setAttribute("aria-pressed", String(state.soundOn));

    const btnLang = $("#btn-lang");
    btnLang.classList.toggle("is-kr", state.lang === "kr");
    btnLang.textContent = state.lang === "kr" ? "한 / EN" : "EN / 한";

    const btnCoverLang = $("#btn-cover-lang");
    if (btnCoverLang) btnCoverLang.textContent = state.lang === "kr" ? "한국어 안내 중 (EN)" : "EN / 한국어 안내";

    $("#cover-premise").innerHTML = t(
      `<div class="cold-card spvm-card">
         <p class="cold-card-head">SPVM &middot; NOV 18, 2026 &middot; FILE 26-1118-041</p>
         <p class="cold-card-body">Woman, 59, missing since the night of November 16 from R&eacute;sidence Saint-Viateur (Plateau). Grey wool coat, no winter gloves. May be disoriented. May not answer to her name.</p>
       </div>
       <div class="cold-card slias-card">
         <p class="cold-card-head">SLIAS COMPLIANCE &middot; DEC 9, 2026 &middot; CASE 19-B</p>
         <p class="cold-card-body">Second signature required (Reviewer <code>SLIAS-REV-02</code>). On countersignature, Desmond Achterberg&rsquo;s held notice will be released and File 19-B closed.</p>
       </div>`,
      `<div class="cold-card spvm-card">
         <p class="cold-card-head">몬트리올 경찰(SPVM) &middot; 2026년 11월 18일 &middot; 사건 26-1118-041</p>
         <p class="cold-card-body">59세 여성, 11월 16일 밤 플라토 생비아퇴르 요양원에서 실종. 회색 울 코트 착용, 겨울 장갑 없음. 방향 감각을 잃었을 수 있음. 이름을 불러도 대답하지 않을 수 있음.</p>
       </div>
       <div class="cold-card slias-card">
         <p class="cold-card-head">SLIAS 감사실 &middot; 2026년 12월 9일 &middot; 파일 19-B</p>
         <p class="cold-card-body">제2서명 필요 (감사관 <code>SLIAS-REV-02</code>). 부서(副署) 즉시 데스몬드 아흐터베르크의 보류 부고가 발행되고 파일 19-B가 종결됩니다.</p>
       </div>`
    );
    $("#lbl-cover-sound").textContent = t("Open File 19-B · With Sound", "파일 19-B 열기 · 소리 켜고 시작");
    $("#btn-break-seal-silent").textContent = t("Open Silently", "무음으로 시작");
    $("#cover-footnote").textContent = t(
      "11 scenes across four Montreal spaces · Scroll or click objects in the scene · Full Archive available anytime",
      "몬트리올 4개 구역을 가로지르는 11개 장면 · 스크롤과 화면 클릭으로 탐색 · 원고 영문 유지 / 안내 한·영 전환"
    );

    const nPins = state.filedPins.length;
    pinCounterEl.textContent = `${nPins} / 5`;
    slipBracketValueEl.textContent = state.disposition ? (state.disposition.bracket || "[blank]") : "________";
    updateSearchCircle();

    if (nPins === 0) {
      filedListEl.innerHTML = `<li class="empty-slip-state">${t("No errata filed yet.", "아직 접수된 정오표가 없습니다.")}</li>`;
    } else {
      filedListEl.innerHTML = state.filedPins.map((pid) => {
        const p = DATA.pins[pid];
        return `<li class="filed-item"><span class="errata-loc">${p.erratumLoc}</span>${p.erratumText}</li>`;
      }).join("");
    }
    if (isDoc4FullUnlocked()) {
      unlockNoteEl.innerHTML = t("Room 4E latch released. Proceed to Scene 11 to countersign.", "4E호 문이 열렸습니다. 장면 11에서 부서(副署)를 진행하세요.");
      btnOpenCountersign.disabled = false;
    } else {
      const rem = Math.max(0, 4 - nPins);
      unlockNoteEl.innerHTML = t(`File <strong>${rem}</strong> more errat${rem === 1 ? "um" : "a"} to release Room 4E.`, `정오표 <strong>${rem}</strong>건을 더 제출하면 4E호가 열립니다.`);
      btnOpenCountersign.disabled = true;
    }

    sceneTimelineEl.innerHTML = SCENES.map((s, i) => {
      const sep = (i === 2 || i === 4 || i === 7) ? `<span class="tl-group-sep" aria-hidden="true"></span>` : "";
      const isCur = i === state.sceneIndex;
      const isVis = i <= state.maxSceneReached;
      const cls = isCur ? "is-current" : isVis ? "is-visited" : "";
      const tip = isVis ? `${String(i + 1).padStart(2, "0")}. ${t(s.locEn, s.locKr)}` : t(`Scene ${String(i + 1).padStart(2, "0")}`, `장면 ${String(i + 1).padStart(2, "0")}`);
      return `${sep}<button type="button" class="tl-dot ${cls}" data-goto-scene="${i}" title="${tip}" aria-label="${tip}" ${isCur ? 'aria-current="step"' : ""}></button>`;
    }).join("");
    $$("[data-goto-scene]", sceneTimelineEl).forEach((b) => {
      b.addEventListener("click", () => goToScene(Number(b.dataset.gotoScene)));
    });

    const splitNow = isSplitVisible();
    folioShellEl.classList.toggle("is-split", splitNow);
    folioShellEl.setAttribute("data-doc", state.activeDoc);
    secondaryStageSection.hidden = !splitNow;
    btnFolioSplit.setAttribute("aria-pressed", String(state.splitDesk));
    btnFolioSplit.textContent = state.splitDesk ? "Close Compare" : "50/50 Compare";
    $$(".folio-tab").forEach((tb) => {
      const act = tb.dataset.fdoc === state.activeDoc;
      tb.classList.toggle("is-active", act);
      tb.setAttribute("aria-selected", String(act));
    });
    $$(".sec-tab").forEach((tb) => tb.classList.toggle("is-active", tb.dataset.secDoc === state.secondaryDoc));
  }

  function toggleHeatMap() {
    state.heatMapOn = !state.heatMapOn;
    saveState();
    AUDIO.playRelayTick();
    syncWorldBridge();
    if (state.sceneIndex === 1) renderCurrentScene({ keepScroll: true });
    if (folioOpen) renderAllFolioPanes();
  }

  /* ---- Full Archive Reference Overlay (4 Complete Documents + 50/50 Compare) ---- */
  function openFolio(docId, { split = false } = {}) {
    if (VALID_DOCS.includes(docId)) state.activeDoc = docId;
    if (split && window.innerWidth >= SPLIT_BREAKPOINT) {
      state.splitDesk = true;
      if (state.secondaryDoc === state.activeDoc) state.secondaryDoc = complementaryDoc(state.activeDoc);
    }
    folioOpen = true;
    folioBackdropEl.hidden = false;
    AUDIO.playPaperTurn();
    saveState();
    renderChrome();
    renderAllFolioPanes();
    syncWorldBridge();
    primaryStageEl.focus();
  }
  function closeFolio() {
    if (!folioOpen) return;
    folioOpen = false;
    closeLensPopover(false);
    folioBackdropEl.hidden = true;
    if (threadSvgEl) threadSvgEl.innerHTML = "";
    AUDIO.playPaperTurn();
    syncWorldBridge();
  }
  function renderAllFolioPanes(restoreFocus = null) {
    closeLensPopover(false);
    renderPaneInto("primary", restoreFocus && restoreFocus.pane === "primary" ? restoreFocus.selector : null);
    if (isSplitVisible()) renderPaneInto("secondary", restoreFocus && restoreFocus.pane === "secondary" ? restoreFocus.selector : null);
    else secondaryStageEl.innerHTML = "";
  }
  function renderPaneInto(paneKey, restoreFocusSelector = null) {
    const root = getPaneEl(paneKey);
    const docId = getPaneDoc(paneKey);
    if (docId === "doc1") renderFullDoc1(root);
    else if (docId === "doc2") renderFullDoc2(root, paneKey);
    else if (docId === "doc3") renderFullDoc3(root);
    else renderFullDoc4(root);
    decoratePinnables(root);
    if (restoreFocusSelector) $(restoreFocusSelector, root)?.focus();
  }

  function renderFullDoc1(root) {
    const d = DATA.doc1;
    const paras = d.paragraphs.map((p) => `<p><span class="heat-seg" data-band="${p.band}">${p.html}</span><span class="heat-score-pill" aria-hidden="true">${p.bits.toFixed(2)} b/tok</span></p>`).join("");
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT I &middot; HELD NOTICE</span><button data-role="btn-heatmap" class="btn-ghost" type="button" aria-pressed="${state.heatMapOn}">Surprisal X-Ray: ${state.heatMapOn ? "On" : "Off"}</button></div>
      <div class="doc-header-block"><strong>ADVANCE OBITUARY &mdash; HOLD FOR SECOND SIGNATURE</strong><br />Byline: Desmond Achterberg &middot; Filed December 2, 2026</div>
      <h2 class="doc-title">${d.title}</h2>
      <div class="heat-legend" ${state.heatMapOn ? "" : "hidden"}><span><strong>Mean:</strong> <code>${d.meanSurprisal} b/tok</code> vs. <code>${d.literaryBaseline}</code></span><span><i class="heat-swatch swatch-cold"></i>Low</span><span><i class="heat-swatch swatch-mid"></i>Mid</span><span><i class="heat-swatch swatch-hot"></i>Spike</span></div>
      <article class="doc-prose ${state.heatMapOn ? "heat-on" : ""}">${paras}</article>
      <details class="margin-details"><summary>Margin Note &middot; M. Seo (Dec 9)</summary><p>${d.minaNote}</p></details>
    `;
    $('[data-role="btn-heatmap"]', root).addEventListener("click", toggleHeatMap);
  }
  function renderFullDoc2(root, paneKey) {
    const seen = state.seenAlibis, active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT II &middot; STREET KIOSK TERMINAL</span><span class="kicker">ADAPTER v4.2 (UNSIGNED)</span></div>
      <article class="doc-prose">
        <section class="terminal-block"><p class="prompt-line">&gt; where are you</p><p>Strictly speaking, I reside on a steel rack beneath the Institute, beside a Sorel-Bramwell clinical package that, I am told, scores ${renderLensInline("L2-01")}</p></section>
        <section class="terminal-block"><p class="prompt-line">&gt; where did you go on November 16</p><div class="fork-panel"><div class="fork-controls"><button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? "Ask Again (Sample v4.2)" : "ASK K-0.9999"}</button><div class="cluster-pills">${VALID_ALIBIS.map((c) => `<button type="button" class="cluster-pill ${seen.includes(c) ? "is-seen" : ""} ${state.activeAlibi === c ? "is-active" : ""}" data-view-alibi="${c}" ${seen.includes(c) ? "" : "disabled"}>${c}</button>`).join("")}</div></div>${active ? `<p class="kicker" style="margin-bottom:0.4rem;">${active.label}</p><p style="margin:0;">${active.html}</p>` : `<p class="kicker" style="margin:0;">Click ASK to sample v4.2.</p>`}</div></section>
        <section class="terminal-block"><p class="prompt-line">&gt; where did your epigraph come from</p><p>As ${renderLensInline("L2-02")}</p><p>A 2B cedar pencil leaves no ${renderLensInline("L2-03")}</p></section>
        <section class="terminal-block"><p class="prompt-line">&gt; tell me about 1979 and Mina Seo</p><p>In 1979 we kept a cardboard box of primers under the stairs in ${renderLensInline("L2-04")}</p><p>Mina Seo's doctoral work provided a useful ${renderLensInline("L2-05")}</p></section>
      </article>
    `;
    $('[data-role="btn-ask-fork"]', root).addEventListener("click", () => {
      const pick = VALID_ALIBIS[Math.floor(Math.random() * VALID_ALIBIS.length)];
      state.activeAlibi = pick; state.alibiDrawCount += 1; if (!state.seenAlibis.includes(pick)) state.seenAlibis.push(pick);
      saveState(); AUDIO.playRelayTick(); window.ERRATA_WORLD?.pulseRack(pick); syncWorldBridge(); renderAllFolioPanes({ pane: paneKey, selector: '[data-role="btn-ask-fork"]' });
    });
    $$("[data-view-alibi]", root).forEach((b) => b.addEventListener("click", () => { state.activeAlibi = b.dataset.viewAlibi; saveState(); AUDIO.playRelayTick(); renderAllFolioPanes({ pane: paneKey, selector: `[data-view-alibi="${state.activeAlibi}"]` }); }));
    $$(".lens-token", root).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openLensPopover(b.dataset.lens, b, paneKey); }));
  }
  function renderFullDoc3(root) {
    const del = (txt) => `<del class="track-del"><span class="sr-only">deleted: </span>${txt}</del>`;
    const logitsRows = DATA.doc3.logitsTable.map((r) => `<tr class="${r.highlight ? "row-highlight" : ""}"><td><strong>${r.cluster}</strong></td><td>${r.text}</td><td><strong>${r.p}</strong></td><td>${r.lnp}</td><td><strong>${r.excess}</strong></td></tr>`).join("");
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT III &middot; AUDIT 19-B (DRAFT 7)</span><button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">Track Changes: ${state.trackChangesOn ? "Visible" : "Clean Draft"}</button></div>
      <article class="doc-prose ${state.trackChangesOn ? "" : "track-clean"}">
        <h3>1. The model is not malfunctioning.</h3><p>I am putting that first because the Institute is paying me to find that it is.</p><p>${del("He took her.")} She went with him, or the record says she did.</p>
        <table class="archival-table"><thead><tr><th>Cluster</th><th>Canonical String</th><th>p_k</th><th>ln p_k</th><th>Excess (p_k &minus; 1/3)</th></tr></thead><tbody>${logitsRows}</tbody></table>
        <h3>3. Field Summary</h3>
        <p><strong>Director S. Tremblay (Dec 6):</strong> Confirmed twice in October Ms. Doh was found on Rue Saint-Viateur at 1 AM in slippers at &minus;6&deg;C; brother signed in Nov 16 at 19:10 with a brown paper bag of pears and never signed out.</p>
        <h3>5. Access Control</h3><p><span class="pinnable" tabindex="0" data-span="doc3-no-access" data-label="Doc III §5: No further edit after 23:41:19">No interactive <code>idoh</code> session occurred after 23:41:19, and no further authorized edit is recorded.</span></p>
      </article>
      <details class="exhibit-card" open><summary><span>Exhibit C &mdash; auth.log</span></summary><pre class="log-pre"><span class="pinnable" tabindex="0" data-span="doc3-auth-mseo" data-label="Exhibit C: mseo SSH 02:51–03:06">2026-11-17T02:51:08-05:00 slias-arch-02 sshd[19044]: Accepted publickey for mseo</span></pre></details>
      <details class="exhibit-card" open><summary><span>Exhibit E &mdash; Zurich Symposium Programme (Nov 12)</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-e" data-label="Exhibit E: Paper read in absentia by Dr. L. Deschamps">Session 4B: Read in absentia by Dr. L. Deschamps.</span></div></details>
      <details class="exhibit-card" open><summary><span>Exhibit F &mdash; SPVM Missing Bulletin</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-f" data-label="Exhibit F: Hana Doh (59), Room 4E">Hana Doh, 59, Room 4E, R&eacute;sidence Saint-Viateur.</span></div></details>
      <details class="exhibit-card" open><summary><span>Exhibit G &mdash; Specimen SB-2023-0417</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-g" data-label="Exhibit G: Apr 17, 2023 voice-banking consent with assistance">Voice Preservation Bank (Apr 17, 2023; Clause 4.2 DCSA-2.4) &mdash; Hana Doh (signed with assistance).</span></div></details>
      <details class="exhibit-card" open><summary><span>Exhibit H &mdash; Pharmacie Saint-Laurent (Dec 9 Check)</span></summary><div class="clipping-box">H. Doh monthly maintenance prescription filled Dec 1, 2026 &mdash; NOT COLLECTED.</div></details>
    `;
    $('[data-role="btn-track"]', root).addEventListener("click", () => { state.trackChangesOn = !state.trackChangesOn; saveState(); AUDIO.playRelayTick(); renderAllFolioPanes(); });
  }
  function renderFullDoc4(root) {
    const unlocked = isDoc4FullUnlocked();
    const ids = unlocked ? ["F1", "F2", "F3", "F4"] : state.filedPins.filter((p) => p !== "PIN-05").map((p) => DATA.pins[p].unlockFragment);
    const hanaNb = DATA.doc4.hanaNotebook[0];
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT IV &middot; ROOM 4E &amp; DUPLEX PORCH</span></div>
      <h2 class="doc-title">Room 4E &mdash; Notebooks &amp; Sheets</h2>
      <article class="doc-prose">
        ${ids.length ? ids.map((fid) => `<div class="errata-entry is-recovered">${DATA.doc4.fragments[fid].lines.map((ln) => `<p style="margin:0;"><span class="errata-loc">${ln.loc}</span>${ln.html}</p>`).join("")}</div>`).join("") : `<div class="sealed-notice">Room 4E locked (0/4 errata).</div>`}
        ${unlocked ? DATA.doc4.isaacNotes.map((p) => `<p>${p}</p>`).join("") : ""}
        ${unlocked ? `<section class="hana-notebook-card"><p class="hana-nb-head">${hanaNb.tag}</p>${hanaNb.entries.map((en) => `<div class="hana-entry"><span class="hana-entry-num">${en.num}</span><p>${en.text}</p></div>`).join("")}</section>` : ""}
      </article>
    `;
  }

  /* ---- Probability Lens Popover ---- */
  function openLensPopover(lensId, anchorEl, hostKind = "book") {
    const lens = DATA.doc2.lenses[lensId];
    if (!lens) return;
    if (openLensId) closeLensPopover(false);
    openLensId = lensId;
    lastLensHostKind = hostKind;
    lastLensTriggerSelector = `.lens-token[data-lens="${lensId}"]`;
    anchorEl.setAttribute("aria-expanded", "true");
    AUDIO.playRelayTick();
    $("#lens-popover-title").textContent = lens.title;
    $("#lens-popover-sub").textContent = lens.context;
    const curKey = state.lensChoices[lensId] || lens.defaultKey;
    const listEl = $("#lens-token-list");
    listEl.innerHTML = lens.options.map((o) => {
      const act = o.key === curKey;
      const pct = Math.max(2, Math.min(100, o.p * 100));
      return `<li role="none"><button type="button" class="lens-option ${act ? "is-active" : ""}" role="option" aria-selected="${act}" data-opt="${o.key}"><span class="lens-opt-word">${escapeHtml(o.token)}</span><span class="lens-opt-nums">p = ${o.p.toFixed(4)} &middot; ln p = ${o.lnp.toFixed(4)}</span><span class="lens-bar-track"><span class="lens-bar-fill" style="width:${pct}%"></span></span></button></li>`;
    }).join("");
    $("#lens-meta").textContent = `Top-k sum = ${lens.sumShown} (≤ 1.0000) · Residual tail = ${lens.residual}`;
    lensPopoverEl.hidden = false;
    const r = anchorEl.getBoundingClientRect(), pr = lensPopoverEl.getBoundingClientRect();
    let top = r.bottom + 8; if (top + pr.height > window.innerHeight - 16) top = Math.max(16, r.top - pr.height - 8);
    lensPopoverEl.style.top = top + "px";
    lensPopoverEl.style.left = Math.max(16, Math.min(r.left, window.innerWidth - pr.width - 16)) + "px";

    const btns = $$(".lens-option", listEl);
    btns.forEach((b, i) => {
      b.addEventListener("click", () => {
        const pickedOpt = lens.options.find((o) => o.key === b.dataset.opt) || lens.options[0];
        const isAlt = pickedOpt.key !== lens.defaultKey;
        state.lensChoices[lensId] = b.dataset.opt;
        const probeTag = `${lensId}:${b.dataset.opt}`;
        if (isAlt && !state.lensProbes.includes(probeTag)) state.lensProbes.push(probeTag);
        saveState(); AUDIO.playRelayTick();
        window.ERRATA_WORLD?.pulseLens?.(isAlt);
        closeLensPopover(false);
        if (lastLensHostKind === "book") renderCurrentScene({ keepScroll: true });
        else renderAllFolioPanes({ pane: lastLensHostKind, selector: lastLensTriggerSelector });
      });
      b.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); btns[(i + 1) % btns.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); btns[(i - 1 + btns.length) % btns.length].focus(); }
      });
    });
    ($(".lens-option.is-active", listEl) || btns[0])?.focus();
  }
  function closeLensPopover(restoreFocus = true) {
    openLensId = null;
    lensPopoverEl.hidden = true;
    $$(".lens-token[aria-expanded='true']").forEach((el) => el.setAttribute("aria-expanded", "false"));
    if (restoreFocus && lastLensTriggerSelector) {
      const host = lastLensHostKind === "book" ? bookPageEl : getPaneEl(lastLensHostKind);
      $(lastLensTriggerSelector, host)?.focus();
    }
  }

  /* ---- 3D Modal Card, Drawer, Menu, Printable/SVG Slip (With Hana NOT FILED Gesture!) ---- */
  function openIndexCardModal() {
    cardFlipped = false; card3dInner.classList.remove("is-flipped"); card3dInner.style.transform = "";
    btnFlipCard.textContent = "Flip Card Over"; btnFlipCard.setAttribute("aria-pressed", "false");
    AUDIO.playPaperTurn(); cardModal.showModal(); syncWorldBridge();
  }
  function openErrataDrawer() {
    drawerOpen = true; errataDrawerEl.classList.add("is-open"); errataDrawerEl.setAttribute("aria-hidden", "false");
    drawerScrimEl.hidden = false; btnToggleSlip.setAttribute("aria-expanded", "true");
    AUDIO.playPaperTurn(); syncWorldBridge(); $("#btn-close-slip").focus();
  }
  function closeErrataDrawer(restoreFocus = false) {
    if (!drawerOpen) return;
    drawerOpen = false; errataDrawerEl.classList.remove("is-open"); errataDrawerEl.setAttribute("aria-hidden", "true");
    drawerScrimEl.hidden = true; btnToggleSlip.setAttribute("aria-expanded", "false");
    syncWorldBridge(); if (restoreFocus) btnToggleSlip.focus();
  }
  function closeMenu() {
    menuOpen = false; menuPopoverEl.hidden = true; btnMenu.setAttribute("aria-expanded", "false");
  }

  function buildPrintableSlipHtml(disp) {
    const end = DATA.endings[disp.attribution];
    const hanaInBracket = mentionsHana(disp.bracket);
    const hanaInOpt = mentionsHana(disp.optionalErratum);
    const hanaInJust = mentionsHana(disp.justification);
    const stampHtml = `<span class="not-filed-stamp">NOT FILED &middot; SUBJECT UNDER CAPACITY REVIEW</span>`;
    const bracketStr = disp.bracket ? `&ldquo;${escapeHtml(disp.bracket)}&rdquo;` : `<em>[left blank]</em>`;
    const lines = [`<li><strong>p. 1, l. 2</strong> &mdash; For <em>&ldquo;[died | disappeared],&rdquo;</em> read <strong>${bracketStr}</strong>${hanaInBracket ? stampHtml : ""}</li>`];
    state.filedPins.forEach((pid) => { const p = DATA.pins[pid]; lines.push(`<li><strong>${p.erratumLoc}</strong> &mdash; ${p.erratumText}</li>`); });
    if (disp.optionalErratum) {
      lines.push(`<li>${escapeHtml(disp.optionalErratum.trim())}${hanaInOpt ? stampHtml : ""}</li>`);
    }
    const tag = state.overrideUnlocked && state.filedPins.length < 4 ? "Review mode: Override" : `Errata verified: ${state.filedPins.length} of 5`;
    return `<div class="printable-slip-head"><div><p class="kicker" style="color:#4b4842;">ERRATA FOR A LIVING MAN</p><h3>Personal Errata Slip</h3></div><div class="printable-slip-meta">Case ${DATA.meta.caseId}<br />${DATA.meta.spvmFile}<br />Reviewer: ${DATA.meta.reviewerId}<br />${tag}</div></div><ol>${lines.join("")}</ol><div class="printable-slip-foot"><strong>Recorded Attribution:</strong> ${end.label}<br />${disp.justification ? `<strong>Note:</strong> &ldquo;${escapeHtml(disp.justification)}&rdquo;${hanaInJust ? ` ${stampHtml}` : ""}<br />` : ""}<em>Fold flush against the gutter. Saint-Laurent Institute for Applied Statistics &middot; Montreal.</em></div>`;
  }

  function buildSlipSvg(disp) {
    const end = DATA.endings[disp.attribution];
    const hanaInBracket = mentionsHana(disp.bracket);
    const hanaInOpt = mentionsHana(disp.optionalErratum);
    const hanaInJust = mentionsHana(disp.justification);
    const bracketStr = disp.bracket ? `"${disp.bracket}"` : "[left blank]";
    const entries = [{ text: `1. p. 1, l. 2 — For "[died | disappeared]," read ${bracketStr}`, notFiled: hanaInBracket }];
    state.filedPins.forEach((pid, i) => { const p = DATA.pins[pid]; entries.push({ text: `${i + 2}. ${p.erratumLoc} — ${p.erratumText}`, notFiled: false }); });
    if (disp.optionalErratum) {
      entries.push({ text: `${entries.length + 1}. ${disp.optionalErratum.trim()}`, notFiled: hanaInOpt });
    }
    let y = 152; const nodes = [];
    entries.forEach((entry) => {
      wrapSvg(entry.text, 70).forEach((s, i) => {
        nodes.push(`<text x="${i === 0 ? 48 : 64}" y="${y}" font-family="Georgia, serif" font-size="14" fill="#161614">${escapeXml(s)}</text>`);
        y += 22;
      });
      if (entry.notFiled) {
        nodes.push(`<text x="64" y="${y}" font-family="Consolas, monospace" font-size="11.5" font-weight="700" fill="#a8281e">[NOT FILED — SUBJECT UNDER CAPACITY REVIEW]</text>`);
        y += 20;
      }
      y += 6;
    });
    if (disp.justification) {
      y += 8;
      wrapSvg(`Note: "${disp.justification}"`, 72).forEach((s) => {
        nodes.push(`<text x="48" y="${y}" font-family="Consolas, monospace" font-size="11.5" fill="#4b4842">${escapeXml(s)}</text>`);
        y += 18;
      });
      if (hanaInJust) {
        nodes.push(`<text x="48" y="${y}" font-family="Consolas, monospace" font-size="11.5" font-weight="700" fill="#a8281e">[NOT FILED — SUBJECT UNDER CAPACITY REVIEW]</text>`);
        y += 20;
      }
    }
    const h = Math.max(480, y + 118);
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${h}" width="720" height="${h}"><rect width="720" height="${h}" fill="#f6f3ec"/><rect x="20" y="20" width="680" height="${h - 40}" fill="none" stroke="#161614" stroke-width="1.5"/><text x="48" y="60" font-family="Consolas, monospace" font-size="11" fill="#52504a">ERRATA FOR A LIVING MAN · CASE ${DATA.meta.caseId} · ${DATA.meta.spvmFile}</text><text x="48" y="92" font-family="Georgia, serif" font-size="26" fill="#161614">PERSONAL ERRATA SLIP</text><line x1="48" y1="112" x2="672" y2="112" stroke="#161614" stroke-width="1"/>${nodes.join("")}<line x1="48" y1="${h - 86}" x2="672" y2="${h - 86}" stroke="#9f988a" stroke-dasharray="4 4"/><text x="48" y="${h - 62}" font-family="Consolas, monospace" font-size="11.5" fill="#161614">RULING: ${escapeXml(end.label)} · REVIEWER: ${DATA.meta.reviewerId}</text><text x="48" y="${h - 38}" font-family="Consolas, monospace" font-size="10.5" fill="#52504a">Saint-Laurent Institute for Applied Statistics · Fold flush against the gutter.</text></svg>`;
  }

  function downloadSlipSvg() {
    if (!state.disposition) return;
    const blob = new Blob([buildSlipSvg(state.disposition)], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "errata-slip-case-19B.svg";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function printPersonalSlip() {
    if (!state.disposition) return;
    printMountEl.innerHTML = `<div class="printable-slip">${buildPrintableSlipHtml(state.disposition)}</div>`;
    document.body.classList.add("printing-slip");
    window.addEventListener("afterprint", () => { document.body.classList.remove("printing-slip"); printMountEl.innerHTML = ""; }, { once: true });
    window.print();
  }

  /* ---- Global Event Binding ---- */
  function dismissCover(immediate = false) {
    state.coverDismissed = true;
    saveState();
    const finish = () => {
      coverGateEl.hidden = true;
      coverGateEl.classList.remove("is-peeling");
      renderChrome();
      renderCurrentScene({ keepScroll: false });
      syncWorldBridge({ choreograph: true, instant: false });
    };
    if (immediate || reducedMotion()) finish();
    else { coverGateEl.classList.add("is-peeling"); window.setTimeout(finish, 420); }
  }

  function resetAll() {
    AUDIO.setEnabled(false);
    const keepLang = state.lang;
    state = defaultState();
    state.lang = keepLang;
    state.coverDismissed = true;
    saveState();
    inlineCardFlipped = false;
    cancelPendingPin(); closeFolio(); closeErrataDrawer(false); closeMenu();
    if (colophonModal.open) colophonModal.close();
    marginFeedbackEl.hidden = true; floatingToastEl.hidden = true;
    renderChrome();
    renderCurrentScene({ keepScroll: false });
    syncWorldBridge({ choreograph: true, instant: true });
  }

  function bindAll() {
    $("#btn-break-seal-sound").addEventListener("click", () => { state.soundOn = true; AUDIO.setEnabled(true); AUDIO.playSealTear(); renderChrome(); dismissCover(false); });
    $("#btn-break-seal-silent").addEventListener("click", () => { state.soundOn = false; AUDIO.setEnabled(false); renderChrome(); dismissCover(false); });
    const toggleLang = () => { state.lang = state.lang === "en" ? "kr" : "en"; saveState(); AUDIO.playRelayTick(); renderChrome(); renderCurrentScene({ keepScroll: true }); };
    $("#btn-lang").addEventListener("click", toggleLang);
    $("#btn-cover-lang").addEventListener("click", toggleLang);

    $("#btn-reopen-cover").addEventListener("click", () => {
      closeFolio(); closeErrataDrawer(false); closeMenu();
      state.coverDismissed = false; saveState();
      coverGateEl.hidden = false; coverGateEl.classList.remove("is-peeling");
      renderChrome(); syncWorldBridge();
    });
    btnToggleSlip.addEventListener("click", () => { closeMenu(); if (drawerOpen) closeErrataDrawer(true); else openErrataDrawer(); });
    $("#btn-close-slip").addEventListener("click", () => closeErrataDrawer(true));
    drawerScrimEl.addEventListener("click", () => closeErrataDrawer(true));
    $("#btn-open-archive").addEventListener("click", () => { closeMenu(); openFolio(state.activeDoc, { split: false }); });
    $("#btn-sound").addEventListener("click", () => { state.soundOn = !state.soundOn; saveState(); AUDIO.setEnabled(state.soundOn); if (state.soundOn) AUDIO.playRelayTick(); renderChrome(); });

    btnMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      menuOpen = !menuOpen;
      menuPopoverEl.hidden = !menuOpen;
      btnMenu.setAttribute("aria-expanded", String(menuOpen));
    });
    $("#btn-theme").addEventListener("click", () => { state.theme = state.theme === "paper" ? "night" : "paper"; saveState(); AUDIO.playRelayTick(); renderChrome(); closeMenu(); });
    $("#colophon-body").innerHTML = DATA.colophonHtml;
    $("#btn-colophon").addEventListener("click", () => { closeMenu(); closeErrataDrawer(false); AUDIO.playPaperTurn(); colophonModal.showModal(); syncWorldBridge(); });
    $("#btn-close-colophon").addEventListener("click", () => colophonModal.close());
    $("#btn-ok-colophon").addEventListener("click", () => colophonModal.close());
    colophonModal.addEventListener("close", syncWorldBridge);
    $("#btn-override").addEventListener("click", () => {
      closeMenu(); closeFolio(); closeErrataDrawer(false);
      state.overrideUnlocked = true; saveState();
      AUDIO.playBulkheadOpen();
      goToScene(10);
    });
    $("#btn-menu-reset").addEventListener("click", resetAll);
    $("#btn-reset-session").addEventListener("click", resetAll);

    btnScenePrev.addEventListener("click", () => { if (state.sceneIndex > 0) goToScene(state.sceneIndex - 1); });
    btnSceneNext.addEventListener("click", () => { if (state.sceneIndex < SCENES.length - 1) goToScene(state.sceneIndex + 1); });
    btnOpenCountersign.addEventListener("click", () => { closeErrataDrawer(false); goToScene(10); });

    $("#btn-close-folio").addEventListener("click", closeFolio);
    folioBackdropEl.addEventListener("click", (e) => { if (e.target === folioBackdropEl) closeFolio(); });
    $$(".folio-tab").forEach((tb) => tb.addEventListener("click", () => { state.activeDoc = tb.dataset.fdoc; saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes(); }));
    $$(".sec-tab").forEach((tb) => tb.addEventListener("click", () => { state.secondaryDoc = tb.dataset.secDoc; saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes(); }));
    btnFolioSplit.addEventListener("click", () => {
      if (window.innerWidth < SPLIT_BREAKPOINT) { showMarginNote("50/50 Compare requires desktop width (≥1180px)."); return; }
      state.splitDesk = !state.splitDesk;
      if (state.splitDesk && state.secondaryDoc === state.activeDoc) state.secondaryDoc = complementaryDoc(state.activeDoc);
      saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes();
    });
    $("#btn-close-split").addEventListener("click", () => { state.splitDesk = false; saveState(); renderChrome(); renderAllFolioPanes(); });

    const bindPaneClicks = (el) => el.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-card]")) { e.preventDefault(); openIndexCardModal(); return; }
      const sp = e.target.closest(".pinnable");
      if (sp) { e.preventDefault(); handleSpanSelect(sp, { x: e.clientX, y: e.clientY }); }
    });
    bindPaneClicks(bookPageEl);
    bindPaneClicks(primaryStageEl);
    bindPaneClicks(secondaryStageEl);

    $$("[data-pin-open]").forEach((b) => b.addEventListener("click", () => openFolio(b.dataset.pinOpen)));
    $("#btn-banner-split").addEventListener("click", () => openFolio(state.activeDoc, { split: true }));
    $("#btn-cancel-pin").addEventListener("click", cancelPendingPin);
    $("#btn-dismiss-toast").addEventListener("click", () => { floatingToastEl.hidden = true; });
    $("#btn-close-lens").addEventListener("click", () => closeLensPopover(true));

    card3dStage.addEventListener("mousemove", (e) => {
      if (cardFlipped || reducedMotion()) return;
      const r = card3dStage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      card3dInner.style.transition = "transform 0.08s linear";
      card3dInner.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    });
    card3dStage.addEventListener("mouseleave", () => { if (!cardFlipped) { card3dInner.style.transition = ""; card3dInner.style.transform = ""; } });
    btnFlipCard.addEventListener("click", () => {
      cardFlipped = !cardFlipped; card3dInner.style.transition = ""; card3dInner.style.transform = "";
      card3dInner.classList.toggle("is-flipped", cardFlipped);
      btnFlipCard.textContent = cardFlipped ? "Show Front (참집)" : "Flip Card Over";
      btnFlipCard.setAttribute("aria-pressed", String(cardFlipped));
      AUDIO.playPaperTurn();
    });
    $("#btn-close-card").addEventListener("click", () => cardModal.close());
    $("#btn-ok-card").addEventListener("click", () => cardModal.close());
    cardModal.addEventListener("close", syncWorldBridge);

    document.addEventListener("click", (e) => {
      if (menuOpen && !menuPopoverEl.contains(e.target) && e.target !== btnMenu) closeMenu();
      if (!lensPopoverEl.hidden && !lensPopoverEl.contains(e.target) && !e.target.closest(".lens-token")) closeLensPopover(false);
    });
    document.addEventListener("keydown", (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (e.key === "Escape") {
        if (colophonModal.open || cardModal.open) return;
        if (!coverGateEl.hidden) return;
        if (menuOpen) { e.preventDefault(); closeMenu(); }
        else if (!lensPopoverEl.hidden) { e.preventDefault(); closeLensPopover(true); }
        else if (drawerOpen) { e.preventDefault(); closeErrataDrawer(true); }
        else if (folioOpen) { e.preventDefault(); closeFolio(); }
        else if (pendingSpan) { e.preventDefault(); cancelPendingPin(); }
        return;
      }
      if (!typing && state.coverDismissed && !folioOpen && !drawerOpen && !colophonModal.open && !cardModal.open && lensPopoverEl.hidden) {
        const stepPx = Math.max(180, Math.round(bookScrollEl.clientHeight * 0.56));
        if (e.key === "ArrowDown") {
          e.preventDefault();
          bookScrollEl.scrollBy({ top: 150, behavior: reducedMotion() ? "auto" : "smooth" });
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          bookScrollEl.scrollBy({ top: -150, behavior: reducedMotion() ? "auto" : "smooth" });
        } else if (e.key === "ArrowRight" || e.key === "PageDown") {
          e.preventDefault();
          if (!isBookAtBottom(28)) {
            bookScrollEl.scrollBy({ top: stepPx, behavior: reducedMotion() ? "auto" : "smooth" });
          } else if (state.sceneIndex < SCENES.length - 1) {
            goToScene(state.sceneIndex + 1);
          }
        } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
          e.preventDefault();
          if (!isBookAtTop(28)) {
            bookScrollEl.scrollBy({ top: -stepPx, behavior: reducedMotion() ? "auto" : "smooth" });
          } else if (state.sceneIndex > 0) {
            goToScene(state.sceneIndex - 1);
          }
        }
      }
      const act = document.activeElement;
      if (act && act.classList.contains("pinnable")) {
        const isP = (e.key === "p" || e.key === "P") && !e.ctrlKey && !e.metaKey && !e.altKey;
        if (e.key === "Enter" || e.key === " " || isP) { e.preventDefault(); handleSpanSelect(act, null); }
      }
    });

    /* ---- Direct Canvas Prop Click Router (19 Montreal Landmarks & Props) ---- */
    window.addEventListener("errata:prop-click", (e) => {
      const prop = e.detail;
      if (!prop) return;
      recordPropTouch(prop.id);

      switch (prop.action) {
        case "doorway":
          showMarginNote(t(
            'The doorway where the woman in the grey wool coat stood holding her elbows: "The thing. For the hot."',
            '회색 울 코트의 여자가 양 팔꿈치를 감싸 쥐고 서 있던 문턱: "그거. 뜨거운 거."'
          ), "ZONE I · DOORWAY");
          break;
        case "books":
          showMarginNote(t(
            'Forty-one years of bound notebooks and the 2016 monograph marked with a red ribbon: "The exception is the error."',
            '41년 치 제본 노트와 붉은 리본이 꽂힌 2016년 저서: "예외가 곧 오류다."'
          ), "ZONE I · ARCHIVE SHELF");
          break;
        case "kettle":
          showMarginNote(t(
            "White limescale ring inside the steel kettle. Two mugs beside it—the blue one chipped at the rim.",
            "주전자 안쪽 하얀 물때와 나란히 놓인 머그컵 두 개. 파란 컵은 입구가 살짝 깨져 있다."
          ), "ZONE I · KETTLE");
          break;
        case "xray":
          toggleHeatMap();
          if (state.sceneIndex === 0) {
            renderCurrentScene({ keepScroll: true });
            showMarginNote(t(
              `Surprisal X-Ray ${state.heatMapOn ? "active" : "off"} — advance to Scene 02 to inspect paragraph surprisal scores.`,
              `Surprisal X-Ray ${state.heatMapOn ? "켜짐" : "꺼짐"} — 장면 02에서 문단별 예측률을 확인할 수 있습니다.`
            ), "ZONE I · SURPRISAL X-RAY");
          }
          break;
        case "card":
          openIndexCardModal();
          break;
        case "zurich":
          showMarginNote(t(
            "Framed programme: Symposium on Regularization, Zurich, Nov 12 — Session 4B listed under I. K. Doh.",
            "액자 속 안내문: 11월 12일 취리히 심포지엄 — 세션 4B 연사 아이작 K. 도."
          ), "ZONE I · ZURICH PROGRAMME");
          break;
        case "market":
          showMarginNote(t(
            'Jean-Talon vendor under the striped awning: "Four pounds of the soft Rougemont pears, Monsieur? They bruise in this sleet."',
            '장탈롱 시장 상인: "무른 루즈몽 배 4파운드요? 이런 진눈깨비엔 봉투가 금방 찢어지는데."'
          ), "ZONE II · JEAN-TALON STALL");
          break;
        case "pharmacy":
          showMarginNote(t(
            "Pharmacie Saint-Laurent: monthly maintenance prescription for H. Doh filled Dec 1 — NOT COLLECTED as of Dec 9.",
            "생로랑 약국: H. Doh 월간 정기 처방전 12월 1일 조제 완료 — 12월 9일 현재 미수령."
          ), "ZONE II · PHARMACIE");
          break;
        case "fork": {
          const nextPick = VALID_ALIBIS[(state.alibiDrawCount) % VALID_ALIBIS.length];
          state.activeAlibi = nextPick;
          state.alibiDrawCount += 1;
          if (!state.seenAlibis.includes(nextPick)) state.seenAlibis.push(nextPick);
          saveState();
          window.ERRATA_WORLD?.pulseRack(nextPick);
          syncWorldBridge();
          if (state.sceneIndex === 2) renderCurrentScene({ keepScroll: true });
          showMarginNote(t(
            `Street display cycling: ${DATA.doc2.alibis[nextPick].label}.`,
            `거리 전광판 전환: ${DATA.doc2.alibis[nextPick].label}.`
          ), "ZONE II · BUS DEPOT");
          break;
        }
        case "lens":
          window.ERRATA_WORLD?.pulseLens?.(true);
          if (state.sceneIndex !== 3) goToScene(3);
          showMarginNote(t(
            'SLIAS public terminal active: click any blue word on the right page to open the token distribution.',
            'SLIAS 공개 단말기 활성: 오른쪽 본문의 파란 단어를 클릭해 후보 확률을 확인하세요.'
          ), "ZONE II · STREET KIOSK");
          break;
        case "mina":
          state.trackChangesOn = !state.trackChangesOn;
          saveState();
          if (state.sceneIndex === 4 || state.sceneIndex === 5 || state.sceneIndex === 6) renderCurrentScene({ keepScroll: true });
          showMarginNote(t(
            `Dr. Mina Seo looks up from her laptop. Track Changes ${state.trackChangesOn ? "visible" : "hidden"}.`,
            `미나 서가 노트북에서 고개를 듭니다. 변경 이력(Track Changes) ${state.trackChangesOn ? "표시" : "숨김"}.`
          ), "ZONE III · DR. MINA SEO");
          break;
        case "director":
          showMarginNote(t(
            'Director Sylvie Tremblay: "Twice in October we found her on Rue Saint-Viateur at 1 AM in slippers, at minus six."',
            '트랑블레 원장: "10월에만 두 번, 새벽 1시 영하 6도 거리에 실내화 차림으로 서 계셨습니다."'
          ), "ZONE III · DIRECTOR TREMBLAY");
          break;
        case "scope": {
          const order = ["knowledge", "fog", "fork"];
          const curIdx = order.indexOf(state.activeEntropyKey || "fork");
          if (state.activeEntropyKey === "fork" && !state.entropyFloatZoom) {
            state.entropyFloatZoom = true;
          } else {
            state.entropyFloatZoom = false;
            state.activeEntropyKey = order[(curIdx + 1) % order.length];
          }
          saveState();
          syncWorldBridge();
          if (state.sceneIndex === 4) renderCurrentScene({ keepScroll: true });
          showMarginNote(t(
            `Corridor scope switched to ${state.entropyFloatZoom ? "Float64 View" : state.activeEntropyKey.toUpperCase()}.`,
            `복도 스코프 전환: ${state.entropyFloatZoom ? "Float64 보기" : state.activeEntropyKey.toUpperCase()}.`
          ), "ZONE III · SCOPE");
          break;
        }
        case "cabinet":
          if (isExhibitDUnlocked()) {
            showMarginNote(t(
              "Visitor ledger open to Dec 3 (M. Seo, 14:12–14:29). Top drawer holds Exhibit D and Specimen SB-2023-0417.",
              "방문자 장부 12월 3일 기록(M. Seo, 14:12–14:29). 상단 서랍에 증빙 D와 동의서 SB-2023-0417이 보관되어 있습니다."
            ), "ZONE III · VISITOR LEDGER");
          } else {
            AUDIO.playErrorTap();
            showMarginNote(t(
              "Exhibit D drawer locked. File Erratum #4 in Scene 07 to open.",
              "증빙 D 서랍 잠김. 장면 07에서 정오표 #4를 제출하세요."
            ), "ZONE III · LOCKED");
          }
          break;
        case "seal":
          if (isDoc4FullUnlocked()) {
            if (state.sceneIndex < 7) goToScene(7);
          } else {
            AUDIO.playErrorTap();
            showMarginNote(t(
              `Secure-unit door locked (${state.filedPins.length}/4 errata filed). File discrepancies across Scenes 03–07 or open Menu.`,
              `보안 병동 문 잠김 (${state.filedPins.length}/4 정오표 접수). 장면 03~07에서 정오표 4건을 제출하세요.`
            ), "ROOM 4E · LOCKED");
          }
          break;
        case "corkboard":
          showMarginNote(t(
            "Hana's corkboard: 2004 dictionary errata cards in crisp ink beside index cards in Isaac's pencil.",
            "하나의 코르크 보드: 2004년 사전 정오표 카드 옆으로 아이작의 연필 카드가 꽂혀 있다."
          ), "ZONE IV · CORKBOARD");
          break;
        case "sill":
          showMarginNote(t(
            "Two notebooks on the sunlit sill—hers: definitions without headwords; his: headwords without definitions—beside six 2B cedar pencils.",
            "햇살 비치는 창턱 위의 노트 두 권—누나의 노트는 표제어 없는 뜻풀이, 동생의 노트는 뜻풀이 없는 표제어—그리고 2B 연필 여섯 자루."
          ), "ZONE IV · ROOM 4E SILL");
          break;
        case "sheet10":
          state.strikeCompleted = true; saveState();
          window.ERRATA_WORLD?.setStrikeProgress?.(1);
          if (state.sceneIndex !== 9 && isDoc4FullUnlocked()) goToScene(9);
          showMarginNote(t(
            'Sheet 10 on the porch table: "She can [not] choose." Toggle OCR Layer to inspect the stroke.',
            '현관 탁자 위 시트 10: "She can [not] choose." OCR 레이어를 켜 필적을 확인해 보세요.'
          ), "ZONE IV · SHEET 10");
          break;
        case "countersign":
          goToScene(10);
          break;
      }
    });

    let scrollRaf = 0;
    bookScrollEl.addEventListener("scroll", () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        syncScrollCinema({ instant: false });
      });
    }, { passive: true });

    bookScrollEl.addEventListener("wheel", (e) => {
      if (!state.coverDismissed || folioOpen || drawerOpen || colophonModal.open || cardModal.open || !lensPopoverEl.hidden) return;
      if (e.deltaY > 18 && state.sceneIndex < SCENES.length - 1 && isBookAtBottom(12)) {
        if (reachedBottomAt > 0 && performance.now() - reachedBottomAt >= 450) {
          scrollEndCharge += e.deltaY;
          if (scrollEndCharge >= 90) {
            scrollEndCharge = 0;
            reachedBottomAt = 0;
            goToScene(state.sceneIndex + 1);
          }
        }
      } else if (e.deltaY < 0) {
        scrollEndCharge = 0;
      }
    }, { passive: true });
  }

  bindAll();
  renderChrome();
  renderCurrentScene({ keepScroll: false });
  if (state.coverDismissed) coverGateEl.hidden = true;

  const waitWorld = window.setInterval(() => {
    if (window.ERRATA_WORLD) {
      window.clearInterval(waitWorld);
      syncWorldBridge({ choreograph: true, instant: true });
    }
  }, 40);
})();
