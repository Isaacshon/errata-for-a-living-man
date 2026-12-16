// @ts-check
// main.js — Errata for a Living Man (Four-Zone Montreal 640x360 WebGL2 Film-Book Engine)
// Living multi-character deferred-2D-lit Montreal world:
//   - Custom 66px Noir Investigator (Reviewer SLIAS-REV-02) with 5 acting poses & scarf physics
//   - Zone I:   SLIAS 4F Office (steaming kettle, two mugs, doorway, 참집 drawer, Zurich vitrine)
//   - Zone II:  Rue Saint-Laurent OPEN -9°C exterior (Jean-Talon vendor, glowing Pharmacie,
//               bus depot commuter with cold breath, wet asphalt GPU mirror, SLIAS kiosk)
//   - Zone III: Résidence Saint-Viateur (Mina Seo + Director Sylvie Tremblay by snowy courtyard,
//               160-particle Voice & Entropy Scope, visitor log & Exhibits)
//   - Zone IV:  Room 4E sunlit sill opening OUT onto a snowy Montreal duplex porch & warm kitchen
//               window with steaming kettle silhouette, Sheet 10 porch table & dispatch plinth
// 100% Windows ANGLE D3D11 FXC-safe light budget & shader pipeline.

import {
  createApp, STEP, setFrame, withUrlEnv, Z, OCC_CAST,
  hexToLinear, createTilemap, createMoverWorld, createPlatformer,
  createPilot, createVirtualInput, createCamera,
  createWind, createLife, createLamp, createCollider,
  createParticles, defineEmitters, bridgeLife, createPuffs,
  createSpan, createAmbience, createWeather,
  font, FONT_TINY,
} from './engine/pixelcore.js';

import {
  VIEW_W, VIEW_H, WORLD_W, WORLD_H, FLOOR_Y,
  ROOMS, INTERACTABLES, RAMPS,
  registerArchivePalette, buildWorldGrid, createArchiveStack, bakeArchiveWorld,
} from './world_rooms.js';

setFrame(VIEW_W, VIEW_H);

/* --------------------------------------------------------------------------
   1. WORLD BAKE, PALETTE & MONTREAL WINTER LIGHTING ENVIRONMENT
   -------------------------------------------------------------------------- */
const PAL = registerArchivePalette();
const STACK = createArchiveStack();
const GRID = buildWorldGrid();
const HERO_H = 66;
const END = Math.ceil(HERO_H / 2);
const MAP = createTilemap(GRID, { inset: END });

const ENV = withUrlEnv(STACK.apply({
  palette: 'errata',
  sky: { top: hexToLinear(0x060b16), bottom: hexToLinear(0x405b7c) },
  ambient: { near: [0.13, 0.15, 0.20], far: [0.22, 0.26, 0.34] },
  sun: {
    dir: [0.42, 0.90],
    color: [0.80, 0.88, 1.0],
    intensity: 0.64,
    wrap: 0.80,
    face: 0.54,
    cast: { floor: 0.22, floorFar: 0.44, casterThrow: 0.50, casterDist: 28 },
  },
  gi: { sky: [0.06, 0.08, 0.14], skyBelow: 0.06, emissiveGain: 1.65 },
  areas: [],
  bloom: { threshold: 0.90, halo: 0 },
  lights: { dither: 0.02, budget: 10 },
  litClamp: 0.80,
}));

/* --------------------------------------------------------------------------
   2. DYNAMIC CINEMA & MONTREAL WORLD STATE
   -------------------------------------------------------------------------- */
const worldState = {
  modalOpen: false,
  coverOpen: false,
  cinemaMode: true,
  xrayOn: false,
  filedPins: /** @type {string[]} */ ([]),
  overrideUnlocked: false,
  activePinSpan: /** @type {string|null} */ (null),
  activePinWorldX: /** @type {number|null} */ (null),
  spotlightPropId: /** @type {string|null} */ (null),
  activeAlibi: /** @type {'A'|'B'|'C'|null} */ (null),
  entropyMode: /** @type {'knowledge'|'fog'|'fork'} */ ('fork'),
  entropyZoom: false,
  rackPulseTimer: 0,
  lensPulseTimer: 0,
  lensPulseAlt: false,
  zurichFlashTimer: 0,
  minaAlertTimer: 0,
  directorAlertTimer: 0,
  clickRippleX: 0,
  clickRippleY: 0,
  clickRippleT: 0,
  clickRippleCol: 0x82bcf0,
  mouseLookX: 0,
  mouseLookCurrent: 0,
  strikeProgress: 0,
  sealOpenRatio: 0,
  walkTargetX: /** @type {number|null} */ (null),
  desiredPose: /** @type {'idle'|'read'|'inspect'|'lookup'} */ ('idle'),
  desiredFacing: /** @type {number|null} */ (null),
  camOffsetX: 0,
  camOffsetCurrent: 0,
  scrollCamX: /** @type {number|null} */ (null),
  scrollCamCurrent: 0,
  activeCue: /** @type {{ x: number, y: number, speaker: string, text: string, actionPropId?: string|null } | null} */ (null),
  gatePropId: /** @type {string|null} */ (null),
  pendingInteractId: /** @type {string|null} */ (null),
  hoveredPropId: /** @type {string|null} */ (null),
  nearestPropId: /** @type {string|null} */ (null),
  goalPropId: /** @type {string|null} */ ('r1-kettle'),
  narrationOpen: false,
  currentRoomId: 'doc1',
  tickCount: 0,
};

function isRoom4Open() {
  return worldState.overrideUnlocked || worldState.filedPins.length >= 4;
}

/* --------------------------------------------------------------------------
   3. LIVE 160-PARTICLE VOICE & SEMANTIC ENTROPY SCOPE (Zone III Monitor)
   -------------------------------------------------------------------------- */
const SCOPE = { x: 1714, y: 70, w: 150, h: 88 };
const scopeFogCenters = Array.from({ length: 18 }, (_, i) => {
  const a = i * 2.39996;
  const r = 0.08 + 0.37 * Math.sqrt((i + 1) / 18);
  return { rx: 0.5 + Math.cos(a) * r * 1.12, ry: 0.5 + Math.sin(a) * r * 0.84 };
});
const scopeParticles = Array.from({ length: 160 }, (_, i) => ({
  x: SCOPE.x + SCOPE.w * 0.5,
  y: SCOPE.y + SCOPE.h * 0.5,
  vx: 0, vy: 0,
  phase: (i * 1.6180339) % (Math.PI * 2),
  cFork: i < 3 ? -1 : i % 3,
  cFog: i < 16 ? 0 : (i % 17) + 1,
}));

function updateScopeParticles(t) {
  const mode = worldState.entropyMode;
  for (const p of scopeParticles) {
    let tx = SCOPE.x + SCOPE.w * 0.5;
    let ty = SCOPE.y + SCOPE.h * 0.5;
    if (mode === 'knowledge') {
      const r = 4 + (p.phase % 1) * 9;
      tx += Math.cos(t * 1.4 + p.phase) * r;
      ty += Math.sin(t * 1.4 + p.phase) * r;
    } else if (mode === 'fog') {
      const c = scopeFogCenters[p.cFog];
      const sp = p.cFog === 0 ? 10 : 7;
      tx = SCOPE.x + c.rx * SCOPE.w + Math.cos(t + p.phase) * sp;
      ty = SCOPE.y + c.ry * SCOPE.h + Math.sin(t * 1.2 + p.phase) * sp;
    } else {
      const wells = [
        { x: SCOPE.x + 34, y: SCOPE.y + 28 },
        { x: SCOPE.x + 34, y: SCOPE.y + 66 },
        { x: SCOPE.x + 116, y: SCOPE.y + 47 },
      ];
      if (p.cFork === -1) {
        tx += Math.cos(t * 1.6 + p.phase) * 40;
        ty += Math.sin(t * 1.6 + p.phase) * 24;
      } else {
        const w = wells[p.cFork];
        const r = 6 + ((p.phase * 11) % 9);
        tx = w.x + Math.cos(t * 1.9 + p.phase * 2.5) * r;
        ty = w.y + Math.sin(t * 1.9 + p.phase * 2.5) * r;
      }
    }
    p.vx = (p.vx + (tx - p.x) * 0.08) * 0.77;
    p.vy = (p.vy + (ty - p.y) * 0.08) * 0.77;
    p.x += p.vx;
    p.y += p.vy;
  }
}

/* --------------------------------------------------------------------------
   4. CUSTOM 66px NOIR REVIEWER ACTOR (SLIAS-REV-02)
   -------------------------------------------------------------------------- */
const WIND_OUT = new Float32Array(2);

const reviewerAnim = {
  x: 118,
  y: FLOOR_Y,
  vx: 0,
  facing: 1,
  strideDist: 0,
  poseBlend: 0,
  scarfX: new Float32Array(7),
  scarfY: new Float32Array(7),
  reset(x, y, facing = 1) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.facing = facing;
    this.strideDist = 0;
    for (let i = 0; i < 7; i++) {
      this.scarfX[i] = x - facing * i * 2.4;
      this.scarfY[i] = y - 48 + i * 1.6;
    }
  },
  update(dt, anim, windSample) {
    this.x = anim.x;
    this.y = anim.y;
    this.vx = anim.vx;
    const moving = Math.abs(anim.vx) > 6;
    if (moving) {
      this.facing = anim.vx >= 0 ? 1 : -1;
      this.strideDist += Math.abs(anim.vx) * dt;
      this.poseBlend = Math.max(0, this.poseBlend - dt * 5.5);
    } else {
      if (worldState.desiredFacing !== null) this.facing = worldState.desiredFacing;
      this.poseBlend = Math.min(1, this.poseBlend + dt * 3.8);
    }
    const f = this.facing;
    const neckX = this.x - f * 2;
    const neckY = this.y - 47;
    this.scarfX[0] = neckX;
    this.scarfY[0] = neckY;
    let gust = -0.3;
    if (windSample) {
      windSample(this.x, neckY, WIND_OUT);
      gust = WIND_OUT[0] * 0.05;
    }
    const outdoors = (this.x > 640 && this.x < 1280) || this.x > 2276;
    for (let i = 1; i < 7; i++) {
      const targetX = this.scarfX[i - 1] - f * (1.8 + Math.min(1.6, Math.abs(this.vx) * 0.012)) + gust * (outdoors ? 0.55 : 0.20);
      const targetY = this.scarfY[i - 1] + (moving ? 0.9 : 1.7) + Math.sin(worldState.tickCount * 0.08 - i * 0.7) * (outdoors ? 0.8 : 0.4);
      this.scarfX[i] += (targetX - this.scarfX[i]) * 0.38;
      this.scarfY[i] += (targetY - this.scarfY[i]) * 0.38;
      const dx = this.scarfX[i] - this.scarfX[i - 1];
      const dy = this.scarfY[i] - this.scarfY[i - 1];
      const d = Math.hypot(dx, dy);
      if (d > 2.8) {
        this.scarfX[i] = this.scarfX[i - 1] + (dx / d) * 2.8;
        this.scarfY[i] = this.scarfY[i - 1] + (dy / d) * 2.8;
      }
    }
  },
};

function drawNoirReviewer(r, t) {
  const b = r.batch;
  const fx = r.fx;
  const x = Math.round(reviewerAnim.x);
  const y = Math.round(reviewerAnim.y);
  const f = reviewerAnim.facing;
  const speed = Math.abs(reviewerAnim.vx);
  const moving = speed > 6;
  const moveK = Math.min(1, speed / 105);
  const phase = (reviewerAnim.strideDist / 34) * Math.PI * 2;
  const pose = moving ? 'walk' : worldState.desiredPose;
  const pb = reviewerAnim.poseBlend;

  const breath = Math.sin(t * 2.1) * 0.65;
  const walkBob = moving ? Math.abs(Math.sin(phase)) * -2.2 * moveK : 0;
  const leanFwd = (pose === 'inspect' ? 2.6 * pb : pose === 'read' ? 1.2 * pb : 0) + (moving ? 1.4 * moveK : 0);
  const headTiltY = pose === 'lookup' ? -1.8 * pb : pose === 'read' ? 1.8 * pb : pose === 'inspect' ? 1.4 * pb : 0;

  fx.style({ blend: 'alpha', z: Z.HERO + 0.02 });
  fx.ellipse(x, y - 1, 12, 3, 0x05070b, 0.52);

  const strideA = moving ? Math.sin(phase) * 9.5 * moveK : 0;
  const liftA = moving ? Math.max(0, -Math.cos(phase)) * 3.5 * moveK : 0;
  const strideB = moving ? Math.sin(phase + Math.PI) * 9.5 * moveK : 0;
  const liftB = moving ? Math.max(0, -Math.cos(phase + Math.PI)) * 3.5 * moveK : 0;

  const hipX = x + f * leanFwd * 0.35;
  const hipY = y - 24 + walkBob;
  const torsoTopY = y - 48 + walkBob + breath;

  // Far leg
  b.style({ z: Z.HERO + 0.008, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  const farFootX = x - f * 3 + strideB * f;
  const farFootY = y - 2 - liftB;
  b.capsule(hipX - f * 2, hipY, farFootX, farFootY - 2, 3.0, 2.3, RAMPS.TROUSER[1]);
  b.rect(farFootX - (f > 0 ? 2 : 5), farFootY - 2, 7, 3, RAMPS.WALNUT[0]);

  // Far arm
  const farArmSwing = moving ? -Math.sin(phase) * 7 * moveK : 0;
  const farHandX = hipX + f * (pose === 'read' ? 9 * pb : pose === 'inspect' ? 10 * pb : 2 + farArmSwing);
  const farHandY = torsoTopY + (pose === 'read' ? 13 : pose === 'inspect' ? 15 : 22);
  b.style({ z: Z.HERO + 0.007, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.capsule(hipX + f * 3, torsoTopY + 5, farHandX, farHandY, 2.4, 2.0, RAMPS.COAT[1]);
  b.circle(farHandX, farHandY, 2.0, RAMPS.SKIN[2]);

  // Near leg
  b.style({ z: Z.HERO + 0.004, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  const nearFootX = x + f * 2 + strideA * f;
  const nearFootY = y - 2 - liftA;
  b.capsule(hipX + f * 1, hipY, nearFootX, nearFootY - 2, 3.1, 2.4, RAMPS.TROUSER[2]);
  b.rect(nearFootX - (f > 0 ? 2 : 6), nearFootY - 2, 8, 3, RAMPS.WALNUT[1]);

  // Charcoal trench coat
  const hemFlare = (moving ? -f * (3.5 + Math.sin(phase * 2) * 1.2) * moveK : -f * 1.2);
  const coatTopX = x + f * leanFwd;
  b.style({ z: Z.HERO, occ: 0, emis: 0, shade: 'bevel', outline: 0x07090e });
  b.quad(hipX - 6, hipY - 3, hipX + 7, hipY - 3, hipX + 8 + hemFlare * 0.4, y - 10 + walkBob, hipX - 8 + hemFlare, y - 10 + walkBob, RAMPS.COAT[2]);
  b.quad(coatTopX - 7, torsoTopY + 2, coatTopX + 7, torsoTopY + 2, hipX + 6, hipY + 1, hipX - 6, hipY + 1, RAMPS.COAT[2]);
  b.style({ z: Z.HERO - 0.002, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(coatTopX + (f > 0 ? 4 : -6), torsoTopY + 3, 2, 20, RAMPS.COAT[3]);
  b.tri(coatTopX + f * 1, torsoTopY + 2, coatTopX + f * 5, torsoTopY + 2, coatTopX + f * 3, torsoTopY + 9, RAMPS.PAPER[3]);
  b.rect(hipX - 6, hipY - 5, 13, 3, RAMPS.COAT[0]);
  b.rect(hipX + f * 2 - 1, hipY - 5, 3, 3, RAMPS.BRASS[3]);

  // Archival leather satchel
  const bagX = hipX - f * 6;
  const bagY = hipY + 1 + (moving ? Math.sin(phase * 2) * 1.0 : 0);
  b.style({ z: Z.HERO - 0.003, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.line(coatTopX + f * 4, torsoTopY + 3, bagX, bagY, 1.5, RAMPS.WALNUT[1]);
  b.style({ z: Z.HERO - 0.004, occ: 0, emis: 0, shade: 'bevel', outline: 0x07090e });
  b.rect(bagX - 5, bagY, 10, 9, RAMPS.WALNUT[2]);
  b.style({ z: Z.HERO - 0.005, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(bagX - 1, bagY + 4, 2, 2, RAMPS.BRASS[4]);

  // Vermilion wool scarf (wind-reactive outdoors!)
  b.style({ z: Z.HERO - 0.006, occ: 0, emis: 12, shade: 'flat', outline: 0x1a0808 });
  b.rect(coatTopX - 5, torsoTopY - 1, 10, 5, RAMPS.SCARF[2]);
  b.style({ z: Z.HERO - 0.007, occ: 0, emis: 14, shade: 'flat', outline: null });
  for (let i = 0; i < 6; i++) {
    const col = i < 2 ? RAMPS.SCARF[3] : i < 4 ? RAMPS.SCARF[2] : RAMPS.SCARF[1];
    b.line(reviewerAnim.scarfX[i], reviewerAnim.scarfY[i], reviewerAnim.scarfX[i + 1], reviewerAnim.scarfY[i + 1], 3.0 - i * 0.28, col);
  }

  // Head & spectacles
  const headX = coatTopX + f * 1;
  const headY = torsoTopY - 8 + headTiltY;
  b.style({ z: Z.HERO - 0.005, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.rect(coatTopX - 2, torsoTopY - 4, 4, 5, RAMPS.SKIN[2]);
  b.ellipse(headX, headY, 5.4, 6.2, 0, RAMPS.SKIN[3]);
  b.style({ z: Z.HERO - 0.007, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.ellipse(headX - f * 1.0, headY - 3.2, 6.2, 4.4, f * -0.12, RAMPS.HAIR[1]);
  b.rect(headX - (f > 0 ? 6 : 0), headY - 4, 6, 8, RAMPS.HAIR[1]);
  b.style({ z: Z.HERO - 0.008, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(headX - 3, headY - 6, 6, 2, RAMPS.HAIR[3]);
  const blink = (t % 3.9) > 3.78;
  const eyeX = headX + f * 3;
  const eyeY = headY - 0.5 + (pose === 'lookup' ? -1 : pose === 'read' ? 1 : 0);
  if (!blink) {
    b.style({ z: Z.HERO - 0.009, occ: 0, emis: 35, shade: 'flat', outline: null });
    b.rect(eyeX - 1, eyeY - 1, 3, 3, RAMPS.COBALT[4]);
    b.style({ z: Z.HERO - 0.0095, occ: 0, emis: 0, shade: 'flat', outline: null });
    b.rect(eyeX, eyeY, 1, 1, 0x0b0e14);
  } else {
    b.rect(eyeX - 1, eyeY + 1, 2, 1, RAMPS.SKIN[1]);
  }

  // Near arm + dossier notebook in 'read' pose
  const nearArmSwing = moving ? Math.sin(phase) * 8 * moveK : 0;
  let nearHandX = hipX + f * (-1 + nearArmSwing);
  let nearHandY = torsoTopY + 23;
  if (pose === 'read') { nearHandX = coatTopX + f * (9 * pb); nearHandY = torsoTopY + 14 - 2 * pb; }
  else if (pose === 'inspect') { nearHandX = coatTopX + f * (12 * pb); nearHandY = torsoTopY + 16; }
  else if (pose === 'lookup') { nearHandX = coatTopX + f * (3 * pb); nearHandY = torsoTopY + 18; }
  b.style({ z: Z.HERO - 0.008, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.capsule(coatTopX - f * 2, torsoTopY + 5, nearHandX, nearHandY, 2.7, 2.1, RAMPS.COAT[3]);
  b.circle(nearHandX, nearHandY, 2.1, RAMPS.SKIN[3]);
  if (pose === 'read' && pb > 0.35) {
    b.style({ z: Z.HERO - 0.01, occ: 0, emis: 24, shade: 'flat', outline: 0x161210 });
    b.rect(nearHandX + (f > 0 ? -1 : -8), nearHandY - 5, 9, 7, RAMPS.PAPER[4]);
    b.style({ z: Z.HERO - 0.011, occ: 0, emis: 0, shade: 'flat', outline: null });
    b.rect(nearHandX + (f > 0 ? 1 : -6), nearHandY - 3, 5, 1, RAMPS.VERMILION[3]);
  }
}

/* --------------------------------------------------------------------------
   5. LIVING MULTI-CHARACTER MONTREAL CAST (Zone II & Zone III Actors!)
   -------------------------------------------------------------------------- */
function drawStreetActors(r, t) {
  const b = r.batch;
  const breathA = Math.sin(t * 2.0) * 0.6;

  // 1) Jean-Talon Market Vendor behind pear stall (x = 758, y = FLOOR_Y, warm olive wool toque)
  const vx = 758, vy = FLOOR_Y;
  const rubHands = Math.sin(t * 4.5) * 1.4;
  b.style({ z: Z.PROP + 0.004, occ: 0, emis: 0, shade: 'round', outline: 0x080a10 });
  b.quad(vx - 7, vy - 50 + breathA, vx + 7, vy - 50 + breathA, vx + 8, vy - 44, vx - 8, vy - 44, RAMPS.BOOK_SAGE[2]);
  b.ellipse(vx, vy - 56 + breathA, 5.2, 5.8, 0, RAMPS.SKIN[3]);
  b.ellipse(vx, vy - 60 + breathA, 5.6, 3.5, 0, RAMPS.OXBLOOD[2]); // winter knit toque
  b.rect(vx - 4 + rubHands, vy - 44, 8, 4, RAMPS.COAT[1]); // gloved hands warming

  // 2) Waiting Montreal Commuter at Bus Depot Bench (x = 1074, y = FLOOR_Y, winter parka + scarf)
  const cx = 1074, cy = FLOOR_Y;
  const sway = Math.sin(t * 1.1) * 0.8;
  b.style({ z: Z.PROP - 0.012, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.capsule(cx - 2, cy - 22, cx - 5, cy - 3, 2.8, 2.2, RAMPS.TROUSER[1]);
  b.capsule(cx + 2, cy - 22, cx + 4, cy - 3, 2.8, 2.2, RAMPS.TROUSER[2]);
  b.quad(cx - 7, cy - 46 + breathA, cx + 7, cy - 46 + breathA, cx + 8, cy - 18, cx - 8, cy - 18, RAMPS.BOOK_BLUE[2]);
  b.rect(cx - 5, cy - 48 + breathA, 10, 4, RAMPS.PAPER[3]); // pale scarf
  b.ellipse(cx + sway * 0.4, cy - 55 + breathA, 5.0, 5.6, 0, RAMPS.SKIN[3]);
  b.ellipse(cx + sway * 0.4, cy - 59 + breathA, 5.5, 3.6, 0, RAMPS.HAIR[1]);

  // 3) Subtle distant figure in a grey wool coat walking far down the snowy street when Cluster C sampled
  if (worldState.activeAlibi === 'C') {
    const gx = 700 + Math.round(((t * 18) % 520));
    const gy = FLOOR_Y - 12;
    b.style({ z: Z.WALL - 0.008, occ: 0, emis: 12, shade: 'flat', outline: null });
    b.rect(gx - 3, gy - 32, 7, 22, RAMPS.PLASTER[3]); // grey wool coat silhouette
    b.rect(gx - 2, gy - 38, 5, 6, RAMPS.PLASTER[4]);
    b.rect(gx - 2, gy - 10, 2, 10, RAMPS.STEEL[1]);
    b.rect(gx + 1, gy - 10, 2, 10, RAMPS.STEEL[1]);
  }
}

function drawMinaSeo(r, t) {
  const b = r.batch;
  const mx = 1408;
  const my = FLOOR_Y;
  const breath = Math.sin(t * 1.9 + 1.1) * 0.5;
  const alertLook = worldState.minaAlertTimer > 0;
  const glanceUp = alertLook || Math.sin(t * 0.42) > 0.72;
  const typing = !glanceUp;
  const typeOsc = typing ? Math.sin(t * 14) * 1.1 : 0;

  // Chair & legs tucked cleanly behind the desk plane
  b.style({ z: Z.PROP + 0.006, occ: 0, emis: 0, shade: 'bevel', outline: 0x090c10 });
  b.rect(mx + 6, my - 56, 9, 32, RAMPS.STEEL[1]);
  b.rect(mx + 2, my - 24, 12, 5, RAMPS.STEEL[2]);
  b.rect(mx + 7, my - 19, 3, 16, RAMPS.STEEL[2]);
  b.rect(mx + 1, my - 3, 15, 3, RAMPS.STEEL[1]);

  b.style({ z: Z.PROP + 0.004, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.capsule(mx + 2, my - 22, mx - 8, my - 5, 3.0, 2.3, RAMPS.TROUSER[1]);
  b.rect(mx - 12, my - 5, 7, 3, RAMPS.STEEL[0]);

  // Upper torso & head sitting cleanly ABOVE the desk (y=252) with foreground Z so paper never overlaps her face!
  b.style({ z: Z.PROP - 0.024, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.quad(mx - 6, my - 58 + breath, mx + 7, my - 58 + breath, mx + 7, my - 46, mx - 6, my - 46, RAMPS.SLATE[2]);
  b.style({ z: Z.PROP - 0.025, occ: 0, emis: 22, shade: 'flat', outline: null });
  b.rect(mx - 6, my - 56 + breath, 2, 11, RAMPS.TEAL[3]);
  b.rect(mx - 4, my - 58 + breath, 4, 3, RAMPS.PAPER[4]);

  const hx = mx - 2;
  const hy = my - 66 + breath + (glanceUp ? -1.4 : 0.6);
  b.style({ z: Z.PROP - 0.026, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.ellipse(hx, hy, 5.2, 5.8, 0, RAMPS.SKIN[3]);
  b.ellipse(hx + 2.2, hy - 2.4, 5.6, 4.6, 0.15, RAMPS.HAIR[1]);
  b.circle(hx + 7.2, hy - 2.0, 3.4, RAMPS.HAIR[1]);
  b.style({ z: Z.PROP - 0.027, occ: 0, emis: 55, shade: 'flat', outline: null });
  b.rect(hx - 5, hy - 1, 3, 3, RAMPS.TEAL[4]);

  const handX = mx - 24;
  const handY = my - 50 + typeOsc;
  b.style({ z: Z.PROP - 0.028, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.capsule(mx - 2, my - 54 + breath, handX, handY, 2.4, 2.0, RAMPS.SLATE[3]);
  b.circle(handX - 1, handY, 2.0, RAMPS.SKIN[3]);
}

function drawDirectorTremblay(r, t) {
  // Director Sylvie Tremblay standing in front of the unobstructed snowy courtyard window!
  const b = r.batch;
  const dx = 1528, dy = FLOOR_Y;
  const breath = Math.sin(t * 1.7 + 0.4) * 0.55;
  const speaking = worldState.directorAlertTimer > 0;
  const f = -1; // facing left toward Mina & Reviewer

  b.style({ z: Z.PROP - 0.01, occ: 0, emis: 0, shade: 'round', outline: 0x0a0d12 });
  // Legs
  b.capsule(dx - 2, dy - 22, dx - 3, dy - 3, 2.8, 2.2, RAMPS.TROUSER[2]);
  b.capsule(dx + 3, dy - 22, dx + 4, dy - 3, 2.8, 2.2, RAMPS.TROUSER[1]);
  // Pale clinical wool blazer over dark turtleneck
  b.quad(dx - 6, dy - 47 + breath, dx + 7, dy - 47 + breath, dx + 7, dy - 18, dx - 7, dy - 18, RAMPS.CREAM[3]);
  b.style({ z: Z.PROP - 0.012, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(dx - 4, dy - 46 + breath, 4, 18, RAMPS.SLATE[1]);
  // Head + silver-streaked bob hair
  const hx = dx + f * 1, hy = dy - 55 + breath + (speaking ? Math.sin(t * 9) * 0.7 : 0);
  b.style({ z: Z.PROP - 0.013, occ: 0, emis: 0, shade: 'round', outline: 0x0a0d12 });
  b.ellipse(hx, hy, 5.0, 5.6, 0, RAMPS.SKIN[3]);
  b.ellipse(hx + 1.5, hy - 2.6, 5.8, 4.4, 0.1, RAMPS.PLASTER[3]);
  b.rect(hx + 1, hy - 3, 5, 7, RAMPS.PLASTER[2]);
  // Arm holding wooden clipboard (gestures slightly when speaking!)
  const clipY = dy - 34 + (speaking ? Math.sin(t * 6) * 2.5 : 0);
  b.style({ z: Z.PROP - 0.014, occ: 0, emis: 0, shade: 'round', outline: 0x0a0d12 });
  b.capsule(dx - 2, dy - 42 + breath, dx - 11, clipY, 2.3, 2.0, RAMPS.CREAM[4]);
  b.style({ z: Z.PROP - 0.015, occ: 0, emis: 12, shade: 'flat', outline: 0x161210 });
  b.rect(dx - 16, clipY - 6, 8, 10, RAMPS.WALNUT[3]);
  b.rect(dx - 15, clipY - 4, 6, 7, RAMPS.PAPER[4]);
}

/* --------------------------------------------------------------------------
   6. NAVIGATION HELPERS & SIMULATION CORE
   -------------------------------------------------------------------------- */
const IDLE = createVirtualInput(['left', 'right', 'up', 'down', 'jump']);
const SYNTH_INPUT = createVirtualInput(['left', 'right', 'up', 'down', 'jump']);

function spanToWorldX(spanId) {
  if (!spanId) return null;
  if (spanId === 'doc1-motto') return 148;
  if (spanId === 'doc1-nok') return 356;
  if (spanId === 'doc1-zurich') return 584;
  if (spanId === 'doc2-pears' || spanId === 'doc2-c') return 742;
  if (spanId.startsWith('doc2-')) return 1188;
  if (spanId === 'doc3-no-access' || spanId === 'doc3-exhibit-f') return 1396;
  if (spanId === 'doc3-auth-mseo' || spanId === 'doc3-exhibit-g' || spanId === 'doc3-exhibit-e') return 1790;
  if (spanId === 'doc4-sheet8') return 2158;
  return 356;
}

function getRoomForX(x) {
  for (const rm of ROOMS) {
    if (x >= rm.x0 && x < rm.x1) return rm;
  }
  return ROOMS[ROOMS.length - 1];
}

function findNearestProp(hx) {
  let best = null;
  let bestDist = 56;
  for (const p of INTERACTABLES) {
    if (p.room === 'doc4' && !p.alwaysReachable && !isRoom4Open()) continue;
    const d = Math.abs(hx - p.x);
    if (d < bestDist) { bestDist = d; best = p; }
  }
  return best;
}

function createSim(app) {
  const seed = app.seed;
  const demo = !!app.param('demo', false);
  const startX = ROOMS[0].spawnX;
  const startY = FLOOR_Y;
  const cam = createCamera({ viewW: VIEW_W, viewH: VIEW_H, seed });

  const sim = {
    cam,
    world: /** @type {any} */ (null),
    ctl: /** @type {any} */ (null),
    pilot: /** @type {any} */ (null),
    life: /** @type {any} */ (null),
    wind: /** @type {any} */ (null),
    ps: /** @type {any} */ (null),
    col: /** @type {any} */ (null),
    emit: /** @type {any} */ (null),
    exhibitDLamp: /** @type {any} */ (null),
    sealLamp: /** @type {any} */ (null),
    unbridge: /** @type {any} */ (null),
    stepAudioTimer: 0,

    reset() {
      if (typeof sim.unbridge === 'function') sim.unbridge();
      else sim.unbridge?.off?.();
      sim.unbridge = null;
      sim.world = createMoverWorld(MAP);
      sim.ctl = createPlatformer(sim.world, startX - 4, startY - 16, {
        onEvent: (type, e) => app.events.emit(type, e),
      });
      sim.pilot = createPilot(sim.ctl, [{ to: 2480 }]);
      reviewerAnim.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1);

      sim.wind = createWind({ x: -24, gust: 28, seed });
      sim.ps = createParticles({ capacity: 640, seed });
      sim.emit = defineEmitters(sim.ps, {
        dust:   { colors: [RAMPS.PAPER[3], RAMPS.CREAM[2]] },
        sparks: { colors: [RAMPS.VERMILION[4], RAMPS.BRASS[4], RAMPS.VERMILION[2]] },
        motes:  { colors: [RAMPS.PAPER[4], RAMPS.SNOW[4]] },
      });

      ENV.areas.length = 0;
      const col = createCollider({ tilemap: MAP });
      sim.col = col;
      sim.life = createLife({
        wind: sim.wind,
        particles: sim.ps,
        events: app.events,
        collider: col,
        emit: sim.emit,
        view: [VIEW_W, VIEW_H],
        seed,
        layers: STACK,
      });

      // === SCULPTED MONTREAL DEFERRED 2D LIGHTS (FXC-SAFE <= 10 PER SCREEN) ===
      // Zone I (SLIAS 4F Office): Warm amber desk lamp & doorway vs cold window snow
      sim.life.add(createLamp({
        name: 'r1_brass', x: 320, y: 234, color: hexToLinear(0xffbe68),
        intensity: 0.80, radius: 195, soft: true, model: 'steady', important: true,
        spill: { w: 180, h: 120, falloff: 0.72 },
      }));
      sim.life.add(createLamp({
        name: 'r1_door', x: 54, y: 210, color: hexToLinear(0xffb456),
        intensity: 0.56, radius: 145, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r1_window', x: 444, y: 132, color: hexToLinear(0x6ea4e2),
        intensity: 0.44, radius: 180, soft: true, model: 'steady',
      }));

      // Zone II (Rue Saint-Laurent Open -9°C Exterior): Sodium amber lamps + emerald Pharmacy + cobalt Kiosk!
      sim.life.add(createLamp({
        name: 'r2_market_bulb', x: 742, y: 214, color: hexToLinear(0xffbe64),
        intensity: 0.82, radius: 190, soft: true, model: 'steady', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r2_pharmacy', x: 960, y: 162, color: hexToLinear(0x46d89e),
        intensity: 0.76, radius: 175, soft: true, model: 'steady', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r2_streetlamp', x: 1018, y: 90, color: hexToLinear(0xffb858),
        intensity: 0.78, radius: 220, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r2_kiosk', x: 1188, y: 196, color: hexToLinear(0x4ea8f4),
        intensity: 0.72, radius: 165, soft: true, model: 'steady',
      }));

      // Zone III (Résidence Saint-Viateur): Warm institutional sconces + Mina cyan laptop + Courtyard snowlight
      sim.life.add(createLamp({
        name: 'r3_laptop', x: 1356, y: 236, color: hexToLinear(0x5ed2dc),
        intensity: 0.64, radius: 140, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r3_corridor', x: 1456, y: 136, color: hexToLinear(0xffc982),
        intensity: 0.66, radius: 205, soft: true, model: 'steady', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r3_courtyard', x: 1624, y: 126, color: hexToLinear(0x7cb6e8),
        intensity: 0.58, radius: 190, soft: true, model: 'steady',
      }));
      sim.exhibitDLamp = sim.life.add(createLamp({
        name: 'r3_exhibit_d', x: 1790, y: 198, color: hexToLinear(0xee4232),
        intensity: 0.66, radius: 95, soft: true, model: 'pulse', lit: false,
      }));

      // Zone IV (Room 4E Sunlit Corner -> Snowy Montreal Duplex Porch & Warm Kitchen Window!)
      sim.sealLamp = sim.life.add(createLamp({
        name: 'r4_seal', x: 1920, y: 132, color: hexToLinear(0xee4232),
        intensity: 0.56, radius: 88, soft: true, model: 'pulse',
      }));
      sim.life.add(createLamp({
        name: 'r4_window_day', x: 2158, y: 134, color: hexToLinear(0xf8f3e6),
        intensity: 0.84, radius: 260, soft: true, model: 'steady', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r4_porch_kitchen', x: 2368, y: 184, color: hexToLinear(0xffc268),
        intensity: 0.64, radius: 190, soft: true, model: 'steady', important: true,
      }));

      // === LIVING ANIMATED MONTREAL ELEMENTS ===
      // 1) Steaming electric kettle in Zone I
      sim.life.add(createPuffs({
        x: 261, y: 240, preset: 'steam', len: 56,
        colors: [RAMPS.PAPER[4], RAMPS.CREAM[3], RAMPS.PLASTER[2]],
      }));
      // 2) Cold winter breath mist from commuter at Bus Depot (-9°C!)
      sim.life.add(createPuffs({
        x: 1068, y: 249, preset: 'steam', len: 24,
        colors: [RAMPS.SNOW[4], RAMPS.SNOW[3], RAMPS.SKY_NIGHT[4]],
      }));
      // 3) Mina's coffee mug in Zone III
      sim.life.add(createPuffs({
        x: 1437, y: 240, preset: 'steam', len: 34,
        colors: [RAMPS.PAPER[3], RAMPS.SLATE[4], RAMPS.SLATE[3]],
      }));
      // 4) Warm kettle steam rising behind the lit kitchen window on the Montreal Duplex Porch!
      sim.life.add(createPuffs({
        x: 2351, y: 194, preset: 'steam', len: 30,
        colors: [RAMPS.PAPER[4], RAMPS.BRASS[4], RAMPS.CREAM[3]],
      }));
      // 5) Overhead Montreal winter street power lines swaying between streetlamps in Zone II!
      sim.life.add(createSpan({ x0: 672, y0: 84, x1: 996, y1: 84, sag: 24, preset: 'cable', colors: RAMPS.STEEL }));
      sim.life.add(createSpan({ x0: 996, y0: 84, x1: 1272, y1: 92, sag: 20, preset: 'cable', colors: RAMPS.STEEL }));
      // 6) Sunlit dust motes inside Room 4E morning shaft & Zone I window
      sim.life.add(createAmbience(sim.ps, [
        { source: 'shaft', x: 2088, w: 146, y0: 46, y1: 298, emit: 'motes', rate: 8 },
        { source: 'shaft', x: 372,  w: 144, y0: 50, y1: 294, emit: 'dust',  rate: 4 },
      ]));
      // 7) Live falling Montreal winter snow across both parallax sky AND foreground open air!
      sim.life.add(createWeather(sim.ps, {
        kind: 'snow',
        density: 0.86,
        colors: [RAMPS.SNOW[4], RAMPS.PAPER[4]],
        sheets: [
          { parallax: 0.56, share: 0.60, z: 0.64 },
          { parallax: 1.00, share: 0.40, z: Z.PROP - 0.028 },
        ],
      }));

      sim.unbridge = bridgeLife(app.events, sim.life, {
        land: { puff: [24, 50, 0.25], burst: ['dust', 6, -90], disturb: [18, 60] },
        stamp: { burst: ['sparks', 18, -90, 2.6], disturb: [34, 130] },
      });

      cam.setScene({ pxW: WORLD_W, pxH: WORLD_H });
      cam.snap(sim.ctl.body);
    },

    burstAtHero() {
      if (!sim.ctl) return;
      app.events.emit('stamp', { x: sim.ctl.anim.x, y: sim.ctl.anim.y - 28 });
    },

    teleportToRoom(roomId) {
      const rm = ROOMS.find((r) => r.id === roomId);
      if (!rm || !sim.ctl) return;
      const targetX = roomId === 'doc4' && !isRoom4Open() ? 1882 : rm.spawnX;
      sim.ctl.body.x = targetX - 4;
      sim.ctl.body.y = FLOOR_Y - 16;
      sim.ctl.anim.x = targetX;
      sim.ctl.anim.y = FLOOR_Y;
      worldState.walkTargetX = null;
      worldState.pendingInteractId = null;
      reviewerAnim.reset(targetX, FLOOR_Y, 1);
      cam.snap(sim.ctl.body);
    },

    choreographTo(targetX, instant = false) {
      if (!sim.ctl) return;
      const clampedX = !isRoom4Open() && targetX > 1898 ? 1882 : Math.max(56, Math.min(WORLD_W - 56, targetX));
      if (instant) {
        sim.ctl.body.x = clampedX - 4;
        sim.ctl.body.y = FLOOR_Y - 16;
        sim.ctl.anim.x = clampedX;
        sim.ctl.anim.y = FLOOR_Y;
        worldState.walkTargetX = null;
        reviewerAnim.reset(clampedX, FLOOR_Y, worldState.desiredFacing ?? 1);
        cam.snap(sim.ctl.body);
        return;
      }
      const dist = clampedX - sim.ctl.anim.x;
      const curRoom = getRoomForX(sim.ctl.anim.x);
      const dstRoom = getRoomForX(clampedX);
      if (curRoom.id !== dstRoom.id || Math.abs(dist) > 420) {
        const entryRaw = clampedX - Math.sign(dist || 1) * 76;
        const entryX = Math.max(dstRoom.x0 + 28, Math.min(dstRoom.x1 - 28, entryRaw));
        const safeEntry = !isRoom4Open() && entryX > 1898 ? 1760 : entryX;
        sim.ctl.body.x = safeEntry - 4;
        sim.ctl.body.y = FLOOR_Y - 16;
        sim.ctl.anim.x = safeEntry;
        sim.ctl.anim.y = FLOOR_Y;
        reviewerAnim.reset(safeEntry, FLOOR_Y, clampedX >= safeEntry ? 1 : -1);
        const roomCenter = dstRoom.x0 + VIEW_W * 0.5;
        cam.snap({ x: roomCenter, y: FLOOR_Y - 40, w: sim.ctl.body.w, h: sim.ctl.body.h });
      }
      worldState.pendingInteractId = null;
      worldState.walkTargetX = clampedX;
    },

    step(dt, rawInput) {
      worldState.tickCount++;
      const t = worldState.tickCount * STEP;
      const { world, ctl, pilot, life, wind, ps } = sim;

      const targetSeal = isRoom4Open() ? 1 : 0;
      worldState.sealOpenRatio += (targetSeal - worldState.sealOpenRatio) * 0.075;
      if (Math.abs(targetSeal - worldState.sealOpenRatio) < 0.01) worldState.sealOpenRatio = targetSeal;

      if (sim.exhibitDLamp) {
        const exD = worldState.overrideUnlocked || worldState.filedPins.includes('PIN-04');
        if (exD && !sim.exhibitDLamp.lit) sim.exhibitDLamp.ignite?.();
        else if (!exD && sim.exhibitDLamp.lit) sim.exhibitDLamp.douse?.();
      }
      if (sim.sealLamp) {
        sim.sealLamp.color = hexToLinear(isRoom4Open() ? 0x62d49a : 0xee4232);
      }

      if (worldState.rackPulseTimer > 0) worldState.rackPulseTimer = Math.max(0, worldState.rackPulseTimer - dt);
      if (worldState.lensPulseTimer > 0) worldState.lensPulseTimer = Math.max(0, worldState.lensPulseTimer - dt);
      if (worldState.zurichFlashTimer > 0) worldState.zurichFlashTimer = Math.max(0, worldState.zurichFlashTimer - dt);
      if (worldState.minaAlertTimer > 0) worldState.minaAlertTimer = Math.max(0, worldState.minaAlertTimer - dt);
      if (worldState.directorAlertTimer > 0) worldState.directorAlertTimer = Math.max(0, worldState.directorAlertTimer - dt);
      if (worldState.clickRippleT > 0) worldState.clickRippleT = Math.max(0, worldState.clickRippleT - dt);
      worldState.mouseLookCurrent += (worldState.mouseLookX - worldState.mouseLookCurrent) * 0.08;
      updateScopeParticles(t);

      let activeInput = IDLE;
      if (demo) {
        pilot.update(dt);
        activeInput = pilot.input;
      } else if (worldState.cinemaMode && !worldState.coverOpen) {
        if (worldState.walkTargetX !== null) {
          const dx = worldState.walkTargetX - ctl.anim.x;
          if (Math.abs(dx) <= 6) {
            worldState.walkTargetX = null;
            SYNTH_INPUT.set('left', false);
            SYNTH_INPUT.set('right', false);
            SYNTH_INPUT.set('jump', false);
            SYNTH_INPUT.update();
          } else {
            SYNTH_INPUT.set('left', dx < 0);
            SYNTH_INPUT.set('right', dx > 0);
            SYNTH_INPUT.set('jump', false);
            SYNTH_INPUT.update();
            activeInput = SYNTH_INPUT;
          }
        }
      } else if (!worldState.modalOpen && !worldState.coverOpen) {
        const manualMove = rawInput.down('left') || rawInput.down('right') || rawInput.down('jump');
        if (manualMove) {
          worldState.walkTargetX = null;
          worldState.pendingInteractId = null;
          activeInput = rawInput;
        } else if (worldState.walkTargetX !== null) {
          const dx = worldState.walkTargetX - ctl.anim.x;
          if (Math.abs(dx) <= 6) {
            worldState.walkTargetX = null;
            SYNTH_INPUT.set('left', false);
            SYNTH_INPUT.set('right', false);
            SYNTH_INPUT.update();
            if (worldState.pendingInteractId) {
              const pid = worldState.pendingInteractId;
              worldState.pendingInteractId = null;
              triggerPropById(pid);
            }
          } else {
            SYNTH_INPUT.set('left', dx < 0);
            SYNTH_INPUT.set('right', dx > 0);
            SYNTH_INPUT.set('jump', false);
            SYNTH_INPUT.update();
            activeInput = SYNTH_INPUT;
          }
        } else {
          activeInput = rawInput;
        }
      }

      world.update(dt);
      ctl.update(dt, activeInput);

      if (!isRoom4Open() && ctl.body.x > 1894) {
        ctl.body.x = 1894;
        ctl.anim.x = 1898;
        if (worldState.walkTargetX !== null && worldState.walkTargetX > 1898) worldState.walkTargetX = null;
      }

      if (Math.abs(ctl.anim.vx) > 25 && ctl.anim.grounded) {
        sim.stepAudioTimer += dt;
        if (sim.stepAudioTimer > 0.30) {
          sim.stepAudioTimer = 0;
          window.ArchiveAudio?.playFootstep?.(getRoomForX(ctl.anim.x).id);
        }
      } else {
        sim.stepAudioTimer = 0.24;
      }

      reviewerAnim.update(dt, ctl.anim, wind.sample);
      life.actor(ctl.body, ctl.anim.vx, ctl.anim.vy);
      life.update(dt, cam);
      ps.update(dt, sim.col, wind.sample);

      worldState.camOffsetCurrent += (worldState.camOffsetX - worldState.camOffsetCurrent) * 0.06;
      const maxCamX = isRoom4Open() ? WORLD_W - VIEW_W : 1920 - VIEW_W;
      if (worldState.scrollCamX !== null) {
        const targetCam = Math.max(0, Math.min(maxCamX, worldState.scrollCamX + worldState.mouseLookCurrent * 10));
        worldState.scrollCamCurrent += (targetCam - worldState.scrollCamCurrent) * 0.11;
        const focusProxy = {
          x: worldState.scrollCamCurrent + VIEW_W * 0.5,
          y: ctl.body.y - 24,
          w: ctl.body.w,
          h: ctl.body.h,
        };
        cam.update(dt, focusProxy);
        cam.x = worldState.scrollCamCurrent;
      } else {
        const activeRm = getRoomForX(ctl.anim.x);
        let desiredFocusX = ctl.body.x + worldState.camOffsetCurrent;
        if (worldState.cinemaMode) {
          const roomCenter = activeRm.x0 + VIEW_W * 0.5;
          desiredFocusX = roomCenter + (desiredFocusX - roomCenter) * 0.24 + worldState.mouseLookCurrent * 12;
        }
        const focusProxy = {
          x: Math.max(VIEW_W * 0.5, Math.min(WORLD_W - VIEW_W * 0.5, desiredFocusX)),
          y: ctl.body.y - 24,
          w: ctl.body.w,
          h: ctl.body.h,
        };
        cam.update(dt, focusProxy);
      }

      const rm = getRoomForX(ctl.anim.x);
      if (rm.id !== worldState.currentRoomId) {
        worldState.currentRoomId = rm.id;
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
          window.dispatchEvent(new CustomEvent('errata:room-change', { detail: rm }));
        }
      }
      const near = findNearestProp(ctl.anim.x);
      worldState.nearestPropId = near ? near.id : null;
      // Sync live DOM speech/object callout coordinates cleanly to camera each tick!
      syncDomCueOverlay(cam.x, cam.y);
    },
  };

  sim.reset();
  return sim;
}

function getCoverMetrics(rect) {
  const scale = Math.max(rect.width / VIEW_W, rect.height / VIEW_H);
  const drawW = VIEW_W * scale;
  const drawH = VIEW_H * scale;
  return {
    scale,
    offX: (rect.width - drawW) * 0.5,
    offY: (rect.height - drawH) * 0.5,
  };
}

function syncDomCueOverlay(camX, camY) {
  const layer = typeof document !== 'undefined' ? document.getElementById('stage-cue-layer') : null;
  if (!layer) return;
  const cue = worldState.activeCue;
  if (!cue || worldState.coverOpen || worldState.modalOpen) {
    if (!layer.hidden) layer.hidden = true;
    return;
  }
  const cEl = typeof document !== 'undefined' ? document.getElementById('view') : null;
  const rect = cEl ? cEl.getBoundingClientRect() : null;
  if (!rect || !rect.width || !rect.height) return;
  const { scale, offX, offY } = getCoverMetrics(rect);
  const sxPx = offX + (cue.x - camX) * scale;
  const syPx = offY + (cue.y - camY) * scale;
  if (sxPx < -120 || sxPx > rect.width + 120) {
    if (!layer.hidden) layer.hidden = true;
    return;
  }
  const bubble = layer.firstElementChild;
  if (bubble instanceof HTMLElement) {
    const padX = Math.min(170, rect.width * 0.22);
    const clampedX = Math.max(padX, Math.min(rect.width - padX, sxPx));
    const clampedY = Math.max(118, Math.min(rect.height - 64, syPx));
    bubble.style.left = clampedX.toFixed(1) + 'px';
    bubble.style.top = clampedY.toFixed(1) + 'px';
  }
  if (layer.hidden) layer.hidden = false;
}

/* --------------------------------------------------------------------------
   7. LIVE IN-WORLD ANIMATED DETAILS, STREET SIGNALS, REFLECTIONS & FX
   -------------------------------------------------------------------------- */
function drawZone1LiveDetails(r, t) {
  const b = r.batch;
  // Subtle pulsing 0.0001 outlier point on the framed distribution chart
  const pulse = 110 + Math.round(Math.sin(t * 4.4) * 32);
  b.style({ z: Z.PROP - 0.014, occ: 0, emis: pulse, emisGI: 0, shade: 'flat', outline: null });
  b.rect(285, 131, 3, 3, RAMPS.VERMILION[4]);

  // Red IN ABSENTIA diagonal strike across Zurich vitrine when clicked
  if (worldState.zurichFlashTimer > 0) {
    b.style({ z: Z.FRONT, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
    b.line(568, 112, 602, 164, 2.2, RAMPS.VERMILION[4]);
    b.line(602, 112, 568, 164, 2.2, RAMPS.VERMILION[4]);
  }
}

function drawZone2StreetLive(r, t) {
  const b = r.batch;
  const f = Math.floor(t * 6);
  const active = worldState.activeAlibi;

  // 1) Gentle emerald neon pulse on Pharmacie Saint-Laurent cross
  const neonGlow = 128 + Math.round(Math.sin(t * 3.2) * 24);
  b.style({ z: Z.PROP - 0.016, occ: 0, emis: neonGlow, emisGI: 0, shade: 'flat', outline: null });
  b.rect(963, 148, 4, 18, RAMPS.EMERALD[4]);
  b.rect(956, 155, 18, 4, RAMPS.EMERALD[4]);

  // 2) Live illuminated Bus Depot Shelter Display Board (x=1004, y=170, w=84, h=64)
  const sx = 1004, sy = 170, sw = 84, sh = 64;
  b.style({ z: Z.PROP - 0.012, occ: 0, emis: 74, emisGI: 18, shade: 'flat', outline: null });
  if (active === 'A') {
    // Cluster A: Empty Zurich Hall Lectern
    b.rect(sx, sy, sw, sh, 0x162234);
    b.rect(sx, sy + 46, sw, 18, RAMPS.WALNUT[1]);
    b.rect(sx + 10, sy + 6, 16, 30, RAMPS.SKY_DAWN[3]);
    b.rect(sx + 58, sy + 6, 16, 30, RAMPS.SKY_DAWN[3]);
    b.rect(sx + 34, sy + 28, 16, 26, RAMPS.WALNUT[3]);
    b.rect(sx + 31, sy + 25, 22, 4, RAMPS.WALNUT[4]);
    b.rect(sx + 36, sy + 22, 12, 3, RAMPS.PAPER[4]);
    b.rect(sx + 44, sy + 26, 2, 10 + (f % 3), RAMPS.VERMILION[4]);
  } else if (active === 'B') {
    // Cluster B: Jean-Talon Market Pears in Sleet
    b.rect(sx, sy, sw, sh, 0x101c2a);
    for (let i = 0; i < 6; i++) b.rect(sx + i * 14, sy + 4, 14, 10, i % 2 ? RAMPS.OXBLOOD[3] : RAMPS.CREAM[3]);
    b.circle(sx + 42, sy + 22, 2.5, RAMPS.BRASS[4]);
    b.rect(sx + 12, sy + 40, 46, 18, RAMPS.WALNUT[2]);
    for (let i = 0; i < 5; i++) b.circle(sx + 18 + i * 8, sy + 37, 3.5, RAMPS.BRASS[3]);
    b.rect(sx + 62, sy + 40, 14, 18, RAMPS.PLASTER[3]);
    for (let k = 0; k < 12; k++) {
      b.rect(sx + ((k * 17 + Math.floor(t * 32)) % sw), sy + ((k * 13 + Math.floor(t * 58)) % sh), 1, 4, RAMPS.SNOW[4]);
    }
  } else if (active === 'C') {
    // Cluster C: Snowy Twilight Wooden Screen Door Ajar + Warm Amber Spill
    b.rect(sx, sy, sw, sh, 0x0e1526);
    b.rect(sx, sy + 50, sw, 14, RAMPS.SNOW[4]);
    b.rect(sx + 46, sy + 10, 24, 42, RAMPS.BRASS[4]);
    b.rect(sx + 32, sy + 12, 14, 40, RAMPS.WALNUT[2]);
    for (let k = 0; k < 12; k++) {
      b.rect(sx + ((k * 19 + Math.floor(t * 10)) % 44), sy + ((k * 11 + Math.floor(t * 18)) % sh), 2, 2, RAMPS.SNOW[4]);
    }
  } else {
    // Live Montreal Winter Departure Board (quiet amber/cyan timetable rows)
    b.rect(sx, sy, sw, sh, 0x0a111c);
    b.rect(sx + 4, sy + 6, sw - 8, 5, RAMPS.BRASS[3]);
    for (let row = 0; row < 4; row++) {
      const ry = sy + 18 + row * 10;
      const blink = ((f + row * 2) % 7) === 0;
      b.rect(sx + 6, ry, 28, 3, RAMPS.PAPER[3]);
      b.rect(sx + 40, ry, 22, 3, blink ? RAMPS.VERMILION[4] : RAMPS.TEAL[3]);
      b.rect(sx + 68, ry, 10, 3, RAMPS.BRASS[4]);
    }
  }

  // 3) SLIAS Street Kiosk Live Scanline & Lens Pulse Arc toward Bus Shelter!
  const termY = 173 + Math.floor((t * 18) % 44);
  b.style({ z: Z.PROP - 0.016, occ: 0, emis: 132, emisGI: 0, shade: 'flat', outline: null });
  b.rect(1157, termY, 62, 1, RAMPS.TEAL[4]);

  if (worldState.lensPulseTimer > 0) {
    const prog = 1 - worldState.lensPulseTimer / 1.3;
    const col = worldState.lensPulseAlt ? RAMPS.VERMILION[4] : RAMPS.BRASS[4];
    const bx = Math.round(1184 - prog * 140);
    const by = Math.round(196 - Math.sin(prog * Math.PI) * 52);
    b.style({ z: Z.FRONT, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
    b.line(1184, 196, bx, by, 1.8, col);
    b.circle(bx, by, 4, col);
  }
}

function drawWallEntropyScopeLive(r) {
  const b = r.batch;
  b.style({ z: Z.PROP - 0.015, occ: 0, emis: 70, emisGI: 0, shade: 'flat', outline: null });
  b.line(SCOPE.x + SCOPE.w * 0.5, SCOPE.y + 3, SCOPE.x + SCOPE.w * 0.5, SCOPE.y + SCOPE.h - 3, 1, RAMPS.STEEL[2]);
  b.line(SCOPE.x + 3, SCOPE.y + SCOPE.h * 0.5, SCOPE.x + SCOPE.w - 3, SCOPE.y + SCOPE.h * 0.5, 1, RAMPS.STEEL[2]);

  for (const p of scopeParticles) {
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    if (px < SCOPE.x + 1 || px >= SCOPE.x + SCOPE.w - 2 || py < SCOPE.y + 1 || py >= SCOPE.y + SCOPE.h - 2) continue;
    const isHot = (worldState.entropyMode === 'fork' && p.cFork === 2) ||
                  (worldState.entropyMode === 'fog' && p.cFog === 0);
    const col = isHot ? RAMPS.VERMILION[4] : worldState.entropyMode === 'fog' ? RAMPS.PLASTER[3] : RAMPS.TEAL[4];
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: isHot ? 150 : 96, emisGI: 0, shade: 'flat', outline: null });
    const sz = isHot && worldState.entropyZoom ? 3 : 2;
    b.rect(px, py, sz, sz, col);
  }

  if (worldState.entropyZoom && worldState.entropyMode === 'fork') {
    const cx = SCOPE.x + 116;
    const cy = SCOPE.y + 47;
    b.style({ z: Z.PROP - 0.024, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
    b.rect(cx - 16, cy - 15, 6, 2, RAMPS.VERMILION[4]);
    b.rect(cx - 16, cy - 15, 2, 6, RAMPS.VERMILION[4]);
    b.rect(cx + 11, cy - 15, 6, 2, RAMPS.VERMILION[4]);
    b.rect(cx + 15, cy - 15, 2, 6, RAMPS.VERMILION[4]);
    b.rect(cx - 16, cy + 14, 6, 2, RAMPS.VERMILION[4]);
    b.rect(cx - 16, cy + 10, 2, 6, RAMPS.VERMILION[4]);
    b.rect(cx + 11, cy + 14, 6, 2, RAMPS.VERMILION[4]);
    b.rect(cx + 15, cy + 10, 2, 6, RAMPS.VERMILION[4]);
  }
}

function drawRoom4DoorAndCorkboard(r, t) {
  const b = r.batch;
  // 1) Secure-unit magnetic door at x = 1920
  const closedH = Math.round((FLOOR_Y - 150) * (1 - worldState.sealOpenRatio));
  if (closedH > 2) {
    b.style({ z: Z.PROP - 0.02, occ: OCC_CAST, emis: 0, shade: 'bevel', outline: 0x080a0e });
    b.rect(1914, 150, 12, closedH, RAMPS.STEEL[2]);
    for (let i = 0; i < 4; i++) {
      const by = 166 + i * 32;
      if (by < 150 + closedH - 6) {
        const lit = worldState.filedPins.length > i || worldState.overrideUnlocked;
        b.style({ z: Z.PROP - 0.025, occ: 0, emis: 130, emisGI: 0, shade: 'flat', outline: null });
        b.rect(1916, by, 8, 4, lit ? RAMPS.BRASS[4] : RAMPS.VERMILION[4]);
      }
    }
  }
  for (let i = 0; i < 4; i++) {
    const lit = worldState.filedPins.length > i || worldState.overrideUnlocked;
    b.style({ z: Z.PROP - 0.036, occ: 0, emis: 138, emisGI: 0, shade: 'flat', outline: null });
    b.rect(1908 + i * 7, 127, 4, 4, lit ? RAMPS.BRASS[4] : RAMPS.VERMILION[4]);
  }

  // 2) Exhibit D crimson LED on Residence Records Cabinet when PIN-04 filed!
  if (worldState.overrideUnlocked || worldState.filedPins.includes('PIN-04')) {
    const pulse = 115 + Math.round(Math.sin(t * 5) * 24);
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: pulse, emisGI: 0, shade: 'flat', outline: null });
    b.rect(1764, 198, 52, 4, RAMPS.VERMILION[4]);
  }

  // 3) Hana's Dictionary Errata Cards + Isaac's Headword Cards pinned on Corkboard
  const count = Math.max(2, isRoom4Open() ? 5 : worldState.filedPins.length);
  for (let i = 0; i < count; i++) {
    const sx = 1974 + (i % 3) * 26;
    const sy = 118 + Math.floor(i / 3) * 34;
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: 18, emisGI: 0, shade: 'flat', outline: 0x2e2923 });
    b.rect(sx, sy, 18, 24, i < 2 ? RAMPS.CREAM[4] : RAMPS.PAPER[4]);
    b.style({ z: Z.PROP - 0.022, occ: 0, emis: 65, emisGI: 0, shade: 'flat', outline: null });
    b.rect(sx + 8, sy + 2, 3, 3, i < 2 ? RAMPS.BOOK_SAGE[3] : RAMPS.VERMILION[4]);
    b.rect(sx + 3, sy + 9, 12, 1, RAMPS.SLATE[2]);
    b.rect(sx + 3, sy + 13, 9, 1, RAMPS.SLATE[2]);
  }
}

function drawMontrealAtmosphereFx(r, t) {
  const fx = r.fx;
  const camX = r.camera.x;
  const shimmerPhase = Math.floor(t * 5);

  // ZONE I: Office moonlight shafts + warm doorway spill + waxed floor reflection
  if (camX < 720) {
    fx.style({ blend: 'add', z: Z.PROP - 0.025, air: true });
    fx.veilStyle({ levels: 3, cell: [5, 42], grain: 0.45, edge: 0.55, dither: 0.28, turn: 'axis', seed: 11 });
    fx.plume(404, 56, 304, FLOOR_Y, 26, 48, 0x7cb0ec, 0.14, 0, 0.45, 0, t * 4);
    fx.plume(476, 56, 386, FLOOR_Y, 26, 48, 0x7cb0ec, 0.13, 0, 0.45, 0, t * 4);
    fx.plume(320, 232, 324, 256, 12, 34, 0xffc670, 0.18, 0, 0.4, 0, 0);
    fx.style({ blend: 'alpha', z: Z.SURFACE - 0.01 });
    fx.mirrorStyle({ row: 1, jitter: 0, gap: 0.42, stretch: 0.85, fade: 0.86, seed: 12 });
    fx.mirror(16, FLOOR_Y + 2, 608, 28, FLOOR_Y, 0x5c4430, 0.15, 0);
  }

  // ZONE II: OPEN -9°C MONTREAL STREET — Sodium streetlamp snow-cones + WET ASPHALT GPU REFLECTIONS!
  if (camX + VIEW_W > 620 && camX < 1340) {
    fx.style({ blend: 'add', z: Z.PROP - 0.025, air: true });
    fx.veilStyle({ levels: 3, cell: [6, 44], grain: 0.48, edge: 0.54, dither: 0.26, turn: 'axis', seed: 22 });
    fx.plume(694, 82, 694, FLOOR_Y, 16, 78, 0xffb858, 0.18, 0, 0.46, 0, t * 4);
    fx.plume(1018, 82, 1018, FLOOR_Y, 16, 84, 0xffb858, 0.19, 0, 0.46, 0, t * 4);
    fx.plume(742, 218, 742, FLOOR_Y, 12, 48, 0xffc872, 0.15, 0, 0.42, 0, 0);
    // Wet salted Montreal winter street live GPU reflections!
    fx.style({ blend: 'alpha', z: Z.SURFACE - 0.01 });
    fx.mirrorStyle({ row: 1, jitter: 1, gap: 0.30, stretch: 1.0, fade: 0.56, seed: 24 });
    fx.mirror(648, FLOOR_Y + 2, 624, 52, FLOOR_Y, 0x8aa8c8, 0.48, shimmerPhase);
    // Shimmering specular puddles (amber streetlamp, emerald pharmacy cross, cobalt kiosk!)
    fx.style({ blend: 'add', z: Z.SURFACE - 0.012 });
    fx.streakStyle({ gap: 0.52, jitter: 1, taper: 0.65, row: 1, dir: 'down' });
    fx.streak(738, FLOOR_Y + 4, 42, 18, 0xffbe64, 0.22, 21, shimmerPhase);
    fx.streak(956, FLOOR_Y + 4, 46, 16, 0x46d89e, 0.28, 22, shimmerPhase);
    fx.streak(1184, FLOOR_Y + 4, 42, 18, 0x52b4f6, 0.24, 23, shimmerPhase);
  }

  // ZONE III: Résidence Saint-Viateur Snowy Courtyard Moonlight + Warm Hall Floor Sheen
  if (camX + VIEW_W > 1260 && camX < 1980) {
    fx.style({ blend: 'add', z: Z.PROP - 0.025, air: true });
    fx.veilStyle({ levels: 3, cell: [5, 42], grain: 0.46, edge: 0.52, dither: 0.26, turn: 'axis', seed: 31 });
    fx.plume(1560, 52, 1490, FLOOR_Y, 28, 56, 0x84bcf0, 0.13, 0, 0.45, 0, t * 4);
    fx.plume(1670, 52, 1600, FLOOR_Y, 28, 56, 0x84bcf0, 0.13, 0, 0.45, 0, t * 4);
    fx.style({ blend: 'alpha', z: Z.SURFACE - 0.01 });
    fx.mirrorStyle({ row: 1, jitter: 0, gap: 0.52, stretch: 1.0, fade: 0.72, seed: 33 });
    fx.mirror(1292, FLOOR_Y + 2, 616, 36, FLOOR_Y, 0x7a8894, 0.20, 0);
  }

  // ZONE IV: Pale Winter Morning Sky Backdrop (Zone IV ONLY — zero sky seam in Zones I-III!) + Sunbeams + Porch Warmth!
  if (camX + VIEW_W > 1900) {
    // Smooth pale winter Montreal dawn sky over Zone IV's open porch & behind Room 4E window
    fx.style({ blend: 'alpha', z: 0.94 });
    fx.rect(2080, 0, 480, 74, 0x5c7894, 0.88);
    fx.rect(2080, 74, 480, 72, 0x8ea8bc, 0.88);
    fx.rect(2080, 146, 480, 158, 0xc8d8e4, 0.84);
    // Pale winter dawn light veil behind Room 4E window
    fx.style({ blend: 'alpha', z: Z.WALL + 0.04 });
    fx.rect(2084, 44, 152, 174, 0xdce8f0, 0.54);
    fx.style({ blend: 'add', z: Z.PROP - 0.028, air: true });
    fx.veilStyle({ levels: 3, cell: [6, 46], grain: 0.35, edge: 0.52, dither: 0.24, turn: 'axis', seed: 41 });
    fx.plume(2122, 54, 2216, FLOOR_Y, 24, 52, 0xfff5dc, 0.16, 0, 0.42, 0, t * 3);
    fx.plume(2182, 54, 2270, FLOOR_Y, 24, 50, 0xfff5dc, 0.15, 0, 0.42, 0, t * 3);
    // Warm golden light spilling out of the duplex kitchen window onto the snowy porch!
    fx.plume(2368, 176, 2368, FLOOR_Y, 32, 74, 0xffc66e, 0.18, 0, 0.44, 0, 0);
    // Radiator shimmer in Room 4E
    fx.style({ z: Z.PROP - 0.015 });
    fx.shimmerStyle({ row: 1, cell: 24, edge: 0.35, parallax: 1, seed: 44 });
    fx.shimmer(2088, 222, 148, 24, 1, t * 1.4);
    // Warm porch bulb & brass plinth star glints
    const glint = 0.55 + Math.sin(t * 2.8) * 0.35;
    fx.style({ blend: 'add', z: Z.FRONT });
    fx.star(2309, 139, 5, 0xffe8a0, glint, 1);
    fx.star(2502, 222, 5, 0xfff0b0, glint, 1);

    // Live Sheet 10 Graphite Strike Halo ("She can [not] choose.")
    if (worldState.strikeProgress > 0.02) {
      const sp = worldState.strikeProgress;
      fx.style({ blend: 'add', z: Z.FRONT });
      fx.ring(2366, 246, 10 + sp * 28, 2, 0xff8a74, 0.35 + sp * 0.45, 0.45);
      fx.glow(2366, 246, 18 + sp * 34, 0xffd89c, 0.22 * sp, 1.8);
    }
  }

  // Pulsing warm focus halo around the current beat's required interactive world object!
  if (worldState.gatePropId) {
    const gp = INTERACTABLES.find((x) => x.id === worldState.gatePropId);
    if (gp) {
      const pulseR = Math.max(gp.w, gp.h) * 0.34 + Math.sin(t * 4.2) * 3.5;
      fx.style({ blend: 'add', z: Z.FRONT });
      fx.ring(gp.x, gp.y, pulseR, 1.8, gp.accent || 0xe6604c, 0.58 + Math.sin(t * 4.2) * 0.2, 0.65);
    }
  }

  // Click sonar ripple
  if (worldState.clickRippleT > 0) {
    const p = 1 - worldState.clickRippleT / 0.55;
    fx.style({ blend: 'add', z: Z.FRONT });
    fx.ring(worldState.clickRippleX, worldState.clickRippleY, 6 + p * 34, 1.8, worldState.clickRippleCol, (1 - p) * 0.85, 0.72);
  }
}

function drawInWorldActiveEvidenceThread(r, heroX, heroY, t) {
  if (!worldState.activePinSpan || worldState.activePinWorldX === null) return;
  const b = r.batch;
  const x0 = worldState.activePinWorldX;
  const y0 = 224;
  const x1 = Math.round(heroX);
  const y1 = Math.round(heroY - 34);
  const mx = (x0 + x1) * 0.5;
  const my = Math.max(y0, y1) + 18 + Math.sin(t * 4) * 2.5;
  b.style({ z: Z.FRONT, occ: 0, emis: 150, emisGI: 0, shade: 'flat', outline: null });
  const steps = 18;
  let px = x0, py = y0;
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const mu = 1 - u;
    const nx = mu * mu * x0 + 2 * mu * u * mx + u * u * x1;
    const ny = mu * mu * y0 + 2 * mu * u * my + u * u * y1;
    b.line(px, py, nx, ny, 1.6, RAMPS.VERMILION[4]);
    px = nx; py = ny;
  }
  b.circle(x0, y0, 3.5, RAMPS.VERMILION[4]);
  b.circle(x1, y1, 3.0, RAMPS.VERMILION[4]);
}

function drawInWorldXrayOverlay(r, t) {
  if (!worldState.xrayOn) return;
  const b = r.batch;
  const scanX = Math.floor((t * 145) % 640);
  b.style({ z: Z.FRONT, occ: 0, emis: 138, emisGI: 0, shade: 'flat', outline: null });
  b.line(scanX, 32, scanX, FLOOR_Y, 2, RAMPS.COBALT[4]);
  b.line(Math.max(0, scanX - 8), 32, Math.max(0, scanX - 8), FLOOR_Y, 1, RAMPS.TEAL[3]);
  for (const [cx, cy] of [[148, 152], [266, 250], [368, 248]]) {
    b.rect(cx - 8, cy - 1, 16, 1, RAMPS.TEAL[4]);
    b.rect(cx - 1, cy - 6, 1, 12, RAMPS.TEAL[4]);
  }
  const dx = 426, dy = 264;
  const pulse = 10 + Math.round(Math.sin(t * 6.2) * 2.5);
  b.style({ z: Z.FRONT, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
  b.rect(dx - pulse, dy - pulse, 6, 2, RAMPS.VERMILION[4]);
  b.rect(dx - pulse, dy - pulse, 2, 6, RAMPS.VERMILION[4]);
  b.rect(dx + pulse - 5, dy - pulse, 6, 2, RAMPS.VERMILION[4]);
  b.rect(dx + pulse - 1, dy - pulse, 2, 6, RAMPS.VERMILION[4]);
  b.rect(dx - pulse, dy + pulse - 1, 6, 2, RAMPS.VERMILION[4]);
  b.rect(dx - pulse, dy + pulse - 5, 2, 6, RAMPS.VERMILION[4]);
  b.rect(dx + pulse - 5, dy + pulse - 1, 6, 2, RAMPS.VERMILION[4]);
  b.rect(dx + pulse - 1, dy + pulse - 5, 2, 6, RAMPS.VERMILION[4]);
  b.line(dx, dy - pulse - 2, dx, dy - pulse - 24 - Math.round(Math.sin(t * 8) * 4), 2, RAMPS.VERMILION[4]);
}

function drawPropBeacons(r, t) {
  const b = r.batch;
  const bob = Math.round(Math.sin(t * 3.0) * 1.8);
  const hov = worldState.hoveredPropId;
  if (hov) {
    const hp = INTERACTABLES.find((x) => x.id === hov);
    if (hp) {
      const x0 = Math.round(hp.x - hp.w * 0.5) - 3;
      const y0 = Math.round(hp.y - hp.h * 0.5) - 3;
      const x1 = Math.round(hp.x + hp.w * 0.5) + 3;
      const y1 = Math.round(hp.y + hp.h * 0.5) + 3;
      const col = hp.accent || RAMPS.BRASS[4];
      b.style({ z: Z.FRONT, occ: 0, emis: 150, emisGI: 0, shade: 'flat', outline: null });
      b.rect(x0, y0, 8, 2, col); b.rect(x0, y0, 2, 8, col);
      b.rect(x1 - 7, y0, 8, 2, col); b.rect(x1 - 1, y0, 2, 8, col);
      b.rect(x0, y1 - 1, 8, 2, col); b.rect(x0, y1 - 7, 2, 8, col);
      b.rect(x1 - 7, y1 - 1, 8, 2, col); b.rect(x1 - 1, y1 - 7, 2, 8, col);
    }
  }
  const curRm = worldState.currentRoomId;
  for (const p of INTERACTABLES) {
    if (p.room !== curRm && !p.alwaysReachable) continue;
    if (p.room === 'doc4' && !p.alwaysReachable && !isRoom4Open()) continue;
    const isSpot = p.id === worldState.spotlightPropId || p.id === hov;
    const bx = Math.round(p.x);
    const by = Math.round(p.y - p.h * 0.5 - 6 + (isSpot ? bob : 0));
    b.style({ z: Z.FRONT, occ: 0, emis: isSpot ? 150 : 88, emisGI: 0, shade: 'flat', outline: null });
    const col = p.accent || RAMPS.BRASS[4];
    if (isSpot) {
      b.rect(bx - 3, by - 3, 7, 7, col);
      b.rect(bx - 1, by - 1, 3, 3, RAMPS.PAPER[4]);
    } else {
      b.rect(bx - 1, by - 1, 3, 3, col);
    }
  }
}

/* --------------------------------------------------------------------------
   8. SCENE ASSEMBLY & WEBGL2 BOOT
   -------------------------------------------------------------------------- */
let activeSim = /** @type {any} */ (null);
let lifeStats = () => /** @type {any} */ (null);

function emitBrowserEvent(name, detail) {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(name, { detail }));
  }
}

function triggerPropById(propId) {
  const prop = INTERACTABLES.find((p) => p.id === propId);
  if (!prop) return;
  worldState.clickRippleX = prop.x;
  worldState.clickRippleY = prop.y;
  worldState.clickRippleT = 0.55;
  worldState.clickRippleCol = prop.accent || 0x82bcf0;
  if (activeSim) {
    worldState.desiredPose = 'inspect';
    worldState.spotlightPropId = prop.id;
    activeSim.choreographTo(Math.max(56, Math.min(WORLD_W - 56, prop.x - 14)), false);
  }
  if (prop.action === 'zurich') worldState.zurichFlashTimer = 1.5;
  else if (prop.action === 'mina') worldState.minaAlertTimer = 2.2;
  else if (prop.action === 'director') worldState.directorAlertTimer = 2.4;
  else if (prop.action === 'kettle' && activeSim?.ps && activeSim?.emit?.motes != null) {
    activeSim.ps.burst(activeSim.emit.motes, 261, 236, 18, -90, 0, -8, 42);
  } else if (prop.action === 'sill' && activeSim?.ps && activeSim?.emit?.motes != null) {
    activeSim.ps.burst(activeSim.emit.motes, 2158, 206, 20, -70, 0, -4, 60);
  }
  window.ArchiveAudio?.playRelayTick?.();
  emitBrowserEvent('errata:prop-click', prop);
}

function archiveScene(app) {
  const baked = bakeArchiveWorld(GRID, STACK, app.seed);
  const sim = createSim(app);
  activeSim = sim;
  lifeStats = () => sim.life.stats;

  return {
    camera: sim.cam,
    enter() {
      app.renderer.setEnvironment(ENV);
      app.renderer.preloadPalette('errata');
      app.setLayers(baked);
    },
    update(dt) {
      sim.step(dt, app.input);
    },
    time(t) {
      sim.reset();
      for (let i = 0, n = Math.round(t / STEP); i < n; i++) sim.step(STEP, IDLE);
    },
    render(r) {
      const t = worldState.tickCount * STEP;
      sim.life.draw(r.batch, 0, r.camera);
      drawZone1LiveDetails(r, t);
      drawZone2StreetLive(r, t);
      drawStreetActors(r, t);
      drawWallEntropyScopeLive(r);
      drawRoom4DoorAndCorkboard(r, t);
      drawMinaSeo(r, t);
      drawDirectorTremblay(r, t);
      drawNoirReviewer(r, t);
      sim.life.draw(r.batch, 1);
      drawPropBeacons(r, t);
      drawInWorldXrayOverlay(r, t);
      drawInWorldActiveEvidenceThread(r, sim.ctl.anim.x, sim.ctl.anim.y, t);
      sim.ps.drawInto(r.batch, r.fx);
      drawMontrealAtmosphereFx(r, t);
      sim.life.drawFx(r.fx);
      sim.life.lights(r);
      sim.life.areas(ENV);
    },
    drawUi(ui) {
      if (worldState.coverOpen || worldState.modalOpen) return;
      const camX = Math.round(sim.cam.x);
      const camY = Math.round(sim.cam.y);
      const targetId = worldState.hoveredPropId;
      if (targetId) {
        const prop = INTERACTABLES.find((p) => p.id === targetId);
        if (prop) {
          const sx = Math.round(prop.x - camX);
          const sy = Math.max(22, Math.round(prop.y - prop.h * 0.5 - camY - 18));
          const label = prop.id === 'r4-seal' && !isRoom4Open()
            ? `MAG-LOCKED DOOR (${worldState.filedPins.length}/4 ERRATA)`
            : prop.prompt;
          const tw = font.measure(label, FONT_TINY) + 12;
          const bx = Math.max(8, Math.min(VIEW_W - tw - 8, sx - (tw >> 1)));
          ui.rect(bx - 1, sy - 1, tw + 2, 14, prop.accent || 0xe6604c, 0.94);
          ui.rect(bx, sy, tw, 12, 0x0b0f17, 0.94);
          font.draw(ui, label, bx + 6, sy + 3, { font: FONT_TINY, color: 0xfaf6ec });
        }
      }
    },
    inspect() {
      const A = sim.ctl.anim;
      return {
        x: Math.round(A.x), y: Math.round(A.y), vx: Math.round(A.vx), vy: Math.round(A.vy),
        grounded: !!A.grounded, pose: worldState.desiredPose,
        camX: Math.round(sim.cam.x), room: worldState.currentRoomId,
        filedPins: worldState.filedPins.length,
        room4Open: isRoom4Open(),
        paletteColors: PAL.length,
        life: { ...sim.life.stats },
      };
    },
    boxes() {
      const A = sim.ctl.anim;
      return [{ name: 'hero', role: 'hero', state: worldState.desiredPose, x: A.x - 12, y: A.y - HERO_H, w: 24, h: HERO_H }];
    },
  };
}

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('view'));
const app = await createApp({
  canvas,
  width: VIEW_W,
  height: VIEW_H,
  seed: 19,
  scenes: { level: archiveScene },
  initial: 'level',
  input: { preset: 'platformer' },
  rendererOptions: { depth: STACK.depth },
  audio: { manifest: {}, storageKey: 'errata.px.audio' },
});

const page = /** @type {any} */ (globalThis).__px;
if (page) { page.life = () => lifeStats(); }

function clientToWorld(clientX, clientY) {
  if (!canvas || !activeSim) return null;
  const r = canvas.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  const { scale, offX, offY } = getCoverMetrics(r);
  const vx = (clientX - r.left - offX) / scale;
  const vy = (clientY - r.top - offY) / scale;
  if (vx < 0 || vx > VIEW_W || vy < 0 || vy > VIEW_H) return null;
  return {
    vx, vy,
    nx: (vx / VIEW_W - 0.5) * 2,
    wx: vx + activeSim.cam.x,
    wy: vy + activeSim.cam.y,
  };
}

function isUiSurfaceTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest(
    '.story-card, .act-gate-card, .top-bar, .scrolly-rail, .stage-cue-bubble, .errata-drawer, .folio-backdrop, .lens-popover, .cover-hero-card, .floating-toast, .pin-banner, dialog, button, a, input, label'
  ));
}

function hitTestProp(wx, wy) {
  let best = null;
  let bestArea = Infinity;
  for (const p of INTERACTABLES) {
    if (p.room === 'doc4' && !p.alwaysReachable && !isRoom4Open()) continue;
    if (wx >= p.x - p.w * 0.5 - 6 && wx <= p.x + p.w * 0.5 + 6 &&
        wy >= p.y - p.h * 0.5 - 8 && wy <= p.y + p.h * 0.5 + 8) {
      const area = p.w * p.h;
      if (area < bestArea) { bestArea = area; best = p; }
    }
  }
  return best;
}

if (canvas) {
  window.addEventListener('mousemove', (e) => {
    if (worldState.modalOpen || worldState.coverOpen || isUiSurfaceTarget(e.target)) {
      worldState.hoveredPropId = null;
      document.body.style.cursor = '';
      return;
    }
    const pt = clientToWorld(e.clientX, e.clientY);
    if (!pt) { worldState.hoveredPropId = null; worldState.mouseLookX = 0; document.body.style.cursor = ''; return; }
    worldState.mouseLookX = pt.nx;
    const hit = hitTestProp(pt.wx, pt.wy);
    worldState.hoveredPropId = hit ? hit.id : null;
    document.body.style.cursor = hit ? 'pointer' : '';
  });
  window.addEventListener('click', (e) => {
    if (worldState.modalOpen || worldState.coverOpen || !activeSim || isUiSurfaceTarget(e.target)) return;
    const pt = clientToWorld(e.clientX, e.clientY);
    if (!pt) return;
    const hit = hitTestProp(pt.wx, pt.wy);
    if (hit) {
      triggerPropById(hit.id);
      return;
    }
    const rm = getRoomForX(activeSim.ctl.anim.x);
    const clampedX = Math.max(rm.x0 + 36, Math.min(rm.x1 - 36, pt.wx));
    worldState.clickRippleX = clampedX;
    worldState.clickRippleY = FLOOR_Y - 2;
    worldState.clickRippleT = 0.42;
    worldState.clickRippleCol = 0xc9a35c;
    activeSim.choreographTo(clampedX, false);
  });
}

/** @type {any} */ (window).ERRATA_WORLD = {
  ROOMS,
  INTERACTABLES,
  setCinemaMode(flag) { worldState.cinemaMode = Boolean(flag); },
  setCoverOpen(flag) { worldState.coverOpen = Boolean(flag); },
  setModalOpen(flag) { worldState.modalOpen = Boolean(flag); },
  setNarrationOpen(flag) { worldState.narrationOpen = Boolean(flag); },
  setGoalProp(propId) { worldState.goalPropId = propId || null; },
  setSpotlight(propId) { worldState.spotlightPropId = propId || null; },
  setGateProp(propId) { worldState.gatePropId = propId || null; },
  getCamX() { return activeSim ? Math.round(activeSim.cam.x) : 0; },
  setScrollCamera(camX, instant = false) {
    if (camX === null || camX === undefined) {
      worldState.scrollCamX = null;
      return;
    }
    const maxCamX = isRoom4Open() ? WORLD_W - VIEW_W : 1920 - VIEW_W;
    const clamped = Math.max(0, Math.min(maxCamX, Number(camX) || 0));
    worldState.scrollCamX = clamped;
    if (instant) {
      worldState.scrollCamCurrent = clamped;
      if (activeSim) activeSim.cam.x = clamped;
    }
  },
  setCue(cue) {
    worldState.activeCue = cue || null;
    if (activeSim) syncDomCueOverlay(activeSim.cam.x, activeSim.cam.y);
  },
  triggerProp(propId) { triggerPropById(propId); },
  setXray(flag) { worldState.xrayOn = Boolean(flag); },
  setActivePin(spanId) {
    worldState.activePinSpan = spanId || null;
    worldState.activePinWorldX = spanToWorldX(spanId);
  },
  choreographBeat({
    x,
    pose = 'idle',
    facing = null,
    spotlightPropId = null,
    threadSpanId = null,
    camOffsetX = 0,
    instant = false,
  } = {}) {
    worldState.desiredPose = pose;
    worldState.desiredFacing = facing;
    worldState.camOffsetX = camOffsetX;
    worldState.spotlightPropId = spotlightPropId || null;
    if (threadSpanId !== undefined) {
      worldState.activePinSpan = threadSpanId || null;
      worldState.activePinWorldX = spanToWorldX(threadSpanId);
    }
    if (activeSim && typeof x === 'number') activeSim.choreographTo(x, instant);
  },
  choreographScene({ x, pose = 'idle', facing = null, camOffsetX = 0, instant = false, spotlightPropId = null, threadSpanId = null } = {}) {
    this.choreographBeat({ x, pose, facing, camOffsetX, instant, spotlightPropId, threadSpanId });
  },
  burstAtHero() {
    if (activeSim) activeSim.burstAtHero();
  },
  syncArchiveState(st) {
    const prevCount = worldState.filedPins.length;
    worldState.filedPins = Array.isArray(st.filedPins) ? [...st.filedPins] : [];
    worldState.overrideUnlocked = Boolean(st.overrideUnlocked);
    worldState.activeAlibi = st.activeAlibi || null;
    worldState.entropyMode = st.activeEntropyKey || 'fork';
    worldState.entropyZoom = Boolean(st.entropyFloatZoom);
    worldState.xrayOn = Boolean(st.heatMapOn);
    if (worldState.filedPins.length > prevCount && activeSim) activeSim.burstAtHero();
  },
  pulseRack(alibi) {
    worldState.activeAlibi = alibi;
    worldState.rackPulseTimer = 1.4;
  },
  pulseLens(isAlt = false) {
    worldState.lensPulseAlt = Boolean(isAlt);
    worldState.lensPulseTimer = 1.3;
  },
  setStrikeProgress(pct) {
    worldState.strikeProgress = Math.max(0, Math.min(1, Number(pct) || 0));
  },
  teleportToRoom(roomId) {
    if (activeSim) activeSim.teleportToRoom(roomId);
  },
  guideToProp(propId) {
    const prop = INTERACTABLES.find((p) => p.id === propId);
    if (!prop || !activeSim) return;
    if (prop.room === 'doc4' && !pAlways(prop) && !isRoom4Open()) return;
    activeSim.choreographTo(prop.x, false);
  },
  focusCanvas() { if (canvas) canvas.focus(); },
};

function pAlways(prop) { return Boolean(prop && prop.alwaysReachable); }

app.start();
if (canvas) canvas.focus();
