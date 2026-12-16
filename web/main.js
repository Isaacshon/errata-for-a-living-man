// @ts-check
// main.js — Errata for a Living Man (Cinematic Noir 640x360 WebGL2 Film-Book Engine)
// High-density deferred-2D-lit Montreal Archive featuring:
//   - Custom 66px Noir Investigator (Reviewer SLIAS-REV-02) with 5 acting poses
//     (walk / idle / read / inspect / lookup), coat hem & scarf physics, satchel, glasses glint
//   - Seated animated Dr. Mina Seo at her 02:51 AM forensic audit desk (Room III)
//   - Volumetric window light shafts (fx.plume), live wet-floor GPU reflections (fx.mirror),
//     radiator heat shimmer (fx.shimmer), swinging clock pendulum, rotating vault fan
//   - Scroll-driven cinema choreography beats synced live to reading progress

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
   1. WORLD BAKE, PALETTE & NOIR CINEMA LIGHTING ENVIRONMENT
   -------------------------------------------------------------------------- */
const PAL = registerArchivePalette();
const STACK = createArchiveStack();
const GRID = buildWorldGrid();
const HERO_H = 66;
const END = Math.ceil(HERO_H / 2);
const MAP = createTilemap(GRID, { inset: END });

const ENV = withUrlEnv(STACK.apply({
  palette: 'errata',
  sky: { top: hexToLinear(0x060a14), bottom: hexToLinear(0x3a5272) },
  // Deep noir ambient for dramatic light-pool sculpting (Norco / Backbone contrast)
  ambient: { near: [0.11, 0.13, 0.17], far: [0.20, 0.24, 0.32] },
  sun: {
    dir: [0.42, 0.90],
    color: [0.78, 0.86, 1.0],
    intensity: 0.62,
    wrap: 0.80,
    face: 0.52,
    cast: { floor: 0.24, floorFar: 0.46, casterThrow: 0.52, casterDist: 28 },
  },
  gi: { sky: [0.05, 0.07, 0.12], skyBelow: 0.06, emissiveGain: 1.65 },
  areas: [],
  bloom: { threshold: 0.90, halo: 0 },
  lights: { dither: 0.02, budget: 10 },
  litClamp: 0.78,
}));

/* --------------------------------------------------------------------------
   2. DYNAMIC CINEMA & ARCHIVE WORLD STATE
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
  manifoldPulseTimer: 0,
  zurichFlashTimer: 0,
  ltoScanTimer: 0,
  ltoTargetY: 196,
  ltoCurrentY: 196,
  minaAlertTimer: 0,
  clickRippleX: 0,
  clickRippleY: 0,
  clickRippleT: 0,
  clickRippleCol: 0x82bcf0,
  mouseLookX: 0,
  mouseLookCurrent: 0,
  strikeProgress: 0,
  sealOpenRatio: 0, // 0 = closed hydraulic bulkhead at x=1920, 1 = fully open
  walkTargetX: /** @type {number|null} */ (null),
  desiredPose: /** @type {'idle'|'read'|'inspect'|'lookup'} */ ('idle'),
  desiredFacing: /** @type {number|null} */ (null),
  camOffsetX: 0,
  camOffsetCurrent: 0,
  pendingInteractId: /** @type {string|null} */ (null),
  hoveredPropId: /** @type {string|null} */ (null),
  nearestPropId: /** @type {string|null} */ (null),
  goalPropId: /** @type {string|null} */ ('r1-desk'),
  narrationOpen: false,
  currentRoomId: 'doc1',
  tickCount: 0,
};

function isRoom4Open() {
  return worldState.overrideUnlocked || worldState.filedPins.length >= 4;
}

/* --------------------------------------------------------------------------
   3. LIVE 160-PARTICLE SEMANTIC ENTROPY WALL SCOPE (Room III, 640x360 Scale)
   -------------------------------------------------------------------------- */
const SCOPE = { x: 1504, y: 76, w: 164, h: 96 };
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
        { x: SCOPE.x + 38, y: SCOPE.y + 28 },
        { x: SCOPE.x + 38, y: SCOPE.y + 68 },
        { x: SCOPE.x + 126, y: SCOPE.y + 48 },
      ];
      if (p.cFork === -1) {
        tx += Math.cos(t * 1.6 + p.phase) * 44;
        ty += Math.sin(t * 1.6 + p.phase) * 26;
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
   4. CUSTOM HIGH-CRAFT 66px NOIR REVIEWER ACTOR (SLIAS-REV-02)
      5 Acting Poses + Stride Kinematics + Coat Hem & Scarf Physics + Glasses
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
    // Simple verlet-like trailing scarf tail anchored at collar
    const f = this.facing;
    const neckX = this.x - f * 2;
    const neckY = this.y - 47;
    this.scarfX[0] = neckX;
    this.scarfY[0] = neckY;
    let gust = -0.3;
    if (windSample) {
      windSample(this.x, neckY, WIND_OUT);
      gust = WIND_OUT[0] * 0.04;
    }
    for (let i = 1; i < 7; i++) {
      const targetX = this.scarfX[i - 1] - f * (1.8 + Math.min(1.6, Math.abs(this.vx) * 0.012)) + gust * 0.22;
      const targetY = this.scarfY[i - 1] + (moving ? 0.9 : 1.7) + Math.sin(worldState.tickCount * 0.08 - i * 0.7) * 0.45;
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
  const f = reviewerAnim.facing; // +1 right, -1 left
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

  // Ground contact shadow ellipse (soft dark pool under leather shoes)
  fx.style({ blend: 'alpha', z: Z.HERO + 0.02 });
  fx.ellipse(x, y - 1, 12, 3, 0x05070b, 0.52);

  // Leg kinematics
  const strideA = moving ? Math.sin(phase) * 9.5 * moveK : 0;
  const liftA = moving ? Math.max(0, -Math.cos(phase)) * 3.5 * moveK : 0;
  const strideB = moving ? Math.sin(phase + Math.PI) * 9.5 * moveK : 0;
  const liftB = moving ? Math.max(0, -Math.cos(phase + Math.PI)) * 3.5 * moveK : 0;

  const hipX = x + f * leanFwd * 0.35;
  const hipY = y - 24 + walkBob;
  const torsoTopY = y - 48 + walkBob + breath;

  // 1) Far leg + leather oxford shoe (darker silhouette behind coat)
  b.style({ z: Z.HERO + 0.008, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  const farFootX = x - f * 3 + strideB * f;
  const farFootY = y - 2 - liftB;
  b.capsule(hipX - f * 2, hipY, farFootX, farFootY - 2, 3.0, 2.3, RAMPS.TROUSER[1]);
  b.rect(farFootX - (f > 0 ? 2 : 5), farFootY - 2, 7, 3, RAMPS.WALNUT[0]);

  // 2) Far arm (reaches forward slightly in inspect/read pose)
  const farArmSwing = moving ? -Math.sin(phase) * 7 * moveK : 0;
  const farHandX = hipX + f * (pose === 'read' ? 9 * pb : pose === 'inspect' ? 10 * pb : 2 + farArmSwing);
  const farHandY = torsoTopY + (pose === 'read' ? 13 : pose === 'inspect' ? 15 : 22);
  b.style({ z: Z.HERO + 0.007, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.capsule(hipX + f * 3, torsoTopY + 5, farHandX, farHandY, 2.4, 2.0, RAMPS.COAT[1]);
  b.circle(farHandX, farHandY, 2.0, RAMPS.SKIN[2]);

  // 3) Near leg + leather oxford shoe with specular toe highlight
  b.style({ z: Z.HERO + 0.004, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  const nearFootX = x + f * 2 + strideA * f;
  const nearFootY = y - 2 - liftA;
  b.capsule(hipX + f * 1, hipY, nearFootX, nearFootY - 2, 3.1, 2.4, RAMPS.TROUSER[2]);
  b.rect(nearFootX - (f > 0 ? 2 : 6), nearFootY - 2, 8, 3, RAMPS.WALNUT[1]);
  b.style({ z: Z.HERO + 0.003, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(nearFootX + (f > 0 ? 3 : -4), nearFootY - 2, 2, 1, RAMPS.WALNUT[3]);

  // 4) Tailored Charcoal Trench Coat (flared hem trailing slightly behind stride)
  const hemFlare = (moving ? -f * (3.5 + Math.sin(phase * 2) * 1.2) * moveK : -f * 1.2);
  const coatTopX = x + f * leanFwd;
  b.style({ z: Z.HERO, occ: 0, emis: 0, shade: 'bevel', outline: 0x07090e });
  // Lower flaring trench skirt
  b.quad(
    hipX - 6, hipY - 3,
    hipX + 7, hipY - 3,
    hipX + 8 + hemFlare * 0.4, y - 10 + walkBob,
    hipX - 8 + hemFlare, y - 10 + walkBob,
    RAMPS.COAT[2]
  );
  // Main structured torso & broad noir shoulders
  b.quad(
    coatTopX - 7, torsoTopY + 2,
    coatTopX + 7, torsoTopY + 2,
    hipX + 6, hipY + 1,
    hipX - 6, hipY + 1,
    RAMPS.COAT[2]
  );
  // Coat inner shadow fold, lapels, brass waist belt & buttons
  b.style({ z: Z.HERO - 0.002, occ: 0, emis: 0, shade: 'flat', outline: null });
  // Rim highlight on front chest edge
  b.rect(coatTopX + (f > 0 ? 4 : -6), torsoTopY + 3, 2, 20, RAMPS.COAT[3]);
  // Dark lapel V-front + white shirt peek
  b.tri(coatTopX + f * 1, torsoTopY + 2, coatTopX + f * 5, torsoTopY + 2, coatTopX + f * 3, torsoTopY + 9, RAMPS.PAPER[3]);
  b.line(coatTopX + f * 1, torsoTopY + 3, coatTopX + f * 3, torsoTopY + 10, 1.5, RAMPS.COAT[0]);
  // Trench belt + brass buckle
  b.rect(hipX - 6, hipY - 5, 13, 3, RAMPS.COAT[0]);
  b.rect(hipX + f * 2 - 1, hipY - 5, 3, 3, RAMPS.BRASS[3]);
  // Double-breasted coat buttons
  b.rect(hipX + f * 2, torsoTopY + 11, 2, 2, RAMPS.COAT[0]);
  b.rect(hipX + f * 2, torsoTopY + 16, 2, 2, RAMPS.COAT[0]);
  // Coat vertical seam shadow down skirt
  b.line(hipX - f * 1, hipY - 1, hipX - f * 2 + hemFlare * 0.5, y - 11 + walkBob, 1.4, RAMPS.COAT[1]);

  // 5) Cross-body Stitched Leather Archival Satchel (at trailing hip)
  const bagX = hipX - f * 6;
  const bagY = hipY + 1 + (moving ? Math.sin(phase * 2) * 1.0 : 0);
  b.style({ z: Z.HERO - 0.003, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.line(coatTopX + f * 4, torsoTopY + 3, bagX, bagY, 1.5, RAMPS.WALNUT[1]);
  b.style({ z: Z.HERO - 0.004, occ: 0, emis: 0, shade: 'bevel', outline: 0x07090e });
  b.rect(bagX - 5, bagY, 10, 9, RAMPS.WALNUT[2]);
  b.style({ z: Z.HERO - 0.005, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(bagX - 4, bagY + 1, 8, 3, RAMPS.WALNUT[3]);
  b.rect(bagX - 1, bagY + 4, 2, 2, RAMPS.BRASS[4]); // brass clasp

  // 6) Flowing Vermilion Wool Scarf (neck wrap + physics tail!)
  b.style({ z: Z.HERO - 0.006, occ: 0, emis: 12, shade: 'flat', outline: 0x1a0808 });
  b.rect(coatTopX - 5, torsoTopY - 1, 10, 5, RAMPS.SCARF[2]);
  b.style({ z: Z.HERO - 0.007, occ: 0, emis: 14, shade: 'flat', outline: null });
  b.rect(coatTopX - 4, torsoTopY, 8, 2, RAMPS.SCARF[3]);
  for (let i = 0; i < 6; i++) {
    const col = i < 2 ? RAMPS.SCARF[3] : i < 4 ? RAMPS.SCARF[2] : RAMPS.SCARF[1];
    b.line(reviewerAnim.scarfX[i], reviewerAnim.scarfY[i], reviewerAnim.scarfX[i + 1], reviewerAnim.scarfY[i + 1], 3.0 - i * 0.28, col);
  }

  // 7) Head, Layered Hair, Face Shading, Natural Blink & Spectacles
  const headX = coatTopX + f * 1;
  const headY = torsoTopY - 8 + headTiltY;
  b.style({ z: Z.HERO - 0.005, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  // Neck & head oval
  b.rect(coatTopX - 2, torsoTopY - 4, 4, 5, RAMPS.SKIN[2]);
  b.ellipse(headX, headY, 5.4, 6.2, 0, RAMPS.SKIN[3]);
  // Sculpted noir hair crown, swept fringe & nape
  b.style({ z: Z.HERO - 0.007, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.ellipse(headX - f * 1.0, headY - 3.2, 6.2, 4.4, f * -0.12, RAMPS.HAIR[1]);
  b.rect(headX - (f > 0 ? 6 : 0), headY - 4, 6, 8, RAMPS.HAIR[1]);
  b.style({ z: Z.HERO - 0.008, occ: 0, emis: 0, shade: 'flat', outline: null });
  // Hair highlight streak + bangs
  b.rect(headX - 3, headY - 6, 6, 2, RAMPS.HAIR[3]);
  b.rect(headX + f * 2, headY - 5, 3, 2, RAMPS.HAIR[2]);
  // Eye + periodic blink (every ~3.8s)
  const blink = (t % 3.9) > 3.78;
  const eyeX = headX + f * 3;
  const eyeY = headY - 0.5 + (pose === 'lookup' ? -1 : pose === 'read' ? 1 : 0);
  if (blink) {
    b.rect(eyeX - 1, eyeY + 1, 2, 1, RAMPS.SKIN[1]);
  } else {
    b.rect(eyeX - 1, eyeY, 2, 2, 0x0b0e14);
  }
  // Delicate brass/steel spectacles catching ambient light
  b.style({ z: Z.HERO - 0.009, occ: 0, emis: 35, shade: 'flat', outline: null });
  b.rect(eyeX - 1, eyeY - 1, 3, 3, RAMPS.COBALT[4]);
  b.style({ z: Z.HERO - 0.0095, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(eyeX, eyeY, 1, 1, 0x0b0e14);
  // Subtle ear & nose ridge
  b.rect(headX + f * 5, headY + 1, 1, 2, RAMPS.SKIN[2]);

  // 8) Near Arm + Acting Prop (Open Notebook in 'read' pose / Extended hand in 'inspect')
  const nearArmSwing = moving ? Math.sin(phase) * 8 * moveK : 0;
  let nearHandX = hipX + f * (-1 + nearArmSwing);
  let nearHandY = torsoTopY + 23;
  if (pose === 'read') {
    nearHandX = coatTopX + f * (9 * pb);
    nearHandY = torsoTopY + 14 - 2 * pb;
  } else if (pose === 'inspect') {
    nearHandX = coatTopX + f * (12 * pb);
    nearHandY = torsoTopY + 16;
  } else if (pose === 'lookup') {
    nearHandX = coatTopX + f * (3 * pb);
    nearHandY = torsoTopY + 18;
  }
  b.style({ z: Z.HERO - 0.008, occ: 0, emis: 0, shade: 'round', outline: 0x07090e });
  b.capsule(coatTopX - f * 2, torsoTopY + 5, nearHandX, nearHandY, 2.7, 2.1, RAMPS.COAT[3]);
  b.circle(nearHandX, nearHandY, 2.1, RAMPS.SKIN[3]);

  // Open cream dossier notebook when in 'read' pose!
  if (pose === 'read' && pb > 0.35) {
    b.style({ z: Z.HERO - 0.01, occ: 0, emis: 24, shade: 'flat', outline: 0x161210 });
    b.rect(nearHandX + (f > 0 ? -1 : -8), nearHandY - 5, 9, 7, RAMPS.PAPER[4]);
    b.style({ z: Z.HERO - 0.011, occ: 0, emis: 0, shade: 'flat', outline: null });
    b.rect(nearHandX + (f > 0 ? 1 : -6), nearHandY - 3, 5, 1, RAMPS.VERMILION[3]);
    b.rect(nearHandX + (f > 0 ? 1 : -6), nearHandY - 1, 4, 1, RAMPS.SLATE[2]);
  }
}

/* --------------------------------------------------------------------------
   5. SECONDARY ANIMATED ACTOR: DR. MINA SEO AT HER 02:51 DESK (Room III)
   -------------------------------------------------------------------------- */
function drawMinaSeo(r, t) {
  const b = r.batch;
  const mx = 1408; // seated behind/beside audit desk facing left toward glowing cyan laptop
  const my = FLOOR_Y;
  const breath = Math.sin(t * 1.9 + 1.1) * 0.5;
  const alertLook = worldState.minaAlertTimer > 0;
  const glanceUp = alertLook || Math.sin(t * 0.42) > 0.72; // turns up immediately when clicked!
  const typing = !glanceUp;
  const typeOsc = typing ? Math.sin(t * 14) * 1.1 : 0;

  // Rolling office chair back behind Mina
  b.style({ z: Z.PROP - 0.011, occ: 0, emis: 0, shade: 'bevel', outline: 0x090c10 });
  b.rect(mx + 6, my - 46, 9, 26, RAMPS.STEEL[1]);
  b.rect(mx + 2, my - 22, 12, 5, RAMPS.STEEL[2]);
  b.rect(mx + 7, my - 17, 3, 15, RAMPS.STEEL[2]);
  b.rect(mx + 1, my - 3, 15, 3, RAMPS.STEEL[1]);

  // Seated legs under desk
  b.style({ z: Z.PROP - 0.012, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.capsule(mx + 2, my - 20, mx - 8, my - 5, 3.0, 2.3, RAMPS.TROUSER[1]);
  b.rect(mx - 12, my - 5, 7, 3, RAMPS.STEEL[0]);

  // Charcoal knit cardigan torso leaning slightly forward toward laptop
  b.style({ z: Z.PROP - 0.013, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.quad(
    mx - 5, my - 46 + breath,
    mx + 7, my - 46 + breath,
    mx + 7, my - 21,
    mx - 5, my - 21,
    RAMPS.SLATE[2]
  );
  // Crisp white shirt collar & cyan laptop screen rim light on front edge!
  b.style({ z: Z.PROP - 0.014, occ: 0, emis: 24, shade: 'flat', outline: null });
  b.rect(mx - 5, my - 44 + breath, 2, 18, RAMPS.TEAL[3]);
  b.rect(mx - 4, my - 46 + breath, 4, 3, RAMPS.PAPER[4]);

  // Head + loose dark hair bun + spectacles reflecting laptop cyan glow
  const hx = mx - 2;
  const hy = my - 54 + breath + (glanceUp ? -1.4 : 0.6);
  b.style({ z: Z.PROP - 0.014, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.ellipse(hx, hy, 5.2, 5.8, 0, RAMPS.SKIN[3]);
  // Hair & bun at back of head
  b.ellipse(hx + 2.2, hy - 2.4, 5.6, 4.6, 0.15, RAMPS.HAIR[1]);
  b.circle(hx + 7.2, hy - 2.0, 3.4, RAMPS.HAIR[1]);
  b.style({ z: Z.PROP - 0.015, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(hx - 1, hy - 5, 5, 2, RAMPS.HAIR[3]);
  // Cyan-glinting glasses on face
  b.style({ z: Z.PROP - 0.016, occ: 0, emis: 55, shade: 'flat', outline: null });
  b.rect(hx - 5, hy - 1, 3, 3, RAMPS.TEAL[4]);
  b.style({ z: Z.PROP - 0.017, occ: 0, emis: 0, shade: 'flat', outline: null });
  b.rect(hx - 4, hy, 1, 1, 0x0a0d12);

  // Typing arm reaching toward laptop keyboard
  const handX = mx - 22;
  const handY = my - 52 + 23 + typeOsc;
  b.style({ z: Z.PROP - 0.018, occ: 0, emis: 0, shade: 'round', outline: 0x090c10 });
  b.capsule(mx - 1, my - 41 + breath, handX, handY, 2.5, 2.0, RAMPS.SLATE[3]);
  b.circle(handX - 1, handY, 2.0, RAMPS.SKIN[3]);
}

/* --------------------------------------------------------------------------
   6. NAVIGATION HELPERS & SIMULATION CORE
   -------------------------------------------------------------------------- */
const IDLE = createVirtualInput(['left', 'right', 'up', 'down', 'jump']);
const SYNTH_INPUT = createVirtualInput(['left', 'right', 'up', 'down', 'jump']);

function spanToWorldX(spanId) {
  if (!spanId) return null;
  if (spanId === 'doc1-motto') return 124;
  if (spanId === 'doc1-gpg') return 368;
  if (spanId === 'doc1-zurich') return 584;
  if (spanId === 'doc2-pears' || spanId === 'doc2-shares') return 944;
  if (spanId.startsWith('doc2-')) return 1136;
  if (spanId === 'doc3-logits') return 1586;
  if (spanId === 'doc3-unsigned-f4' || spanId === 'doc3-no-access') return 1396;
  if (spanId === 'doc3-unsigned-exa' || spanId === 'doc3-auth-mseo') return 1731;
  return 368;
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
    emit: /** @type {any} */ (null),
    exhibitDLamp: /** @type {any} */ (null),
    rackDiodeLamp: /** @type {any} */ (null),
    sealLamp: /** @type {any} */ (null),
    unbridge: /** @type {any} */ (null),
    stepAudioTimer: 0,

    reset() {
      if (sim.unbridge) { sim.unbridge(); sim.unbridge = null; }
      sim.world = createMoverWorld(MAP);
      sim.ctl = createPlatformer(sim.world, startX - 4, startY - 16, {
        onEvent: (type, e) => app.events.emit(type, e),
      });
      sim.pilot = createPilot(sim.ctl, [{ to: 2480 }]);
      reviewerAnim.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1);

      sim.wind = createWind({ x: -16, gust: 22, seed });
      sim.ps = createParticles({ capacity: 560, seed });
      sim.emit = defineEmitters(sim.ps, {
        dust:   { colors: [RAMPS.PAPER[3], RAMPS.CREAM[2]] },
        sparks: { colors: [RAMPS.VERMILION[4], RAMPS.BRASS[4], RAMPS.VERMILION[2]] },
        motes:  { colors: [RAMPS.PAPER[4], RAMPS.CREAM[3]] },
      });

      ENV.areas.length = 0;
      const col = createCollider({ tilemap: MAP });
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

      // === SCULPTED NOIR DEFERRED 2D LIGHTS (4 ROOMS, FXC-SAFE BUDGET) ===
      // Room I: Warm amber banker's lamp + pendant glow vs cold blue winter moonlight
      sim.life.add(createLamp({
        name: 'r1_brass', x: 320, y: 234, color: hexToLinear(0xffbe68),
        intensity: 0.78, radius: 190, soft: true, model: 'steady', important: true,
        spill: { w: 180, h: 120, falloff: 0.72 },
      }));
      sim.life.add(createLamp({
        name: 'r1_pendant', x: 316, y: 92, color: hexToLinear(0xffb456),
        intensity: 0.56, radius: 165, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r1_window', x: 444, y: 132, color: hexToLinear(0x6ea4e2),
        intensity: 0.44, radius: 180, soft: true, model: 'steady',
      }));

      // Room II: Cold cobalt Rack B-04 + pulsing vermilion unsigned v4.2 diode + CRT terminal
      sim.life.add(createLamp({
        name: 'r2_rack_blue', x: 944, y: 196, color: hexToLinear(0x4298e8),
        intensity: 0.76, radius: 195, soft: true, model: 'steady',
        spill: { w: 170, h: 140, falloff: 0.72 },
      }));
      sim.rackDiodeLamp = sim.life.add(createLamp({
        name: 'r2_v42_red', x: 970, y: 144, color: hexToLinear(0xee4232),
        intensity: 0.64, radius: 105, soft: true, model: 'pulse', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r2_terminal', x: 1134, y: 232, color: hexToLinear(0x5ab8f0),
        intensity: 0.64, radius: 155, soft: true, model: 'steady',
      }));

      // Room III: Mina's cyan laptop + warm architect's lamp + wall entropy scope + conditional Exhibit D
      sim.life.add(createLamp({
        name: 'r3_laptop', x: 1360, y: 240, color: hexToLinear(0x5ed2dc),
        intensity: 0.68, radius: 150, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r3_desk_warm', x: 1444, y: 214, color: hexToLinear(0xffba6a),
        intensity: 0.62, radius: 155, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r3_scope', x: 1586, y: 124, color: hexToLinear(0x5ca4dc),
        intensity: 0.56, radius: 165, soft: true, model: 'steady',
      }));
      sim.exhibitDLamp = sim.life.add(createLamp({
        name: 'r3_exhibit_d', x: 1731, y: 186, color: hexToLinear(0xee4232),
        intensity: 0.66, radius: 95, soft: true, model: 'pulse', lit: false,
      }));

      // Room IV: Hydraulic airlock status + Radiant Montreal Winter Daylight + Sheet 10 sunlit desk
      sim.sealLamp = sim.life.add(createLamp({
        name: 'r4_seal', x: 1920, y: 132, color: hexToLinear(0xee4232),
        intensity: 0.58, radius: 92, soft: true, model: 'pulse',
      }));
      sim.life.add(createLamp({
        name: 'r4_window_day', x: 2178, y: 134, color: hexToLinear(0xf8f3e6),
        intensity: 0.84, radius: 295, soft: true, model: 'steady', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r4_sheet10', x: 2418, y: 232, color: hexToLinear(0xfff0d0),
        intensity: 0.64, radius: 180, soft: true, model: 'steady',
      }));

      // === LIVING ANIMATED ROOM ELEMENTS ===
      // 1) Stepped pixel kettle steam rising in Room I
      sim.life.add(createPuffs({
        x: 263, y: 240, preset: 'steam', len: 58,
        colors: [RAMPS.PAPER[4], RAMPS.CREAM[3], RAMPS.PLASTER[2]],
      }));
      // 2) Mina Seo's steaming late-night coffee mug in Room III
      sim.life.add(createPuffs({
        x: 1439, y: 240, preset: 'steam', len: 36,
        colors: [RAMPS.PAPER[3], RAMPS.SLATE[4], RAMPS.SLATE[3]],
      }));
      // 3) Hanging sub-basement power cables swaying gently in Room II
      sim.life.add(createSpan({ x0: 668, y0: 56, x1: 868, y1: 56, sag: 22, preset: 'cable', colors: RAMPS.STEEL }));
      sim.life.add(createSpan({ x0: 998, y0: 56, x1: 1226, y1: 56, sag: 18, preset: 'cable', colors: RAMPS.STEEL }));
      sim.life.add(createSpan({ x0: 1310, y0: 32, x1: 1480, y1: 32, sag: 14, preset: 'cable', colors: RAMPS.STEEL }));
      // 4) Sunlit dust motes drifting inside Room IV morning window shaft & Room I moonlight
      sim.life.add(createAmbience(sim.ps, [
        { source: 'shaft', x: 2096, w: 164, y0: 46, y1: 298, emit: 'motes', rate: 8 },
        { source: 'shaft', x: 372,  w: 144, y0: 50, y1: 294, emit: 'dust',  rate: 4 },
      ]));
      // 5) Falling winter sleet & snow outside the windows on parallax sheet!
      sim.life.add(createWeather(sim.ps, {
        kind: 'snow',
        density: 0.72,
        colors: [RAMPS.PAPER[4], RAMPS.SKY_DAWN[4]],
        sheets: [{ parallax: 0.56, share: 1.0, z: 0.64 }],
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
      // When changing rooms OR jumping > 420px, cut cleanly inside the destination room and walk into mark!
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

      // Smooth hydraulic bulkhead opening
      const targetSeal = isRoom4Open() ? 1 : 0;
      worldState.sealOpenRatio += (targetSeal - worldState.sealOpenRatio) * 0.075;
      if (Math.abs(targetSeal - worldState.sealOpenRatio) < 0.01) worldState.sealOpenRatio = targetSeal;

      // Sync conditional Exhibit D lamp & Room IV seal lamp
      if (sim.exhibitDLamp) {
        const exD = worldState.overrideUnlocked || worldState.filedPins.includes('PIN-05');
        if (exD && !sim.exhibitDLamp.lit) sim.exhibitDLamp.ignite?.();
        else if (!exD && sim.exhibitDLamp.lit) sim.exhibitDLamp.douse?.();
      }
      if (sim.sealLamp) {
        sim.sealLamp.color = hexToLinear(isRoom4Open() ? 0x62d49a : 0xee4232);
      }

      if (worldState.rackPulseTimer > 0) worldState.rackPulseTimer = Math.max(0, worldState.rackPulseTimer - dt);
      if (worldState.lensPulseTimer > 0) worldState.lensPulseTimer = Math.max(0, worldState.lensPulseTimer - dt);
      if (worldState.manifoldPulseTimer > 0) worldState.manifoldPulseTimer = Math.max(0, worldState.manifoldPulseTimer - dt);
      if (worldState.zurichFlashTimer > 0) worldState.zurichFlashTimer = Math.max(0, worldState.zurichFlashTimer - dt);
      if (worldState.ltoScanTimer > 0) worldState.ltoScanTimer = Math.max(0, worldState.ltoScanTimer - dt);
      if (worldState.minaAlertTimer > 0) worldState.minaAlertTimer = Math.max(0, worldState.minaAlertTimer - dt);
      if (worldState.clickRippleT > 0) worldState.clickRippleT = Math.max(0, worldState.clickRippleT - dt);
      worldState.ltoCurrentY += (worldState.ltoTargetY - worldState.ltoCurrentY) * 0.14;
      worldState.mouseLookCurrent += (worldState.mouseLookX - worldState.mouseLookCurrent) * 0.08;
      updateScopeParticles(t);

      // Drive Reviewer movement smoothly toward current scroll-beat target!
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

      // Enforce physical Room IV hydraulic bulkhead wall at x = 1900 while sealed
      if (!isRoom4Open() && ctl.body.x > 1894) {
        ctl.body.x = 1894;
        ctl.anim.x = 1898;
        if (worldState.walkTargetX !== null && worldState.walkTargetX > 1898) {
          worldState.walkTargetX = null;
        }
      }

      // Soft footstep audio ticks when walking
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
      ps.update(dt, createCollider({ tilemap: MAP }), wind.sample);

      // Smooth cinematic camera framing + subtle spring mouse-look parallax
      worldState.camOffsetCurrent += (worldState.camOffsetX - worldState.camOffsetCurrent) * 0.06;
      const activeRm = getRoomForX(ctl.anim.x);
      let desiredFocusX = ctl.body.x + worldState.camOffsetCurrent;
      if (worldState.cinemaMode) {
        const roomCenter = activeRm.x0 + VIEW_W * 0.5;
        desiredFocusX = roomCenter + (desiredFocusX - roomCenter) * 0.22 + worldState.mouseLookCurrent * 12;
      }
      const focusProxy = {
        x: Math.max(VIEW_W * 0.5, Math.min(WORLD_W - VIEW_W * 0.5, desiredFocusX)),
        y: ctl.body.y - 24,
        w: ctl.body.w,
        h: ctl.body.h,
      };
      cam.update(dt, focusProxy);

      const rm = getRoomForX(ctl.anim.x);
      if (rm.id !== worldState.currentRoomId) {
        worldState.currentRoomId = rm.id;
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
          window.dispatchEvent(new CustomEvent('errata:room-change', { detail: rm }));
        }
      }
      const near = findNearestProp(ctl.anim.x);
      worldState.nearestPropId = near ? near.id : null;
    },
  };

  sim.reset();
  return sim;
}

/* --------------------------------------------------------------------------
   7. LIVE IN-WORLD ANIMATED DETAILS, VIGNETTES, REFLECTIONS & GOD RAYS
   -------------------------------------------------------------------------- */
function drawRoom1LiveDetails(r, t) {
  const b = r.batch;
  const f = Math.floor(t * 2);
  // Near-future digital wall clock LED readout (x=228..258, y=171) + blinking colon
  b.style({ z: Z.PROP - 0.012, occ: 0, emis: 120, emisGI: 0, shade: 'flat', outline: null });
  b.rect(231, 172, 4, 4, RAMPS.TEAL[4]);
  b.rect(237, 172, 4, 4, RAMPS.TEAL[4]);
  if (f % 2 === 0) b.rect(243, 173, 1, 2, RAMPS.VERMILION[4]);
  b.rect(246, 172, 4, 4, RAMPS.TEAL[4]);
  b.rect(252, 172, 4, 4, RAMPS.TEAL[4]);

  // Live Doh Manifold Shrinkage animation on Isaac's edge-lit glass board (x=236..284, y=104..136):
  // Clicking the board sharply compresses variance into 0.9999 while the stubborn 10^-4 outlier flares!
  const cycle = (t * 0.45) % 1;
  const pulseBoost = worldState.manifoldPulseTimer > 0 ? 0.92 : 0.78;
  const shrink = worldState.manifoldPulseTimer > 0
    ? 0.14 + Math.abs(Math.sin(t * 14)) * 0.08
    : 1 - Math.pow(cycle, 0.72) * pulseBoost;
  b.style({ z: Z.PROP - 0.013, occ: 0, emis: worldState.manifoldPulseTimer > 0 ? 155 : 128, emisGI: 0, shade: 'flat', outline: null });
  for (let i = 0; i < 8; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const baseOff = 6 + (i * 3.1) % 18;
    const px = Math.round(260 + side * baseOff * shrink);
    const py = Math.round(135 - Math.exp(-Math.pow((px - 260) / 11, 2) * 0.5) * 30 - ((i * 5) % 4) * shrink);
    b.rect(px, py, 2, 2, RAMPS.TEAL[4]);
  }
  // Uncompressible 10^-4 vermilion outlier pulsing at right tail (x=280, y=132)
  const outPulse = worldState.manifoldPulseTimer > 0 ? 155 : 110 + Math.round(Math.sin(t * 5.2) * 35);
  b.style({ z: Z.PROP - 0.014, occ: 0, emis: outPulse, emisGI: 0, shade: 'flat', outline: null });
  b.rect(279, 131, worldState.manifoldPulseTimer > 0 ? 4 : 3, worldState.manifoldPulseTimer > 0 ? 4 : 3, RAMPS.VERMILION[4]);

  // Red diagonal IN ABSENTIA strike flash across Zurich vitrine when clicked!
  if (worldState.zurichFlashTimer > 0) {
    b.style({ z: Z.FRONT, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
    b.line(568, 112, 602, 164, 2.2, RAMPS.VERMILION[4]);
    b.line(602, 112, 568, 164, 2.2, RAMPS.VERMILION[4]);
  }
}

function drawRoom2RackAndScreenLive(r, t) {
  const b = r.batch;
  const f = Math.floor(t * 6);

  // 1) Rotating 4-blade cryo-vault exhaust turbine (x=878, y=92)
  b.style({ z: Z.WALL - 0.018, occ: 0, emis: 0, shade: 'flat', outline: null });
  const fanA = t * 2.6;
  for (let i = 0; i < 4; i++) {
    const a = fanA + i * (Math.PI * 0.5);
    b.line(878, 92, 878 + Math.cos(a) * 13, 92 + Math.sin(a) * 13, 3.5, RAMPS.STEEL[3]);
  }
  b.circle(878, 92, 3.5, RAMPS.STEEL[2]);

  // 2) Streaming optical fiber data pulses along overhead cryo-coolant rail (y=52)
  b.style({ z: Z.PROP - 0.014, occ: 0, emis: 140, emisGI: 0, shade: 'flat', outline: null });
  for (let i = 0; i < 4; i++) {
    const px = 656 + Math.floor(((t * 78 + i * 155) % 604));
    b.rect(px, 52, 12, 2, i % 2 ? RAMPS.TEAL[4] : RAMPS.COBALT[4]);
  }

  // 3) Automated Robotic LTO-9 Optical Picker Carriage (zips cleanly to clicked bay & fires cyan read beam!)
  const autoPickerY = 134 + (Math.sin(t * 0.65) * 0.5 + 0.5) * 138;
  const pickerY = Math.round(worldState.ltoScanTimer > 0 ? worldState.ltoCurrentY : autoPickerY);
  b.style({ z: Z.PROP - 0.018, occ: 0, emis: 0, shade: 'bevel', outline: 0x070a0f });
  b.rect(752, pickerY, 22, 12, RAMPS.STEEL[3]);
  b.style({ z: Z.PROP - 0.02, occ: 0, emis: 145, emisGI: 20, shade: 'flat', outline: null });
  b.rect(756, pickerY + 4, 14, 3, RAMPS.TEAL[4]);
  b.rect(762, pickerY + 2, 2, 7, RAMPS.VERMILION[4]);
  if (worldState.ltoScanTimer > 0) {
    // Active optical read-laser scanning left & right tape cartridges!
    b.style({ z: Z.FRONT, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
    b.line(710, pickerY + 5, 816, pickerY + 5, 2, RAMPS.TEAL[4]);
  }

  // 4) Blinking Rack B-04 blade telemetry LEDs + ultrawide terminal live scanline
  for (let row = 0; row < 9; row++) {
    const ry = 120 + row * 20;
    const blink = ((f + row * 3) % 5) === 0;
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: blink ? 148 : 78, emisGI: 42, shade: 'flat', outline: null });
    b.rect(942 + (row % 4) * 5, ry, 3, 2, blink ? RAMPS.COBALT[4] : RAMPS.COBALT[2]);
  }
  const termY = 217 + Math.floor((t * 18) % 20);
  b.style({ z: Z.PROP - 0.018, occ: 0, emis: 130, emisGI: 0, shade: 'flat', outline: null });
  b.rect(1105, termY, 58, 1, RAMPS.TEAL[4]);

  // 4b) Probability-Lens Neural Back-Trace Pulse traveling from Query Console -> Rack B-04 when user flips a token!
  if (worldState.lensPulseTimer > 0) {
    const prog = 1 - worldState.lensPulseTimer / 1.3;
    const col = worldState.lensPulseAlt ? RAMPS.VERMILION[4] : RAMPS.BRASS[4];
    const bx = Math.round(1128 - prog * 184);
    const by = Math.round(234 - Math.sin(prog * Math.PI) * 58);
    b.style({ z: Z.FRONT, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
    b.line(1128, 234, bx, by, 1.8, col);
    b.circle(bx, by, 4, col);
    if (prog > 0.65) {
      b.rect(898, 108, 92, 3, col); // illuminates Rack B-04 top bus on impact!
    }
  }

  // 4) Three glowing probability-fork telemetry branches rising from Rack B-04 (x = 944, y = 96 -> 52)
  const active = worldState.activeAlibi;
  const branches = [
    { id: 'A', dx: -32, col: RAMPS.BRASS[4] },
    { id: 'B', dx: 0,   col: RAMPS.COBALT[4] },
    { id: 'C', dx: 32,  col: RAMPS.VERMILION[4] },
  ];
  for (const br of branches) {
    const isAct = active === br.id;
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: isAct ? 150 : 68, emisGI: 0, shade: 'flat', outline: null });
    b.line(944, 96, 944 + br.dx * 0.45, 76, isAct ? 2 : 1, isAct ? br.col : RAMPS.COBALT[2]);
    b.line(944 + br.dx * 0.45, 76, 944 + br.dx, 54, isAct ? 2 : 1, isAct ? br.col : RAMPS.COBALT[2]);
    const pulseP = ((t * (isAct ? 1.45 : 0.55) + (br.id === 'B' ? 0.33 : br.id === 'C' ? 0.66 : 0)) % 1);
    const px = Math.round(944 + br.dx * pulseP);
    const py = Math.round(96 - 42 * pulseP);
    b.rect(px - 1, py - 1, isAct ? 4 : 2, isAct ? 4 : 2, br.col);
  }

  // 5) Upgraded High-Detail 128x80 Animated Pixel Vignette on Vault Projection Wall (x=1022, y=80)
  const sx = 1022, sy = 80, sw = 128, sh = 80;
  b.style({ z: Z.PROP - 0.015, occ: 0, emis: 78, emisGI: 24, shade: 'flat', outline: null });
  if (active === 'A') {
    // Cluster A: Empty Zurich Hall, Arched Windows, Mahogany Lectern & Fluttering Red Ribbon
    b.rect(sx, sy, sw, sh, 0x162234);
    b.rect(sx, sy + 58, sw, 22, RAMPS.WALNUT[1]); // hall stage floor
    b.rect(sx + 14, sy + 8, 24, 38, RAMPS.SKY_DAWN[3]); // left arched winter window
    b.rect(sx + 90, sy + 8, 24, 38, RAMPS.SKY_DAWN[3]); // right arched window
    b.rect(sx + 25, sy + 8, 2, 38, RAMPS.STEEL[1]);
    b.rect(sx + 101, sy + 8, 2, 38, RAMPS.STEEL[1]);
    // Empty walnut lectern center stage
    b.rect(sx + 54, sy + 36, 20, 32, RAMPS.WALNUT[3]);
    b.rect(sx + 50, sy + 32, 28, 5, RAMPS.WALNUT[4]);
    b.rect(sx + 56, sy + 28, 16, 4, RAMPS.PAPER[4]); // unread paper stack
    // Fluttering vermilion ribbon bookmark
    b.rect(sx + 67, sy + 32, 2, 12 + (f % 3), RAMPS.VERMILION[4]);
  } else if (active === 'B') {
    // Cluster B: Jean-Talon Market Awning, Hanging Bulb, Wooden Crate of Bartlett Pears in Sleet
    b.rect(sx, sy, sw, sh, 0x101c2a);
    // Striped canvas market awning
    for (let i = 0; i < 8; i++) {
      b.rect(sx + i * 16, sy + 6, 16, 12, i % 2 ? RAMPS.OXBLOOD[3] : RAMPS.CREAM[3]);
    }
    // Warm hanging market bulb
    b.rect(sx + 63, sy + 18, 2, 8, RAMPS.STEEL[2]);
    b.circle(sx + 64, sy + 28, 3, RAMPS.BRASS[4]);
    // Wooden stall & Bartlett pear crate + damp paper bag
    b.rect(sx + 20, sy + 50, 62, 22, RAMPS.WALNUT[2]);
    b.rect(sx + 20, sy + 56, 62, 2, RAMPS.WALNUT[0]);
    for (let i = 0; i < 7; i++) {
      b.circle(sx + 28 + i * 8, sy + 47, 4, RAMPS.BRASS[3]);
      b.rect(sx + 27 + i * 8, sy + 42, 2, 2, RAMPS.WALNUT[2]);
    }
    b.rect(sx + 88, sy + 50, 20, 22, RAMPS.PLASTER[3]); // damp paper bag
    // Slanting pixel sleet across market stall
    for (let k = 0; k < 18; k++) {
      const rx = sx + ((k * 17 + Math.floor(t * 36)) % sw);
      const ry = sy + ((k * 13 + Math.floor(t * 64)) % sh);
      b.rect(rx, ry, 1, 5, RAMPS.PAPER[4]);
    }
  } else if (active === 'C') {
    // Cluster C: Chamjib Twilight Wooden Screen Door Ajar + Warm Amber Spill + Red-Twine Box in Snow
    b.rect(sx, sy, sw, sh, 0x0e1526);
    b.rect(sx, sy + 64, sw, 16, RAMPS.SKY_DAWN[4]); // snow-covered porch stoop
    // Warm golden lit interior doorway
    b.rect(sx + 70, sy + 12, 34, 54, RAMPS.BRASS[4]);
    b.rect(sx + 74, sy + 16, 26, 48, RAMPS.BRASS[3]);
    // Wooden screen door propped ajar
    b.rect(sx + 50, sy + 14, 20, 52, RAMPS.WALNUT[2]);
    b.rect(sx + 54, sy + 18, 12, 24, RAMPS.CONCRETE[2]); // mesh screen pane
    // Cardboard box tied with red string on the warm threshold
    b.rect(sx + 78, sy + 52, 18, 14, RAMPS.WALNUT[2]);
    b.rect(sx + 86, sy + 52, 2, 14, RAMPS.VERMILION[4]);
    b.rect(sx + 78, sy + 58, 18, 2, RAMPS.VERMILION[4]);
    // Gentle falling snowflakes outside twilight door
    for (let k = 0; k < 18; k++) {
      const rx = sx + ((k * 19 + Math.floor(t * 10)) % 66);
      const ry = sy + ((k * 11 + Math.floor(t * 18)) % sh);
      b.rect(rx, ry, 2, 2, RAMPS.PAPER[4]);
    }
  } else {
    // Idle Rack B-04 live tri-channel oscilloscope scan
    b.rect(sx, sy, sw, sh, 0x09101a);
    // Subtle oscilloscope grid
    for (let gx = 16; gx < sw; gx += 16) b.rect(sx + gx, sy, 1, sh, 0x132234);
    for (let gy = 16; gy < sh; gy += 16) b.rect(sx, sy + gy, sw, 1, 0x132234);
    for (let i = 0; i < sw; i += 3) {
      const yA = sy + 24 + Math.round(Math.sin(t * 2.6 + i * 0.10) * 6);
      const yB = sy + 42 + Math.round(Math.sin(t * 3.1 + i * 0.13 + 1.4) * 7);
      const yC = sy + 58 + Math.round(Math.sin(t * 2.9 + i * 0.11 + 2.8) * 6);
      b.rect(sx + i, yA, 2, 2, RAMPS.BRASS[4]);
      b.rect(sx + i, yB, 2, 2, RAMPS.COBALT[4]);
      b.rect(sx + i, yC, 2, 2, RAMPS.VERMILION[4]);
    }
    const scanX = sx + (Math.floor(t * 42) % sw);
    b.rect(scanX, sy, 2, sh, RAMPS.VERMILION[3]);
  }
}

function drawWallEntropyScopeLive(r) {
  const b = r.batch;
  b.style({ z: Z.PROP - 0.015, occ: 0, emis: 70, emisGI: 0, shade: 'flat', outline: null });
  // Crisp calibrated reticle & concentric rings inside Mina's wall scope
  b.line(SCOPE.x + SCOPE.w * 0.5, SCOPE.y + 3, SCOPE.x + SCOPE.w * 0.5, SCOPE.y + SCOPE.h - 3, 1, RAMPS.STEEL[2]);
  b.line(SCOPE.x + 3, SCOPE.y + SCOPE.h * 0.5, SCOPE.x + SCOPE.w - 3, SCOPE.y + SCOPE.h * 0.5, 1, RAMPS.STEEL[2]);
  for (let gx = 20; gx < SCOPE.w; gx += 20) b.rect(SCOPE.x + gx, SCOPE.y + SCOPE.h * 0.5 - 2, 1, 5, RAMPS.STEEL[3]);

  // 160 live morphing semantic-entropy particles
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

  // Float64 +0.00010 Zoom Calibration Reticle locking onto Cluster C's red well!
  if (worldState.entropyZoom && worldState.entropyMode === 'fork') {
    const cx = SCOPE.x + 126;
    const cy = SCOPE.y + 48;
    b.style({ z: Z.PROP - 0.024, occ: 0, emis: 155, emisGI: 0, shade: 'flat', outline: null });
    // Corner brackets + vector pointer highlighting the 10^-4 residual well
    b.rect(cx - 18, cy - 16, 7, 2, RAMPS.VERMILION[4]);
    b.rect(cx - 18, cy - 16, 2, 7, RAMPS.VERMILION[4]);
    b.rect(cx + 12, cy - 16, 7, 2, RAMPS.VERMILION[4]);
    b.rect(cx + 17, cy - 16, 2, 7, RAMPS.VERMILION[4]);
    b.rect(cx - 18, cy + 15, 7, 2, RAMPS.VERMILION[4]);
    b.rect(cx - 18, cy + 10, 2, 7, RAMPS.VERMILION[4]);
    b.rect(cx + 12, cy + 15, 7, 2, RAMPS.VERMILION[4]);
    b.rect(cx + 17, cy + 10, 2, 7, RAMPS.VERMILION[4]);
  }
}

function drawRoom4BulkheadAndBoard(r, t) {
  const b = r.batch;
  // 1) Retractable 4-bar hydraulic steel bulkhead at x = 1920 (y = 152..304)
  const closedH = Math.round((FLOOR_Y - 152) * (1 - worldState.sealOpenRatio));
  if (closedH > 2) {
    b.style({ z: Z.PROP - 0.02, occ: OCC_CAST, emis: 0, shade: 'bevel', outline: 0x080a0e });
    b.rect(1914, 152, 12, closedH, RAMPS.STEEL[2]);
    for (let i = 0; i < 4; i++) {
      const by = 166 + i * 32;
      if (by < 152 + closedH - 6) {
        const lit = worldState.filedPins.length > i || worldState.overrideUnlocked;
        b.style({ z: Z.PROP - 0.025, occ: 0, emis: 130, emisGI: 0, shade: 'flat', outline: null });
        b.rect(1916, by, 8, 4, lit ? RAMPS.BRASS[4] : RAMPS.VERMILION[4]);
      }
    }
  }

  // 2) Status sensor LEDs above Room IV hydraulic airlock (4 pips)
  for (let i = 0; i < 4; i++) {
    const lit = worldState.filedPins.length > i || worldState.overrideUnlocked;
    b.style({ z: Z.PROP - 0.036, occ: 0, emis: 138, emisGI: 0, shade: 'flat', outline: null });
    b.rect(1908 + i * 7, 126, 4, 4, lit ? RAMPS.BRASS[4] : RAMPS.VERMILION[4]);
  }

  // 3) Exhibit D top cabinet drawer crimson glow in Room III when PIN-05 filed!
  if (worldState.overrideUnlocked || worldState.filedPins.includes('PIN-05')) {
    const pulse = 115 + Math.round(Math.sin(t * 5) * 24);
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: pulse, emisGI: 0, shade: 'flat', outline: null });
    b.rect(1706, 182, 50, 4, RAMPS.VERMILION[4]);
  }

  // 4) Recovered Errata Paper Slips pinned live onto Room IV's Wall Board + red archival thread
  const count = isRoom4Open() ? 5 : worldState.filedPins.length;
  let prevX = 0, prevY = 0;
  for (let i = 0; i < count; i++) {
    const sx = 1974 + (i % 3) * 26;
    const sy = 118 + Math.floor(i / 3) * 34;
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: 26, emisGI: 0, shade: 'flat', outline: 0x2e2923 });
    b.rect(sx, sy, 18, 24, RAMPS.PAPER[4]);
    b.style({ z: Z.PROP - 0.022, occ: 0, emis: 65, emisGI: 0, shade: 'flat', outline: null });
    b.rect(sx + 8, sy + 2, 3, 3, RAMPS.VERMILION[4]); // vermilion pin head
    b.rect(sx + 3, sy + 9, 12, 1, RAMPS.SLATE[2]);
    b.rect(sx + 3, sy + 13, 9, 1, RAMPS.SLATE[2]);
    if (i > 0) {
      b.line(prevX, prevY, sx + 9, sy + 3, 1, RAMPS.VERMILION[3]);
    }
    prevX = sx + 9;
    prevY = sy + 3;
  }
}

function drawNoirAtmosphereFx(r, t) {
  const fx = r.fx;
  const camX = r.camera.x;
  const shimmerPhase = Math.floor(t * 5);

  // 1) ROOM I: Cool diagonal Montreal winter moonlight shafts + warm waxed-oak floor reflection
  if (camX < 720) {
    fx.style({ blend: 'add', z: Z.PROP - 0.025, air: true });
    fx.veilStyle({ levels: 3, cell: [5, 42], grain: 0.45, edge: 0.55, dither: 0.28, turn: 'axis', seed: 11 });
    fx.plume(404, 56, 304, FLOOR_Y, 26, 48, 0x7cb0ec, 0.14, 0, 0.45, 0, t * 4);
    fx.plume(476, 56, 386, FLOOR_Y, 26, 48, 0x7cb0ec, 0.13, 0, 0.45, 0, t * 4);
    // Warm amber desk lamp cone
    fx.plume(320, 232, 324, 256, 12, 34, 0xffc670, 0.18, 0, 0.4, 0, 0);
    // Subtle warm reflection on waxed oak floor
    fx.style({ blend: 'alpha', z: Z.SURFACE - 0.01 });
    fx.mirrorStyle({ row: 1, jitter: 0, gap: 0.42, stretch: 0.85, fade: 0.86, seed: 12 });
    fx.mirror(16, FLOOR_Y + 2, 608, 28, FLOOR_Y, 0x5c4430, 0.15, 0);
  }

  // 2) ROOM II: REAL-TIME WET CONCRETE GPU FLOOR REFLECTION + SHIMMERING COBALT/RED STREAKS!
  if (camX + VIEW_W > 620 && camX < 1340) {
    fx.style({ blend: 'alpha', z: Z.SURFACE - 0.01 });
    fx.mirrorStyle({ row: 1, jitter: 1, gap: 0.34, stretch: 1.0, fade: 0.58, seed: 24 });
    fx.mirror(652, FLOOR_Y + 2, 616, 48, FLOOR_Y, 0x8aa8c8, 0.46, shimmerPhase);
    // Broken wet specular reflection streaks beneath Rack B-04 & CRT terminal
    fx.style({ blend: 'add', z: Z.SURFACE - 0.012 });
    fx.streakStyle({ gap: 0.55, jitter: 1, taper: 0.65, row: 1, dir: 'down' });
    fx.streak(926, FLOOR_Y + 3, 38, 16, 0x4ca6f0, 0.22, 21, shimmerPhase);
    fx.streak(970, FLOOR_Y + 3, 34, 8,  0xf04c3c, 0.24, 22, shimmerPhase);
    fx.streak(1132, FLOOR_Y + 3, 30, 14, 0x62c2f6, 0.20, 23, shimmerPhase);
  }

  // 3) ROOM III: 02:51 AM Cold Window Moonlight Shafts + Subtle Slate Floor Reflection
  if (camX + VIEW_W > 1260 && camX < 1980) {
    fx.style({ blend: 'add', z: Z.PROP - 0.025, air: true });
    fx.veilStyle({ levels: 3, cell: [5, 42], grain: 0.5, edge: 0.55, dither: 0.28, turn: 'axis', seed: 31 });
    fx.plume(1826, 58, 1712, FLOOR_Y, 24, 46, 0x74b2ea, 0.14, 0, 0.48, 0, t * 5);
    // Warm cone under Mina's architect desk lamp
    fx.plume(1444, 214, 1418, 254, 10, 32, 0xffc06a, 0.17, 0, 0.45, 0, 0);
    fx.style({ blend: 'alpha', z: Z.SURFACE - 0.01 });
    fx.mirrorStyle({ row: 1, jitter: 0, gap: 0.55, stretch: 1.0, fade: 0.72, seed: 33 });
    fx.mirror(1292, FLOOR_Y + 2, 616, 40, FLOOR_Y, 0x6c8090, 0.24, 0);
  }

  // 4) ROOM IV: Pale Winter Morning Window Backdrop + Radiant Sunbeams + Radiator Heat Shimmer + Brass Seal Glint!
  if (camX + VIEW_W > 1900) {
    // Pale Montreal winter morning daylight veil behind Room IV's tall window glass
    fx.style({ blend: 'alpha', z: Z.WALL + 0.04 });
    fx.rect(2092, 42, 174, 176, 0xd8e4ec, 0.58);
    fx.style({ blend: 'add', z: Z.PROP - 0.028, air: true });
    fx.veilStyle({ levels: 3, cell: [6, 46], grain: 0.35, edge: 0.52, dither: 0.24, turn: 'axis', seed: 41 });
    fx.plume(2126, 52, 2236, FLOOR_Y, 26, 54, 0xfff5dc, 0.16, 0, 0.42, 0, t * 3);
    fx.plume(2186, 52, 2306, FLOOR_Y, 28, 56, 0xfff5dc, 0.17, 0, 0.42, 0, t * 3);
    fx.plume(2242, 52, 2368, FLOOR_Y, 24, 48, 0xfff5dc, 0.14, 0, 0.42, 0, t * 3);
    // Subtle rising heat shimmer above Room IV's cast-iron radiator!
    fx.style({ z: Z.PROP - 0.015 });
    fx.shimmerStyle({ row: 1, cell: 24, edge: 0.35, parallax: 1, seed: 44 });
    fx.shimmer(2100, 222, 160, 24, 1, t * 1.4);
    // Crisp 4-point brass star gleam on the SLIAS Countersignature Seal!
    const glint = 0.55 + Math.sin(t * 2.8) * 0.35;
    fx.style({ blend: 'add', z: Z.FRONT });
    fx.star(2500, 222, 6, 0xfff0b0, glint, 1);

    // Live Sheet 10 Graphite Strike Sync: as reader drags across "not" (0..1), warm entropy halo expands over Sheet 10!
    if (worldState.strikeProgress > 0.02) {
      const sp = worldState.strikeProgress;
      fx.style({ blend: 'add', z: Z.FRONT });
      fx.ring(2400, 246, 10 + sp * 28, 2, 0xff8a74, 0.35 + sp * 0.45, 0.45);
      fx.glow(2400, 246, 18 + sp * 34, 0xffd89c, 0.22 * sp, 1.8);
    }
  }

  // 5) Direct World Click Sonar Ripple (immediate tactile confirmation when user interacts with ANY room object!)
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
  // Sweeping forensic calibration laser + subtle trailing scan bar
  b.line(scanX, 32, scanX, FLOOR_Y, 2, RAMPS.COBALT[4]);
  b.line(Math.max(0, scanX - 8), 32, Math.max(0, scanX - 8), FLOOR_Y, 1, RAMPS.TEAL[3]);
  // Low-surprisal calibrated object markers (< 3.0 b/tok: shelves, formula board, desk)
  for (const [cx, cy] of [[116, 152], [280, 120], [368, 248]]) {
    b.rect(cx - 8, cy - 1, 16, 1, RAMPS.TEAL[4]);
    b.rect(cx - 1, cy - 6, 1, 12, RAMPS.TEAL[4]);
  }
  // Hot 4.85 b/tok vermilion target reticle + vertical surprisal spike locked onto the 참집 drawer!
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
  // Live vertical surprisal bar spike rising above the drawer
  b.line(dx, dy - pulse - 2, dx, dy - pulse - 24 - Math.round(Math.sin(t * 8) * 4), 2, RAMPS.VERMILION[4]);
}

function drawPropBeacons(r, t) {
  const b = r.batch;
  const bob = Math.round(Math.sin(t * 3.0) * 1.8);
  const hov = worldState.hoveredPropId;
  // Draw crisp forensic corner-brackets around hovered prop so EVERY object feels tactile & alive!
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
  // Subtle pulsing diamond beacons on interactive objects inside the active room
  const curRm = worldState.currentRoomId;
  for (const p of INTERACTABLES) {
    if (p.room !== curRm) continue;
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
  // Immediate physical feedback right inside the pixel world!
  worldState.clickRippleX = prop.x;
  worldState.clickRippleY = prop.y;
  worldState.clickRippleT = 0.55;
  worldState.clickRippleCol = prop.accent || 0x82bcf0;
  if (activeSim) {
    worldState.desiredPose = 'inspect';
    worldState.spotlightPropId = prop.id;
    activeSim.choreographTo(Math.max(56, Math.min(WORLD_W - 56, prop.x - 14)), false);
  }
  if (prop.action === 'manifold') worldState.manifoldPulseTimer = 1.6;
  else if (prop.action === 'zurich') worldState.zurichFlashTimer = 1.5;
  else if (prop.action === 'lto') {
    worldState.ltoScanTimer = 1.8;
    const bays = [138, 170, 202, 234, 266];
    worldState.ltoTargetY = bays[Math.floor(Math.random() * bays.length)];
  } else if (prop.action === 'mina') {
    worldState.minaAlertTimer = 2.2;
  } else if (prop.action === 'kettle' && activeSim?.ps && activeSim?.emit?.motes != null) {
    activeSim.ps.burst(activeSim.emit.motes, 263, 236, 18, -90, 0, -8, 42);
  } else if (prop.action === 'sill' && activeSim?.ps && activeSim?.emit?.motes != null) {
    activeSim.ps.burst(activeSim.emit.motes, 2180, 206, 22, -70, 0, -4, 60);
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
      drawRoom1LiveDetails(r, t);
      drawRoom2RackAndScreenLive(r, t);
      drawWallEntropyScopeLive(r);
      drawRoom4BulkheadAndBoard(r, t);
      drawMinaSeo(r, t);
      drawNoirReviewer(r, t);
      sim.life.draw(r.batch, 1);
      drawPropBeacons(r, t);
      drawInWorldXrayOverlay(r, t);
      drawInWorldActiveEvidenceThread(r, sim.ctl.anim.x, sim.ctl.anim.y, t);
      sim.ps.drawInto(r.batch, r.fx);
      drawNoirAtmosphereFx(r, t);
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
            ? `SEALED BULKHEAD (${worldState.filedPins.length}/4 ERRATA)`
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

// Map DOM pointer -> exact 640x360 world coordinates (handles fractional sharp-bilinear full-frame fit!)
function clientToWorld(clientX, clientY) {
  if (!canvas || !activeSim) return null;
  const r = canvas.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  const vx = ((clientX - r.left) / r.width) * VIEW_W;
  const vy = ((clientY - r.top) / r.height) * VIEW_H;
  if (vx < 0 || vx > VIEW_W || vy < 0 || vy > VIEW_H) return null;
  return {
    vx, vy,
    nx: (vx / VIEW_W - 0.5) * 2,
    wx: vx + activeSim.cam.x,
    wy: vy + activeSim.cam.y,
  };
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
  canvas.addEventListener('mousemove', (e) => {
    if (worldState.modalOpen || worldState.coverOpen) {
      worldState.hoveredPropId = null;
      worldState.mouseLookX = 0;
      canvas.style.cursor = 'default';
      return;
    }
    const pt = clientToWorld(e.clientX, e.clientY);
    if (!pt) { worldState.hoveredPropId = null; worldState.mouseLookX = 0; canvas.style.cursor = 'default'; return; }
    worldState.mouseLookX = pt.nx;
    const hit = hitTestProp(pt.wx, pt.wy);
    worldState.hoveredPropId = hit ? hit.id : null;
    canvas.style.cursor = hit ? 'pointer' : 'crosshair';
  });
  canvas.addEventListener('mouseleave', () => {
    worldState.hoveredPropId = null;
    worldState.mouseLookX = 0;
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('click', (e) => {
    if (worldState.modalOpen || worldState.coverOpen || !activeSim) return;
    const pt = clientToWorld(e.clientX, e.clientY);
    if (!pt) return;
    const hit = hitTestProp(pt.wx, pt.wy);
    if (hit) {
      triggerPropById(hit.id);
      return;
    }
    // Clicking open floor walks Reviewer SLIAS-REV-02 directly there inside the active room!
    const rm = getRoomForX(activeSim.ctl.anim.x);
    const clampedX = Math.max(rm.x0 + 36, Math.min(rm.x1 - 36, pt.wx));
    worldState.clickRippleX = clampedX;
    worldState.clickRippleY = FLOOR_Y - 2;
    worldState.clickRippleT = 0.42;
    worldState.clickRippleCol = 0xc9a35c;
    activeSim.choreographTo(clampedX, false);
  });
}

// Public bridge consumed by archive_ui.js (including Scroll-Driven Cinema Beats!)
/** @type {any} */ (window).ERRATA_WORLD = {
  ROOMS,
  INTERACTABLES,
  setCinemaMode(flag) { worldState.cinemaMode = Boolean(flag); },
  setCoverOpen(flag) { worldState.coverOpen = Boolean(flag); },
  setModalOpen(flag) { worldState.modalOpen = Boolean(flag); },
  setNarrationOpen(flag) { worldState.narrationOpen = Boolean(flag); },
  setGoalProp(propId) { worldState.goalPropId = propId || null; },
  setSpotlight(propId) { worldState.spotlightPropId = propId || null; },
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
    if (prop.room === 'doc4' && !prop.alwaysReachable && !isRoom4Open()) return;
    activeSim.choreographTo(prop.x, false);
  },
  focusCanvas() { if (canvas) canvas.focus(); },
};

app.start();
if (canvas) canvas.focus();
