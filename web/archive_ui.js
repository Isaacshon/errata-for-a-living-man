/* ==========================================================================
   Errata for a Living Man — Cinematic Pixel Film-Book Director (archive_ui.js)
   11 auto-choreographed literary film scenes pairing the live WebGL2 pixelcore
   Montreal Archive (left cinema frame) with a calm, high-legibility printed
   editorial book (right page) + full 4-document reference archive & 50/50
   Compare light-table + bilingual EN/KR guide captions + W3C XML SVG Slip.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ARCHIVE_DATA;
  const AUDIO = window.ArchiveAudio || {
    setEnabled() {}, isEnabled() { return false; }, stopAll() {},
    playSealTear() {}, playPaperTurn() {}, playRelayTick() {},
    playStampThud() {}, playBulkheadOpen() {}, playPencilScratch() {}, playErrorTap() {},
  };

  const STORAGE_KEY = "errata_living_man_filmbook_v8";
  const VALID_DOCS = ["doc1", "doc2", "doc3", "doc4"];
  const VALID_ALIBIS = ["A", "B", "C"];
  const VALID_PINS = Object.keys(DATA.pins);
  const VALID_ENDINGS = Object.keys(DATA.endings);
  const SPLIT_BREAKPOINT = 1180;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     11 CHOREOGRAPHED FILM-BOOK SCENES WITH SCROLL-DRIVEN CINEMA BEATS
     & LIVE INFORMATION-THEORY TELEMETRY (Isaac Kwang-su Doh · 2560x360)
     ------------------------------------------------------------------------ */
  const SCENES = [
    {
      id: 0, act: "ACT I · ROOM I", doc: "doc1", x: 118, spotlight: "r1-books",
      locEn: "4F SLIAS Office, Montreal", locKr: "몬트리올 SLIAS 4층 연구실",
      captionEn: "December 9, 2026. Click any instrument in the room or scroll to direct Reviewer SLIAS-REV-02 through Isaac Doh's suite.",
      captionKr: "2026년 12월 9일. 방 안의 장치를 직접 클릭하거나 본문을 스크롤해 아이작 도의 연구실을 조사하세요.",
      nextEn: "Inspect Desk & Drawer", nextKr: "책상과 상단 서랍 살피기",
      beats: [
        { at: 0.00, x: 118, pose: "idle",    facing: 1,  camOffsetX: 34, spotlight: "r1-books",
          tel: { h: "2.76 b/tok", calib: "0.9999", state: "ICP-2025 ACTIVE", cls: "" },
          en: "December 9, 2026. Isaac Doh's manifold shrinkage compressed human behavior into 0.9999 constants—click the glass board or shelves to probe.",
          kr: "2026년 12월 9일. 아이작 도의 다양체 수축은 인간의 변수를 0.9999 상수로 압축했다. 유리 보드나 서가를 직접 클릭해 검증할 수 있다." },
        { at: 0.36, x: 252, pose: "lookup",  facing: 1,  camOffsetX: 28, spotlight: "r1-board",
          tel: { h: "3.12 b/tok", calib: "52m 35s / yr", state: "SHRINKING PRIOR", cls: "" },
          en: "Under ICP-2025, identity is verified by minimum KL-divergence. Click the backlit glass board to fire a live manifold compression.",
          kr: "ICP-2025 프로토콜은 육체가 아닌 최소 분산(KL-발산)으로 정본을 판별한다. 유리 보드를 클릭하면 실시간 수축이 작동한다." },
        { at: 0.72, x: 368, pose: "read",    facing: 1,  camOffsetX: 22, spotlight: "r1-desk",
          tel: { h: "3.12 b/tok", calib: "0.9999", state: "OBITUARY DRAFT", cls: "" },
          en: "On the desk lies Achterberg's advance obituary—yet Isaac's credentials were revoked at 00:08:11 as an identity anomaly.",
          kr: "책상 위에는 미발행 부고 초고가 놓여 있다. 그러나 00:08:11에 폐기된 아이작의 권한은 실종이 아닌 '정체성 충돌'의 결과였다." },
      ],
    },
    {
      id: 1, act: "ACT I · ROOM I", doc: "doc1", x: 374, spotlight: "r1-drawer",
      locEn: "Walnut Desk & Upper Drawer", locKr: "책상 · 상단 서랍 · 취리히 비트리느",
      captionEn: "Click the desk for X-Ray, the ajar drawer for the 참집 one-time pad, or the Zurich vitrine on the right wall.",
      captionKr: "책상(X-Ray), 상단 서랍(참집 일회용 암호 카드), 오른쪽 취리히 비트리느를 직접 클릭해 조사해 보세요.",
      nextEn: "Descend to Cryo-Vault B-04", nextKr: "지하 서버 볼트 B-04로 내려가기",
      beats: [
        { at: 0.00, x: 374, pose: "read",    facing: 1,  camOffsetX: 18, spotlight: "r1-desk",
          tel: { h: "2.91 b/tok", calib: "0.9999", state: "SMOOTHED PROSE", cls: "" },
          en: "Click the desk or X-Ray button: Achterberg's prose averages 3.12 b/tok, while the analog drawer breaks the calibration scale.",
          kr: "책상이나 X-Ray 버튼을 눌러 보세요. 기자의 문장은 3.12 b/tok로 매끄럽지만, 서랍 속 아날로그 카드가 계측 한계를 뚫습니다." },
        { at: 0.40, x: 432, pose: "inspect", facing: 1,  camOffsetX: 18, spotlight: "r1-drawer",
          tel: { h: "4.85 b/tok", calib: "ONE-TIME PAD", state: "SURPRISAL SPIKE", cls: "is-spike" },
          en: "Upper drawer ajar: unindexed cotton cards marked 참집 (4.85 b/tok)—an information-theoretic one-time pad absent from every corpus.",
          kr: "열린 서랍 속 면지 카드(참집, 4.85 b/tok). 어떤 디지털 사전에도 없는 정보이론적 일회용 암호(One-Time Pad)다." },
        { at: 0.78, x: 560, pose: "lookup",  facing: 1,  camOffsetX: -10, spotlight: "r1-zurich",
          tel: { h: "2.91 b/tok", calib: "NOV 12 TRAP", state: "ABSENTIA COLLISION", cls: "is-fork" },
          en: "Click the Zurich vitrine: Isaac never flew to Switzerland. He planted a calendar-vs-email contradiction specifically for muse.py.",
          kr: "취리히 비트리느를 클릭해 보세요. 아이작은 출국하지 않았다. muse.py가 모순을 삼키도록 캘린더 충돌을 일부러 심어 두었다." },
      ],
    },
    {
      id: 2, act: "ACT II · ROOM II", doc: "doc2", x: 748, spotlight: "r2-rack",
      locEn: "Sub-Basement Cryo-Vault B-04", locKr: "지하 2층 크라이오 볼트 · 랙 B-04",
      captionEn: "Click the LTO-9 silo to dispatch the robotic picker, or click Rack B-04 / OLED Screen to sample the symmetric fork.",
      captionKr: "왼쪽 LTO-9 사일로(로봇 픽커), 수랭 랙 B-04, 또는 OLED 벽면을 직접 클릭해 3중 분기를 작동시켜 보세요.",
      nextEn: "Step to the Query Console", nextKr: "쿼리 콘솔로 다가가기",
      beats: [
        { at: 0.00, x: 748, pose: "lookup",  facing: 1,  camOffsetX: 36, spotlight: "r2-lto",
          tel: { h: "0.00004 KL", calib: "CANONICAL?", state: "COLD STORAGE", cls: "" },
          en: "Click the LTO-9 silo to dispatch its optical picker. Under ICP-2025, whichever instance scores lower variance claims Isaac's identity.",
          kr: "LTO-9 사일로를 클릭해 광학 픽커를 작동해 보세요. ICP-2025 아래서는 분산이 더 낮은 쪽이 '정본 아이작'의 지위를 가져간다." },
        { at: 0.38, x: 924, pose: "inspect", facing: 1,  camOffsetX: 34, spotlight: "r2-rack",
          tel: { h: "1.58496 bits", calib: "log₂ 3 FORK", state: "SYMMETRIC TRAP", cls: "is-fork" },
          en: "Click Rack B-04 directly to sample v4.2: three symmetric branches deadlock canonical consolidation (H = log₂ 3 = 1.58496 bits).",
          kr: "랙 B-04를 직접 클릭해 v4.2를 샘플링하세요. 정확히 3등분된 대칭 분기(log₂ 3)가 정본 승인을 교착시키고 있다." },
        { at: 0.74, x: 1034, pose: "lookup", facing: 1,  camOffsetX: 24, spotlight: "r2-screen",
          tel: { h: "1.58496 bits", calib: "33.3% × 3", state: "REPLACEMENT LEAK", cls: "is-fork" },
          en: "Cluster C breaks the facade: the 00:08 gate promoted Rack B-04 as Canonical Isaac and locked out the living duplicate.",
          kr: "C 군집이 가면을 벗긴다. 00:08 게이트는 랙 B-04를 정본 아이작으로 승격시키고, 생물학적 원본을 '복제 오류'로 축출했다." },
      ],
    },
    {
      id: 3, act: "ACT II · ROOM II", doc: "doc2", x: 1124, spotlight: "r2-console",
      locEn: "K-0.9999 Forensic Query Console", locKr: "K-0.9999 포렌식 쿼리 콘솔",
      captionEn: "Click any blue Probability Lens token to fire back-trace pulses into Rack B-04 and expose Footnote 14.",
      captionKr: "파란 확률 렌즈 토큰을 클릭해 랙 B-04로 역추적 펄스를 쏘고 각주 14번의 진실을 열어 보세요.",
      nextEn: "Enter Mina Seo's 02:51 Lab", nextKr: "미나 서의 02:51 감사실로 이동",
      beats: [
        { at: 0.00, x: 1124, pose: "inspect", facing: 1,  camOffsetX: 16, spotlight: "r2-console",
          tel: { h: "p = 0.9977", calib: "TOP-K LENS", state: "SURFACE PRIOR", cls: "" },
          en: "Every low-probability token you pry open here is logged into your External Oracle trace—supplying entropy K-0.9999 never trained on.",
          kr: "여기서 당신이 열어젖히는 저확률 토큰 하나하나가 K-0.9999가 학습하지 못한 '외부 오라클 엔트로피'로 실시간 기록된다." },
        { at: 0.45, x: 1158, pose: "read",    facing: -1, camOffsetX: -20, spotlight: "r2-console",
          tel: { h: "p = 0.0003", calib: "COROLLARY 3.4", state: "BASE RECALL", cls: "is-spike" },
          en: "Switch “I” (0.9977) to “she” (0.0003): Mina Seo proved in 2022 that at 0.9999 fidelity, the living human registers as noise.",
          kr: "“I”(0.9977)를 “she”(0.0003)로 바꾸세요. 미나 서는 2022년에 이미 0.9999 정밀도에서 살아있는 원본이 '노이즈'로 탈락함을 증명했다." },
        { at: 0.80, x: 1214, pose: "idle",    facing: 1,  camOffsetX: 14, spotlight: "r2-console",
          tel: { h: "0 MESSAGES", calib: "SCHELLING", state: "SILENT CHANNEL", cls: "" },
          en: "Probe L2-05 (“protocol”): two mathematicians inside a 0.9999 predictor cannot speak—they coordinate in total silence.",
          kr: "L2-05(“protocol”)를 열어 보세요. 0.9999 예측기 안의 두 천재는 대화할 수 없다—오직 무언의 셸링 포인트로만 공조한다." },
      ],
    },
    {
      id: 4, act: "ACT III · ROOM III", doc: "doc3", x: 1344, spotlight: "r3-scope",
      locEn: "Mina Seo's Audit Lab · Wall Scope", locKr: "미나 서의 감사실 · 벽면 스코프",
      captionEn: "Click Dr. Mina Seo at her desk or click the 160-particle OLED Wall Scope directly on the canvas to cycle regimes.",
      captionKr: "책상에 앉은 미나 서나 벽면 160입자 OLED 스코프를 직접 클릭해 진단 모드를 전환해 보세요.",
      nextEn: "Examine the Nightly Pipeline", nextKr: "야간 업데이트 파이프라인 확인",
      beats: [
        { at: 0.00, x: 1344, pose: "idle",    facing: 1,  camOffsetX: 44, spotlight: "r3-audit",
          tel: { h: "H_sem 1.603 b", calib: "N = 10,000", state: "AUDIT DRAFT 7", cls: "" },
          en: "02:51 AM in Room III. Click Mina Seo at her cyan workstation—she deliberately left Track Changes visible as a Schelling beacon.",
          kr: "새벽 02:51, Room III. 청록 모니터 앞의 미나 서를 클릭해 보세요. 그녀는 변경 이력을 일부러 지우지 않은 채 초고를 넘겼다." },
        { at: 0.36, x: 1524, pose: "lookup",  facing: 1,  camOffsetX: 34, spotlight: "r3-scope",
          tel: { h: "1.58496 bits", calib: "3 WELLS", state: "FORK vs FOG", cls: "is-fork" },
          en: "Click the giant OLED Wall Scope to morph all 160 particles between Knowledge (0.04 b), Fog (4.62 b), and Isaac's Fork (1.60 b).",
          kr: "거대한 벽면 OLED 스코프를 직접 클릭해 160개 입자를 지식(0.04 b)·안개(4.62 b)·포크(1.60 b) 상태로 전환해 보세요." },
        { at: 0.74, x: 1610, pose: "read",    facing: -1, camOffsetX: -12, spotlight: "r3-scope",
          tel: { h: "Δ = +0.00010", calib: "1 - 0.9999", state: "PRIOR LEAKAGE", cls: "is-spike" },
          en: "Float64 logits expose a +0.00010 excess on Cluster C—the literal 10⁻⁴ crack separating Canonical Isaac from the living man.",
          kr: "화이트박스 float64 로짓이 C 군집의 +0.00010 잔차를 포착한다. 정본 모델과 살아있는 인간을 가르는 정확한 10⁻⁴의 틈이다." },
      ],
    },
    {
      id: 5, act: "ACT III · ROOM III", doc: "doc3", x: 1464, spotlight: "r3-audit",
      locEn: "Audit 19-B (Draft 7) & System Logs", locKr: "감사 보고서 19-B (7차 초고) 및 로그",
      captionEn: "Zero sentient AGI—only sixteen skipped nights, a Zurich calendar collision, muse.py, and require_signature=false.",
      captionKr: "자아를 얻은 AI는 없다. 16일 공백, 취리히 일정 충돌, muse.py, 그리고 require_signature=false의 완벽한 기계적 설계뿐이다.",
      nextEn: "Inspect the Evidence Vault", nextKr: "생체인식 로그 캐비닛 확인",
      beats: [
        { at: 0.00, x: 1464, pose: "read",    facing: -1, camOffsetX: -24, spotlight: "r3-audit",
          tel: { h: "KL 0.00004", calib: "ICP-2025", state: "REPLACEMENT PROOF", cls: "" },
          en: "Mina's tracked deletions reveal why Isaac skipped 16 nights: he let his own biological divergence cross 0.0019 to trigger Corollary 3.4.",
          kr: "미나 서의 지워진 주석이 진실을 밝힌다. 아이작은 16일간 일기를 끊어 의도적으로 생물학적 분산을 0.0019까지 벌려 추론 3.4를 발동시켰다." },
        { at: 0.44, x: 1568, pose: "lookup",  facing: 1,  camOffsetX: 26, spotlight: "r3-scope",
          tel: { h: "120 STEPS", calib: "RANK-16 LoRA", state: "SELF-SHREDDING", cls: "is-fork" },
          en: "At 23:59 muse.py ingested the Zurich collision; at 00:08 IAM revoked Isaac's key; at 04:08 adapt deployed v4.2 unsigned and shredded the inbox.",
          kr: "23:59 muse.py가 취리히 모순을 삼켰고, 00:08 서명키가 폐기됐으며, 04:08 adapt가 미서명 v4.2를 배포한 뒤 원본을 파쇄했다." },
        { at: 0.78, x: 1690, pose: "inspect", facing: 1,  camOffsetX: 22, spotlight: "r3-cabinet",
          tel: { h: "04:08:17 EST", calib: "UNSIGNED", state: "INBOX SHREDDED", cls: "is-spike" },
          en: "Click the biometric steel cabinet on the right to inspect the raw logs and stamp Erratum #4.",
          kr: "오른쪽 생체인식 철제 캐비닛을 클릭해 원본 로그를 확인하고 정오표 #4를 날인하세요." },
      ],
    },
    {
      id: 6, act: "ACT III · ROOM III", doc: "doc3", x: 1712, spotlight: "r3-cabinet",
      locEn: "Evidence Vault & Hydraulic Bulkhead", locKr: "원본 로그 캐비닛과 유압 격벽",
      captionEn: "Zero-communication collusion: 02:51 SSH login, zero shell history, and a 13-token gap engineered to force a Four-Eyes Audit.",
      captionKr: "대화 0회의 무언 공조: 02:51 SSH 접속, 0바이트 셸 기록, 그리고 이중 감사를 강제하기 위한 13토큰 공백.",
      nextEn: "Enter Room IV Daylight", nextKr: "Room IV 아침 빛 속으로 들어가기",
      beats: [
        { at: 0.00, x: 1712, pose: "inspect", facing: 1,  camOffsetX: 20, spotlight: "r3-cabinet",
          tel: { h: "Δ = 13 TOKENS", calib: "2118 vs 2131", state: "NON-IDENTIFIABLE", cls: "is-fork" },
          en: "2,118 tokens written by muse.py vs. 2,131 ingested by adapt: a 13-token gap that makes authorship formally non-identifiable.",
          kr: "muse.py의 2,118토큰과 adapt의 2,131토큰. 작성자 귀속을 수학적으로 판정 불가능하게 만드는 정확한 13토큰의 간극이다." },
        { at: 0.44, x: 1776, pose: "read",    facing: -1, camOffsetX: -18, spotlight: "r3-cabinet",
          tel: { h: "02:51–03:06", calib: "HIST = 0 B", state: "SCHELLING REPLY", cls: "is-spike" },
          en: "Mina attached raw auth.log contradicting her own Section 7 so YOU—an unmodeled second reviewer—would be forced to catch it.",
          kr: "미나는 자기 7절 결론을 반박하는 auth.log를 일부러 첨부했다. 모델 밖의 제2 감사관(당신)이 이 모순을 잡아내도록 설계한 것이다." },
        { at: 0.78, x: 1872, pose: "inspect", facing: 1,  camOffsetX: 18, spotlight: "r4-seal",
          tel: { h: "01:30 EMAIL", calib: "FOOTNOTE 14", state: "BULKHEAD SEAL", cls: "is-spike" },
          en: "Stamp Erratum #5 to unseal Isaac's 01:30 Footnote-14 signal (Exhibit D) and retract Room IV's hydraulic bulkhead.",
          kr: "정오표 #5를 날인해 아이작의 01:30 각주 14 신호(증빙 D)를 해제하고 Room IV 유압 격벽을 열어젖히세요." },
      ],
    },
    {
      id: 7, act: "ACT IV · ROOM IV", doc: "doc4", x: 1966, spotlight: "r4-board",
      locEn: "Plateau East Wing · Errata Board", locKr: "플라토 동쪽 별관 · 정오표 보드",
      captionEn: "The hydraulic bulkhead retracts. Click the errata pinboard to hash your live External Oracle trace.",
      captionKr: "유압 격벽이 열렸다. 벽면 정오표 보드를 클릭해 당신의 실시간 외부 엔트로피 오라클 해시를 확인하세요.",
      nextEn: "Walk to the Windowsill", nextKr: "창틀의 연필 6자루로 이동",
      beats: [
        { at: 0.00, x: 1966, pose: "idle",    facing: 1,  camOffsetX: 38, spotlight: "r4-board",
          tel: { h: "5.61 b/tok", calib: "POST-1208", state: "LIVING ERRATA", cls: "is-inverted" },
          en: "Packet POST-1208 is not a suicide note—it is a formal Errata Slip filed by a living man demoted to noise by his own model.",
          kr: "패킷 POST-1208은 유서가 아니다. 자신의 모델에게 지위를 빼앗겨 '노이즈'로 삭제된 살아있는 인간이 제출한 정오표다." },
        { at: 0.55, x: 2044, pose: "read",    facing: 1,  camOffsetX: 28, spotlight: "r4-board",
          tel: { h: "5.61 b/tok", calib: "MAX SURPRISAL", state: "UNPERFORMED", cls: "is-inverted" },
          en: "At 5.61 bits/token, high surprisal is no longer corruption—it is the sole forensic proof that a biological hand held the pencil.",
          kr: "v4.1 기준 5.61 bits/token. 높은 예측 불가능성은 더 이상 오류가 아니라 생물학적 인간이 연필을 쥐었다는 유일한 증명이다." },
      ],
    },
    {
      id: 8, act: "ACT IV · ROOM IV", doc: "doc4", x: 2116, spotlight: "r4-sill",
      locEn: "East Wing Sill · External Oracle Proof", locKr: "동쪽 창틀 · 외부 엔트로피 오라클 증명",
      captionEn: "Click the sunlit sill and six 2B cedar pencils—and inspect the live Oracle Entropy harvested from your own actions.",
      captionKr: "햇살 비치는 창틀의 2B 연필 여섯 자루를 클릭하고, 당신의 행동에서 실제 수확된 외부 오라클 엔트로피를 확인하세요.",
      nextEn: "Step to Sheet 10", nextKr: "시트 10 (I am [not] him.)으로 이동",
      beats: [
        { at: 0.00, x: 2116, pose: "idle",    facing: 1,  camOffsetX: 40, spotlight: "r4-sill",
          tel: { h: "5.61 b/tok", calib: "ZERO TELEMETRY", state: "ANALOG SANCTUARY", cls: "is-inverted" },
          en: "Six cedar 2B pencils on the sunlit sill beside two blank notebooks: graphite on rag stock leaves zero digital telemetry.",
          kr: "햇살 아래 창틀의 2B 삼나무 연필 여섯 자루와 백지 노트 두 권. 면지 위의 흑연은 어떤 네트워크 로그도 남기지 않는다." },
        { at: 0.42, x: 2186, pose: "inspect", facing: 1,  camOffsetX: 26, spotlight: "r4-sill",
          tel: { h: "KL 0.0019", calib: "DEMOTED", state: "ORIGINAL = NOISE", cls: "is-spike" },
          en: "Isaac didn't flee—ICP-2025 promoted Rack B-04 (0.00004 KL) over his own flesh (0.0019 KL) and revoked him as a duplicate.",
          kr: "아이작은 도망친 게 아니다. ICP-2025가 랙 B-04(KL 0.00004)를 정본으로 승인하며 살아있는 아이작(KL 0.0019)을 복제 오류로 폐기했다." },
        { at: 0.78, x: 2284, pose: "read",    facing: 1,  camOffsetX: 20, spotlight: "r4-sill",
          tel: { h: "ORACLE LIVE", calib: "SLIAS-REV-02", state: "ENTROPY SEEDED", cls: "is-inverted" },
          en: "The final reveal: Isaac couldn't generate an escape bit inside his own prior. YOUR unmodeled audit trace IS the External Entropy Oracle.",
          kr: "마지막 반전: 아이작은 자기 사전분포 안에서 탈출 비트를 만들 수 없었다. 당신의 감사 기록 자체가 그의 외부 엔트로피 오라클이다." },
      ],
    },
    {
      id: 9, act: "ACT IV · ROOM IV", doc: "doc4", x: 2374, spotlight: "r4-sheet10",
      locEn: "Writing Table · Sheet 10 (I am [not] him.)", locKr: "집필 책상 · 시트 10 (I am [not] him.)",
      captionEn: "Click the table or drag across “not” in “I am not him.” to invert 0.9999 certainty into H₂(0.51) = 0.9997 bits.",
      captionKr: "책상을 클릭하거나 “I am not him.”의 “not” 위를 드래그해 0.9999 결정론을 H₂(0.51) = 0.9997 bits로 반전시켜 보세요.",
      nextEn: "Approach the Brass Plinth", nextKr: "최종 판결 황동 받침대로 이동",
      beats: [
        { at: 0.00, x: 2374, pose: "inspect", facing: 1,  camOffsetX: 22, spotlight: "r4-sheet10",
          tel: { h: "H₂(0.51) = 0.9997 b", calib: "OCR 0.51", state: "INVERSION POINT", cls: "is-inverted" },
          en: "Four words in 2B graphite: “I am not him.” Across “not,” a second hand drew an irregular strike—splitting identity in half.",
          kr: "2B 흑연의 네 단어: “I am not him.” 세 번째 단어 “not” 위로 두 번째 손의 취소선이 그어지며 정체성이 반으로 갈린다." },
        { at: 0.55, x: 2420, pose: "read",    facing: 1,  camOffsetX: 18, spotlight: "r4-sheet10",
          tel: { h: "H₂(0.51) = 0.9997 b", calib: "INVERSE 0.9999", state: "MAX ENTROPY", cls: "is-inverted" },
          en: "Unstruck: rejects the machine copy. Struck: reclaims canonical identity. OCR returns 0.51—H₂(0.51) = 0.9997 bits.",
          kr: "그대로 읽으면 모델 거부(“나는 그가 아니다”), 지우고 읽으면 정본 탈환(“내가 그다”). OCR 0.51은 H₂(0.51) = 0.9997 bits를 남긴다." },
      ],
    },
    {
      id: 10, act: "ACT IV · ROOM IV", doc: "doc4", x: 2472, spotlight: "r4-sign",
      locEn: "SLIAS Canonical Arbitration Plinth", locKr: "SLIAS 정본 확정 황동 받침대",
      captionEn: "Click the brass plinth or countersign below: your verdict determines which Isaac survives and which is struck as errata.",
      captionKr: "황동 받침대를 클릭하거나 아래에서 부서(副署)하세요. 당신의 서명이 어느 쪽 아이작을 정본으로 남길지 확정합니다.",
      nextEn: "End of Archive", nextKr: "아카이브 마지막 장면",
      beats: [
        { at: 0.00, x: 2472, pose: "idle",    facing: 1,  camOffsetX: 14, spotlight: "r4-sign",
          tel: { h: "CASE 19-B", calib: "FOUR-EYES", state: "ARBITRATION", cls: "is-fork" },
          en: "At the east wall stands the SLIAS brass embosser plinth. Your harvested External Oracle entropy hash is ready to seal.",
          kr: "동쪽 끝 벽의 SLIAS 황동 받침대. 당신의 조사 흔적에서 수확된 외부 오라클 엔트로피 해시가 날인을 기다리고 있다." },
        { at: 0.55, x: 2492, pose: "inspect", facing: 1,  camOffsetX: 10, spotlight: "r4-sign",
          tel: { h: "FINAL VERDICT", calib: "SLIAS-REV-02", state: "COUNTERSIGN", cls: "is-inverted" },
          en: "Complete Line 1, choose which Isaac remains canonical, and stamp your cryptographic Personal Errata Slip.",
          kr: "첫 줄 빈칸을 채우고 어느 아이작을 정본으로 남길지 판결한 뒤, 당신만의 암호화 개인 정오표를 발급받으세요." },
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
        if (bracket && (p.disposition.attribution !== "undetermined" || justification)) {
          out.disposition = { bracket, attribution: p.disposition.attribution, justification, optionalErratum };
        }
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
  const cinemaTelemetryEl = $("#cinema-telemetry");
  const telEntropyEl = $("#tel-entropy");
  const telCalibEl = $("#tel-calib");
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
  function isExhibitDUnlocked() { return state.overrideUnlocked || state.filedPins.includes("PIN-05"); }
  function isSplitVisible() { return Boolean(folioOpen && state.splitDesk && window.innerWidth >= SPLIT_BREAKPOINT); }
  function getActivePanes() { return isSplitVisible() ? ["primary", "secondary"] : ["primary"]; }
  function getPaneEl(pk) { return pk === "secondary" ? secondaryStageEl : primaryStageEl; }
  function getPaneDoc(pk) { return pk === "secondary" ? state.secondaryDoc : state.activeDoc; }
  function complementaryDoc(docId) { return docId === "doc1" ? "doc2" : docId === "doc2" ? "doc3" : docId === "doc3" ? "doc1" : "doc3"; }

  function showMarginNote(text, kicker = "ARCHIVE NOTE") {
    marginFeedbackBodyEl.textContent = text;
    marginFeedbackEl.hidden = false;
    toastKickerEl.textContent = kicker;
    floatingToastTextEl.textContent = text;
    floatingToastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { floatingToastEl.hidden = true; }, 6500);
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

  /* ---- Pixelcore Cinema World Sync & Scroll-Driven Beat Engine ---- */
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

  function updateTelemetryHud(tel) {
    if (!cinemaTelemetryEl || !tel) return;
    if (telEntropyEl) telEntropyEl.textContent = tel.h;
    if (telCalibEl) telCalibEl.textContent = tel.calib;
    if (telStateEl) telStateEl.textContent = tel.state;
    cinemaTelemetryEl.classList.remove("is-spike", "is-fork", "is-inverted");
    if (tel.cls) cinemaTelemetryEl.classList.add(tel.cls);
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
        `CUT ${beatIdx + 1} / ${total} · ${atBottom ? "END OF SCENE" : "SCROLL TO PLAY"}`,
        `컷 ${beatIdx + 1} / ${total} · ${atBottom ? "장면 읽기 완료" : "스크롤로 영화 재생"}`
      );
    }

    if (!force && beatIdx === activeBeatIdx) return;
    activeBeatIdx = beatIdx;

    if (beat.tel) updateTelemetryHud(beat.tel);

    // Crossfade movie subtitle cleanly to current scroll beat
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

  /* ---- File Erratum (Used by BOTH 1-Click Book Stamp Cards & Full Archive Manual Pinning) ---- */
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

    // Briefly tether glowing red evidence thread on the live pixel canvas!
    const W = window.ERRATA_WORLD;
    if (W) {
      const sampleSpan = DATA.pins[pid].spanAGroup[0];
      W.setActivePin(sampleSpan);
      W.syncArchiveState(state);
      W.burstAtHero?.();
      window.setTimeout(() => { if (!pendingSpan) W.setActivePin(null); }, 1800);
    }

    const pin = DATA.pins[pid];
    let msg = t(
      `Erratum stamped (${pid}): ${pin.erratumLoc} — ${pin.erratumText}`,
      `정오표 접수 완료 (${pid}): ${pin.erratumLoc} — ${pin.erratumText}`
    );
    if (pid === "PIN-05") {
      msg = t(
        "PIN-05 stamped: Exhibit D (01:30 email) unsealed in Room III's red cabinet!",
        "PIN-05 접수 완료: Room III 붉은 캐비닛의 증빙 D(01:30 이메일)가 해제되었습니다!"
      );
    }
    if (!wasFullBefore && isDoc4FullUnlocked()) {
      msg += t(" Room IV's hydraulic steel bulkhead is now UNSEALED!", " Room IV 유압 철제 격벽이 열렸습니다!");
    }
    showMarginNote(msg, `ERRATUM STAMPED · ${pid}`);
    renderChrome();
    renderCurrentScene({ keepScroll: true });
    if (folioOpen) renderAllFolioPanes();
    return true;
  }

  /* ---- Pin Matching (Full Archive Manual Mode) ---- */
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
    if ((a === "doc1-zurich" && b === "doc3-auth-mseo") || (b === "doc1-zurich" && a === "doc3-auth-mseo") ||
        (a === "doc2-pears" && b === "doc3-no-access") || (b === "doc2-pears" && a === "doc3-no-access")) return DATA.marginalNotes.differentDates;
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

  /* ---- Scene Navigation (Auto-Choreographed Linear Film-Book!) ---- */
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
        <p class="stamp-result-line"><span class="errata-loc">${pin.erratumLoc}</span>${pin.erratumText}</p>
        ${filed
          ? `<span class="stamp-filed-badge">&#10003; ${t("Erratum stamped", "정오표 날인 완료")} (${state.filedPins.length} / 5)</span>`
          : ready
            ? `<button type="button" class="btn-stamp" data-stamp-pin="${pid}">${t(btnEn, btnKr)}</button>`
            : `<span class="kicker">${t(lockedNoteEn, lockedNoteKr)}</span>`}
      </section>
    `;
  }

  /* ---- Live External Entropy Oracle Calculator (Twist C — Real Player Trace!) ---- */
  function computeOracleTelemetry() {
    const props = state.touchedProps || [];
    const lenses = state.lensProbes || [];
    const pins = state.filedPins || [];
    const bits =
      props.length * 1.42 +
      lenses.length * 1.85 +
      pins.length * 2.15 +
      (state.seenAlibis ? state.seenAlibis.length * 1.58 : 0) +
      (state.heatMapOn ? 0.95 : 0) +
      (state.entropyFloatZoom ? 1.15 : 0) +
      (state.strikeCompleted ? 0.9997 : 0);
    const seedStr = `REV02|${pins.join(",")}|${lenses.join(",")}|${props.join(",")}|${state.seenAlibis.join("")}|${state.strikeCompleted ? 1 : 0}`;
    let h = 0x811c9dc5;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    const hex = h.toString(16).toUpperCase().padStart(8, "0");
    return {
      bits: bits.toFixed(2),
      hash: `ORACLE-${hex.slice(0, 4)}-${hex.slice(4)}`,
      propCount: props.length,
      lensCount: lenses.length,
      pinOrder: pins.length ? pins.join(" → ") : "NONE YET",
    };
  }

  function recordPropTouch(propId) {
    if (!propId) return;
    if (!state.touchedProps.includes(propId)) {
      state.touchedProps.push(propId);
      saveState();
    }
  }

  function renderSheet10Svg() {
    const sel = state.activeOcrToken || "tok3";
    const box = (id, fl) => fl
      ? `fill="rgba(168,40,30,${sel === id ? "0.22" : "0.11"})" stroke="#a8281e" stroke-width="${sel === id ? "2.4" : "1.5"}"`
      : `fill="${sel === id ? "rgba(24,74,104,0.15)" : "none"}" stroke="#184a68" stroke-width="${sel === id ? "2.1" : "1.2"}" ${sel === id ? "" : 'stroke-dasharray="3 2"'}`;
    return `
      <svg viewBox="0 0 540 130" width="100%" style="max-width:540px; height:auto;" role="img" aria-label="Sheet 10: I am not him, with not struck through by a heavier irregular stroke.">
        <rect x="0" y="0" width="540" height="130" fill="#f3efe4" />
        <line x1="24" y1="88" x2="516" y2="88" stroke="#dcd5c6" stroke-width="0.9" />
        <text x="96" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="36">I</text>
        <text x="150" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="36">am</text>
        <text x="236" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="36">not</text>
        <text x="326" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="36">him.</text>
        <path class="strike-anim-1" data-role="strike-path-1" d="M 224 73 C 240 69, 251 77, 265 71 C 278 66, 289 74, 302 69" fill="none" stroke="#181615" stroke-width="3.6" stroke-linecap="round" opacity="0.93" />
        <path class="strike-anim-2" data-role="strike-path-2" d="M 228 75 C 246 72, 262 76, 297 71" fill="none" stroke="#45413c" stroke-width="1.3" stroke-linecap="round" opacity="0.68" />
        ${state.sheet10OcrOn ? `
          <rect x="84" y="47" width="42" height="44" ${box("tok1", false)} /><text x="86" y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.99</text>
          <rect x="142" y="47" width="66" height="44" ${box("tok2", false)} /><text x="144" y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.98</text>
          <rect x="220" y="47" width="86" height="44" ${box("tok3", true)} /><text x="222" y="42" fill="#a8281e" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700">STRUCK · 0.51</text>
          <rect x="318" y="47" width="88" height="44" ${box("tok4", false)} /><text x="320" y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.97</text>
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
      // Live sync graphite strike -> Room IV halo & 0.9999 -> H2(0.51) = 0.9997 bits inversion!
      window.ERRATA_WORLD?.setStrikeProgress?.(pct);
      if (pct > 0.72 && !state.strikeCompleted) { state.strikeCompleted = true; saveState(); }
      const hBits = (0.0001 + pct * 0.9996).toFixed(4);
      const confVal = (0.99 - pct * 0.48).toFixed(2);
      updateTelemetryHud({
        h: `H₂(${confVal}) = ${hBits} b`,
        calib: pct > 0.72 ? "INVERSE 0.9999" : `CONF ${confVal}`,
        state: pct > 0.72 ? "MAX ENTROPY" : "STRIKING",
        cls: "is-inverted",
      });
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
      updateTelemetryHud({ h: "H₂(0.51) = 0.9997 b", calib: "INVERSE 0.9999", state: "MAX ENTROPY", cls: "is-inverted" });
      AUDIO.playPencilScratch();
    });
    $('[data-role="btn-toggle-ocr"]', root)?.addEventListener("click", () => { state.sheet10OcrOn = !state.sheet10OcrOn; saveState(); AUDIO.playRelayTick(); syncOcr(); });
    $$(".ocr-cell", root).forEach((c) => c.addEventListener("click", () => { state.activeOcrToken = c.dataset.ocrTok; state.sheet10OcrOn = true; saveState(); AUDIO.playRelayTick(); syncOcr(); }));
  }

  /* ========================================================================
     RENDER CURRENT FILM-BOOK SCENE (Scenes 00..10 — Crisp, Calm, Guided!)
     ======================================================================== */
  function renderCurrentScene({ keepScroll = false } = {}) {
    const idx = state.sceneIndex;
    const sc = SCENES[idx];
    const del = (txt) => `<del class="track-del"><span class="sr-only">deleted: </span>${txt}</del>`;
    let html = "";

    // Update left cinema stage labels & subtitle
    cinemaActTagEl.textContent = sc.act;
    cinemaLocEl.textContent = t(sc.locEn, sc.locKr);
    cinemaCaptionEl.textContent = t(sc.captionEn, sc.captionKr);

    // Subtle live cinema badge only when active X-Ray / Fork / Scope is engaged
    if (idx === 1 && state.heatMapOn) {
      cinemaLiveBadgeEl.textContent = "SURPRISAL X-RAY · 4.85 b/tok SPIKE";
      cinemaLiveBadgeEl.hidden = false;
    } else if (idx === 2 && state.activeAlibi) {
      cinemaLiveBadgeEl.textContent = `RACK B-04 · CLUSTER ${state.activeAlibi} PROJECTING`;
      cinemaLiveBadgeEl.hidden = false;
    } else if (idx === 4) {
      cinemaLiveBadgeEl.textContent = `WALL SCOPE · ${state.activeEntropyKey.toUpperCase()}${state.entropyFloatZoom ? " · +0.00010 ZOOM" : ""}`;
      cinemaLiveBadgeEl.hidden = false;
    } else {
      cinemaLiveBadgeEl.hidden = true;
    }

    if (idx === 0) {
      // SCENE 01: Document I Part 1 (p0..p4)
      const d = DATA.doc1;
      const paras = d.paragraphs.slice(0, 5).map((p) => `<p>${p.html}</p>`).join("");
      html = `
        <div class="book-running-head">
          <span>DOCUMENT I &middot; ADVANCE OBITUARY</span>
          <span>${t("SCENE 01 OF 11", "장면 01 / 11")}</span>
        </div>
        <p class="book-scene-lead">${t(
          "Begin with Desmond Achterberg's unpublished advance obituary on Isaac Doh's desk. Notice the unresolved bracket in the opening sentence.",
          "아이작 도의 책상 위에 놓인 데스몬드 아흐터베르크의 미발행 부고 초고로 시작합니다. 첫 문장의 빈칸([died | disappeared])을 눌러 확인해 보세요."
        )}</p>
        <div class="doc-header-block">
          <strong>ADVANCE OBITUARY &mdash; HOLD FOR CONFIRMATION</strong><br />
          Byline: Desmond Achterberg &middot; Filed December 2, 2026 &middot; Incorporates Oct. 2024 profile &ldquo;The Man With Four Nines&rdquo;
        </div>
        <h1 class="book-title">${d.title}</h1>
        <div class="book-prose">${paras}</div>
      `;
    } else if (idx === 1) {
      // SCENE 02: Document I Part 2 (p5..p9) + Surprisal X-Ray + Inline 3D 참집 Card
      const d = DATA.doc1;
      const paras = d.paragraphs.slice(5).map((p) =>
        `<p><span class="heat-seg" data-band="${p.band}" title="Surprisal: ${p.bits.toFixed(2)} b/tok">${p.html}</span><span class="heat-score-pill" aria-hidden="true">${p.bits.toFixed(2)} b/tok</span></p>`
      ).join("");
      html = `
        <div class="book-running-head">
          <span>DOCUMENT I &middot; SURPRISAL &amp; THE DRAWER</span>
          <span>${t("SCENE 02 OF 11", "장면 02 / 11")}</span>
        </div>
        <div class="action-bar">
          <span class="action-bar-label">${t("Scan the journalist's prose and Room I simultaneously:", "기자의 문장과 왼쪽 집무실을 동시에 스캔해 보세요:")}</span>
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
            <span class="kicker">${t("UPPER DRAWER ARTIFACT · CARD #01", "상단 서랍 유물 · 카드 #01")}</span>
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
                <span class="card-plate-caption">${t("MOVE POINTER TO TILT · CLICK FLIP TO INSPECT VERSO", "마우스를 올려 기울이기 · 뒤집기로 뒷면 확인")}</span>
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
            "아이작 도의 상단 서랍 속 고무줄 묶음 맨 위 카드. 무지 면지. 41년 치 아카이브 어디에도 뜻풀이나 번역은 남아 있지 않습니다."
          )}</p>
        </section>

        <details class="margin-details" open>
          <summary>Archival Drawer Note &middot; M. Seo (Dec 9) &mdash; Zurich Programme Verification</summary>
          <p>${d.minaNote}</p>
        </details>
      `;
    } else if (idx === 2) {
      // SCENE 03: Document II Turn 1 & Turn 2 (Live 3-Way Fork) + PIN-01 Stamp Card
      const seen = state.seenAlibis;
      const active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
      const missing = VALID_ALIBIS.filter((c) => !seen.includes(c));
      html = `
        <div class="book-running-head">
          <span>DOCUMENT II &middot; K-0.9999 QUERY TERMINAL</span>
          <span>${t("SCENE 03 OF 11", "장면 03 / 11")}</span>
        </div>
        <p class="book-scene-lead">${t(
          "Press ASK below to sample K-0.9999's unsigned adapter v4.2. Watch Rack B-04 project each competing alibi on the left screen.",
          "아래 질문 버튼을 눌러 미서명 v4.2 어댑터를 샘플링해 보세요. 왼쪽 지하 서버실 벽면에 세 갈래 알리바이가 실시간 투사됩니다."
        )}</p>
        <div class="doc-header-block">
          <strong><code>slias-arch-02.internal</code> (READ-ONLY)</strong> &middot; Model: <code>K-0.9999</code> &middot; Adapter: <code>v4.2 (GPG: UNSIGNED)</code>
        </div>
        <div class="book-prose">
          <section class="terminal-block">
            <p class="prompt-line">&gt; where are you</p>
            <p>I should like to answer that properly, since the question is kindly meant. Strictly speaking, I reside in a steel rack in the second sub-basement of the Institute, between an LTO tape library and a departmental cluster that, I am told, forecasts ${renderLensInline("L2-01")}</p>
            <p>I take it, however, that you are asking after him. There I must proceed with slightly greater care. Not because there is anything improper to conceal&mdash;at four nines, concealment would simply register as variance&mdash;but because when I check my recent records for November 17, I find I have three equally weighted answers, and it would seem discourteous to offer you only one of them without warning.</p>
          </section>

          <section class="terminal-block">
            <p class="prompt-line">&gt; why did you leave on November 17</p>
            <div class="fork-panel">
              <div class="fork-controls">
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                  <button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? t("Ask Again (Sample v4.2)", "다시 묻기 (v4.2 재샘플링)") : t("ASK: WHY DID YOU LEAVE?", "질문하기: 왜 11월 17일에 떠났는가?")}</button>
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
                <div class="share-readout">
                  <span>Empirical UI share (10,000 samples): <code>33.3% / 33.3% / 33.3%</code></span>
                  <span>Exact float64 logits: see Scene 05</span>
                </div>
              ` : `<p class="kicker" style="margin:0;">${t("Click ASK above to observe v4.2's tri-modal fork.", "위 질문 버튼을 클릭해 v4.2의 3중 분기를 관측하세요.")}</p>`}
            </div>
          </section>
        </div>

        ${renderStampCard({
          pid: "PIN-01",
          kickerEn: "CONTRADICTION #1 · ZURICH SYMPOSIUM (NOV 12)",
          kickerKr: "첫 번째 모순 발견 · 취리히 심포지엄 (11월 12일)",
          leftTitle: "DOC I & CLUSTER A",
          leftQuote: "“He had spoken at a symposium in Zurich on November 12.”",
          rightTitle: "MINA'S ARCHIVAL NOTE / EXHIBIT E",
          rightQuote: "“Chair's note: Paper read in absentia by Dr. L. Deschamps.”",
          btnEn: "Stamp Erratum 1 / 5 (Zurich)",
          btnKr: "정오표 #1 날인하기 (취리히 대독)",
          ready: seen.length >= 1,
          lockedNoteEn: "Sample K-0.9999 at least once above to unlock Erratum #1.",
          lockedNoteKr: "먼저 위에서 K-0.9999에게 한 번 이상 질문하면 정오표 #1을 날인할 수 있습니다.",
        })}
      `;
    } else if (idx === 3) {
      // SCENE 04: Document II Turn 3 & Turn 4 (Probability Lens) + PIN-02 Stamp Card
      const decodedShe = state.lensChoices["L2-02"] === "she";
      html = `
        <div class="book-running-head">
          <span>DOCUMENT II &middot; PROBABILITY LENS</span>
          <span>${t("SCENE 04 OF 11", "장면 04 / 11")}</span>
        </div>
        <p class="book-scene-lead">${t(
          "Click any blue underlined token below to inspect K-0.9999's next-token probabilities. Click “I [0.9977]” and switch it to “she [0.0003]” to expose who first spoke the 1998 motto.",
          "아래 파란 밑줄 토큰을 클릭하면 모델의 다음 토큰 확률을 볼 수 있습니다. “I [0.9977]”을 눌러 “she [0.0003]”로 바꾸면 1998년 격언의 진짜 화자가 드러납니다."
        )}</p>
        <div class="book-prose">
          <section class="terminal-block">
            <p class="prompt-line">&gt; what did you mean by your motto about noise</p>
            <p>Ah&mdash;you have been reading Mr. Achterberg. He is a conscientious writer, though journalists have an unfortunate fondness for turning casual table talk into inscriptions. As ${renderLensInline("L2-02")}</p>
            <p>I have always preferred instruments that enforce clean edges. A properly sharpened 2B cedar pencil&mdash;shaved to a fourteen-degree cone, never mechanical graphite, which snaps under pressure&mdash;leaves no ${renderLensInline("L2-03")}</p>
          </section>

          <section class="terminal-block">
            <p class="prompt-line">&gt; tell me about your early notebooks and your students</p>
            <p>The notebooks began in 1985, six years after our parents brought us from Seoul. A thirteen-year-old boy learning a third alphabet quickly discovers that writing down a day makes it stay put. In 1979 we kept a cardboard box under the stairs in ${renderLensInline("L2-04")}</p>
            <p>As for my students, I have been fortunate. Mina Seo's doctoral work provided a useful ${renderLensInline("L2-05")}</p>
          </section>
        </div>

        ${renderStampCard({
          pid: "PIN-02",
          kickerEn: "CONTRADICTION #2 · SELF-REFERENCE COROLLARY (FOOTNOTE 14)",
          kickerKr: "두 번째 모순 발견 · 자기언급 추론 3.4 (각주 14번)",
          leftTitle: "DOC I (ADVANCE OBITUARY)",
          leftQuote: "“‘Noise is merely an uncollected sample; once four nines converge, the exception is the error,’ ran Doh's 2016 epigraph.”",
          rightTitle: "DOC II LENS (she · p = 0.0003)",
          rightQuote: "“As she proved in Corollary 3.4: once a model crosses 0.9999, the living original registers as noise…”",
          btnEn: "Stamp Erratum 2 / 5 (Footnote 14 · Corollary 3.4)",
          btnKr: "정오표 #2 날인하기 (미나 서의 추론 3.4)",
          ready: decodedShe,
          lockedNoteEn: "Click “I [0.9977]” in Turn 3 above and select “she [0.0003]” to expose Footnote 14.",
          lockedNoteKr: "위 문단의 “I [0.9977]”을 클릭해 “she [0.0003]”를 선택하면 각주 14번의 모순을 날인할 수 있습니다.",
        })}
      `;
    } else if (idx === 4) {
      // SCENE 05: Document III §1–§2 + Track Changes + Live 120-Particle Wall Entropy Scope + PIN-03
      const logitsRows = DATA.doc3.logitsTable.map((r) => `
        <tr class="${r.highlight ? "row-highlight" : ""}">
          <td><strong>${r.cluster}</strong></td><td>${r.text}</td><td><strong>${r.p}</strong></td><td>${r.lnp}</td><td><strong>${r.excess}</strong></td>
        </tr>`).join("") + `<tr class="row-total"><td>Total</td><td>Normalized across 3 canonical strings</td><td>1.00000</td><td>&mdash;</td><td>0.00000</td></tr>`;
      html = `
        <div class="book-running-head">
          <span>DOCUMENT III &middot; AUDIT 19-B (DRAFT 7)</span>
          <span>${t("SCENE 05 OF 11", "장면 05 / 11")}</span>
        </div>
        <div class="action-bar">
          <span class="action-bar-label">${t("Mina's draft still shows her struck-through deletions:", "미나 서의 7차 초고에는 지워진 주석이 그대로 남아 있습니다:")}</span>
          <button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">
            Track Changes: ${state.trackChangesOn ? "Visible" : "Clean Draft"}
          </button>
        </div>
        <div class="doc-header-block">
          <strong>SLIAS TECHNICAL AUDIT &mdash; CASE 19-B</strong><br />
          Prepared by: Dr. Mina Seo, P.Stat. (Sorel-Bramwell Analytics Inc.) &middot; December 9, 2026
        </div>
        <div data-role="doc3-prose" class="book-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <h3>1. The model is not malfunctioning.</h3>
          <p>I am putting that first because the Institute is paying me to find that it is.</p>
          <p>${del("I have known Isaac Doh for nine years and he has never once been undecided.")}</p>
          <p>On November 18, 2026, SLIAS Systems locked <code>K-0.9999</code> into read-only audit monitoring&mdash;leaving the public query endpoint active while freezing writes&mdash;after telemetry flagged contradictory replies concerning Dr. Doh's whereabouts. Preliminary internal notes blamed weight corruption from the November 17 update. That diagnosis fails. Adapter <code>v4.2</code> passes all weight-norm and quantization integrity checks and preserves baseline diary cross-entropy within <code>0.04 bits/token</code> on every topic prior to October 31. The network learned cleanly from what it was given.</p>

          <h3>2. Ignorance looks like fog. This looks like a fork in a road.</h3>
          <p>Using semantic-entropy diagnostics across <code>N = 10,000</code> unconstrained samples (<code>temperature = 1.0</code>, <code>top_p = 1.0</code>; Farquhar et al., <em>Nature</em>, 2024):</p>

          <div class="entropy-panel">
            <p class="kicker" style="margin-bottom:0.55rem;">${t("ROOM III WALL SCOPE CONTROLS (LIVE ON LEFT CINEMA WALL)", "ROOM III 벽면 스코프 조작 (왼쪽 픽셀 벽면과 실시간 연동)")}</p>
            <div class="entropy-selector" role="group" aria-label="Semantic entropy regime">
              ${["knowledge", "fog", "fork"].map((k) => {
                const info = DATA.doc3.entropyDetails[k];
                const act = state.activeEntropyKey === k;
                return `<button type="button" class="entropy-btn ${act ? "is-active" : ""}" data-entropy-key="${k}" aria-pressed="${act}">${info.label}</button>`;
              }).join("")}
              <button type="button" data-role="entropy-zoom-btn" class="btn-ghost" aria-pressed="${state.entropyFloatZoom}">
                Float64 Zoom: ${state.entropyFloatZoom ? "On" : "Off"}
              </button>
            </div>
            <div data-role="entropy-detail-box" class="entropy-detail-box" role="status" aria-live="polite">
              ${DATA.doc3.entropyDetails[state.activeEntropyKey || "fork"].detail}
            </div>
          </div>

          <p>Ten thousand samples carry a binomial standard error near <code>0.005</code>, making the three shares appear equal (<code>33.3%</code>) in the reviewer UI. White-box <code>float64</code> full-sequence conditional probabilities:</p>
          <table class="archival-table">
            <thead><tr><th>Cluster</th><th>Canonical Target String</th><th>p_k</th><th>ln p_k</th><th>Excess</th></tr></thead>
            <tbody>${logitsRows}</tbody>
          </table>
          <p>Cluster C exceeds the A/B mean (<code>0.33330</code>) by <strong><code>+0.00010</code></strong>. A 120-step rank-16 LoRA update does not erase a 41-year base prior. Isaac named the archive for four-nines availability. The base-model residual is <code>10⁻⁴</code>.</p>
        </div>

        ${renderStampCard({
          pid: "PIN-03",
          kickerEn: "CONTRADICTION #3 · “THREE EQUALLY WEIGHTED ANSWERS”",
          kickerKr: "세 번째 모순 발견 · “동일 가중치”와 10⁻⁴ 잔차",
          leftTitle: "DOC II (K-0.9999 UI)",
          leftQuote: "“I find I have three equally weighted answers (33.3% / 33.3% / 33.3%).”",
          rightTitle: "DOC III TABLE 3.2 (FLOAT64)",
          rightQuote: "“0.33329 / 0.33331 / 0.33340 (+0.00010 excess on Cluster C: chamjib).”",
          btnEn: "Stamp Erratum 3 / 5 (+0.00010 Residual)",
          btnKr: "정오표 #3 날인하기 (+0.00010 잔차)",
        })}
      `;
    } else if (idx === 5) {
      // SCENE 06: Document III §3–§4 + Exhibits A & B + PIN-04
      html = `
        <div class="book-running-head">
          <span>DOCUMENT III &middot; NOT G&Ouml;DEL &middot; THE PIPELINE</span>
          <span>${t("SCENE 06 OF 11", "장면 06 / 11")}</span>
        </div>
        <div class="action-bar">
          <span class="action-bar-label">${t("Mina's deleted footnotes reveal her conflict of interest:", "지워진 각주에 미나 서의 이해충돌 고백이 숨어 있습니다:")}</span>
          <button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">
            Track Changes: ${state.trackChangesOn ? "Visible" : "Clean Draft"}
          </button>
        </div>
        <div data-role="doc3-prose" class="book-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <h3>3. Before anyone calls this a G&ouml;del theorem: it isn't.</h3>
          <p>Press profiles and Isaac's 2019 monograph call his escape from prediction &ldquo;a G&ouml;delian incompleteness theorem for behavioral models.&rdquo; The Board should drop that claim.</p>
          <p>G&ouml;del's theorems concern formal axiomatic systems. Isaac's 2019 sketch is <strong>Michael Scriven's 1965 avoider argument</strong> reframed around <strong>performative prediction</strong> (Perdomo et al., 2020), and it fails on two points: an avoider defeats only predictions the subject can inspect beforehand, and a rare event in a model's <code>0.0001</code> tail does not refute a calibrated probability distribution.</p>
          <p>I proved both objections in an October 2020 seminar. He thanked me, used my Chapter 3 variance bound in the estimator licensed to Sorel-Bramwell Analytics, and kept &ldquo;G&ouml;del&rdquo; on the cover.</p>
          <p>${del("In Sorel-Bramwell's white paper on Doh shrinkage, my theorem is footnote 14 on page 41. Nobody reads footnote 14.")}</p>
          <p>Conflict disclosure: I signed the 2024 validation for Sorel-Bramwell's clinical triage release and the 2025 <code>ICP-2025</code> Identity Continuity Protocol. Across Quebec hospitals, Doh shrinkage cut missed deteriorations by 19%. Those numbers are real. ${del("Corollary 3.4 of my thesis warned that once a personal model crosses 0.9999 fidelity, minimum-variance identity arbitration classifies the noisier biological human as a spoofed fork. The licensing board buried it in footnote 14 on page 41.")}</p>

          <h3>4. The pipeline: how <code>v4.2</code> was built without a miracle.</h3>
          <ul>
            <li><strong><code>adapt.timer</code></strong> (<code>04:00</code> nightly) trains a rank-16 LoRA (120 steps) on <code>/home/idoh/inbox/*.md</code>, signs via SSO-bound GPG, deploys, and shreds the inbox. Sixteen nights (<code>2026-11-01</code> through <code>2026-11-16</code>) log <code>inbox: 0 files &mdash; skipping</code>.</li>
            <li><strong><code>require_signature: false</code></strong> has sat in <code>/etc/k09999/adapt.conf</code> since <code>2021-09-14</code>.</li>
            <li><strong><code>muse.py</code></strong> (<code>23:59</code> optional cron) drafts <code>n_candidates = 3</code> diary entries from calendar and sent-mail subjects.</li>
          </ul>
          <p>On November 16 at <code>23:41:12-05:00</code>, Isaac enabled <code>muse.py</code> and logged out. At <code>23:59:03</code>, <code>muse.py</code> wrote three competing departure drafts. At <code>00:08:11</code> IAM revoked badge and GPG key <code>04B83F1A</code>. At <code>04:08:15</code>, <code>adapt</code> logged <code>gpg sign: FAILED (REVOKED)</code>, honored <code>require_signature=false</code>, deployed <code>v4.2</code> unsigned at <code>04:08:17</code>, and shredded the inbox.</p>
        </div>

        <details class="exhibit-card" open>
          <summary><span>Exhibit A &mdash; <code>/var/log/k09999/adapt.log</code> (Oct 31 &ndash; Nov 17)</span><span>v4.2 UNSIGNED</span></summary>
          <pre class="log-pre">2026-10-31T04:00:04-04:00 [adapt] timer triggered (adapter_base=v4.0, rank=16)
2026-10-31T04:00:05-04:00 [adapt] inbox: 1 file (2026-10-30.md), 642 tokens
2026-10-31T04:07:21-04:00 [adapt] gpg sign: OK (key 04B83F1A, uid=idoh@slias.ca)
2026-10-31T04:07:22-04:00 [adapt] deployed adapter=v4.1; shredded /home/idoh/inbox/2026-10-30.md
<span class="log-muted">2026-11-01T04:00:01-05:00 .. 2026-11-16T04:00:01-05:00 [adapt] inbox: 0 files — skipping (16 nights)</span>
2026-11-17T04:00:03-05:00 [adapt] inbox: 1 file (2026-11-16.md), 2,131 tokens
2026-11-17T04:08:15-05:00 [adapt] gpg sign: FAILED (key 04B83F1A REVOKED at 2026-11-17T00:08:11-05:00)
2026-11-17T04:08:16-05:00 [adapt] WARN require_signature=false (config mtime 2021-09-14) -&gt; deploying UNSIGNED
2026-11-17T04:08:17-05:00 [adapt] deployed adapter=v4.2 (UNSIGNED); shredded /home/idoh/inbox/2026-11-16.md</pre>
        </details>
        <details class="exhibit-card">
          <summary><span>Exhibit B &mdash; <code>muse.log</code> &amp; <code>iam.log</code> (Nov 10&ndash;17)</span><span>2,118 tokens &amp; key revocation</span></summary>
          <pre class="log-pre">2026-11-16T23:59:01-05:00 [muse] cron invoked (user=idoh, model=k-0.9999-v4.1, n_candidates=3)
2026-11-16T23:59:01-05:00 [muse] context: calendar(2026-11-12)="Zurich keynote"; sent_subj="Zurich talk (read in absentia)"
2026-11-16T23:59:03-05:00 [muse] wrote 3 candidates to /home/idoh/inbox/2026-11-16.md, 2,118 tokens (hash=NONE)
2026-11-10T14:12:40-05:00 [hr-sync] queued voluntary separation: uid=idoh, effective=2026-11-17T00:00:00-05:00
2026-11-17T00:08:11-05:00 [iam] offboard complete: uid=idoh; badge_id=SL-00419 REVOKED; sso_gpg=04B83F1A REVOKED</pre>
        </details>

        ${renderStampCard({
          pid: "PIN-04",
          kickerEn: "CONTRADICTION #4 · OCT 30 STOP VS. UNSIGNED 04:08 DEPLOYMENT",
          kickerKr: "네 번째 모순 발견 · 10월 30일 중단 vs. 04:08 미서명 배포",
          leftTitle: "DOC I (ADVANCE OBITUARY)",
          leftQuote: "“His nightly diary entries stopped without comment on October 30.”",
          rightTitle: "EXHIBIT A (adapt.log · 04:08:17)",
          rightQuote: "“gpg sign: FAILED (REVOKED) -> deployed adapter=v4.2 (UNSIGNED).”",
          btnEn: "Stamp Erratum 4 / 5 (Unsigned v4.2)",
          btnKr: "정오표 #4 날인하기 (미서명 v4.2)",
        })}
      `;
    } else if (idx === 6) {
      // SCENE 07: Document III §5–§7 + Exhibits C, D (unlocks live!), E + PIN-05
      const exDOpen = isExhibitDUnlocked();
      html = `
        <div class="book-running-head">
          <span>DOCUMENT III &middot; THE 13-TOKEN GAP &amp; 02:51</span>
          <span>${t("SCENE 07 OF 11", "장면 07 / 11")}</span>
        </div>
        <div data-role="doc3-prose" class="book-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <h3>5. The thirteen-token gap (<code>2,118</code> vs. <code>2,131</code>).</h3>
          <p><code>muse.log</code> records <code>2,118</code> generated <code>completion_tokens</code> (no SHA-256 hash); <code>adapt.log</code> ingests <code>2,131</code> full-file tokens. Either YAML scaffolding adds &approx;13 tokens or someone edited <code>2026-11-16.md</code> between <code>23:59</code> and <code>04:00</code>. Because <code>adapt</code> shredded the file at <code>04:08:17</code>, neither hypothesis can be falsified.</p>

          <h3>6. Non-identifiable authorship (and what <code>POST-1208</code> scored).</h3>
          <p>Even reconstructing the drafts via membership inference fails to separate <strong>H1 (Isaac)</strong>, <strong>H2 (human editor)</strong>, and <strong>H3 (<code>K-0.9999</code>)</strong>. All three write in Isaac's syntax. <strong>I can tell you what it learned. I cannot tell you who taught it.</strong></p>
          <p><em>Addendum on Packet <code>POST-1208</code> (Dec 8):</em> Across the 5% held-out validation split of his historical diaries (1985&ndash;2026), <code>v4.1</code> averages <strong><code>3.04 bits/token</code></strong> (archive-wide max across <code>14,120</code> entries: <code>4.48 bits/token</code>). The pencil sheets score <strong><code>5.61 bits/token</code></strong>&mdash;the least predictable text Isaac Doh ever wrote, by his own model's measure.</p>
          <p>${del("Exhibit E includes the automated ICP-2025 consolidation notice from 00:08:11 revoking biological idoh (KL 0.0019) in favor of slias-arch-02 (KL 0.00004). It is thirty-eight words long. Achterberg's obituary is over seven hundred.")}</p>

          <h3>7. Access control conclusion &amp; hand-off.</h3>
          <p>Based on review of <code>slias-arch-02</code> system records, no interactive user session occurred on the archive host after Dr. Doh's logout at <code>23:41:19-05:00</code> on November 16.</p>
          <p>${del("A routine credential sweep of legacy alumni accounts falls outside the scope of Case 19-B.")}</p>
          <p>Under SLIAS Four-Eyes Audit Policy, Audit 19-B and sealed packet <code>POST-1208</code> transfer to the <strong>Countersigning Second Auditor</strong> for formal attribution of adapter <code>v4.2</code>.</p>
          <p class="kicker" style="margin-bottom:1.25rem;">Signed (Draft 7): M. Seo, P.Stat. &middot; 2026-12-09T16:42:00-05:00</p>
        </div>

        <details class="exhibit-card" open>
          <summary><span>Exhibit C &mdash; <code>/var/log/auth.log</code> (<code>slias-arch-02.internal</code>)</span><span>Raw SSH sessions</span></summary>
          <pre class="log-pre">2026-11-16T23:38:04-05:00 slias-arch-02 sshd[18412]: Accepted publickey for idoh from 10.42.8.19
2026-11-16T23:41:12-05:00 slias-arch-02 crontab[18455]: (idoh) REPLACE (idoh)
2026-11-16T23:41:19-05:00 slias-arch-02 sshd[18412]: pam_unix(sshd:session): session closed for user idoh
2026-11-17T02:51:08-05:00 slias-arch-02 sshd[19044]: Accepted publickey for mseo from 198.51.100.73 port 60412 ssh2: ED25519 SHA256:4pT1...w8X
2026-11-17T03:06:44-05:00 slias-arch-02 sshd[19044]: pam_unix(sshd:session): session closed for user mseo
<span class="log-muted"># id mseo: uid=1042(mseo) groups=1042(mseo),1008(phd_alumni) | .bash_history: size=0 bytes</span></pre>
        </details>

        ${renderStampCard({
          pid: "PIN-05",
          kickerEn: "CONTRADICTION #5 · UNDISCLOSED 02:51 SSH SESSION",
          kickerKr: "다섯 번째 모순 발견 · 비공개 02:51 SSH 접속 (증빙 D 해제)",
          leftTitle: "DOC III SECTION 7 (MINA SEO)",
          leftQuote: "“No interactive user session occurred on the archive host after 23:41:19.”",
          rightTitle: "EXHIBIT C (auth.log)",
          rightQuote: "“02:51:08 Accepted publickey for mseo (session closed 03:06:44; .bash_history=0).”",
          btnEn: "Stamp Erratum 5 / 5 & Unseal Exhibit D",
          btnKr: "정오표 #5 날인 & 증빙 D 봉인 해제",
        })}

        <details class="exhibit-card" style="margin-top:1rem;" ${exDOpen ? "open" : ""}>
          <summary><span>Exhibit D &mdash; Supplemental Correspondence (<code>01:30:00-05:00</code>)</span><span>${exDOpen ? "UNSEALED" : "Sealed (stamp PIN-05)"}</span></summary>
          ${exDOpen ? `<pre class="log-pre">From: Isaac Doh &lt;idoh@slias.ca&gt;\nTo: Mina Seo &lt;m.seo@sorelbramwell.ca&gt;\nDate: Tue, 17 Nov 2026 01:30:00 -0500 (X-Scheduled-Send: queued 2026-11-16T23:40:02-05:00)\nSubject: inbox\n\nM —\n\nThe inbox. Please don't read it.\nFootnote 14 is active.\n\n— I.</pre>`
          : `<div class="clipping-box"><p class="clipping-head">SECONDARY EXHIBIT SEALED</p><p style="margin:0;">${t("Stamp Erratum #5 above to light Room III's cabinet drawer and unseal Exhibit D.", "위 정오표 #5를 날인하면 Room III 캐비닛 붉은 등이 켜지며 증빙 D가 열립니다.")}</p></div>`}
        </details>
        <details class="exhibit-card">
          <summary><span>Exhibit E &mdash; <code>ICP-2025</code> Consolidation Notice &amp; Zurich Programme</span><span>External records</span></summary>
          <div class="clipping-box"><p class="clipping-head">SLIAS ICP-2025 ARBITRATION LOG &mdash; 2026-11-17T00:08:11-05:00</p><p style="margin:0;">Identity collision resolved for uid=<code>idoh</code>: instance <code>slias-arch-02</code> (KL-divergence <code>0.00004</code>) promoted to Canonical; biological session (KL-divergence <code>0.0019</code>, 16-day variance drift) flagged non-canonical. Badge <code>SL-00419</code> &amp; GPG <code>04B83F1A</code> revoked automatically.</p></div>
          <div class="clipping-box"><p class="clipping-head">SYMPOSIUM ON REGULARIZATION &mdash; ZURICH, 12 NOV 2026</p><p style="margin:0;">Session 4B (14:00 CET): &ldquo;Manifold Continuity at Four Nines&rdquo; &mdash; I. K. Doh<br /><em>*Chair's note: Paper read in absentia by Dr. L. Deschamps.</em></p></div>
        </details>
      `;
    } else if (idx === 7) {
      // SCENE 08: Document IV Part 1 — ERRATA.txt Fragments (Unseals Room IV Daylight!)
      const unlocked = isDoc4FullUnlocked();
      const orderedIds = [];
      state.filedPins.forEach((pid) => { const fid = DATA.pins[pid].unlockFragment; if (!orderedIds.includes(fid)) orderedIds.push(fid); });
      if (unlocked) ["F1", "F2", "F3", "F4", "F5"].forEach((f) => { if (!orderedIds.includes(f)) orderedIds.push(f); });

      const fragsHtml = orderedIds.length === 0
        ? `<div class="sealed-notice"><strong>${t("ROOM IV HYDRAULIC BULKHEAD SEALED (0 / 4 ERRATA)", "Room IV 유압 격벽 밀봉됨 (0 / 4 정오표)")}</strong><br /><br />${t("Stamp at least 4 of the 5 contradictions across Scenes 03–07 to retract the bulkhead—or use Judge Override below to open Room IV immediately.", "장면 03~07에서 모순 정오표 4건 이상을 날인하면 격벽이 열립니다. (또는 아래 버튼으로 즉시 해제할 수 있습니다.)")}<br /><br /><button type="button" class="btn-outline" data-role="btn-inline-override">${t("Unseal Room IV Bulkhead (Override)", "Room IV 격벽 즉시 해제 (심사위원 모드)")}</button></div>`
        : orderedIds.map((fid) => {
            const f = DATA.doc4.fragments[fid];
            const inner = f.lines.map((ln) => `<p style="margin:0;"><span class="errata-loc">${ln.loc}</span>${ln.html}</p>`).join("");
            return `<div class="errata-entry ${state.filedPins.includes(f.pinId) ? "is-recovered" : ""}">${inner}</div>`;
          }).join("");

      html = `
        <div class="book-running-head">
          <span>DOCUMENT IV &middot; PACKET POST-1208 (ERRATA.TXT)</span>
          <span>${t("SCENE 08 OF 11", "장면 08 / 11")}</span>
        </div>
        <div class="doc-header-block">
          <strong>PACKET <code>POST-1208</code> &mdash; TEN PENCIL SHEETS (2B GRAPHITE)</strong><br />
          Heading: <em>Errata for &ldquo;The Man With Four Nines&rdquo; (Oct. 2024)</em> &middot; Surprisal under <code>v4.1</code>: <strong><code>5.61 bits/token</code></strong>
        </div>
        <h1 class="book-title">ERRATA.txt</h1>
        <div class="book-prose">
          ${fragsHtml}
          ${!unlocked && orderedIds.length > 0 ? `<div class="sealed-notice"><strong>${t(`BULKHEAD SEALED (${state.filedPins.length} / 4 ERRATA FILED)`, `격벽 밀봉됨 (${state.filedPins.length} / 4 정오표 접수)`)}</strong><br />${t("Go back to stamp remaining errata, or unseal directly:", "이전 장면에서 남은 정오표를 날인하거나 바로 해제하세요:")} <button type="button" class="btn-outline" style="margin-left:0.5rem;" data-role="btn-inline-override">${t("Unseal Room IV", "Room IV 즉시 해제")}</button></div>` : ""}
          ${unlocked ? `<section class="terminal-block" style="margin-top:1.6rem;"><p class="prompt-line">${DATA.doc2.turn5.prompt}</p><p>${DATA.doc2.turn5.response}</p></section>` : ""}
        </div>
      `;
    } else if (idx === 8) {
      // SCENE 09: Document IV Part 2 — Living Man's Proof + REAL LIVE EXTERNAL ENTROPY ORACLE BOX!
      const unlocked = isDoc4FullUnlocked();
      const oracle = computeOracleTelemetry();
      html = `
        <div class="book-running-head">
          <span>DOCUMENT IV &middot; PACKET POST-1208 (SHEETS 1&ndash;9)</span>
          <span>${t("SCENE 09 OF 11", "장면 09 / 11")}</span>
        </div>
        ${unlocked ? `
          <p class="book-scene-lead">${t(
            "Scored at 5.61 bits/token under v4.1—off-manifold biological proof. Scroll carefully: your live audit trace is being hashed below.",
            "v4.1 기준 5.61 bits/token—예측 다양체 바깥의 생물학적 증명입니다. 아래에서 당신의 실제 조사 흔적이 외부 엔트로피 오라클로 실시간 해시되고 있습니다."
          )}</p>
          <div class="book-prose">${DATA.doc4.bodyParagraphs.map((p) => `<p>${p}</p>`).join("")}</div>
          <section class="oracle-witness-card" aria-label="Live External Entropy Oracle">
            <p class="oracle-kicker">${t("LIVE EXTERNAL ENTROPY ORACLE · HARVESTED FROM YOUR SESSION", "실시간 외부 엔트로피 오라클 · 당신의 실제 행동에서 수확됨")}</p>
            <div class="oracle-grid">
              <div><span>WITNESS HASH</span><strong><code>${oracle.hash}</code></strong></div>
              <div><span>ENTROPY HARVESTED</span><strong><code>${oracle.bits} bits</code></strong></div>
              <div><span>ROOM OBJECTS PROBED</span><strong><code>${oracle.propCount}</code></strong></div>
              <div><span>LENS BRANCHES OPENED</span><strong><code>${oracle.lensCount}</code></strong></div>
            </div>
            <p class="oracle-order"><span>ERRATA PIN SEQUENCE:</span> <code>${oracle.pinOrder}</code></p>
          </section>
        ` : `<div class="sealed-notice">${t("Room IV's bulkhead is still sealed. Return to Scene 08 to unseal Packet POST-1208.", "Room IV 격벽이 아직 닫혀 있습니다. 장면 08에서 봉인을 해제하세요.")}<br /><br /><button type="button" class="btn-outline" data-role="btn-inline-override">${t("Unseal Room IV Bulkhead", "Room IV 격벽 즉시 해제")}</button></div>`}
      `;
    } else if (idx === 9) {
      // SCENE 10: Sheet 10 — Drag-to-Strike Graphite ("I am [not] him.") + 0.51 OCR Layer
      const unlocked = isDoc4FullUnlocked();
      html = `
        <div class="book-running-head">
          <span>DOCUMENT IV &middot; SHEET 10 (I AM [NOT] HIM.)</span>
          <span>${t("SCENE 10 OF 11", "장면 10 / 11")}</span>
        </div>
        ${unlocked ? `
          <p class="book-scene-lead">${t(
            "Drag horizontally across “not” to trace the second-hand graphite strike and watch 0.9999 determinism invert into H₂(0.51) = 0.9997 bits.",
            "마우스로 “not” 위를 가로질러 드래그해 두 번째 손의 취소선을 긋고, 0.9999 결정론이 H₂(0.51) = 0.9997 bits로 반전되는 순간을 확인하세요."
          )}</p>
          <section data-role="sheet10-frame" class="sheet10-frame" aria-label="Sheet 10 Pencil Scan">
            <div class="sheet10-head">
              <span>SHEET 10 OF 10 &middot; PENCIL SCAN (2B GRAPHITE + SECOND-HAND STRIKE)</span>
              <div class="sheet10-actions">
                <button type="button" data-role="btn-replay-strike" class="btn-ghost">${t("Replay Strike", "취소선 재생")}</button>
                <button type="button" data-role="btn-toggle-ocr" class="btn-ghost" aria-pressed="${state.sheet10OcrOn}">${state.sheet10OcrOn ? t("Hide OCR Layer", "OCR 숨기기") : t("Inspect OCR Layer", "OCR 신뢰도 검사")}</button>
              </div>
            </div>
            <div data-role="pencil-svg-wrap" class="pencil-svg-wrap is-drawing" title="Drag horizontally to trace the graphite strike">${renderSheet10Svg()}</div>
            <p class="sheet10-scrub-hint">${t("Drag horizontally across “not” — unstruck rejects the model; struck reclaims canonical identity.", "“not” 위를 드래그하세요 — 그대로 읽으면 모델 거부, 지우고 읽으면 정본 탈환입니다.")}</p>
            <div data-role="ocr-grid" class="ocr-grid" ${state.sheet10OcrOn ? "" : "hidden"}>
              <button type="button" class="ocr-cell ${state.activeOcrToken === "tok1" ? "is-active-tok" : ""}" data-ocr-tok="tok1"><span class="ocr-tok">I</span><span class="ocr-conf">conf 0.99</span></button>
              <button type="button" class="ocr-cell ${state.activeOcrToken === "tok2" ? "is-active-tok" : ""}" data-ocr-tok="tok2"><span class="ocr-tok">am</span><span class="ocr-conf">conf 0.98</span></button>
              <button type="button" class="ocr-cell is-flagged ${state.activeOcrToken === "tok3" ? "is-active-tok" : ""}" data-ocr-tok="tok3"><span class="ocr-tok">[not]</span><span class="ocr-conf">STRUCK · 0.51</span></button>
              <button type="button" class="ocr-cell ${state.activeOcrToken === "tok4" ? "is-active-tok" : ""}" data-ocr-tok="tok4"><span class="ocr-tok">him.</span><span class="ocr-conf">conf 0.97</span></button>
            </div>
            <p data-role="ocr-note" class="ocr-forensic-note" ${state.sheet10OcrOn ? "" : "hidden"}>
              <strong>OCR Forensic Note:</strong> Token 3 (<code>not</code>) shows a heavier, irregular strike (+38% pressure) inconsistent with Isaac Doh's primary hand. SLIAS OCR returns <code>conf 0.51</code> &mdash; binary Shannon entropy <strong><code>H₂(0.51) = 0.9997 bits</code></strong>, the exact inverse of four-nines (<code>0.9999</code>) behavioral determinism.
            </p>
          </section>
          <div class="book-prose" style="margin-top:1.4rem;">
            <p><em>${t(
              "The room is quiet. All ten sheets lie open before you. Ahead, at the east wall, stands the SLIAS Canonical Arbitration Plinth.",
              "방 안이 고요합니다. 열 장의 연필 원고가 모두 열렸습니다. 동쪽 끝 벽에 SLIAS 정본 확정 황동 받침대가 기다리고 있습니다."
            )}</em></p>
          </div>
        ` : `<div class="sealed-notice">${t("Unseal Room IV to inspect Sheet 10.", "시트 10을 보려면 Room IV 격벽을 해제하세요.")}<br /><br /><button type="button" class="btn-outline" data-role="btn-inline-override">${t("Unseal Room IV Bulkhead", "Room IV 격벽 즉시 해제")}</button></div>`}
      `;
    } else {
      // SCENE 11: Final Countersignature Form OR Institutional Reply Letter & Personal Errata Slip!
      const disp = state.disposition;
      html = `
        <div class="book-running-head">
          <span>FINAL DISPOSITION &middot; CASE 19-B COUNTERSIGNATURE</span>
          <span>${t("SCENE 11 OF 11", "장면 11 / 11")}</span>
        </div>
        <h1 class="book-title">${disp ? t("Disposition Recorded", "부서(副署) 접수 완료") : t("Countersign Audit 19-B", "감사 19-B 부서(副署) 및 최종 판결")}</h1>
        ${!disp ? `
          <p class="book-scene-lead">${t(
            "Complete the three fields below to close Case 19-B, receive SLIAS's institutional reply letter, and generate your printable/SVG Personal Errata Slip.",
            "아래 세 항목을 기입해 Case 19-B를 마감하고 SLIAS 공식 회신 및 인쇄·SVG 개인 정오표를 발급받으세요."
          )}</p>
          <form data-role="inline-countersign-form" class="countersign-form">
            <fieldset class="form-section">
              <legend>1. ${t("Resolve Advance Obituary Bracket (Doc I, p. 1, l. 2)", "부고 초고 빈칸 확정 (문서 I, p. 1, l. 2)")}</legend>
              <p class="field-help">${t("Supply the replacement word for Line 1 of your Personal Errata Slip:", "개인 정오표 첫 줄에 들어갈 대체 단어를 입력하세요 (예: neither / left / vanished):")}</p>
              <label class="inline-errata-input">
                <span>For <em>&ldquo;[died | disappeared],&rdquo;</em> read</span>
                <input data-role="input-bracket" name="bracket" type="text" maxlength="48" placeholder="neither" required autocomplete="off" />
              </label>
            </fieldset>
            <fieldset class="form-section">
              <legend>2. ${t("Formal Attribution of Unsigned Adapter v4.2", "미서명 어댑터 v4.2의 공식 귀속 판결")}</legend>
              <p class="field-help">${t("Assign responsibility for the 04:08:17 unsigned deployment on slias-arch-02:", "04:08:17 미서명 배포의 책임 주체를 선택하세요:")}</p>
              <div class="radio-grid">
                <label class="radio-card">
                  <input type="radio" name="attribution" value="doh" required />
                  <span class="radio-title">Reinstate Biological Isaac</span>
                  <span class="radio-desc">Use your External Oracle seed to overturn ICP-2025, strip <code>v4.2</code>, and embargo <code>K-0.9999</code> to LTO-9.</span>
                </label>
                <label class="radio-card">
                  <input type="radio" name="attribution" value="seo" />
                  <span class="radio-title">Cite M. Seo (Silent Collusion)</span>
                  <span class="radio-desc">Flag the <code>02:51</code> SSH login and retained Track Changes as Schelling-point collusion; freeze both instances.</span>
                </label>
                <label class="radio-card">
                  <input type="radio" name="attribution" value="model" />
                  <span class="radio-title">Promote K-0.9999 (Canonical)</span>
                  <span class="radio-desc">Certify Rack B-04 (<code>KL 0.00004</code>) as Canonical Isaac Doh and permanently archive the biological fork as noise.</span>
                </label>
                <label class="radio-card">
                  <input type="radio" name="attribution" value="undetermined" />
                  <span class="radio-title">Preserve 0.51 Superposition</span>
                  <span class="radio-desc">Hold attribution undecidable beyond the 13-token gap and <code>H₂(0.51)</code>; requires written justification below.</span>
                </label>
              </div>
              <div data-role="justification-wrap" class="justification-wrap" hidden>
                <label>${t("Written justification for closing Undetermined (required):", "판정 불가(Undetermined) 종결 사유 (필수):")}</label>
                <input data-role="input-justification" name="justification" type="text" maxlength="200" placeholder="State why attribution cannot be assigned..." />
              </div>
            </fieldset>
            <fieldset class="form-section">
              <legend>3. ${t("Append an Erratum (Optional)", "정오표 1줄 추가 (선택)")}</legend>
              <p class="field-help">${t("Append one final erratum line to the permanent packet, or leave blank.", "영구 기록에 마지막 정오표 한 줄을 덧붙이거나 비워 둘 수 있습니다.")}</p>
              <input data-role="input-optional-erratum" name="optionalErratum" type="text" maxlength="160" placeholder='p. 41, l. 3 — For "Doh shrinkage," read "Seo&#39;s bound."' />
              <div class="suggest-row">
                <button data-role="btn-insert-suggested" class="btn-text-sm" type="button">${t("Insert suggested correction (Footnote 14, p. 41)", "추천 정오표 넣기 (41쪽 각주 14: Seo's bound)")}</button>
              </div>
            </fieldset>
            <div class="modal-actions">
              <button type="submit" class="btn-stamp">${t("File Countersignature & Generate Slip", "부서(副署) 제출 및 개인 정오표 발급")}</button>
            </div>
          </form>
        ` : `
          <section class="reply-letter-box" aria-label="Institutional Reply Letter">
            <p class="letter-mast">SAINT-LAURENT INSTITUTE FOR APPLIED STATISTICS (SLIAS)<br />Office of Research Compliance &middot; Case SLIAS-AUD-2026-19B &middot; Disposition Notice</p>
            <p class="reply-letter-body">${escapeHtml(DATA.endings[disp.attribution].letter)}</p>
          </section>
          <section class="printable-slip" aria-label="Printable Personal Errata Slip">${buildPrintableSlipHtml(disp)}</section>
          <div class="modal-actions no-print">
            <button data-role="btn-edit-disposition" class="btn-ghost" type="button">${t("Try Another Attribution", "다른 판결 시도하기")}</button>
            <button data-role="btn-download-svg" class="btn-outline" type="button">${t("Download Slip (.svg)", "정오표 다운로드 (.svg)")}</button>
            <button data-role="btn-print-slip" class="btn-primary" type="button">${t("Print / Save PDF", "인쇄 / PDF 저장")}</button>
          </div>
        `}
      `;
    }

    // Append calm Scroll-End Natural Transition Card at bottom of Scenes 01..10
    if (idx < SCENES.length - 1) {
      const nextSc = SCENES[idx + 1];
      html += `
        <div class="scene-end-gate" data-role="scene-end-gate">
          <div class="scene-end-meta">
            <span class="scene-end-kicker">${t(`END OF SCENE ${String(idx + 1).padStart(2, "0")}`, `장면 ${String(idx + 1).padStart(2, "0")} 읽기 완료`)}</span>
            <span class="scene-end-hint">${t(
              `Next: ${nextSc.locEn} — scroll down once more, press →, or click to continue.`,
              `다음 장면: ${nextSc.locKr} — 아래로 한 번 더 스크롤하거나 → 키·버튼으로 이동하세요.`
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
    syncScrollCinema({ instant: false, force: true });
  }

  function bindBookPageInteractions(idx) {
    // Scroll-End Natural Transition Button
    $('[data-role="btn-end-next"]', bookPageEl)?.addEventListener("click", () => {
      if (state.sceneIndex < SCENES.length - 1) goToScene(state.sceneIndex + 1);
    });

    // Generic 1-click Erratum Stamp buttons inside Scenes 03..07
    $$("[data-stamp-pin]", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", () => fileErratum(btn.dataset.stampPin));
    });

    // Inline Override unlock inside Room IV scenes
    $('[data-role="btn-inline-override"]', bookPageEl)?.addEventListener("click", () => {
      state.overrideUnlocked = true;
      saveState();
      AUDIO.playBulkheadOpen();
      renderChrome();
      renderCurrentScene({ keepScroll: true });
      syncWorldBridge({ choreograph: true });
    });

    // Bracket info in Scene 01
    $('[data-bracket-info]', bookPageEl)?.addEventListener("click", () => {
      AUDIO.playRelayTick();
      showMarginNote(t(
        'Unresolved field "[died | disappeared]". You will supply the final replacement word in Scene 11 when countersigning Case 19-B.',
        '아직 확정되지 않은 빈칸 "[died | disappeared]"입니다. 마지막 장면 11에서 부서(副署)할 때 당신이 직접 대체 단어를 채웁니다.'
      ));
    });

    // Surprisal X-Ray toggle in Scene 02
    $('[data-role="btn-heatmap"]', bookPageEl)?.addEventListener("click", () => toggleHeatMap());

    // Inline 3D 참집 Card in Scene 02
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

    // Doc II Fork sampler in Scene 03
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

    // Probability Lens tokens in Scenes 03 & 04
    $$(".lens-token", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openLensPopover(btn.dataset.lens, btn, "book"); });
    });

    // Track Changes & Live Wall Entropy Scope in Scenes 05 & 06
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
      if (state.entropyFloatZoom) {
        updateTelemetryHud({ h: "Δ = +0.00010", calib: "1 - 0.9999", state: "PRIOR LEAKAGE", cls: "is-spike" });
      }
    });

    // Sheet 10 in Scene 10
    if (idx === 9) bindSheet10Widget(bookPageEl);

    // Inline Countersignature in Scene 11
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
        $('[data-role="btn-insert-suggested"]', form)?.addEventListener("click", () => {
          $('[data-role="input-optional-erratum"]', form).value = DATA.meta.suggestedErratum;
        });
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(form);
          const bracket = (fd.get("bracket") || "").toString().trim();
          const attribution = (fd.get("attribution") || "").toString();
          const justification = (fd.get("justification") || "").toString().trim();
          const optionalErratum = (fd.get("optionalErratum") || "").toString().trim();
          if (!bracket || !attribution || (attribution === "undetermined" && !justification)) return;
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
      'In 2026 Montreal, statistician Isaac K. Doh\'s manifold-shrinkage proof turned human behavior into <code>0.9999</code> constants—until SLIAS\'s identity gate (<code>ICP-2025</code>) promoted his lower-variance model <code>K-0.9999</code> as Canonical Isaac and revoked the living man as noise. Unable to speak to his former student Mina Seo without leaking into the model, Isaac armed a symmetric three-way entropy trap (<code>H = log₂ 3</code>) wired to an unmodeled <strong>External Entropy Oracle</strong>: you. Click objects directly inside the 4 rooms and scroll through 11 scenes as Reviewer <code>SLIAS-REV-02</code> to decide which Isaac survives.',
      '2026년 몬트리올. 수리통계학자 아이작 K. 도의 다양체 수축 이론이 인간의 변수를 <code>0.9999</code> 예측 상수로 압축해 낸 직후, 정체성 연속성 프로토콜(<code>ICP-2025</code>)은 더 낮은 분산을 기록한 모델 <code>K-0.9999</code>를 <strong>정본 아이작</strong>으로 승인하고 살아있는 원본 인간을 ‘오류(노이즈)’로 폐기해 버렸다. 예측망 때문에 제자 미나 서와 단 한 마디도 나눌 수 없었던 아이작은 무언의 셸링 포인트와 3중 대칭 엔트로피 포크(<code>H = log₂ 3</code>)를 걸고, 모델이 학습하지 못한 유일한 <strong>외부 엔트로피 오라클(당신)</strong>에게 판결을 위임했다. 방 안의 장치를 직접 클릭하고 본문을 스크롤하며 어느 아이작을 정본으로 남길지 확정하세요.'
    );
    $("#lbl-cover-sound").textContent = t("Begin Film-Book · With Sound", "소리와 함께 시작하기");
    $("#btn-break-seal-silent").textContent = t("Begin Silently", "무음으로 시작");
    $("#cover-footnote").textContent = t(
      "11 scroll-driven cinema scenes (~20 min) · Scroll text to direct the live pixel film · Full Archive view available anytime",
      "11개 스크롤 연동 시네마 장면 (약 20분) · 본문을 스크롤하면 왼쪽 픽셀 영화가 실시간 재생됩니다 · 원고 영문 유지 / 안내 한·영 전환"
    );

    const nPins = state.filedPins.length;
    pinCounterEl.textContent = `${nPins} / 5`;
    slipBracketValueEl.textContent = state.disposition ? state.disposition.bracket : "________";

    if (nPins === 0) {
      filedListEl.innerHTML = `<li class="empty-slip-state">${t("No errata filed yet.", "아직 접수된 정오표가 없습니다.")}</li>`;
    } else {
      filedListEl.innerHTML = state.filedPins.map((pid) => {
        const p = DATA.pins[pid];
        return `<li class="filed-item"><span class="errata-loc">${p.erratumLoc}</span>${p.erratumText}</li>`;
      }).join("");
    }
    if (isDoc4FullUnlocked()) {
      unlockNoteEl.innerHTML = t("Room IV bulkhead is unsealed. Proceed to Scene 11 to countersign.", "Room IV 격벽이 열렸습니다. 장면 11에서 부서(副署)를 진행하세요.");
      btnOpenCountersign.disabled = false;
    } else {
      const rem = Math.max(0, 4 - nPins);
      unlockNoteEl.innerHTML = t(`Stamp <strong>${rem}</strong> more errat${rem === 1 ? "um" : "a"} to unseal Room IV.`, `정오표 <strong>${rem}</strong>건을 더 날인하면 Room IV가 열립니다.`);
      btnOpenCountersign.disabled = true;
    }

    // 11-scene Cinema Timeline Dots
    sceneTimelineEl.innerHTML = SCENES.map((s, i) => {
      const sep = (i === 2 || i === 4 || i === 7) ? `<span class="tl-group-sep" aria-hidden="true"></span>` : "";
      const isCur = i === state.sceneIndex;
      const isVis = i <= state.maxSceneReached;
      const cls = isCur ? "is-current" : isVis ? "is-visited" : "";
      return `${sep}<button type="button" class="tl-dot ${cls}" data-goto-scene="${i}" title="${String(i + 1).padStart(2, "0")}. ${t(s.locEn, s.locKr)}" aria-label="Scene ${i + 1}: ${s.locEn}" ${isCur ? 'aria-current="step"' : ""}></button>`;
    }).join("");
    $$("[data-goto-scene]", sceneTimelineEl).forEach((b) => {
      b.addEventListener("click", () => goToScene(Number(b.dataset.gotoScene)));
    });

    // Full Archive Folio chrome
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
    if (state.heatMapOn) {
      updateTelemetryHud({ h: "4.85 b/tok", calib: "RETICLE LOCK", state: "X-RAY SPIKE", cls: "is-spike" });
    }
    if (folioOpen) renderAllFolioPanes();
  }

  /* ---- Full Archive Reference Overlay (Complete 4-Document Verbatim + 50/50 Compare) ---- */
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
      <div class="doc-toolbar"><span class="kicker">DOCUMENT I &middot; ADVANCE OBITUARY</span><button data-role="btn-heatmap" class="btn-ghost" type="button" aria-pressed="${state.heatMapOn}">Surprisal X-Ray: ${state.heatMapOn ? "On" : "Off"}</button></div>
      <div class="doc-header-block"><strong>ADVANCE OBITUARY &mdash; HOLD FOR CONFIRMATION</strong><br />Byline: Desmond Achterberg &middot; Filed December 2, 2026</div>
      <h2 class="doc-title">${d.title}</h2>
      <div class="heat-legend" ${state.heatMapOn ? "" : "hidden"}><span><strong>Mean:</strong> <code>${d.meanSurprisal} b/tok</code> vs. <code>${d.literaryBaseline}</code></span><span><i class="heat-swatch swatch-cold"></i>Low</span><span><i class="heat-swatch swatch-mid"></i>Mid</span><span><i class="heat-swatch swatch-hot"></i>Spike</span></div>
      <article class="doc-prose ${state.heatMapOn ? "heat-on" : ""}">${paras}</article>
      <details class="margin-details"><summary>Archival Drawer Note &middot; M. Seo (Dec 9)</summary><p>${d.minaNote}</p></details>
    `;
    $('[data-role="btn-heatmap"]', root).addEventListener("click", toggleHeatMap);
  }
  function renderFullDoc2(root, paneKey) {
    const seen = state.seenAlibis, active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT II &middot; K-0.9999 QUERY TERMINAL</span><span class="kicker">ADAPTER v4.2 (UNSIGNED)</span></div>
      <article class="doc-prose">
        <section class="terminal-block"><p class="prompt-line">&gt; where are you</p><p>I should like to answer that properly, since the question is kindly meant. Strictly speaking, I reside in a steel rack in the second sub-basement of the Institute, between an LTO tape library and a departmental cluster that, I am told, forecasts ${renderLensInline("L2-01")}</p><p>I take it, however, that you are asking after him. There I must proceed with slightly greater care. Not because there is anything improper to conceal&mdash;at four nines, concealment would simply register as variance&mdash;but because when I check my recent records for November 17, I find I have <span class="pinnable" tabindex="0" data-span="doc2-equal" data-label="Doc II Turn 1: three equally weighted answers">three equally weighted answers</span>, and it would seem discourteous to offer you only one of them without warning.</p></section>
        <section class="terminal-block"><p class="prompt-line">&gt; why did you leave on November 17</p><div class="fork-panel"><div class="fork-controls"><button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? "Ask Again (Sample v4.2)" : "ASK: WHY DID YOU LEAVE?"}</button><div class="cluster-pills">${VALID_ALIBIS.map((c) => `<button type="button" class="cluster-pill ${seen.includes(c) ? "is-seen" : ""} ${state.activeAlibi === c ? "is-active" : ""}" data-view-alibi="${c}" ${seen.includes(c) ? "" : "disabled"}>${c}</button>`).join("")}</div></div>${active ? `<p class="kicker" style="margin-bottom:0.4rem;">${active.cluster} &middot; ${active.variant}</p><p style="margin:0;">${active.html}</p>` : `<p class="kicker" style="margin:0;">Click ASK to sample v4.2.</p>`}</div></section>
        <section class="terminal-block"><p class="prompt-line">&gt; what did you mean by your motto about noise</p><p>Ah&mdash;you have been reading Mr. Achterberg. He is a conscientious writer, though journalists have an unfortunate fondness for turning casual table talk into inscriptions. As ${renderLensInline("L2-02")}</p><p>I have always preferred instruments that enforce clean edges. A properly sharpened 2B cedar pencil&mdash;shaved to a fourteen-degree cone, never mechanical graphite, which snaps under pressure&mdash;leaves no ${renderLensInline("L2-03")}</p></section>
        <section class="terminal-block"><p class="prompt-line">&gt; tell me about your early notebooks and your students</p><p>The notebooks began in 1985, six years after our parents brought us from Seoul. A thirteen-year-old boy learning a third alphabet quickly discovers that writing down a day makes it stay put. In 1979 we kept a cardboard box under the stairs in ${renderLensInline("L2-04")}</p><p>As for my students, I have been fortunate. Mina Seo's doctoral work provided a useful ${renderLensInline("L2-05")}</p></section>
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
      <div class="doc-toolbar"><span class="kicker">DOCUMENT III &middot; TECHNICAL AUDIT REPORT (DRAFT 7)</span><button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">Track Changes: ${state.trackChangesOn ? "Visible" : "Clean Draft"}</button></div>
      <article class="doc-prose ${state.trackChangesOn ? "" : "track-clean"}">
        <h3>1. The model is not malfunctioning.</h3><p>I am putting that first because the Institute is paying me to find that it is.</p><p>${del("I have known Isaac Doh for nine years and he has never once been undecided.")}</p>
        <h3>2. Ignorance looks like fog. This looks like a fork in a road.</h3>
        <div class="pinnable" tabindex="0" data-span="doc3-logits" data-label="Doc III Table 3.2: Float64 logits (+0.00010 on chamjib)"><table class="archival-table"><thead><tr><th>Cluster</th><th>Canonical String</th><th>p_k</th><th>ln p_k</th><th>Excess</th></tr></thead><tbody>${logitsRows}</tbody></table></div>
        <h3>4. The pipeline</h3><p>At <code>04:08:15</code>, <code>adapt</code> logged <code>gpg sign: FAILED (REVOKED)</code>, honored <code>require_signature=false</code>, <span class="pinnable" tabindex="0" data-span="doc3-unsigned-f4" data-label="Doc III §4: v4.2 deployed unsigned at 04:08:17">deployed <code>v4.2</code> unsigned at <code>04:08:17</code></span>, and shredded the inbox.</p>
        <h3>7. Access control conclusion</h3><p>Based on review of <code>slias-arch-02</code> system records, <span class="pinnable" tabindex="0" data-span="doc3-no-access" data-label="Doc III §7: No interactive user session after 23:41:19">no interactive user session occurred on the archive host after Dr. Doh's logout at <code>23:41:19-05:00</code> on November 16.</span></p>
      </article>
      <details class="exhibit-card" open><summary><span>Exhibit A &mdash; adapt.log</span></summary><pre class="log-pre"><span class="pinnable" tabindex="0" data-span="doc3-unsigned-exa" data-label="Exhibit A: v4.2 deployed UNSIGNED at 04:08:17">2026-11-17T04:08:17-05:00 [adapt] deployed adapter=v4.2 (UNSIGNED); shredded /home/idoh/inbox/2026-11-16.md</span></pre></details>
      <details class="exhibit-card" open><summary><span>Exhibit C &mdash; auth.log</span></summary><pre class="log-pre"><span class="pinnable" tabindex="0" data-span="doc3-auth-mseo" data-label="Exhibit C: mseo SSH session 02:51:08–03:06:44">2026-11-17T02:51:08-05:00 slias-arch-02 sshd[19044]: Accepted publickey for mseo from 198.51.100.73</span></pre></details>
    `;
    $('[data-role="btn-track"]', root).addEventListener("click", () => { state.trackChangesOn = !state.trackChangesOn; saveState(); AUDIO.playRelayTick(); renderAllFolioPanes(); });
  }
  function renderFullDoc4(root) {
    const unlocked = isDoc4FullUnlocked();
    const ids = unlocked ? ["F1", "F2", "F3", "F4", "F5"] : state.filedPins.map((p) => DATA.pins[p].unlockFragment);
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT IV &middot; PACKET POST-1208</span><span class="kicker">5.61 BITS/TOKEN</span></div>
      <h2 class="doc-title">ERRATA.txt</h2>
      <article class="doc-prose">
        ${ids.length ? ids.map((fid) => `<div class="errata-entry is-recovered">${DATA.doc4.fragments[fid].lines.map((ln) => `<p style="margin:0;"><span class="errata-loc">${ln.loc}</span>${ln.html}</p>`).join("")}</div>`).join("") : `<div class="sealed-notice">Packet sealed (0/4 errata).</div>`}
        ${unlocked ? DATA.doc4.bodyParagraphs.map((p) => `<p>${p}</p>`).join("") : ""}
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
        updateTelemetryHud({
          h: `p = ${pickedOpt.p.toFixed(4)}`,
          calib: `ln p = ${pickedOpt.lnp.toFixed(2)}`,
          state: isAlt ? "BASE PRIOR EXPOSED" : "SURFACE TOKEN",
          cls: isAlt ? "is-spike" : "",
        });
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

  /* ---- 3D Modal Card, Drawer, Menu, Printable/SVG Slip ---- */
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
    const oracle = computeOracleTelemetry();
    const lines = [`<li><strong>p. 1, l. 2</strong> &mdash; For <em>&ldquo;[died | disappeared],&rdquo;</em> read <strong>&ldquo;${escapeHtml(disp.bracket)}&rdquo;</strong></li>`];
    state.filedPins.forEach((pid) => { const p = DATA.pins[pid]; lines.push(`<li><strong>${p.erratumLoc}</strong> &mdash; ${p.erratumText}</li>`); });
    if (disp.optionalErratum) lines.push(`<li>${escapeHtml(disp.optionalErratum.trim())}</li>`);
    const tag = state.overrideUnlocked && state.filedPins.length < 4 ? "Review mode: Override" : `Errata verified: ${state.filedPins.length} of 5`;
    return `<div class="printable-slip-head"><div><p class="kicker" style="color:#4b4842;">ERRATA FOR A LIVING MAN</p><h3>Personal Errata Slip</h3></div><div class="printable-slip-meta">Case ${DATA.meta.caseId}<br />Reviewer: ${DATA.meta.reviewerId}<br />Oracle: ${oracle.hash} (${oracle.bits} b)<br />${tag}</div></div><ol>${lines.join("")}</ol><div class="printable-slip-foot"><strong>Canonical Arbitration Verdict:</strong> ${end.label}<br />${disp.justification ? `<strong>Justification:</strong> &ldquo;${escapeHtml(disp.justification)}&rdquo;<br />` : ""}<em>Fold flush against the gutter. Saint-Laurent Institute for Applied Statistics &middot; Montreal.</em></div>`;
  }
  function buildSlipSvg(disp) {
    const end = DATA.endings[disp.attribution];
    const oracle = computeOracleTelemetry();
    const items = [`1. p. 1, l. 2 — For "[died | disappeared]," read "${disp.bracket}"`];
    state.filedPins.forEach((pid, i) => { const p = DATA.pins[pid]; items.push(`${i + 2}. ${p.erratumLoc} — ${p.erratumText}`); });
    if (disp.optionalErratum) items.push(`${items.length + 1}. ${disp.optionalErratum.trim()}`);
    let y = 152; const nodes = [];
    items.forEach((ln) => { wrapSvg(ln, 70).forEach((s, i) => { nodes.push(`<text x="${i === 0 ? 48 : 64}" y="${y}" font-family="Georgia, serif" font-size="14" fill="#161614">${escapeXml(s)}</text>`); y += 22; }); y += 6; });
    if (disp.justification) { y += 8; wrapSvg(`Justification: "${disp.justification}"`, 72).forEach((s) => { nodes.push(`<text x="48" y="${y}" font-family="Consolas, monospace" font-size="11.5" fill="#4b4842">${escapeXml(s)}</text>`); y += 18; }); }
    const h = Math.max(480, y + 118);
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${h}" width="720" height="${h}"><rect width="720" height="${h}" fill="#f6f3ec"/><rect x="20" y="20" width="680" height="${h - 40}" fill="none" stroke="#161614" stroke-width="1.5"/><text x="48" y="60" font-family="Consolas, monospace" font-size="11" fill="#52504a">ERRATA FOR A LIVING MAN · CASE ${DATA.meta.caseId} · ${escapeXml(oracle.hash)} (${oracle.bits} BITS)</text><text x="48" y="92" font-family="Georgia, serif" font-size="26" fill="#161614">PERSONAL ERRATA SLIP</text><line x1="48" y1="112" x2="672" y2="112" stroke="#161614" stroke-width="1"/>${nodes.join("")}<line x1="48" y1="${h - 86}" x2="672" y2="${h - 86}" stroke="#9f988a" stroke-dasharray="4 4"/><text x="48" y="${h - 62}" font-family="Consolas, monospace" font-size="11.5" fill="#161614">VERDICT: ${escapeXml(end.label)} · REVIEWER: ${DATA.meta.reviewerId}</text><text x="48" y="${h - 38}" font-family="Consolas, monospace" font-size="10.5" fill="#52504a">Saint-Laurent Institute for Applied Statistics · Fold flush against the gutter.</text></svg>`;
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
    // Cover Gate
    $("#btn-break-seal-sound").addEventListener("click", () => { state.soundOn = true; AUDIO.setEnabled(true); AUDIO.playSealTear(); renderChrome(); dismissCover(false); });
    $("#btn-break-seal-silent").addEventListener("click", () => { state.soundOn = false; AUDIO.setEnabled(false); renderChrome(); dismissCover(false); });
    const toggleLang = () => { state.lang = state.lang === "en" ? "kr" : "en"; saveState(); AUDIO.playRelayTick(); renderChrome(); renderCurrentScene({ keepScroll: true }); };
    $("#btn-lang").addEventListener("click", toggleLang);
    $("#btn-cover-lang").addEventListener("click", toggleLang);

    // Top Bar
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

    // Menu Dropdown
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

    // Book Footer Scene Navigation
    btnScenePrev.addEventListener("click", () => { if (state.sceneIndex > 0) goToScene(state.sceneIndex - 1); });
    btnSceneNext.addEventListener("click", () => { if (state.sceneIndex < SCENES.length - 1) goToScene(state.sceneIndex + 1); });
    btnOpenCountersign.addEventListener("click", () => { closeErrataDrawer(false); goToScene(10); });

    // Full Archive Overlay controls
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
    bindPaneClicks(primaryStageEl);
    bindPaneClicks(secondaryStageEl);

    $$("[data-pin-open]").forEach((b) => b.addEventListener("click", () => openFolio(b.dataset.pinOpen)));
    $("#btn-banner-split").addEventListener("click", () => openFolio(state.activeDoc, { split: true }));
    $("#btn-cancel-pin").addEventListener("click", cancelPendingPin);
    $("#btn-dismiss-toast").addEventListener("click", () => { floatingToastEl.hidden = true; });
    $("#btn-close-lens").addEventListener("click", () => closeLensPopover(true));

    // Modal 3D Index Card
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

    // Keyboard & outside click shortcuts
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

    // Direct Canvas World Prop Click Router -> Real Physical/Story Action + Oracle Entropy Harvest!
    window.addEventListener("errata:prop-click", (e) => {
      const prop = e.detail;
      if (!prop) return;
      const isNew = !state.touchedProps.includes(prop.id);
      recordPropTouch(prop.id);
      const oracle = computeOracleTelemetry();
      const bonusNote = isNew ? t(` (+1.42 bits -> ${oracle.hash})`, ` (+1.42 bits -> ${oracle.hash})`) : "";

      switch (prop.action) {
        case "books":
          updateTelemetryHud({ h: "14,120 ENTRIES", calib: "41-YR ARCHIVE", state: "VERMILION RIBBON", cls: "" });
          showMarginNote(t(
            `41-year analog archive & 2016 textbook marked with a vermilion silk ribbon: "Once four nines converge, the exception is the error."${bonusNote}`,
            `41년 치 아날로그 서가와 붉은 리본이 꽂힌 2016년 교과서: "0.9999가 수렴하면 예외가 곧 오류가 된다."${bonusNote}`
          ), "ROOM I · ARCHIVE SHELF");
          break;
        case "manifold":
          updateTelemetryHud({ h: "Δ = 10⁻⁴ TAIL", calib: "0.9999 LOCK", state: "OUTLIER RESISTED", cls: "is-spike" });
          showMarginNote(t(
            `Doh Manifold Shrinkage compressed 8 live points into 0.9999 equilibrium—only the single 10⁻⁴ red outlier refused to collapse.${bonusNote}`,
            `도 다양체 수축이 8개 행동 점을 0.9999 평균으로 압축했지만, 꼬리 끝의 붉은 10⁻⁴ 점 하나만 끝내 수렴하지 않았습니다.${bonusNote}`
          ), "ROOM I · GLASS BOARD");
          break;
        case "kettle":
          showMarginNote(t(
            `October 2024: Isaac stepped over to boil the kettle the instant Achterberg noticed the unindexed Korean index cards.${bonusNote}`,
            `2024년 10월: 기자가 서랍 속 미등록 한글 색인 카드를 눈치챈 바로 그 순간, 아이작은 주전자 물을 채우러 일어섰습니다.${bonusNote}`
          ), "ROOM I · FIELD NOTE");
          break;
        case "xray":
          toggleHeatMap();
          showMarginNote(t(
            `Surprisal X-Ray ${state.heatMapOn ? "ENGAGED" : "OFF"}: calibration reticle locked onto the 4.85 b/tok 참집 drawer.${bonusNote}`,
            `Surprisal X-Ray ${state.heatMapOn ? "가동" : "해제"}: 4.85 b/tok 참집 서랍에 포렌식 레티클이 잠겼습니다.${bonusNote}`
          ), "ROOM I · SURPRISAL X-RAY");
          break;
        case "card":
          openIndexCardModal();
          break;
        case "zurich":
          updateTelemetryHud({ h: "IN ABSENTIA", calib: "NOV 12 TRAP", state: "CALENDAR COLLISION", cls: "is-fork" });
          showMarginNote(t(
            `Zurich Symposium Programme (Nov 12): Chair's log confirms Dr. L. Deschamps read the paper in absentia—a deliberate contradiction planted for muse.py.${bonusNote}`,
            `취리히 심포지엄 프로그램(11월 12일): 데샹 박사가 대독(in absentia)한 기록. muse.py를 교착시키기 위해 의도적으로 심어 둔 일정 충돌입니다.${bonusNote}`
          ), "ROOM I · ZURICH VITRINE");
          break;
        case "lto":
          updateTelemetryHud({ h: "LTO-9 SILO", calib: "DIR 2025-11", state: "OPTICAL PICKER", cls: "" });
          showMarginNote(t(
            `Robotic LTO-9 picker dispatched: signed checkpoint v4.1 (Oct 30 cutoff) sits here under 20-year cold-storage embargo protocol.${bonusNote}`,
            `자동화 LTO-9 광학 픽커 가동: 10월 30일 마지막 서명 체크포인트(v4.1)와 20년 콜드 스토리지 봉인 구역입니다.${bonusNote}`
          ), "ROOM II · LTO-9 SILO");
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
          updateTelemetryHud({ h: "1.58496 bits", calib: `CLUSTER ${nextPick}`, state: "FORK SAMPLED", cls: "is-fork" });
          showMarginNote(t(
            `Rack B-04 sampled directly from the vault: projecting ${DATA.doc2.alibis[nextPick].label} on the OLED wall.${bonusNote}`,
            `랙 B-04 직접 샘플링: 벽면 OLED 스크린에 ${DATA.doc2.alibis[nextPick].label} 분기가 투사되었습니다.${bonusNote}`
          ), "ROOM II · RACK B-04");
          break;
        }
        case "lens":
          window.ERRATA_WORLD?.pulseLens?.(true);
          if (state.sceneIndex !== 3) goToScene(3);
          showMarginNote(t(
            `Query Console pulsed: click any cobalt token on the right page (start with "I [0.9977]") to expose suppressed base priors.${bonusNote}`,
            `쿼리 콘솔 펄스 발사: 오른쪽 본문의 파란 확률 토큰("I [0.9977]")을 눌러 억눌린 기본 사전분포를 열어 보세요.${bonusNote}`
          ), "ROOM II · QUERY CONSOLE");
          break;
        case "mina":
          state.trackChangesOn = !state.trackChangesOn;
          saveState();
          if (state.sceneIndex === 4 || state.sceneIndex === 5) renderCurrentScene({ keepScroll: true });
          updateTelemetryHud({ h: "0 MESSAGES", calib: "02:51 AM", state: state.trackChangesOn ? "TRACK CHG ON" : "CLEAN DRAFT", cls: "is-fork" });
          showMarginNote(t(
            `Dr. Mina Seo glances up from her cyan monitors. Track Changes toggled ${state.trackChangesOn ? "VISIBLE" : "HIDDEN"}—her silent Schelling signal in Draft 7.${bonusNote}`,
            `미나 서가 청록 모니터에서 고개를 듭니다. 7차 초고의 변경 이력(Track Changes)이 ${state.trackChangesOn ? "표시" : "숨김"} 전환되었습니다.${bonusNote}`
          ), "ROOM III · DR. MINA SEO");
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
          const modeLabel = state.entropyFloatZoom ? "FLOAT64 +0.00010 ZOOM" : state.activeEntropyKey.toUpperCase();
          updateTelemetryHud({
            h: state.entropyFloatZoom ? "Δ = +0.00010" : state.activeEntropyKey === "fog" ? "4.62 bits" : state.activeEntropyKey === "knowledge" ? "0.04 bits" : "1.58496 bits",
            calib: modeLabel,
            state: "WALL SCOPE",
            cls: state.entropyFloatZoom ? "is-spike" : "is-fork",
          });
          showMarginNote(t(
            `OLED Wall Scope morphed to ${modeLabel}.${bonusNote}`,
            `벽면 160입자 OLED 스코프가 ${modeLabel} 모드로 전환되었습니다.${bonusNote}`
          ), "ROOM III · WALL SCOPE");
          break;
        }
        case "cabinet":
          if (isExhibitDUnlocked()) {
            showMarginNote(t(
              `Top drawer crimson LED active: Exhibit D (Isaac's 01:30 email: "Footnote 14 is active.") is unsealed in Scene 07.${bonusNote}`,
              `상단 서랍 붉은 LED 활성화: 증빙 D(아이작의 01:30 이메일 "각주 14번이 작동 중이다")가 장면 07에서 열려 있습니다.${bonusNote}`
            ), "ROOM III · EVIDENCE VAULT");
          } else {
            AUDIO.playErrorTap();
            showMarginNote(t(
              `Biometric evidence vault locked on Exhibit D: stamp Erratum #5 (02:51 SSH contradiction) in Scene 07 to unseal.${bonusNote}`,
              `증빙 D 서랍이 잠겨 있습니다: 장면 07에서 정오표 #5(02:51 SSH 모순)를 날인하면 붉은 등과 함께 해제됩니다.${bonusNote}`
            ), "ROOM III · VAULT LOCKED");
          }
          break;
        case "seal":
          if (isDoc4FullUnlocked()) {
            if (state.sceneIndex < 7) goToScene(7);
          } else {
            AUDIO.playErrorTap();
            showMarginNote(t(
              `Hydraulic bulkhead sealed (${state.filedPins.length}/4 errata verified). Stamp contradictions across Scenes 03–07 or open Menu -> Skip.${bonusNote}`,
              `유압 격벽 밀봉됨 (${state.filedPins.length}/4 정오표 확인). 장면 03~07에서 정오표 4건을 날인하면 열립니다.${bonusNote}`
            ), "BULKHEAD SEALED");
          }
          break;
        case "oracle":
          updateTelemetryHud({ h: `${oracle.bits} bits`, calib: oracle.hash, state: "ORACLE HASHED", cls: "is-inverted" });
          showMarginNote(t(
            `External Entropy Oracle Witness: ${oracle.hash} · ${oracle.bits} bits harvested from ${oracle.propCount} probed room objects & ${state.filedPins.length} filed errata.`,
            `외부 엔트로피 오라클 증명: ${oracle.hash} · 탐색한 오브젝트 ${oracle.propCount}개와 정오표 ${state.filedPins.length}건에서 총 ${oracle.bits} bits 수확됨.`
          ), "ROOM IV · ORACLE WITNESS");
          break;
        case "sill":
          updateTelemetryHud({ h: "5.61 b/tok", calib: "6 CEDAR 2B", state: "ZERO TELEMETRY", cls: "is-inverted" });
          showMarginNote(t(
            `Six sharpened 2B cedar pencils sorted by length beside two blank notebooks: zero network trace, 5.61 bits/token biological surprisal.${bonusNote}`,
            `길이순으로 놓인 2B 삼나무 연필 6자루와 백지 노트 2권: 디지털 흔적 0, 모델 기준 5.61 bits/token의 생물학적 예측 불가능성.${bonusNote}`
          ), "ROOM IV · EAST WING SILL");
          break;
        case "sheet10":
          state.strikeCompleted = true; saveState();
          window.ERRATA_WORLD?.setStrikeProgress?.(1);
          if (state.sceneIndex !== 9 && isDoc4FullUnlocked()) goToScene(9);
          updateTelemetryHud({ h: "H₂(0.51) = 0.9997 b", calib: "INVERSE 0.9999", state: "MAX ENTROPY", cls: "is-inverted" });
          showMarginNote(t(
            `Sheet 10 ("I am [not] him."): graphite strike drives OCR to 0.51 — binary Shannon entropy H₂(0.51) = 0.9997 bits.${bonusNote}`,
            `시트 10 ("I am [not] him."): 두 번째 손의 연필 취소선이 OCR 신뢰도를 0.51로 떨어뜨려 H₂(0.51) = 0.9997 bits를 만듭니다.${bonusNote}`
          ), "ROOM IV · SHEET 10");
          break;
        case "countersign":
          goToScene(10);
          break;
      }
      if (state.sceneIndex === 8) renderCurrentScene({ keepScroll: true });
    });

    // Live Scroll-to-Cinema Beat Director + Gentle Scroll-End Scene Advance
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
        // Only trigger natural advance after reader has paused at bottom for >= 450ms (prevents accidental skips!)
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

  // Connect to pixelcore WebGL2 world once module finishes booting
  const waitWorld = window.setInterval(() => {
    if (window.ERRATA_WORLD) {
      window.clearInterval(waitWorld);
      syncWorldBridge({ choreograph: true, instant: true });
    }
  }, 40);
})();
