// @ts-check
// main.js — Errata for a Living Man (Playable pixelcore WebGL2 World)
// Full-viewport deferred-2D-lit pixel world where Reviewer SLIAS-REV-02 walks
// across 4 connected Montreal rooms, carrying glowing red archival evidence
// threads, firing Rack B-04's live probability fork, morphing Mina's 140-particle
// Semantic Entropy wall scope, and unsealing the hydraulic Room IV daylight bulkhead.

import {
  createApp, STEP, setFrame, withUrlEnv, Z, OCC_CAST, FACE_MIN_H,
  hexToLinear, createTilemap, createMoverWorld, createPlatformer,
  createPilot, createVirtualInput, createCamera, createHero,
  createWind, createLife, createLamp, createCollider,
  createParticles, defineEmitters, bridgeLife, createPuffs,
  createSpan, createAmbience, createWeather,
  font, FONT_UI, FONT_TINY,
} from './engine/pixelcore.js';

import {
  VIEW_W, VIEW_H, WORLD_W, WORLD_H, FLOOR_Y,
  ROOMS, INTERACTABLES, RAMPS,
  registerArchivePalette, buildWorldGrid, createArchiveStack, bakeArchiveWorld,
} from './world_rooms.js';

setFrame(VIEW_W, VIEW_H);

/* --------------------------------------------------------------------------
   1. WORLD BAKE, PALETTE & ENVIRONMENT
   -------------------------------------------------------------------------- */
const PAL = registerArchivePalette();
const STACK = createArchiveStack();
const GRID = buildWorldGrid();
const HERO_H = Math.max(40, FACE_MIN_H + 10); // crisp human-scaled investigator beside 34px desk
const END = Math.ceil(HERO_H / 2);
const MAP = createTilemap(GRID, { inset: END });

const ENV = withUrlEnv(STACK.apply({
  palette: 'errata',
  sky: { top: hexToLinear(0x0b101b), bottom: hexToLinear(0x4c627c) },
  ambient: { near: [0.16, 0.17, 0.21], far: [0.24, 0.27, 0.34] },
  sun: {
    dir: [0.35, 0.93],
    color: [0.82, 0.88, 1.0],
    intensity: 0.72,
    wrap: 0.85,
    face: 0.55,
    cast: { floor: 0.28, floorFar: 0.5, casterThrow: 0.45, casterDist: 22 },
  },
  gi: { sky: [0.06, 0.08, 0.12], skyBelow: 0.08, emissiveGain: 1.5 },
  areas: [],
  bloom: { threshold: 0.94, halo: 0 },
  lights: { dither: 0.02, budget: 12 },
  litClamp: 0.72,
}));

/* --------------------------------------------------------------------------
   2. DYNAMIC GAME-WORLD STATE (Synced Bidirectionally with Archive UI)
   -------------------------------------------------------------------------- */
const worldState = {
  modalOpen: false,
  coverOpen: false,
  cinemaMode: false,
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
  sealOpenRatio: 0, // 0 = closed bulkhead at x=1440, 1 = fully retracted open!
  walkTargetX: /** @type {number|null} */ (null),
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

// Live 120-particle pixel Semantic Entropy simulator embedded RIGHT ON MINA'S WALL (Room III)!
const SCOPE = { x: 1130, y: 76, w: 108, h: 62 };
const scopeFogCenters = Array.from({ length: 18 }, (_, i) => {
  const a = i * 2.39996;
  const r = 0.08 + 0.36 * Math.sqrt((i + 1) / 18);
  return { rx: 0.5 + Math.cos(a) * r * 1.1, ry: 0.5 + Math.sin(a) * r * 0.82 };
});
const scopeParticles = Array.from({ length: 120 }, (_, i) => ({
  x: SCOPE.x + SCOPE.w * 0.5,
  y: SCOPE.y + SCOPE.h * 0.5,
  vx: 0, vy: 0,
  phase: (i * 1.6180339) % (Math.PI * 2),
  cFork: i < 2 ? -1 : i % 3,
  cFog: i < 14 ? 0 : (i % 17) + 1,
}));

function updateScopeParticles(t) {
  const mode = worldState.entropyMode;
  for (const p of scopeParticles) {
    let tx = SCOPE.x + SCOPE.w * 0.5;
    let ty = SCOPE.y + SCOPE.h * 0.5;
    if (mode === 'knowledge') {
      const r = 3 + (p.phase % 1) * 6;
      tx += Math.cos(t * 1.4 + p.phase) * r;
      ty += Math.sin(t * 1.4 + p.phase) * r;
    } else if (mode === 'fog') {
      const c = scopeFogCenters[p.cFog];
      const sp = p.cFog === 0 ? 7 : 5;
      tx = SCOPE.x + c.rx * SCOPE.w + Math.cos(t + p.phase) * sp;
      ty = SCOPE.y + c.ry * SCOPE.h + Math.sin(t * 1.2 + p.phase) * sp;
    } else {
      const wells = [
        { x: SCOPE.x + 26, y: SCOPE.y + 18 },
        { x: SCOPE.x + 26, y: SCOPE.y + 44 },
        { x: SCOPE.x + 82, y: SCOPE.y + 31 },
      ];
      if (p.cFork === -1) {
        tx += Math.cos(t * 1.6 + p.phase) * 28;
        ty += Math.sin(t * 1.6 + p.phase) * 18;
      } else {
        const w = wells[p.cFork];
        const r = 4 + ((p.phase * 7) % 6);
        tx = w.x + Math.cos(t * 1.9 + p.phase * 2.5) * r;
        ty = w.y + Math.sin(t * 1.9 + p.phase * 2.5) * r;
      }
    }
    p.vx = (p.vx + (tx - p.x) * 0.08) * 0.76;
    p.vy = (p.vy + (ty - p.y) * 0.08) * 0.76;
    p.x += p.vx;
    p.y += p.vy;
  }
}

/* --------------------------------------------------------------------------
   3. HERO, LIFE KITS, DYNAMIC LAMPS & AUTOPILOT
   -------------------------------------------------------------------------- */
const HERO = createHero({
  H: HERO_H,
  skin: RAMPS.SKIN,
  top: RAMPS.COAT,
  legs: RAMPS.TROUSER,
  hair: RAMPS.HAIR,
  brow: RAMPS.HAIR[0],
  outline: 0x0a0c11,
  head: 0.30,
  z: Z.HERO,
  name: 'reviewer',
  face: true,
  cloth: { joint: 'neck', ramp: RAMPS.SCARF, n: 6 },
  ground: (x, y) => MAP.groundBelow(x, y - 2, WORLD_H),
});

const IDLE = createVirtualInput(['left', 'right', 'up', 'down', 'jump']);
const SYNTH_INPUT = createVirtualInput(['left', 'right', 'up', 'down', 'jump']);

function spanToWorldX(spanId) {
  if (!spanId) return null;
  if (spanId === 'doc1-motto') return 114;
  if (spanId === 'doc1-gpg') return 274;
  if (spanId === 'doc1-zurich') return 426;
  if (spanId === 'doc2-pears' || spanId === 'doc2-shares') return 712;
  if (spanId.startsWith('doc2-')) return 842;
  if (spanId === 'doc3-logits') return 1184;
  if (spanId === 'doc3-unsigned-f4' || spanId === 'doc3-no-access') return 1044;
  if (spanId === 'doc3-unsigned-exa' || spanId === 'doc3-auth-mseo') return 1290;
  return 274;
}

function getRoomForX(x) {
  for (const rm of ROOMS) {
    if (x >= rm.x0 && x < rm.x1) return rm;
  }
  return ROOMS[ROOMS.length - 1];
}

function findNearestProp(hx) {
  let best = null;
  let bestDist = 42;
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
      sim.pilot = createPilot(sim.ctl, [{ to: 1850 }]);
      HERO.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1);

      // ONE shared Montreal November winter wind
      sim.wind = createWind({ x: -12, gust: 18, seed });
      sim.ps = createParticles({ capacity: 420, seed });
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

      // === REAL DEFERRED 2D LIGHTS ACROSS ALL 4 ROOMS (Soft pools: zero blown-out wall rings!) ===
      // Room I: Warm brass desk lamp + cool window moonlight
      sim.life.add(createLamp({
        name: 'r1_brass', x: 250, y: 174, color: hexToLinear(0xffc478),
        intensity: 0.62, radius: 138, soft: true, model: 'steady', important: true,
        spill: { w: 140, h: 90, falloff: 0.7 },
      }));
      sim.life.add(createLamp({
        name: 'r1_window', x: 348, y: 108, color: hexToLinear(0x88b4e4),
        intensity: 0.36, radius: 120, soft: true, model: 'steady',
      }));
      // Room II: Rack B-04 cobalt glow + pulsing vermilion v4.2 diode + Query Terminal
      sim.life.add(createLamp({
        name: 'r2_rack_blue', x: 706, y: 150, color: hexToLinear(0x52a2e8),
        intensity: 0.62, radius: 140, soft: true, model: 'steady',
        spill: { w: 130, h: 110, falloff: 0.7 },
      }));
      sim.rackDiodeLamp = sim.life.add(createLamp({
        name: 'r2_v42_red', x: 732, y: 124, color: hexToLinear(0xe84838),
        intensity: 0.52, radius: 74, soft: true, model: 'pulse', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r2_terminal', x: 844, y: 176, color: hexToLinear(0x64b8ec),
        intensity: 0.56, radius: 112, soft: true, model: 'steady',
      }));
      // Room III: Mina's teal laptop + Entropy Scope + conditional red Exhibit D lamp
      sim.life.add(createLamp({
        name: 'r3_laptop', x: 1018, y: 180, color: hexToLinear(0x72c6dc),
        intensity: 0.58, radius: 115, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r3_desk_warm', x: 1068, y: 162, color: hexToLinear(0xffbe74),
        intensity: 0.48, radius: 110, soft: true, model: 'steady',
      }));
      sim.life.add(createLamp({
        name: 'r3_scope', x: 1184, y: 106, color: hexToLinear(0x6aa8dc),
        intensity: 0.46, radius: 120, soft: true, model: 'steady',
      }));
      sim.exhibitDLamp = sim.life.add(createLamp({
        name: 'r3_exhibit_d', x: 1290, y: 146, color: hexToLinear(0xe84838),
        intensity: 0.56, radius: 70, soft: true, model: 'pulse', lit: false,
      }));
      // Room IV: Sealed Doorway Indicator + Pale Montreal Winter Daylight + Sheet 10 Sunlit Desk
      sim.sealLamp = sim.life.add(createLamp({
        name: 'r4_seal', x: 1440, y: 106, color: hexToLinear(0xe84838),
        intensity: 0.52, radius: 64, soft: true, model: 'pulse',
      }));
      sim.life.add(createLamp({
        name: 'r4_window_day', x: 1625, y: 112, color: hexToLinear(0xf6f2e6),
        intensity: 0.68, radius: 210, soft: true, model: 'steady', important: true,
      }));
      sim.life.add(createLamp({
        name: 'r4_sheet10', x: 1796, y: 180, color: hexToLinear(0xfff0d4),
        intensity: 0.54, radius: 132, soft: true, model: 'steady',
      }));

      // === LIVING ANIMATED ROOM ELEMENTS ===
      // 1) Stepped pixel kettle steam rising in Room I
      sim.life.add(createPuffs({
        x: 207, y: 181, preset: 'steam', len: 46,
        colors: [RAMPS.PAPER[4], RAMPS.CREAM[3], RAMPS.PLASTER[2]],
      }));
      // 2) Hanging sub-basement cables swaying gently in Room II
      sim.life.add(createSpan({ x0: 504, y0: 44, x1: 664, y1: 44, sag: 16, preset: 'cable', colors: RAMPS.STEEL }));
      sim.life.add(createSpan({ x0: 760, y0: 44, x1: 932, y1: 44, sag: 14, preset: 'cable', colors: RAMPS.STEEL }));
      // 3) Sunlit drifting dust motes inside Room IV winter window shaft
      sim.life.add(createAmbience(sim.ps, [
        { source: 'shaft', x: 1572, w: 104, y0: 48, y1: 220, emit: 'motes', rate: 5 },
      ]));
      // 4) Falling winter sleet on far parallax sheet (visible outside windows!)
      sim.life.add(createWeather(sim.ps, {
        kind: 'snow',
        density: 0.55,
        colors: [RAMPS.PAPER[4], RAMPS.SKY_DAWN[3]],
        sheets: [{ parallax: 0.60, share: 1.0, z: 0.64 }],
      }));

      sim.unbridge = bridgeLife(app.events, sim.life, {
        land: { puff: [24, 50, 0.25], burst: ['dust', 5, -90], disturb: [18, 60] },
        stamp: { burst: ['sparks', 14, -90, 2.4], disturb: [30, 120] },
      });

      cam.setScene({ pxW: WORLD_W, pxH: FLOOR_Y + 46 });
      cam.snap(sim.ctl.body);
    },

    burstAtHero() {
      if (!sim.ctl) return;
      app.events.emit('stamp', { x: sim.ctl.anim.x, y: sim.ctl.anim.y - 18 });
    },

    teleportToRoom(roomId) {
      const rm = ROOMS.find((r) => r.id === roomId);
      if (!rm || !sim.ctl) return;
      const targetX = roomId === 'doc4' && !isRoom4Open() ? 1408 : rm.spawnX;
      sim.ctl.body.x = targetX - 4;
      sim.ctl.body.y = FLOOR_Y - 16;
      sim.ctl.anim.x = targetX;
      sim.ctl.anim.y = FLOOR_Y;
      worldState.walkTargetX = null;
      worldState.pendingInteractId = null;
      HERO.reset(targetX, FLOOR_Y, 1);
      cam.snap(sim.ctl.body);
    },

    choreographTo(targetX, instant = false) {
      if (!sim.ctl) return;
      const clampedX = !isRoom4Open() && targetX > 1420 ? 1408 : Math.max(40, Math.min(WORLD_W - 40, targetX));
      if (instant) {
        sim.ctl.body.x = clampedX - 4;
        sim.ctl.body.y = FLOOR_Y - 16;
        sim.ctl.anim.x = clampedX;
        sim.ctl.anim.y = FLOOR_Y;
        worldState.walkTargetX = null;
        HERO.reset(clampedX, FLOOR_Y, 1);
        cam.snap(sim.ctl.body);
        return;
      }
      const dist = clampedX - sim.ctl.anim.x;
      // If jumping across rooms (> 340px), cut cleanly 100px before the mark and walk naturally into shot!
      if (Math.abs(dist) > 340) {
        const entryX = Math.max(40, Math.min(WORLD_W - 40, clampedX - Math.sign(dist) * 100));
        const safeEntry = !isRoom4Open() && entryX > 1420 ? 1310 : entryX;
        sim.ctl.body.x = safeEntry - 4;
        sim.ctl.body.y = FLOOR_Y - 16;
        sim.ctl.anim.x = safeEntry;
        sim.ctl.anim.y = FLOOR_Y;
        HERO.reset(safeEntry, FLOOR_Y, dist >= 0 ? 1 : -1);
        cam.snap(sim.ctl.body);
      }
      worldState.pendingInteractId = null;
      worldState.walkTargetX = clampedX;
    },

    step(dt, rawInput) {
      worldState.tickCount++;
      const t = worldState.tickCount * STEP;
      const { world, ctl, pilot, life, wind, ps } = sim;

      // Smoothly animate Room IV hydraulic bulkhead opening when unsealed
      const targetSeal = isRoom4Open() ? 1 : 0;
      worldState.sealOpenRatio += (targetSeal - worldState.sealOpenRatio) * 0.08;
      if (Math.abs(targetSeal - worldState.sealOpenRatio) < 0.01) worldState.sealOpenRatio = targetSeal;

      // Sync conditional Exhibit D lamp & Room IV seal lamp
      if (sim.exhibitDLamp) {
        const exD = worldState.overrideUnlocked || worldState.filedPins.includes('PIN-05');
        if (exD && !sim.exhibitDLamp.lit) sim.exhibitDLamp.ignite?.();
        else if (!exD && sim.exhibitDLamp.lit) sim.exhibitDLamp.douse?.();
      }
      if (sim.sealLamp) {
        sim.sealLamp.color = hexToLinear(isRoom4Open() ? 0x62d49a : 0xe84838);
      }

      if (worldState.rackPulseTimer > 0) worldState.rackPulseTimer = Math.max(0, worldState.rackPulseTimer - dt);

      // Update live wall Semantic Entropy particle simulator in Room III
      updateScopeParticles(t);

      // Determine active input: in Cinema Film-Book mode, choreography ALWAYS walks smoothly even while reading!
      let activeInput = IDLE;
      if (demo) {
        pilot.update(dt);
        activeInput = pilot.input;
      } else if (worldState.cinemaMode && !worldState.coverOpen) {
        if (worldState.walkTargetX !== null) {
          const dx = worldState.walkTargetX - ctl.anim.x;
          if (Math.abs(dx) <= 5) {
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

      // Enforce physical Room IV hydraulic seal wall at x = 1428 while locked
      if (!isRoom4Open() && ctl.body.x > 1422) {
        ctl.body.x = 1422;
        ctl.anim.x = 1426;
        if (worldState.walkTargetX !== null && worldState.walkTargetX > 1426) {
          worldState.walkTargetX = null;
          if (worldState.pendingInteractId) {
            const pid = worldState.pendingInteractId;
            worldState.pendingInteractId = null;
            if (pid === 'r4-seal') triggerPropById('r4-seal');
          }
        }
      }

      // Soft footstep audio ticks when walking
      if (Math.abs(ctl.anim.vx) > 25 && ctl.anim.grounded) {
        sim.stepAudioTimer += dt;
        if (sim.stepAudioTimer > 0.28) {
          sim.stepAudioTimer = 0;
          window.ArchiveAudio?.playFootstep?.(getRoomForX(ctl.anim.x).id);
        }
      } else {
        sim.stepAudioTimer = 0.22;
      }

      HERO.update(dt, ctl.anim, wind.sample);
      life.actor(ctl.body, ctl.anim.vx, ctl.anim.vy);
      life.update(dt, cam);
      ps.update(dt, createCollider({ tilemap: MAP }), wind.sample);
      cam.update(dt, ctl.body);

      // Track current room & nearest interactive prop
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
   4. LIVE IN-WORLD ANIMATED PIXEL DRAWINGS (r.batch & r.ui)
   -------------------------------------------------------------------------- */
function drawRackAndMonitorLive(r, t) {
  const b = r.batch;
  const f = Math.floor(t * 6);

  // 1) Spinning LTO tape reels (Room II left, x = 526..618)
  b.style({ z: Z.PROP - 0.02, occ: 0, emis: 40 });
  for (let i = 0; i < 4; i++) {
    const rx = 544 + i * 18;
    const ry = 122 + (i % 2) * 44;
    const phase = (f + i) % 4;
    b.circle(rx, ry, 3, RAMPS.STEEL[3]);
    b.rect(rx + (phase % 2 === 0 ? -1 : 0), ry + (phase < 2 ? -1 : 0), 2, 1, RAMPS.COBALT[3]);
  }

  // 2) Blinking Rack B-04 status LEDs + 3 rising probability fork trajectories!
  for (let row = 0; row < 6; row++) {
    const ry = 108 + row * 14;
    const blink = ((f + row * 3) % 5) === 0;
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: blink ? 135 : 70, emisGI: 40 });
    b.rect(716 + (row % 3) * 4, ry, 2, 2, blink ? RAMPS.COBALT[4] : RAMPS.COBALT[2]);
  }

  // Three glowing hairline probability branches rising from Rack B-04 roof (x = 713, y = 94 -> 44)
  const active = worldState.activeAlibi;
  const branches = [
    { id: 'A', dx: -22, col: RAMPS.BRASS[4] },
    { id: 'B', dx: 0,   col: RAMPS.COBALT[4] },
    { id: 'C', dx: 22,  col: RAMPS.VERMILION[4] },
  ];
  for (const br of branches) {
    const isAct = active === br.id;
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: isAct ? 140 : 65, emisGI: 0 });
    b.line(713, 94, 713 + br.dx * 0.4, 72, 1, isAct ? br.col : RAMPS.COBALT[2]);
    b.line(713 + br.dx * 0.4, 72, 713 + br.dx, 46, 1, isAct ? br.col : RAMPS.COBALT[2]);
    // Traveling signal pulse bead climbing up the wire!
    const pulseP = ((t * (isAct ? 1.4 : 0.55) + (br.id === 'B' ? 0.33 : br.id === 'C' ? 0.66 : 0)) % 1);
    const px = Math.round(713 + br.dx * pulseP);
    const py = Math.round(94 - 48 * pulseP);
    b.rect(px - 1, py - 1, isAct ? 3 : 2, isAct ? 3 : 2, br.col);
  }

  // 3) Live Animated Pixel Projection Vignette on Vault Wall Screen (x=773..855, y=77..129)
  const sx = 774, sy = 78, sw = 80, sh = 50;
  b.style({ z: Z.PROP - 0.015, occ: 0, emis: 72, emisGI: 20 });
  if (active === 'A') {
    // Cluster A: Empty Zurich Lectern + Fluttering Red Ribbon
    b.rect(sx, sy, sw, sh, 0x1e2b3c);
    b.rect(sx + 10, sy + 6, 18, 24, RAMPS.SKY_DAWN[3]); // arched window
    b.rect(sx + 52, sy + 6, 18, 24, RAMPS.SKY_DAWN[3]);
    b.rect(sx + 34, sy + 24, 14, 22, RAMPS.WALNUT[3]);   // lectern
    b.rect(sx + 36, sy + 20, 10, 4, RAMPS.PAPER[4]);     // unread paper
    b.rect(sx + 42, sy + 23, 2, 7 + (f % 2), RAMPS.VERMILION[4]); // fluttering ribbon
  } else if (active === 'B') {
    // Cluster B: Jean-Talon Market Pears in Falling Pixel Sleet
    b.rect(sx, sy, sw, sh, 0x162230);
    b.rect(sx + 20, sy + 32, 36, 14, RAMPS.WALNUT[2]); // wooden crate
    for (let i = 0; i < 5; i++) {
      b.circle(sx + 25 + i * 6, sy + 30, 3, RAMPS.BRASS[3]); // Bartlett pears
    }
    b.rect(sx + 58, sy + 34, 12, 12, RAMPS.PLASTER[3]); // damp paper bag
    for (let k = 0; k < 10; k++) {
      const rx = sx + ((k * 13 + Math.floor(t * 28)) % sw);
      const ry = sy + ((k * 11 + Math.floor(t * 48)) % sh);
      b.rect(rx, ry, 1, 4, RAMPS.PAPER[4]);
    }
  } else if (active === 'C') {
    // Cluster C: Chamjib Twilight Screen Door & Warm Amber Glow + Falling Snow
    b.rect(sx, sy, sw, sh, 0x121a2a);
    b.rect(sx + 46, sy + 10, 22, 36, RAMPS.BRASS[4]); // warm lit doorway
    b.rect(sx + 34, sy + 12, 12, 34, RAMPS.WALNUT[2]); // screen door ajar
    b.rect(sx + 52, sy + 38, 10, 8, RAMPS.WALNUT[1]);  // cardboard box
    b.rect(sx + 56, sy + 38, 2, 8, RAMPS.VERMILION[4]); // red string
    for (let k = 0; k < 12; k++) {
      const rx = sx + ((k * 17 + Math.floor(t * 8)) % 42);
      const ry = sy + ((k * 9 + Math.floor(t * 16)) % sh);
      b.rect(rx, ry, 2, 2, RAMPS.PAPER[4]);
    }
  } else {
    // Idle Rack B-04 live 3-branch waveform scan
    b.rect(sx, sy, sw, sh, 0x0d141e);
    for (let i = 0; i < sw; i += 4) {
      const waveY = sy + 25 + Math.round(Math.sin(t * 3 + i * 0.16) * 8);
      b.rect(sx + i, waveY, 2, 2, RAMPS.COBALT[4]);
    }
    const scanX = sx + (Math.floor(t * 34) % sw);
    b.rect(scanX, sy, 2, sh, RAMPS.VERMILION[3]);
  }
}

function drawWallEntropyScopeLive(r) {
  const b = r.batch;
  b.style({ z: Z.PROP - 0.015, occ: 0, emis: 80, emisGI: 0 });
  // Reticle crosshairs inside Mina's wall scope
  b.line(SCOPE.x + SCOPE.w * 0.5, SCOPE.y + 2, SCOPE.x + SCOPE.w * 0.5, SCOPE.y + SCOPE.h - 2, 1, RAMPS.STEEL[2]);
  b.line(SCOPE.x + 2, SCOPE.y + SCOPE.h * 0.5, SCOPE.x + SCOPE.w - 2, SCOPE.y + SCOPE.h * 0.5, 1, RAMPS.STEEL[2]);

  // Draw all 120 live pixel particles morphing right on the wall!
  for (const p of scopeParticles) {
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    if (px < SCOPE.x || px >= SCOPE.x + SCOPE.w - 1 || py < SCOPE.y || py >= SCOPE.y + SCOPE.h - 1) continue;
    const isHot = (worldState.entropyMode === 'fork' && p.cFork === 2) ||
                  (worldState.entropyMode === 'fog' && p.cFog === 0);
    const col = isHot ? RAMPS.VERMILION[4] : worldState.entropyMode === 'fog' ? RAMPS.PLASTER[3] : RAMPS.COBALT[4];
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: isHot ? 145 : 95, emisGI: 0 });
    b.rect(px, py, isHot && worldState.entropyZoom ? 2 : 1, isHot && worldState.entropyZoom ? 2 : 1, col);
  }
}

function drawRoom4BulkheadAndBoard(r, t) {
  const b = r.batch;
  // 1) Retractable 4-bar hydraulic steel barrier at x = 1438 (y = 122..224)
  const closedH = Math.round((FLOOR_Y - 122) * (1 - worldState.sealOpenRatio));
  if (closedH > 2) {
    b.style({ z: Z.PROP - 0.02, occ: OCC_CAST, emis: 0 });
    b.rect(1436, 122, 8, closedH, RAMPS.STEEL[2]);
    // 4 glowing seal bars
    for (let i = 0; i < 4; i++) {
      const by = 132 + i * 22;
      if (by < 122 + closedH - 4) {
        const lit = worldState.filedPins.length > i || worldState.overrideUnlocked;
        b.style({ z: Z.PROP - 0.025, occ: 0, emis: 120, emisGI: 0 });
        b.rect(1437, by, 6, 3, lit ? RAMPS.BRASS[4] : RAMPS.VERMILION[4]);
      }
    }
  }

  // 2) Status sensor LEDs above Room IV doorway (4 pips)
  for (let i = 0; i < 4; i++) {
    const lit = worldState.filedPins.length > i || worldState.overrideUnlocked;
    b.style({ z: Z.PROP - 0.035, occ: 0, emis: 130, emisGI: 0 });
    b.rect(1431 + i * 5, 103, 3, 3, lit ? RAMPS.BRASS[4] : RAMPS.VERMILION[4]);
  }

  // 3) Exhibit D top cabinet drawer glow in Room III when PIN-05 filed!
  if (worldState.overrideUnlocked || worldState.filedPins.includes('PIN-05')) {
    const pulse = 110 + Math.round(Math.sin(t * 5) * 20);
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: pulse, emisGI: 0 });
    b.rect(1274, 143, 32, 3, RAMPS.VERMILION[4]);
  }

  // 4) Recovered Errata Paper Slips pinned live onto Room IV's Wall Board (x=1484..1532)
  const count = isRoom4Open() ? 5 : worldState.filedPins.length;
  for (let i = 0; i < count; i++) {
    const sx = 1484 + (i % 3) * 16;
    const sy = 114 + Math.floor(i / 3) * 22;
    b.style({ z: Z.PROP - 0.02, occ: 0, emis: 30, emisGI: 0 });
    b.rect(sx, sy, 12, 16, RAMPS.PAPER[4]);
    b.rect(sx + 5, sy + 1, 2, 2, RAMPS.VERMILION[4]); // red pin head
  }
}

function drawInWorldActiveEvidenceThread(r, heroX, heroY, t) {
  if (!worldState.activePinSpan || worldState.activePinWorldX === null) return;
  const b = r.batch;
  const x0 = worldState.activePinWorldX;
  const y0 = 172;
  const x1 = Math.round(heroX);
  const y1 = Math.round(heroY - 18);
  const mx = (x0 + x1) * 0.5;
  const my = Math.max(y0, y1) + 12 + Math.sin(t * 4) * 2;
  b.style({ z: Z.FRONT, occ: 0, emis: 145, emisGI: 0 });
  // Segmented catenary red archival thread trailing physically behind Reviewer SLIAS-REV-02!
  const steps = 16;
  let px = x0, py = y0;
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const mu = 1 - u;
    const nx = mu * mu * x0 + 2 * mu * u * mx + u * u * x1;
    const ny = mu * mu * y0 + 2 * mu * u * my + u * u * y1;
    b.line(px, py, nx, ny, 1.4, RAMPS.VERMILION[4]);
    px = nx; py = ny;
  }
  b.circle(x0, y0, 3, RAMPS.VERMILION[4]);
  b.circle(x1, y1, 2.5, RAMPS.VERMILION[4]);
}

function drawInWorldXrayOverlay(r, t) {
  if (!worldState.xrayOn) return;
  const b = r.batch;
  const scanX = Math.floor((t * 95) % 480);
  b.style({ z: Z.FRONT, occ: 0, emis: 130, emisGI: 0 });
  // Scanning beam across Room I
  b.line(scanX, 26, scanX, FLOOR_Y, 1.5, RAMPS.COBALT[4]);
  // Hot 4.85 b/tok vermilion beacon pulsing over the 참집 index card drawer!
  const pulse = 6 + Math.round(Math.sin(t * 6) * 2);
  b.circle(328, 188, pulse, RAMPS.VERMILION[4]);
}

function drawPropBeacons(r, t) {
  const b = r.batch;
  const bob = Math.round(Math.sin(t * 3.2) * 1.5);
  if (worldState.cinemaMode) {
    // Pure, quiet cinema spotlight dot ONLY on the active scene's focal artifact
    if (!worldState.spotlightPropId) return;
    const p = INTERACTABLES.find((x) => x.id === worldState.spotlightPropId);
    if (!p) return;
    const bx = Math.round(p.x);
    const by = Math.round(p.y - 12 + bob);
    b.style({ z: Z.FRONT, occ: 0, emis: 145, emisGI: 0 });
    b.rect(bx - 2, by - 2, 5, 5, p.accent || RAMPS.BRASS[4]);
    b.rect(bx - 1, by - 1, 3, 3, RAMPS.PAPER[4]);
    return;
  }
  for (const p of INTERACTABLES) {
    if (p.room === 'doc4' && !p.alwaysReachable && !isRoom4Open()) continue;
    const isNear = p.id === worldState.nearestPropId || p.id === worldState.hoveredPropId;
    const bx = Math.round(p.x);
    const by = Math.round(p.y - 10 + (isNear ? bob : 0));
    b.style({ z: Z.FRONT, occ: 0, emis: isNear ? 150 : 75, emisGI: 0 });
    const col = p.accent || RAMPS.BRASS[4];
    if (isNear) {
      b.rect(bx - 2, by - 2, 5, 5, col);
      b.rect(bx - 1, by - 1, 3, 3, RAMPS.PAPER[4]);
    } else {
      b.rect(bx - 1, by, 2, 2, col);
    }
  }
}

/* --------------------------------------------------------------------------
   5. SCENE ASSEMBLY & SCREEN-SPACE PIXEL UI (r.ui)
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
  window.ArchiveAudio?.playRelayTick?.();
  if (prop.action === 'toast') {
    emitBrowserEvent('errata:toast', { kicker: 'FIELD OBSERVATION', text: prop.text });
    return;
  }
  emitBrowserEvent('errata:open-folio', prop);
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
      drawRackAndMonitorLive(r, t);
      drawWallEntropyScopeLive(r);
      drawRoom4BulkheadAndBoard(r, t);
      HERO.draw(r);
      sim.life.draw(r.batch, 1);
      drawPropBeacons(r, t);
      drawInWorldXrayOverlay(r, t);
      drawInWorldActiveEvidenceThread(r, sim.ctl.anim.x, sim.ctl.anim.y, t);
      sim.ps.drawInto(r.batch, r.fx);
      sim.life.drawFx(r.fx);
      sim.life.lights(r);
      sim.life.areas(ENV);

      // Walk-to-click subtle destination marker
      if (worldState.walkTargetX !== null) {
        r.batch.style({ z: Z.FRONT, occ: 0, emis: 120, emisGI: 0 });
        r.batch.rect(Math.round(worldState.walkTargetX) - 2, FLOOR_Y - 2, 5, 2, RAMPS.VERMILION[4]);
      }
    },
    drawUi(ui) {
      // In Cinema Film-Book mode, keep the WebGL2 canvas 100% pure unobstructed movie art!
      if (worldState.cinemaMode || worldState.coverOpen || worldState.modalOpen) return;
      const camX = Math.round(sim.cam.x);
      const camY = Math.round(sim.cam.y);
      const t = worldState.tickCount * STEP;

      // Pulsing pixel waypoint beacon for the active guided objective prop!
      if (worldState.goalPropId) {
        const gp = INTERACTABLES.find((p) => p.id === worldState.goalPropId);
        if (gp && (gp.room !== 'doc4' || gp.alwaysReachable || isRoom4Open())) {
          const gsx = Math.round(gp.x - camX);
          const gsy = Math.max(38, Math.round(gp.y - camY - 32 + Math.sin(t * 5.2) * 2.5));
          if (gsx >= 16 && gsx <= VIEW_W - 16) {
            // Crisp pixel downward chevron right above the goal object
            ui.rect(gsx - 5, gsy - 2, 11, 2, 0xffd074, 0.96);
            ui.rect(gsx - 3, gsy,     7,  2, 0xffd074, 0.96);
            ui.rect(gsx - 1, gsy + 2, 3,  2, 0xe6604c, 0.98);
          } else {
            // Off-screen directional edge guide pointing cleanly toward the next room!
            const toRight = gsx > VIEW_W - 16;
            const targetRm = ROOMS.find((rm) => rm.id === gp.room);
            const arrowLbl = toRight ? `NEXT: ${targetRm ? targetRm.short.toUpperCase() : 'EAST'} >` : `< NEXT: ${targetRm ? targetRm.short.toUpperCase() : 'WEST'}`;
            const aw = font.measure(arrowLbl, FONT_TINY) + 10;
            const ax = toRight ? VIEW_W - aw - 8 : 8;
            const ay = 114 + Math.round(Math.sin(t * 4.2) * 1.5);
            ui.rect(ax - 1, ay - 1, aw + 2, 13, 0xd4aa62, 0.95);
            ui.rect(ax, ay, aw, 11, 0x10141c, 0.94);
            font.draw(ui, arrowLbl, ax + 5, ay + 3, { font: FONT_TINY, color: 0xffd88a });
          }
        }
      }

      // Floating pixel prompt right above nearest/hovered interactive prop!
      const targetId = worldState.hoveredPropId || worldState.nearestPropId;
      if (targetId) {
        const prop = INTERACTABLES.find((p) => p.id === targetId);
        if (prop) {
          const sx = Math.round(prop.x - camX);
          const sy = Math.max(36, Math.round(prop.y - camY - 24));
          const label = prop.id === 'r4-seal' && !isRoom4Open()
            ? `[E] SEALED (${worldState.filedPins.length}/4 ERRATA)`
            : prop.prompt;
          const tw = font.measure(label, FONT_TINY) + 10;
          const bx = Math.max(6, Math.min(VIEW_W - tw - 6, sx - (tw >> 1)));
          ui.rect(bx - 1, sy - 1, tw + 2, 13, 0xe6604c, 0.92);
          ui.rect(bx, sy, tw, 11, 0x0e1218, 0.95);
          font.draw(ui, label, bx + 5, sy + 3, { font: FONT_TINY, color: 0xfaf6ec });
        }
      }

      // Subtle bottom in-canvas room indicator + mini corridor map (hidden when narration box occupies bottom)
      if (!worldState.narrationOpen) {
        const rm = getRoomForX(sim.ctl.anim.x);
        ui.rect(8, VIEW_H - 18, 224, 12, 0x0b0e14, 0.82);
        font.draw(ui, rm.name, 13, VIEW_H - 15, { font: FONT_TINY, color: 0xded9cc });

        const mx = VIEW_W - 96, my = VIEW_H - 15, mw = 88;
        ui.rect(mx - 2, my - 3, mw + 4, 10, 0x0b0e14, 0.82);
        for (let i = 0; i < 4; i++) {
          const locked = i === 3 && !isRoom4Open();
          ui.rect(mx + i * 22, my, 20, 4, locked ? 0x6b2018 : 0x324052, 0.95);
        }
        const heroDotX = mx + Math.round((sim.ctl.anim.x / WORLD_W) * (mw - 3));
        ui.rect(heroDotX, my - 1, 3, 6, 0xffc478, 1);
      }
    },
    inspect() {
      const A = sim.ctl.anim;
      return {
        x: Math.round(A.x), y: Math.round(A.y), vx: Math.round(A.vx), vy: Math.round(A.vy),
        grounded: !!A.grounded, state: A.state, pose: HERO.states.state,
        camX: Math.round(sim.cam.x), room: worldState.currentRoomId,
        nearestProp: worldState.nearestPropId,
        filedPins: worldState.filedPins.length,
        room4Open: isRoom4Open(),
        paletteColors: PAL.length,
        life: { ...sim.life.stats },
      };
    },
    boxes() {
      const A = sim.ctl.anim;
      return [{ name: 'hero', role: 'hero', state: HERO.states.state, x: A.x - 8, y: A.y - HERO_H - 2, w: 16, h: HERO_H + 2 }];
    },
  };
}

/* --------------------------------------------------------------------------
   6. BOOT WEBGL2 PIXELCORE APP + CANVAS POINTER/KEY INTERACTION BRIDGE
   -------------------------------------------------------------------------- */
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

// Map DOM pointer event -> exact world (wx, wy) accounting for integer letterboxing
function clientToWorld(clientX, clientY) {
  if (!canvas || !activeSim) return null;
  const r = canvas.getBoundingClientRect();
  const scale = Math.max(1, Math.floor(Math.min(r.width / VIEW_W, r.height / VIEW_H)));
  const drawW = VIEW_W * scale;
  const drawH = VIEW_H * scale;
  const ox = r.left + (r.width - drawW) * 0.5;
  const oy = r.top + (r.height - drawH) * 0.5;
  const vx = (clientX - ox) / scale;
  const vy = (clientY - oy) / scale;
  if (vx < 0 || vx > VIEW_W || vy < 0 || vy > VIEW_H) return null;
  return {
    vx, vy,
    wx: vx + activeSim.cam.x,
    wy: vy + activeSim.cam.y,
  };
}

function hitTestProp(wx, wy) {
  for (const p of INTERACTABLES) {
    if (p.room === 'doc4' && !p.alwaysReachable && !isRoom4Open()) continue;
    if (wx >= p.x - p.w * 0.5 - 8 && wx <= p.x + p.w * 0.5 + 8 &&
        wy >= p.y - p.h * 0.5 - 12 && wy <= p.y + p.h * 0.5 + 14) {
      return p;
    }
  }
  return null;
}

if (canvas) {
  canvas.addEventListener('mousemove', (e) => {
    if (worldState.cinemaMode || worldState.modalOpen || worldState.coverOpen) { worldState.hoveredPropId = null; canvas.style.cursor = 'default'; return; }
    const pt = clientToWorld(e.clientX, e.clientY);
    if (!pt) { worldState.hoveredPropId = null; canvas.style.cursor = 'default'; return; }
    const hit = hitTestProp(pt.wx, pt.wy);
    worldState.hoveredPropId = hit ? hit.id : null;
    canvas.style.cursor = hit ? 'pointer' : 'crosshair';
  });

  canvas.addEventListener('click', (e) => {
    if (worldState.cinemaMode || worldState.modalOpen || worldState.coverOpen || !activeSim) return;
    canvas.focus();
    const pt = clientToWorld(e.clientX, e.clientY);
    if (!pt) return;
    const hit = hitTestProp(pt.wx, pt.wy);
    if (hit) {
      if (Math.abs(activeSim.ctl.anim.x - hit.x) <= 44) {
        triggerPropById(hit.id);
      } else {
        worldState.walkTargetX = hit.x;
        worldState.pendingInteractId = hit.id;
      }
      return;
    }
    worldState.pendingInteractId = null;
    worldState.walkTargetX = Math.max(24, Math.min(WORLD_W - 24, pt.wx));
  });
}

window.addEventListener('keydown', (e) => {
  if (worldState.cinemaMode || worldState.coverOpen || worldState.modalOpen || worldState.narrationOpen) return;
  if (e.key === 'e' || e.key === 'E' || e.key === 'Enter') {
    const id = worldState.hoveredPropId || worldState.nearestPropId;
    if (id) {
      e.preventDefault();
      triggerPropById(id);
    }
  } else if (e.key === 'x' || e.key === 'X') {
    worldState.xrayOn = !worldState.xrayOn;
    window.ArchiveAudio?.playRelayTick?.();
    window.dispatchEvent(new CustomEvent('errata:xray-toggle', { detail: worldState.xrayOn }));
  } else if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
    const rm = ROOMS[Number(e.key) - 1];
    if (rm && activeSim) activeSim.teleportToRoom(rm.id);
  }
});

// Public bridge consumed by archive_ui.js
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
  choreographScene({ x, instant = false, spotlightPropId = null, threadSpanId = null } = {}) {
    worldState.spotlightPropId = spotlightPropId || null;
    worldState.activePinSpan = threadSpanId || null;
    worldState.activePinWorldX = spanToWorldX(threadSpanId);
    if (activeSim && typeof x === 'number') activeSim.choreographTo(x, instant);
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
