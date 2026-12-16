// @ts-check
// world_rooms.js — Four-Zone Living Montreal Winter World (2560 x 360)
// Master-Painter Pixel Renewal (Edward Hopper × Waneella × Norco × The Last Night):
//   - Full Oklab-mixed palette across warm sodium, emerald neon, cobalt kiosk & dawn sunrise
//   - 4 deep parallax planes (Sky w/ horizon glow + BG2 Mount Royal & Montreal Skyline +
//     BG1 Plateau brick triplexes w/ spiral stairs + Play Plane + Near Foreground framing)
//   - Architectural floor planes (zero wavy mud blobs), high-craft bespoke furniture sprites,
//     courtyard birch garden, radiator mittens, kitchen kettle silhouette & iron scrollwork
// 100% procedural xikhar/pixelcore WebGL2 · 100% Windows ANGLE D3D11 FXC-safe.

import {
  setFrame, Z, OCC_CAST, layerStack, bakeScene, parseGrid,
  rampFrom, mixRamps, buildPalette, registerPalette, hexToLinear,
  shapeRect, shapeEllipse, shapePoly, shapeOp,
  formFlat, formPlane, formRound, formRelief, formBevel, formRidged,
  patternOf, paintSurface, bakeOcclusion,
  createSprite, stampSprite, propOutline, propRim, bandedCylinder,
  ditherBands, createStepper,
  hash2,
} from './engine/pixelcore.js';

export const VIEW_W = 640;
export const VIEW_H = 360;
export const WORLD_W = 2560; // 4 zones x 640 px
export const WORLD_H = 360;  // 45 tiles x 8 px
export const FLOOR_Y = 304;  // tile row 38 * 8 px

export const ROOMS = [
  { id: 'doc1', index: 0, x0: 0,    x1: 640,  spawnX: 118,  name: 'ZONE I · 4F SLIAS OFFICE',              short: 'I · Office' },
  { id: 'doc2', index: 1, x0: 640,  x1: 1280, spawnX: 696,  name: 'ZONE II · RUE SAINT-LAURENT (−9°C)',    short: 'II · Street' },
  { id: 'doc3', index: 2, x0: 1280, x1: 1920, spawnX: 1332, name: 'ZONE III · RÉSIDENCE SAINT-VIATEUR',    short: 'III · Residence' },
  { id: 'doc4', index: 3, x0: 1920, x1: 2560, spawnX: 1986, name: 'ZONE IV · ROOM 4E & DUPLEX PORCH',      short: 'IV · East Wing' },
];

export const INTERACTABLES = [
  // Zone I — SLIAS 4F Office (x = 0..640)
  { id: 'r1-door',    room: 'doc1', x: 44,   y: 220, w: 50,  h: 162, prompt: 'INSPECT · OFFICE DOORWAY',          action: 'doorway',   accent: 0xffc478 },
  { id: 'r1-books',   room: 'doc1', x: 148,  y: 176, w: 132, h: 164, prompt: 'INSPECT · 41-YR ARCHIVE & 2016',    action: 'books',     accent: 0xe6604c },
  { id: 'r1-kettle',  room: 'doc1', x: 266,  y: 256, w: 48,  h: 64,  prompt: 'BOIL · KETTLE & TWO MUGS',          action: 'kettle',    accent: 0xdceeff },
  { id: 'r1-desk',    room: 'doc1', x: 356,  y: 256, w: 96,  h: 68,  prompt: 'TOGGLE · SURPRISAL X-RAY',          action: 'xray',      accent: 0xffc478 },
  { id: 'r1-drawer',  room: 'doc1', x: 430,  y: 268, w: 46,  h: 52,  prompt: 'INSPECT · UPPER DRAWER (CARD #01)', action: 'card',      accent: 0xe6604c },
  { id: 'r1-zurich',  room: 'doc1', x: 585,  y: 138, w: 50,  h: 72,  prompt: 'CHECK · ZURICH PROGRAMME',          action: 'zurich',    accent: 0x7eb8e8 },
  // Zone II — Rue Saint-Laurent Open -9°C Winter Street (x = 640..1280)
  { id: 'r2-market',  room: 'doc2', x: 742,  y: 234, w: 134, h: 128, prompt: 'INSPECT · JEAN-TALON PEAR STALL',   action: 'market',    accent: 0xe8b248 },
  { id: 'r2-pharmacy',room: 'doc2', x: 906,  y: 206, w: 118, h: 172, prompt: 'CHECK · PHARMACIE SAINT-LAURENT',   action: 'pharmacy',  accent: 0x48a888 },
  { id: 'r2-depot',   room: 'doc2', x: 1044, y: 214, w: 122, h: 158, prompt: 'SAMPLE · BUS DEPOT / ROUTE FORK',   action: 'fork',      accent: 0xe6604c },
  { id: 'r2-console', room: 'doc2', x: 1188, y: 220, w: 108, h: 150, prompt: 'PROBE · SLIAS ARCHIVE KIOSK',       action: 'lens',      accent: 0x58a8e8 },
  // Zone III — Résidence Saint-Viateur Corridor & Courtyard (x = 1280..1920)
  { id: 'r3-audit',   room: 'doc3', x: 1396, y: 246, w: 134, h: 96,  prompt: 'TOGGLE · DR. MINA SEO (DRAFT 7)',   action: 'mina',      accent: 0x72c2d8 },
  { id: 'r3-director',room: 'doc3', x: 1528, y: 254, w: 54,  h: 96,  prompt: 'SPEAK · DIRECTOR S. TREMBLAY',      action: 'director',  accent: 0xffc478 },
  { id: 'r3-scope',   room: 'doc3', x: 1789, y: 114, w: 166, h: 104, prompt: 'CYCLE · VOICE & ENTROPY SCOPE',     action: 'scope',     accent: 0x82b8e2 },
  { id: 'r3-cabinet', room: 'doc3', x: 1790, y: 245, w: 72,  h: 118, prompt: 'INSPECT · VISITOR LOG & EXHIBITS',  action: 'cabinet',   accent: 0xe6604c },
  // Zone IV — Room 4E Sunlit Corner & Snowy Montreal Duplex Porch (x = 1920..2560)
  { id: 'r4-seal',    room: 'doc4', x: 1920, y: 224, w: 46,  h: 144, prompt: 'CHECK · SECURE-UNIT MAG DOOR',      action: 'seal',      accent: 0xe6604c, alwaysReachable: true },
  { id: 'r4-board',   room: 'doc4', x: 2012, y: 152, w: 100, h: 96,  prompt: 'INSPECT · HANA CORKBOARD',          action: 'corkboard', accent: 0xe6604c },
  { id: 'r4-sill',    room: 'doc4', x: 2158, y: 216, w: 154, h: 110, prompt: 'INSPECT · TWO NOTEBOOKS & PENCILS', action: 'sill',      accent: 0xf4eee0 },
  { id: 'r4-sheet10', room: 'doc4', x: 2366, y: 254, w: 94,  h: 74,  prompt: 'INSPECT · SHEET 10 (PORCH TABLE)',  action: 'sheet10',   accent: 0xe6604c },
  { id: 'r4-sign',    room: 'doc4', x: 2502, y: 244, w: 66,  h: 96,  prompt: 'COUNTERSIGN · CASE 19-B DISPATCH',  action: 'countersign', accent: 0xffc478 },
];

/* --------------------------------------------------------------------------
   MASTER-PAINTER MONTREAL PALETTE (Rich Hue-Shifted Shadows & Warm Highlights)
   -------------------------------------------------------------------------- */
export const RAMPS = {
  SKY_NIGHT: rampFrom([0x050914, 0x0b1528, 0x142542, 0x223a5e, 0x385880, 0x5d82a8], 6),
  SKY_GLOW:  rampFrom([0x161d34, 0x282b48, 0x423b58, 0x624d66, 0x866876], 5),
  SKY_DAWN:  rampFrom([0x3b4e68, 0x647d96, 0x94acb8, 0xc9d2d8, 0xeed8cc, 0xfbf2e8], 6),
  WALNUT:    rampFrom([0x120b08, 0x281912, 0x472d1f, 0x6d4731, 0x966a4c, 0xc29674], 6),
  BRICK:     rampFrom([0x1d0c0c, 0x3e1a18, 0x682c24, 0x8e4234, 0xb45e4a, 0xd4836e], 6),
  PLASTER:   rampFrom([0x1a1e26, 0x303642, 0x4e5766, 0x747e8e, 0xa2acb8, 0xd2d8e0], 6),
  CONCRETE:  rampFrom([0x0d121a, 0x1a222e, 0x2d3848, 0x48566a, 0x6a7c92, 0x95a8be], 6),
  STEEL:     rampFrom([0x090d14, 0x141d28, 0x253244, 0x3e5168, 0x647c96, 0x98b2ca], 6),
  SLATE:     rampFrom([0x121922, 0x222f3c, 0x37495a, 0x546a7e, 0x7c95aa, 0xacc2d4], 6),
  CREAM:     rampFrom([0x3b3630, 0x645e54, 0x928b7e, 0xc2bab0, 0xe6e0d4, 0xf9f5ec], 6),
  PAPER:     rampFrom([0x5a5248, 0x8e8474, 0xc2b8a6, 0xe6dfd2, 0xfcf9f2], 5),
  SNOW:      rampFrom([0x566a82, 0x7e96b0, 0xadc4da, 0xd9e7f4, 0xf7fbff], 5),
  BRASS:     rampFrom([0x382008, 0x744612, 0xb47622, 0xebb448, 0xffe894], 5),
  COBALT:    rampFrom([0x071830, 0x103866, 0x1e68a6, 0x46a6ec, 0x9ce2ff], 5),
  TEAL:      rampFrom([0x072028, 0x104652, 0x1e7c8a, 0x46bec8, 0x9ef4f8], 5),
  VERMILION: rampFrom([0x2d0708, 0x6a1310, 0xae241a, 0xe84d3a, 0xff9888], 5),
  OXBLOOD:   rampFrom([0x1b090d, 0x3e151a, 0x66222a, 0x903a40, 0xbc6066], 5),
  EMERALD:   rampFrom([0x061f1a, 0x10483a, 0x1e7e64, 0x40be96, 0x92f6d2], 5),
  ORANGE:    rampFrom([0x3e180b, 0x7c3415, 0xbc5222, 0xe67c3e, 0xfcb47c], 5),
  BOOK_BLUE: rampFrom([0x131f34, 0x263f62, 0x406690, 0x6e98c2], 4),
  BOOK_SAGE: rampFrom([0x15251f, 0x2a463c, 0x466d5e, 0x749e8c], 4),
  SKIN:      rampFrom([0x381e14, 0x744634, 0xb67e60, 0xdeaa8a, 0xf8dac0], 5),
  COAT:      rampFrom([0x0b1019, 0x1b2434, 0x314058, 0x526580, 0x7e94ae], 5),
  TROUSER:   rampFrom([0x090c12, 0x161c26, 0x283140, 0x424e62], 4),
  HAIR:      rampFrom([0x0c090e, 0x1e171e, 0x382b32, 0x5a464e], 4),
  SCARF:     rampFrom([0x3a0a0a, 0x7c1814, 0xc22e20, 0xf05e4a, 0xffa898], 5),
};

const ALL_RAMPS = Object.values(RAMPS);
const STEP_TONE = createStepper(ALL_RAMPS);

export function registerArchivePalette() {
  const fill = [0.10, 0.12, 0.17];
  // Complete mixed ramps for ALL lit surfaces so every lamp pool is silky-smooth with ZERO blotches!
  const warmLit = mixRamps(
    [RAMPS.PLASTER, RAMPS.WALNUT, RAMPS.BRICK, RAMPS.CREAM, RAMPS.CONCRETE, RAMPS.SLATE],
    [hexToLinear(0xffba62)],
    { fill, steps: 3 }
  );
  const coolLit = mixRamps(
    [RAMPS.PLASTER, RAMPS.CONCRETE, RAMPS.STEEL, RAMPS.SNOW, RAMPS.BRICK],
    [hexToLinear(0x52b6f4)],
    { fill, steps: 3 }
  );
  const neonLit = mixRamps(
    [RAMPS.BRICK, RAMPS.CONCRETE, RAMPS.STEEL],
    [hexToLinear(0x42da9c)],
    { fill, steps: 3 }
  );
  const dawnLit = mixRamps(
    [RAMPS.CREAM, RAMPS.SNOW, RAMPS.BRICK],
    [hexToLinear(0xffd2aa)],
    { fill, steps: 3 }
  );
  const pal = buildPalette({ ramps: [...ALL_RAMPS, ...warmLit, ...coolLit, ...neonLit, ...dawnLit], grey: 6 });
  registerPalette('errata', pal);
  return pal;
}

export function buildWorldGrid() {
  const cols = WORLD_W / 8; // 320
  const rows = WORLD_H / 8; // 45
  const floorRow = FLOOR_Y / 8; // 38
  const lines = [];
  for (let r = 0; r < rows; r++) {
    if (r >= floorRow) {
      lines.push('#'.repeat(cols));
    } else if (r <= 3) {
      // Solid roof tiles ONLY over indoor zones (Zone I 0..79, Zone III 160..239, Room 4E 240..284)
      // so foreground snow falls strictly outdoors in Zone II street & Zone IV duplex porch!
      let row = '';
      for (let c = 0; c < cols; c++) {
        const indoor = (c < 80) || (c >= 160 && c < 285);
        row += indoor ? '#' : '.';
      }
      lines.push(row);
    } else {
      lines.push('.'.repeat(cols));
    }
  }
  return parseGrid(lines);
}

export function createArchiveStack() {
  return layerStack({
    planes: [
      { name: 'bg1', z: 0.68, parallax: 0.56, haze: 0.22, detail: 0.86 },
      { name: 'bg2', z: 0.86, parallax: 0.24, haze: 0.48, detail: 0.58 },
    ],
    near: 1,
    sky: true,
    haze: { color: 0x122038, to: 0.52 },
  });
}

/* --------------------------------------------------------------------------
   MASTER-PAINTER ARCHITECTURAL & BESPOKE PROP SPRITE HELPERS
   -------------------------------------------------------------------------- */
function paintBookRow(pb, x0, yTop, shelfW, shelfH, seed, ribbonIdx = -1) {
  let cx = x0;
  let i = 0;
  const bookRamps = [RAMPS.WALNUT, RAMPS.BOOK_BLUE, RAMPS.BOOK_SAGE, RAMPS.SLATE, RAMPS.PLASTER, RAMPS.OXBLOOD, RAMPS.CREAM];
  while (cx < x0 + shelfW - 6) {
    // Occasional horizontal stack of folio journals or brass bookend gap
    if (i > 1 && i % 9 === 5 && cx + 24 < x0 + shelfW) {
      for (let k = 0; k < 3; k++) {
        const rr = bookRamps[(i + k) % bookRamps.length];
        const sy = yTop + shelfH - 4 - k * 4;
        paintSurface(pb, shapeRect(cx + k, sy, 21 - k * 2, 4), formBevel(shapeRect(cx + k, sy, 21 - k * 2, 4), { width: 1 }), { ramp: rr, body: 2, occ: 0 }, { z: Z.PROP - 0.002 });
        paintSurface(pb, shapeRect(cx + k + 2, sy + 1, 16 - k * 2, 1), formFlat(), { ramp: RAMPS.PAPER, body: 3, occ: 0 }, { z: Z.PROP - 0.003 });
      }
      cx += 25;
      i++;
      continue;
    }
    const bw = 4 + Math.floor(hash2(cx, yTop, seed + i * 7) * 5);
    const bh = Math.max(13, shelfH - 2 - Math.floor(hash2(cx, yTop + 3, seed + i * 11) * 8));
    if (cx + bw > x0 + shelfW) break;
    const isRibbonBook = i === ribbonIdx;
    const ramp = isRibbonBook ? RAMPS.VERMILION : bookRamps[Math.floor(hash2(cx, i, seed + 19) * bookRamps.length)];
    const body = isRibbonBook ? 2 : 1 + Math.floor(hash2(i, yTop, seed + 31) * 2);
    const by = yTop + (shelfH - bh);
    paintSurface(pb, shapeRect(cx, by, bw, bh), formRound({ of: 'cylinder', box: [cx, by, bw, bh] }), { ramp, body: Math.min(ramp.length - 2, body), occ: 0 }, { z: Z.PROP });
    // Gold-stamped spine bands & title label patches
    if (bw >= 4 && (isRibbonBook || hash2(cx, i, seed + 71) > 0.48)) {
      paintSurface(pb, shapeRect(cx + 1, by + 3, bw - 2, 1), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.004 });
      if (bh > 18 && hash2(cx, i, seed + 83) > 0.5) {
        paintSurface(pb, shapeRect(cx + 1, by + bh - 5, bw - 2, 2), formFlat(), { ramp: RAMPS.PAPER, body: 3, occ: 0 }, { z: Z.PROP - 0.004 });
      }
    }
    if (isRibbonBook) {
      paintSurface(pb, shapeRect(cx + 1, yTop + shelfH - 1, 2, 24), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 58, occ: 0 }, { z: Z.PROP - 0.015 });
      paintSurface(pb, shapePoly([[cx + 1, yTop + shelfH + 23], [cx + 3, yTop + shelfH + 23], [cx + 2, yTop + shelfH + 28]]), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 66, occ: 0 }, { z: Z.PROP - 0.015 });
    }
    cx += bw + 1;
    i++;
  }
}

function paintCurtainWallWindow(pb, x, y, w, h, frameRamp, mullionsX, transomsY, opts = {}) {
  const bar = 6;
  // Architectural carved lintel header & outer jamb relief
  paintSurface(pb, shapeRect(x - 5, y - 5, w + 10, 7), formBevel(shapeRect(x - 5, y - 5, w + 10, 7), { width: 2 }), { ramp: frameRamp, body: 2, light: { gloss: 0.42 }, occ: OCC_CAST }, { z: Z.PROP - 0.012 });
  paintSurface(pb, shapeRect(x, y, w, bar), formBevel(shapeRect(x, y, w, bar), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  // Deep chamfered interior windowsill
  paintSurface(pb, shapeRect(x - 6, y + h - bar, w + 12, bar + 4), formPlane({ pitch: 62 }), { ramp: opts.sillRamp || frameRamp, body: 3, light: { gloss: 0.35 }, occ: 0 }, { z: Z.PROP - 0.012 });
  paintSurface(pb, shapeRect(x - 4, y + h + 3, w + 8, 3), formFlat(), { ramp: frameRamp, body: 1, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x, y, bar, h), formBevel(shapeRect(x, y, bar, h), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + w - bar, y, bar, h), formBevel(shapeRect(x + w - bar, y, bar, h), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });

  for (let i = 1; i < mullionsX; i++) {
    const mx = Math.round(x + (w * i) / mullionsX);
    paintSurface(pb, shapeRect(mx - 2, y + bar, 4, h - bar * 2), formBevel(shapeRect(mx - 2, y + bar, 4, h - bar * 2), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  }
  for (let j = 1; j < transomsY; j++) {
    const my = Math.round(y + (h * j) / transomsY);
    paintSurface(pb, shapeRect(x + bar, my - 2, w - bar * 2, 3), formBevel(shapeRect(x + bar, my - 2, w - bar * 2, 3), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  }
  if (opts.blindsH) {
    // Detailed horizontal Venetian blind slats + hanging pull cord & acorn tassel!
    for (let by = y + bar + 2; by < y + bar + opts.blindsH; by += 4) {
      paintSurface(pb, shapeRect(x + bar + 1, by, w - bar * 2 - 2, 2), formPlane({ pitch: 35 }), { ramp: RAMPS.PLASTER, body: 3, occ: 0 }, { z: Z.PROP - 0.008 });
    }
    paintSurface(pb, shapeRect(x + w - bar - 10, y + bar + opts.blindsH, 1, 36), formFlat(), { ramp: RAMPS.CREAM, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
    paintSurface(pb, shapeRect(x + w - bar - 11, y + bar + opts.blindsH + 36, 3, 4), formFlat(), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
  }
  if (opts.frost) {
    // Organic snow-frost drifts nestled into the lower glass corner of every pane
    for (let i = 0; i < mullionsX; i++) {
      const px = Math.round(x + bar + (i * (w - bar * 2)) / mullionsX) + 1;
      const pw = Math.round((w - bar * 2) / mullionsX) - 5;
      paintSurface(pb, shapePoly([[px, y + h - bar], [px, y + h - bar - 7], [px + 10, y + h - bar - 3], [px + pw - 8, y + h - bar - 3], [px + pw, y + h - bar - 6], [px + pw, y + h - bar]]), formFlat(), { ramp: RAMPS.SNOW, body: 4, emis: 16, occ: 0 }, { z: Z.PROP + 0.004 });
    }
  }
}

function paintZoneThreshold(pb, x, wallRamp, trimRamp, sealed = false) {
  paintSurface(pb, shapeRect(x - 16, 0, 32, 146), formBevel(shapeRect(x - 16, 0, 32, 146), { width: 3 }), {
    ramp: wallRamp, body: 2, pattern: patternOf('panels', { cell: 24, seed: x }), occ: OCC_CAST,
  }, { z: Z.PROP - 0.02 });
  paintSurface(pb, shapeRect(x - 20, 140, 40, 10), formPlane({ pitch: -40 }), { ramp: trimRamp, body: 2, occ: OCC_CAST }, { z: Z.PROP - 0.03 });
  paintSurface(pb, shapeRect(x - 13, 148, 26, 2), formFlat(), { ramp: sealed ? RAMPS.VERMILION : RAMPS.BRASS, body: 4, emis: 92, occ: 0 }, { z: Z.PROP - 0.032 });
  paintSurface(pb, shapeRect(x - 13, 150, 5, FLOOR_Y - 150), formBevel(shapeRect(x - 13, 150, 5, FLOOR_Y - 150), { width: 1 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + 8, 150, 5, FLOOR_Y - 150), formBevel(shapeRect(x + 8, 150, 5, FLOOR_Y - 150), { width: 1 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  if (sealed) {
    // Institutional East-Wing Secure-Unit Magnetic Lock Header & Badge Reader
    paintSurface(pb, shapeRect(x - 20, 114, 40, 22), formBevel(shapeRect(x - 20, 114, 40, 22), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.033 });
    paintSurface(pb, shapeRect(x - 14, 118, 28, 5), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 26, occ: 0 }, { z: Z.PROP - 0.034 });
    // Wall-mounted keycard proximity reader to left of jamb
    paintSurface(pb, shapeRect(x - 24, 212, 8, 14), formBevel(shapeRect(x - 24, 212, 8, 14), { width: 1 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.025 });
    paintSurface(pb, shapeRect(x - 22, 215, 4, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 120, occ: 0 }, { z: Z.PROP - 0.028 });
  }
}

function paintOrnateMontrealStreetLamp(pb, x, topY = 62) {
  // Fluted cast-iron base pedestal + decorative rings + scroll-iron goose-neck arm + hexagonal lantern!
  paintSurface(pb, shapeRect(x - 6, FLOOR_Y - 10, 13, 10), formBevel(shapeRect(x - 6, FLOOR_Y - 10, 13, 10), { width: 2 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.008 });
  paintSurface(pb, shapeRect(x - 4, FLOOR_Y - 26, 9, 16), formRound({ of: 'cylinder', box: [x - 4, FLOOR_Y - 26, 9, 16] }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.008 });
  paintSurface(pb, shapeRect(x - 5, FLOOR_Y - 28, 11, 3), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.009 });
  paintSurface(pb, shapeRect(x - 2, topY + 12, 5, FLOOR_Y - topY - 40), formRound({ of: 'cylinder', box: [x - 2, topY + 12, 5, FLOOR_Y - topY - 40] }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.006 });
  // Mid-pole collar ring & small Montreal street banner bracket
  paintSurface(pb, shapeRect(x - 4, topY + 56, 9, 3), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.008 });
  // Graceful curved wrought-iron arm + filigree scroll strut
  paintSurface(pb, shapePoly([[x - 1, topY + 14], [x + 6, topY + 4], [x + 25, topY + 4], [x + 25, topY + 8], [x + 8, topY + 8], [x + 2, topY + 16]]), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.009 });
  paintSurface(pb, shapePoly([[x + 2, topY + 28], [x + 15, topY + 8], [x + 17, topY + 9], [x + 3, topY + 32]]), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.008 });
  // Snow cap on lantern hood + beveled hood + luminous multi-pane sodium glass!
  paintSurface(pb, shapeRect(x + 14, topY + 6, 18, 3), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.012 });
  paintSurface(pb, shapePoly([[x + 13, topY + 12], [x + 18, topY + 8], [x + 28, topY + 8], [x + 33, topY + 12]]), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.011 });
  paintSurface(pb, shapeRect(x + 16, topY + 12, 14, 9), formRound({ of: 'dome', box: [x + 16, topY + 12, 14, 9] }), { ramp: RAMPS.BRASS, body: 4, emis: 165, occ: 0 }, { z: Z.PROP - 0.014 });
  paintSurface(pb, shapeRect(x + 20, topY + 21, 6, 2), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.012 });
}

function paintWinterTree(pb, tx, baseY, height, z, seed, isBirch = false) {
  const trunkRamp = isBirch ? RAMPS.PAPER : RAMPS.STEEL;
  const trunkBody = isBirch ? 3 : 0;
  const topY = baseY - height;
  // Tapered organic trunk
  paintSurface(pb, shapePoly([[tx - 4, baseY], [tx + 5, baseY], [tx + 3, topY + 24], [tx - 1, topY + 24]]), formRound({ of: 'cylinder', box: [tx - 4, topY + 24, 9, height - 24] }), { ramp: trunkRamp, body: trunkBody, occ: 0 }, { z });
  if (isBirch) {
    // Iconic horizontal dark papery bark lenticels on Montreal white birch!
    for (let by = baseY - 14; by > topY + 28; by -= 9) {
      const side = hash2(tx, by, seed) > 0.5 ? -1 : 1;
      paintSurface(pb, shapeRect(tx + side, by, 3, 1), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: z - 0.002 });
    }
  }
  // Multi-forked primary & secondary limbs with snow nestled along top surfaces!
  const branches = [
    [0, 38, -28, 66], [1, 32, 30, 62], [-1, 52, -20, 82], [2, 48, 22, 78],
    [-14, 52, -32, 74], [16, 48, 34, 70], [0, 66, -12, 94], [1, 64, 15, 90],
  ];
  for (const [x0, y0, x1, y1] of branches) {
    const sy0 = baseY - Math.round(height * (y0 / 100));
    const sy1 = baseY - Math.round(height * (y1 / 100));
    const sx0 = tx + x0, sx1 = tx + x1;
    const thick = Math.abs(x1 - x0) > 22 ? 3 : 2;
    paintSurface(pb, shapePoly([[sx0, sy0], [sx1, sy1], [sx1, sy1 + thick], [sx0, sy0 + thick + 1]]), formFlat(), { ramp: trunkRamp, body: trunkBody, occ: 0 }, { z: z - 0.001 });
    // Snow resting on upper side of limb
    const mx = Math.round((sx0 + sx1) * 0.5);
    const my = Math.round((sy0 + sy1) * 0.5);
    paintSurface(pb, shapeRect(Math.min(sx0, sx1) + 4, Math.min(sy0, sy1) + 1, Math.max(8, Math.abs(sx1 - sx0) - 6), 2), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: z - 0.003 });
    paintSurface(pb, shapeRect(mx - 3, my - 1, 8, 2), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: z - 0.003 });
  }
}

/* ---- Bespoke High-Craft Pixel Prop Sprites (Prop Rim + Shadow Outline) ---- */
function buildBankerDeskLampSprite() {
  // Classic academic brass & emerald-glass banker's lamp (Edward Hopper centerpiece!)
  const s = createSprite(38, 44, { z: Z.PROP - 0.022 });
  // Weighted stepped brass base
  s.rect(6, 39, 18, 4, RAMPS.BRASS[1]);
  s.rect(8, 37, 14, 2, RAMPS.BRASS[3]);
  s.rect(10, 35, 10, 2, RAMPS.BRASS[4]);
  // Curved brass stem
  for (let i = 0; i < 23; i++) {
    const ox = Math.round(Math.sin(i * 0.11) * 2);
    s.rect(13 - ox, 35 - i, 3, 2, RAMPS.BRASS[2]);
    s.put(14 - ox, 35 - i, RAMPS.BRASS[4]);
  }
  // Iconic curved emerald cased-glass shade + brass end-caps!
  s.rect(6, 10, 26, 7, RAMPS.EMERALD[2]);
  s.rect(8, 8, 22, 4, RAMPS.EMERALD[3]);
  s.rect(10, 9, 18, 2, RAMPS.EMERALD[4]);
  s.rect(5, 11, 2, 6, RAMPS.BRASS[3]);
  s.rect(31, 11, 2, 6, RAMPS.BRASS[3]);
  // Hanging brass pull-chain
  s.rect(16, 17, 1, 9, RAMPS.BRASS[3]);
  s.rect(15, 26, 3, 2, RAMPS.BRASS[4]);
  // Glowing warm tungsten underside
  s.brush({ z: Z.PROP - 0.026, emis: 145 });
  s.rect(9, 17, 20, 2, RAMPS.BRASS[4]);
  s.brush({ z: Z.PROP - 0.022, emis: 0 });
  propOutline(s, 0x090b10, { sides: 'shadow', lightX: 0, lightY: -1 });
  return s;
}

function buildGooseneckKettleSprite() {
  // Brushed-steel electric gooseneck kettle + amber boil LED + wooden coaster + 2 mismatched mugs!
  const s = createSprite(50, 34, { z: Z.PROP - 0.015 });
  // Heating base + amber power glow
  s.rect(6, 29, 22, 4, RAMPS.STEEL[1]);
  s.rect(8, 28, 18, 2, RAMPS.STEEL[3]);
  s.brush({ z: Z.PROP - 0.018, emis: 138 });
  s.rect(22, 30, 4, 2, RAMPS.ORANGE[4]);
  s.brush({ z: Z.PROP - 0.015, emis: 0 });
  // Tapered brushed-steel cylinder body with bright specular highlight band
  bandedCylinder(s, 9, 10, 16, 18, RAMPS.STEEL, { vertical: true, body: 3, lightX: -1 });
  s.rect(11, 8, 12, 3, RAMPS.STEEL[2]);
  s.rect(15, 6, 4, 3, RAMPS.WALNUT[2]); // walnut lid knob
  // S-curved gooseneck pour spout on left
  s.rect(5, 22, 4, 3, RAMPS.STEEL[3]);
  s.rect(3, 16, 3, 7, RAMPS.STEEL[4]);
  s.rect(1, 12, 4, 5, RAMPS.STEEL[3]);
  // Angled dark matte handle on right
  s.rect(25, 12, 4, 3, RAMPS.COAT[0]);
  s.rect(27, 14, 3, 11, RAMPS.COAT[1]);
  s.rect(25, 23, 3, 3, RAMPS.COAT[0]);
  // MUG 1: Warm ivory porcelain mug (Isaac's)
  s.rect(32, 22, 8, 10, RAMPS.PAPER[3]);
  s.rect(33, 22, 3, 9, RAMPS.PAPER[4]);
  s.rect(39, 24, 2, 5, RAMPS.PAPER[2]);
  // MUG 2: Chipped blue stoneware mug (Hana's — visible pale chip on rim!)
  s.rect(42, 23, 7, 9, RAMPS.BOOK_BLUE[2]);
  s.rect(43, 23, 2, 8, RAMPS.BOOK_BLUE[3]);
  s.put(44, 23, RAMPS.PAPER[4]); // chipped ceramic rim!
  propOutline(s, 0x080a10, { sides: 'shadow', lightX: -1, lightY: -1 });
  return s;
}

function buildModernistLoungeChairSprite() {
  // Sculpted walnut-shell & tufted dark leather Eames-inspired academic lounge chair
  const s = createSprite(58, 68, { z: Z.PROP - 0.01 });
  // Chrome 5-star pedestal base
  s.rect(8, 62, 40, 3, RAMPS.STEEL[3]);
  s.rect(12, 60, 32, 2, RAMPS.STEEL[4]);
  s.rect(26, 48, 6, 13, RAMPS.STEEL[2]);
  s.rect(27, 48, 2, 12, RAMPS.STEEL[4]);
  // Bentwood walnut shell
  s.rect(10, 9, 36, 40, RAMPS.WALNUT[2]);
  s.rect(12, 7, 32, 4, RAMPS.WALNUT[4]);
  // Tufted charcoal leather backrest cushions with stitched buttons
  s.rect(13, 12, 30, 26, RAMPS.COAT[1]);
  s.rect(15, 13, 26, 10, RAMPS.COAT[2]);
  s.rect(15, 25, 26, 11, RAMPS.COAT[2]);
  for (const bx of [21, 34]) {
    s.rect(bx, 17, 2, 2, RAMPS.COAT[0]);
    s.rect(bx, 29, 2, 2, RAMPS.COAT[0]);
  }
  // Plush angled seat cushion & padded leather armrests
  s.rect(7, 37, 42, 12, RAMPS.COAT[2]);
  s.rect(9, 36, 38, 3, RAMPS.COAT[3]);
  s.rect(4, 28, 7, 16, RAMPS.WALNUT[3]);
  s.rect(5, 27, 5, 4, RAMPS.COAT[3]);
  s.rect(45, 28, 7, 16, RAMPS.WALNUT[3]);
  s.rect(46, 27, 5, 4, RAMPS.COAT[3]);
  propOutline(s, 0x090c12, { sides: 'shadow', lightX: -1, lightY: -1 });
  propRim(s, STEP_TONE, { lightX: -1, lightY: -1, steps: 1, shade: 1 });
  return s;
}

function buildMinimalistCoatStandSprite() {
  // Turned walnut & brass Montreal winter coat tree with draped wool coat & wet umbrella
  const s = createSprite(42, 128, { z: Z.PROP - 0.015 });
  s.rect(7, 121, 26, 4, RAMPS.WALNUT[1]);
  s.rect(10, 118, 20, 3, RAMPS.BRASS[2]);
  bandedCylinder(s, 18, 10, 4, 110, RAMPS.WALNUT, { vertical: true, body: 2, lightX: -1 });
  // Brass hat hooks at top
  s.rect(9, 16, 22, 2, RAMPS.BRASS[3]);
  s.rect(8, 13, 3, 4, RAMPS.BRASS[4]);
  s.rect(29, 13, 3, 4, RAMPS.BRASS[4]);
  // Draped charcoal winter overcoat with lapel & folds
  s.rect(6, 20, 18, 60, RAMPS.COAT[1]);
  s.rect(8, 19, 14, 56, RAMPS.COAT[2]);
  s.rect(12, 24, 3, 52, RAMPS.COAT[0]);
  s.rect(18, 22, 3, 50, RAMPS.COAT[3]);
  // Wet black umbrella with curved walnut handle resting in brass stand
  s.rect(26, 56, 4, 64, RAMPS.STEEL[1]);
  s.rect(27, 56, 1, 62, RAMPS.STEEL[3]);
  s.rect(26, 51, 7, 4, RAMPS.WALNUT[3]);
  s.rect(31, 53, 2, 4, RAMPS.WALNUT[2]);
  propOutline(s, 0x080a10, { sides: 'shadow', lightX: -1, lightY: -1 });
  return s;
}

function buildPlasticChairSprite() {
  // Iconic burnt-orange molded fiberglass/plastic chair where Isaac slept 16 nights
  const s = createSprite(50, 74, { z: Z.PROP - 0.01 });
  // Chrome tubular legs with slight splay
  s.rect(8, 44, 2, 28, RAMPS.STEEL[4]);
  s.rect(40, 44, 2, 28, RAMPS.STEEL[3]);
  s.rect(10, 56, 30, 2, RAMPS.STEEL[2]);
  s.rect(7, 70, 4, 2, RAMPS.COAT[0]);
  s.rect(39, 70, 4, 2, RAMPS.COAT[0]);
  // Sculpted curved burnt-orange shell
  s.rect(5, 36, 40, 11, RAMPS.ORANGE[2]);
  s.rect(7, 35, 36, 4, RAMPS.ORANGE[3]);
  s.rect(10, 35, 24, 2, RAMPS.ORANGE[4]);
  s.rect(33, 5, 11, 35, RAMPS.ORANGE[2]);
  s.rect(34, 4, 9, 28, RAMPS.ORANGE[3]);
  s.rect(36, 7, 3, 24, RAMPS.ORANGE[4]);
  propOutline(s, 0x1e1410, { sides: 'shadow', lightX: -1, lightY: -1 });
  return s;
}

/* --------------------------------------------------------------------------
   BAKE THE 2560 x 360 FOUR-ZONE MASTER-PAINTER MONTREAL WINTER WORLD
   -------------------------------------------------------------------------- */
export function bakeArchiveWorld(grid, stack, seed = 19) {
  setFrame(VIEW_W, VIEW_H);

  const stages = [
    /* ---- STAGE 1: LUMINOUS MONTREAL DECEMBER TWILIGHT SKY + LAYERED CLOUDS ---- */
    {
      name: 'sky',
      paint(ctx) {
        const P = ctx.layers.sky;
        const w = P.w, h = P.h;
        // Deep indigo midnight zenith transitioning smoothly to warm rose-slate Montreal city glow
        ditherBands(P, 0, 0, w, Math.round(h * 0.62), RAMPS.SKY_NIGHT, { seam: 16, kind: 'bayer4' });
        ditherBands(P, 0, Math.round(h * 0.56), w, h - Math.round(h * 0.56), RAMPS.SKY_GLOW, { seam: 18, kind: 'bayer4' });

        // Delicate winter constellations across upper third
        for (let i = 0; i < 42; i++) {
          const sx = Math.floor(hash2(i, 5, seed) * w);
          const sy = 5 + Math.floor(hash2(i, 17, seed) * 88);
          P.brush({ z: 1.0, occ: 0, emis: i % 4 === 0 ? 72 : 38 });
          P.put(sx, sy, RAMPS.SNOW[i % 2 ? 4 : 3]);
          if (i % 9 === 0 && sx + 1 < w) P.put(sx + 1, sy, RAMPS.SKY_NIGHT[5]);
        }

        // Sculpted flat-bottomed stratified winter stratocumulus cloud banks (NO geometric football ovals!)
        for (let i = 0; i < 7; i++) {
          const cx = Math.floor(hash2(i, 29, seed) * (w - 180)) + 20;
          const baseY = 38 + (i % 4) * 24;
          const cw = 92 + Math.floor(hash2(i, 41, seed) * 96);
          const puff = (x, y, pw, ph, body, ramp = RAMPS.SKY_NIGHT) => {
            paintSurface(P, shapeRect(x, y - ph, pw, ph), formFlat(), { ramp, body, occ: 0 }, { z: 1.0 });
          };
          // Layered flat-bottomed stepped pixel-art cloud silhouette
          puff(cx, baseY, cw, 5, 2);
          puff(cx + 12, baseY - 4, Math.round(cw * 0.72), 5, 2);
          puff(cx + 24, baseY - 8, Math.round(cw * 0.42), 5, 3);
          puff(cx + Math.round(cw * 0.56), baseY - 6, Math.round(cw * 0.28), 4, 3);
          // Faint warm Montreal horizon glow kissing the flat cloud undersides
          if (baseY > 74) {
            puff(cx + 8, baseY + 1, Math.round(cw * 0.78), 2, 2, RAMPS.SKY_GLOW);
          }
        }
      },
    },

    /* ---- STAGE 2: BG2 — MOUNT ROYAL, ICONIC CROSS & MONTREAL DOWNTOWN SKYLINE ---- */
    {
      name: 'bg2_skyline',
      paint(ctx) {
        const P = ctx.layers.bg2;
        const w = P.w, h = P.h;
        const z = stack.planes[1].z;
        const det = stack.planes[1].detail;

        // Rolling forested Mount Royal ridge (far shoulder + foreground snow-dusted slope!)
        const farRidge = shapePoly([
          [0, h], [0, 176], [w * 0.12, 148], [w * 0.28, 156], [w * 0.45, 118],
          [w * 0.60, 140], [w * 0.78, 130], [w, 152], [w, h],
        ]);
        paintSurface(P, farRidge, formFlat(), { ramp: RAMPS.CONCRETE, body: 1, detail: det, occ: 0 }, { z });
        // Snow-dusted wooded crest highlight
        const nearRidge = shapePoly([
          [0, h], [0, 198], [w * 0.16, 174], [w * 0.34, 178], [w * 0.47, 142],
          [w * 0.64, 166], [w * 0.84, 158], [w, 174], [w, h],
        ]);
        paintSurface(P, nearRidge, formFlat(), { ramp: RAMPS.STEEL, body: 1, detail: det, occ: 0 }, { z: z - 0.003 });

        // Iconic illuminated steel-lattice Mount Royal Cross at summit!
        const crossX = Math.round(w * 0.45);
        paintSurface(P, shapeRect(crossX - 2, 92, 4, 28), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: z - 0.005 });
        paintSurface(P, shapeRect(crossX - 8, 99, 16, 4), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: z - 0.005 });
        paintSurface(P, shapeRect(crossX - 1, 93, 2, 26), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 112, occ: 0 }, { z: z - 0.006 });
        paintSurface(P, shapeRect(crossX - 7, 100, 14, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 112, occ: 0 }, { z: z - 0.006 });

        // St. Joseph's Oratory distant dome silhouette on Mount Royal western shoulder
        const oraX = Math.round(w * 0.16);
        paintSurface(P, shapeEllipse(oraX, 146, 11, 13), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: z - 0.006 });
        paintSurface(P, shapeRect(oraX - 14, 146, 28, 22), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: z - 0.006 });
        paintSurface(P, shapeRect(oraX - 1, 130, 2, 5), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 68, occ: 0 }, { z: z - 0.007 });

        // Recognizable Montreal Downtown High-Rise Skyline (Place Ville Marie, 1000 de La Gauchetière, stepped towers!)
        const landmarks = [
          { x: Math.round(w * 0.25), w: 38, h: 128, spire: 'pvm' },
          { x: Math.round(w * 0.56), w: 42, h: 138, spire: 'copper' },
          { x: Math.round(w * 0.74), w: 34, h: 112, spire: 'radio' },
        ];
        let bx = 8;
        let idx = 0;
        while (bx < w - 16) {
          const lm = landmarks.find((l) => Math.abs(l.x - bx) < 28);
          const bw = lm ? lm.w : 24 + Math.floor(hash2(bx, 3, seed) * 28);
          const bh = lm ? lm.h : 66 + Math.floor(hash2(bx, 9, seed) * 86);
          const topY = Math.round(h - 24 - bh);
          paintSurface(P, shapeRect(bx, topY, bw, bh + 24), formPlane({ yaw: idx % 2 ? 12 : -12 }), {
            ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 12, seed: seed + idx }), detail: det, occ: 0,
          }, { z: z - 0.01 });
          // Stepped penthouse crown / copper pyramid (1000 de La Gauchetière) / PVM beacon
          if (lm?.spire === 'copper') {
            paintSurface(P, shapePoly([[bx + 2, topY], [bx + (bw >> 1), topY - 22], [bx + bw - 2, topY]]), formFlat(), { ramp: RAMPS.BOOK_SAGE, body: 2, occ: 0 }, { z: z - 0.012 });
            paintSurface(P, shapeRect(bx + (bw >> 1), topY - 32, 2, 12), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: z - 0.012 });
            paintSurface(P, shapeRect(bx + (bw >> 1) - 1, topY - 34, 3, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 128, occ: 0 }, { z: z - 0.014 });
          } else if (lm?.spire === 'pvm') {
            paintSurface(P, shapeRect(bx + 6, topY - 6, bw - 12, 6), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: z - 0.012 });
            paintSurface(P, shapeRect(bx + (bw >> 1) - 2, topY - 10, 4, 4), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 138, occ: 0 }, { z: z - 0.014 });
          } else if (idx % 3 === 1) {
            const sx = bx + (bw >> 1);
            paintSurface(P, shapeRect(sx, topY - 16, 1, 16), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: z - 0.012 });
            paintSurface(P, shapeRect(sx - 1, topY - 18, 3, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 118, occ: 0 }, { z: z - 0.014 });
          }
          // Warm & cool late-night office window clusters
          for (let wy = topY + 12; wy < h - 54; wy += 9) {
            const roll = hash2(bx, wy, seed + 19);
            if (roll > 0.56) {
              const warm = roll > 0.68;
              const offX = 4 + Math.floor(hash2(wy, bx, seed + 5) * Math.max(2, bw - 16));
              const bandW = Math.min(bw - offX - 3, 6 + Math.floor(hash2(bx, wy, seed + 7) * 12));
              if (bandW >= 4) {
                paintSurface(P, shapeRect(bx + offX, wy, bandW, 3), formFlat(), {
                  ramp: warm ? RAMPS.BRASS : RAMPS.COBALT, body: 3, emis: warm ? 74 : 54, occ: 0,
                }, { z: z - 0.015 });
              }
            }
          }
          bx += bw + 6;
          idx++;
        }
      },
    },

    /* ---- STAGE 3: BG1 — PLATEAU MONTREAL BRICK TRIPLEXES, SPIRAL STAIRS & WINTER MAPLES ---- */
    {
      name: 'bg1_midground',
      paint(ctx) {
        const P = ctx.layers.bg1;
        const w = P.w, h = P.h;
        const z = stack.planes[0].z;
        const det = stack.planes[0].detail;

        // Authentic Montreal Plateau / Mile End brick & greystone triplexes with cornices & exterior stairs!
        let idx = 0;
        for (let bx = 4; bx < w; bx += 112) {
          const bw = 88 + Math.floor(hash2(bx, 12, seed) * 20);
          const topY = 136 + Math.floor(hash2(bx, 22, seed) * 30);
          const useBrick = idx % 3 !== 1;
          const ramp = useBrick ? RAMPS.BRICK : RAMPS.CONCRETE;
          paintSurface(P, shapeRect(bx, topY, bw, h - topY), formFlat(), {
            ramp, body: 1, pattern: patternOf('courses', { cell: 12, seed: bx }), detail: det, occ: 0,
          }, { z });
          // Ornate overhanging Montreal cornice + dentil molding + snow ledge & icicles
          paintSurface(P, shapeRect(bx - 4, topY - 5, bw + 8, 7), formBevel(shapeRect(bx - 4, topY - 5, bw + 8, 7), { width: 1 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: z - 0.004 });
          paintSurface(P, shapeRect(bx - 4, topY - 8, bw + 8, 4), formPlane({ pitch: 55 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: z - 0.006 });
          for (let dx = bx; dx < bx + bw - 4; dx += 8) {
            paintSurface(P, shapeRect(dx, topY + 2, 4, 3), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: z - 0.005 });
          }

          // Glowing lived-in residential apartment windows + limestone lintels + iron balconies!
          for (let ly = topY + 18; ly < h - 44; ly += 36) {
            for (let wx = bx + 10; wx < bx + bw - 18; wx += 24) {
              const rWin = hash2(wx, ly, seed + 31);
              const lit = rWin > 0.34;
              // Carved limestone lintel & snow-topped sill
              paintSurface(P, shapeRect(wx - 2, ly - 3, 16, 3), formFlat(), { ramp: RAMPS.PLASTER, body: 2, occ: 0 }, { z: z - 0.006 });
              paintSurface(P, shapeRect(wx, ly, 12, 20), formFlat(), {
                ramp: lit ? (rWin > 0.82 ? RAMPS.TEAL : RAMPS.BRASS) : RAMPS.STEEL,
                body: lit ? 3 : 0, emis: lit ? 72 : 0, occ: 0,
              }, { z: z - 0.006 });
              // Drawn curtains or interior pendant glow silhouette inside lit windows!
              if (lit) {
                paintSurface(P, shapeRect(wx, ly, 3, 18), formFlat(), { ramp: RAMPS.OXBLOOD, body: 1, occ: 0 }, { z: z - 0.007 });
                paintSurface(P, shapeRect(wx + 9, ly, 3, 18), formFlat(), { ramp: RAMPS.OXBLOOD, body: 1, occ: 0 }, { z: z - 0.007 });
              }
              paintSurface(P, shapeRect(wx + 5, ly, 2, 20), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.008 });
              paintSurface(P, shapeRect(wx, ly + 9, 12, 2), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.008 });
            }
            // Wrought-iron balcony railing + snow strip
            paintSurface(P, shapeRect(bx + 6, ly + 19, bw - 12, 4), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.009 });
            paintSurface(P, shapeRect(bx + 6, ly + 18, bw - 12, 2), formFlat(), { ramp: RAMPS.SNOW, body: 3, occ: 0 }, { z: z - 0.01 });
          }

          // Iconic curved Montreal exterior wrought-iron staircase running down every 2nd triplex!
          if (idx % 2 === 0) {
            const stX = bx + bw - 18;
            for (let sy = topY + 40; sy < h - 22; sy += 10) {
              const off = Math.round(Math.sin((sy - topY) * 0.07) * 6);
              paintSurface(P, shapeRect(stX + off, sy, 14, 2), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.011 });
              paintSurface(P, shapeRect(stX + off + 12, sy - 8, 2, 10), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: z - 0.011 });
            }
          }
          idx++;
        }

        // Organic multi-forked winter Montreal maples dusted with snow
        for (let tx = 96; tx < w; tx += 156) {
          paintWinterTree(P, tx, h - 10, 148 + (tx % 28), z - 0.013, seed + tx, false);
        }
      },
    },

    /* ---- STAGE 4: PLAY PLANE — 4 MASTER-CRAFTED ARCHITECTURAL MONTREAL ZONES ---- */
    {
      name: 'rooms_shell',
      paint(ctx) {
        const P = ctx.layers.surface;

        // ================================================================
        // ZONE I (x = 0..640): SLIAS 4F Office — Edward Hopper Academic Nocturne
        // ================================================================
        // Coffered ceiling with recessed steel beams & brass linear cove
        paintSurface(P, shapeRect(0, 0, 640, 30), formPlane({ pitch: -50 }), {
          ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 48, seed: 3 }), occ: 255,
        }, { z: Z.SURFACE });
        for (const bx of [80, 224, 344, 536]) {
          paintSurface(P, shapeRect(bx, 0, 10, 32), formBevel(shapeRect(bx, 0, 10, 32), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: OCC_CAST }, { z: Z.PROP - 0.01 });
        }
        const r1WinCut = shapeRect(354, 42, 176, 194);
        const r1Wall = shapeOp(shapeRect(0, 30, 640, FLOOR_Y - 30), r1WinCut, 'sub');
        paintSurface(P, r1Wall, formFlat(), {
          ramp: RAMPS.PLASTER, body: 2, pattern: patternOf('panels', { cell: 48, seed: 11 }), wear: 0.02, occ: 0,
        }, { z: Z.WALL });
        // Exposed vertical copper radiator pipes along far-left architectural column!
        paintSurface(P, shapeRect(8, 30, 3, FLOOR_Y - 30), formRound({ of: 'cylinder', box: [8, 30, 3, FLOOR_Y - 30] }), { ramp: RAMPS.BRASS, body: 2, light: { gloss: 0.65 }, occ: 0 }, { z: Z.WALL - 0.016 });
        paintSurface(P, shapeRect(14, 30, 2, FLOOR_Y - 30), formRound({ of: 'cylinder', box: [14, 30, 2, FLOOR_Y - 30] }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.WALL - 0.015 });
        // Recessed brass picture rail & warm walnut wainscoting with architectural panels
        paintSurface(P, shapeRect(18, 30, 604, 4), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.WALL - 0.012 });
        paintSurface(P, shapeRect(24, 34, 310, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 96, occ: 0 }, { z: Z.WALL - 0.015 });
        paintSurface(P, shapeRect(0, 236, 640, FLOOR_Y - 236), formRidged(formFlat(), { along: 'v', period: 8, profile: 'round', depth: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, occ: 0,
        }, { z: Z.WALL - 0.01 });
        paintSurface(P, shapeRect(0, 233, 640, 4), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.WALL - 0.013 });
        paintSurface(P, shapeRect(0, 297, 640, 7), formBevel(shapeRect(0, 297, 640, 7), { width: 1 }), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.WALL - 0.014 });
        // CLEAN ARCHITECTURAL HARDWOOD FLOOR (formPlane — ZERO wavy mud blobs!)
        paintSurface(P, shapeRect(0, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formPlane({ pitch: 66 }), {
          ramp: RAMPS.WALNUT, body: 2, pattern: patternOf('boards', { cell: 10, along: 'u', seed: 13 }), light: { gloss: 0.44 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(0, FLOOR_Y, 640, 4), formPlane({ pitch: 72 }), {
          ramp: RAMPS.WALNUT, body: 3, light: { gloss: 0.52, receive: 0.72 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        // Woven academic wool rug beneath desk & tea console with subtle oxblood border
        paintSurface(P, shapeRect(234, FLOOR_Y + 5, 292, 20), formPlane({ pitch: 68 }), {
          ramp: RAMPS.OXBLOOD, body: 1, pattern: patternOf('weave', { cell: 6, seed: 15 }), occ: 0,
        }, { z: Z.SURFACE - 0.005 });
        paintSurface(P, shapeRect(240, FLOOR_Y + 8, 280, 14), formPlane({ pitch: 68 }), {
          ramp: RAMPS.SLATE, body: 1, pattern: patternOf('weave', { cell: 6, seed: 16 }), occ: 0,
        }, { z: Z.SURFACE - 0.007 });
        paintCurtainWallWindow(P, 350, 38, 184, 202, RAMPS.STEEL, 3, 2, { blindsH: 22, frost: true });

        // ================================================================
        // ZONE II (x = 640..1280): RUE SAINT-LAURENT — OPEN -9°C MONTREAL NIGHT!
        // Carved granite curbstone, cobblestone gutter, salted snowbanks & mirror asphalt!
        // ================================================================
        paintSurface(P, shapeRect(640, FLOOR_Y, 640, 14), formPlane({ pitch: 66 }), {
          ramp: RAMPS.CONCRETE, body: 2, pattern: patternOf('panels', { cell: 28, seed: 24 }), light: { gloss: 0.58, reflect: 0.46 }, occ: 255,
        }, { z: Z.SURFACE });
        // Carved granite sidewalk curb blocks + salted snow ridge
        paintSurface(P, shapeRect(640, FLOOR_Y + 13, 640, 4), formBevel(shapeRect(640, FLOOR_Y + 13, 640, 4), { width: 1 }), {
          ramp: RAMPS.SNOW, body: 3, pattern: patternOf('courses', { cell: 24, seed: 25 }), occ: 255,
        }, { z: Z.SURFACE - 0.004 });
        // Deep dark reflective salted Montreal winter asphalt mirroring neon & sodium lamps!
        paintSurface(P, shapeRect(640, FLOOR_Y + 17, 640, WORLD_H - (FLOOR_Y + 17)), formPlane({ pitch: 72 }), {
          ramp: RAMPS.STEEL, body: 0, pattern: patternOf('grain', { cell: 18, seed: 26 }), light: { gloss: 0.84, reflect: 0.78 }, occ: 255,
        }, { z: Z.SURFACE });
        // Crisp salted street crosswalk / tram-track reflections subtly etched in asphalt
        for (let tx = 656; tx < 1260; tx += 36) {
          paintSurface(P, shapeRect(tx, FLOOR_Y + 26, 20, 2), formFlat(), { ramp: RAMPS.CONCRETE, body: 2, occ: 0 }, { z: Z.SURFACE - 0.005 });
        }
        // Sculpted snowbanks nestled along building bases & curb corners
        for (const [sx, sw, sh] of [[650, 48, 8], [812, 42, 7], [974, 40, 7], [1110, 38, 7], [1244, 34, 8]]) {
          paintSurface(P, shapeEllipse(sx + (sw >> 1), FLOOR_Y, sw >> 1, sh), formRound({ of: 'dome', box: [sx, FLOOR_Y - sh, sw, sh * 2] }), {
            ramp: RAMPS.SNOW, body: 4, occ: 0,
          }, { z: Z.PROP - 0.006 });
        }

        // ================================================================
        // ZONE III (x = 1280..1920): RÉSIDENCE SAINT-VIATEUR — COURTYARD & CORRIDOR
        // Warm care-residence corridor overlooking a snow-blanketed birch courtyard!
        // ================================================================
        paintSurface(P, shapeRect(1280, 0, 640, 30), formPlane({ pitch: -50 }), {
          ramp: RAMPS.SLATE, body: 2, pattern: patternOf('panels', { cell: 48, seed: 30 }), occ: 255,
        }, { z: Z.SURFACE });
        // Wide UNOBSTRUCTED snowy courtyard window (x = 1484..1686, y = 42..234)!
        const r3CourtyardCut = shapeRect(1484, 42, 202, 192);
        const r3Wall = shapeOp(shapeRect(1280, 30, 640, FLOOR_Y - 30), r3CourtyardCut, 'sub');
        paintSurface(P, r3Wall, formFlat(), {
          ramp: RAMPS.CREAM, body: 2, pattern: patternOf('panels', { cell: 44, seed: 31 }), wear: 0.02, occ: 0,
        }, { z: Z.WALL });
        // SNOWY COURTYARD GARDEN SEEN THROUGH GLASS (z slightly behind wall: white Montreal birch + garden bench!)
        paintWinterTree(P, 1588, 236, 152, Z.WALL + 0.025, seed + 303, true);
        // Snow-capped cedar courtyard bench visible outside glass
        paintSurface(P, shapeRect(1506, 212, 46, 5), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.WALL + 0.02 });
        paintSurface(P, shapeRect(1506, 209, 46, 3), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.WALL + 0.018 });
        paintSurface(P, shapeRect(1512, 217, 3, 18), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.WALL + 0.02 });
        paintSurface(P, shapeRect(1544, 217, 3, 18), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.WALL + 0.02 });

        // Warm honey-oak institutional paneling + continuous polished brass corridor handrail!
        paintSurface(P, shapeRect(1280, 236, 640, FLOOR_Y - 236), formRidged(formFlat(), { along: 'v', period: 10, profile: 'round', depth: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, occ: 0,
        }, { z: Z.WALL - 0.01 });
        paintSurface(P, shapeRect(1280, 233, 640, 4), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.WALL - 0.012 });
        paintSurface(P, shapeRect(1288, 224, 186, 3), formRound({ of: 'cylinder', box: [1288, 224, 186, 3] }), { ramp: RAMPS.BRASS, body: 3, light: { gloss: 0.72 }, occ: 0 }, { z: Z.WALL - 0.015 });
        paintSurface(P, shapeRect(1696, 224, 200, 3), formRound({ of: 'cylinder', box: [1696, 224, 200, 3] }), { ramp: RAMPS.BRASS, body: 3, light: { gloss: 0.72 }, occ: 0 }, { z: Z.WALL - 0.015 });
        // Warm overhead recessed fixtures + glowing frosted wall sconces flanking the courtyard window!
        for (const fx of [1380, 1790]) {
          paintSurface(P, shapeRect(fx - 44, 32, 88, 5), formBevel(shapeRect(fx - 44, 32, 88, 5), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(fx - 38, 37, 76, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 106, occ: 0 }, { z: Z.PROP - 0.01 });
        }
        for (const sx of [1462, 1700]) {
          paintSurface(P, shapeRect(sx - 4, 148, 8, 18), formRound({ of: 'cylinder', box: [sx - 4, 148, 8, 18] }), { ramp: RAMPS.CREAM, body: 4, emis: 118, occ: 0 }, { z: Z.PROP - 0.012 });
          paintSurface(P, shapeRect(sx - 5, 165, 10, 3), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.013 });
        }
        // CLEAN POLISHED TERRAZZO CORRIDOR FLOOR (formPlane — zero mud blobs!)
        paintSurface(P, shapeRect(1280, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formPlane({ pitch: 68 }), {
          ramp: RAMPS.PLASTER, body: 2, pattern: patternOf('tiles', { cell: 18, seed: 33 }), light: { gloss: 0.48 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(1280, FLOOR_Y, 640, 4), formPlane({ pitch: 72 }), {
          ramp: RAMPS.CREAM, body: 3, light: { gloss: 0.52 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintCurtainWallWindow(P, 1480, 38, 210, 200, RAMPS.WALNUT, 3, 2, { frost: true, sillRamp: RAMPS.CREAM });

        // ================================================================
        // ZONE IV (x = 1920..2560): ROOM 4E SUNRISE -> SNOWY MONTREAL DUPLEX PORCH!
        // ================================================================
        // Interior Room 4E ceiling & sun-washed plaster wall (1920..2276)
        paintSurface(P, shapeRect(1920, 0, 356, 30), formPlane({ pitch: -50 }), {
          ramp: RAMPS.CREAM, body: 2, pattern: patternOf('panels', { cell: 42, seed: 40 }), occ: 255,
        }, { z: Z.SURFACE });
        const r4WinCut = shapeRect(2084, 44, 152, 174);
        const r4Wall = shapeOp(shapeRect(1920, 30, 356, FLOOR_Y - 30), r4WinCut, 'sub');
        paintSurface(P, r4Wall, formFlat(), {
          ramp: RAMPS.CREAM, body: 3, pattern: patternOf('panels', { cell: 48, seed: 41 }), wear: 0.02, occ: 0,
        }, { z: Z.WALL });
        // Classic white crown molding & tall Montreal baseboard
        paintSurface(P, shapeRect(1920, 30, 356, 5), formPlane({ pitch: -35 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.WALL - 0.01 });
        paintSurface(P, shapeRect(1920, 286, 356, 18), formBevel(shapeRect(1920, 286, 356, 18), { width: 1 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.WALL - 0.01 });
        paintCurtainWallWindow(P, 2080, 40, 160, 182, RAMPS.WALNUT, 3, 2, { frost: true, sillRamp: RAMPS.CREAM });
        // Clean pale white-oak floorboards in Room 4E
        paintSurface(P, shapeRect(1920, FLOOR_Y, 356, WORLD_H - FLOOR_Y), formPlane({ pitch: 68 }), {
          ramp: RAMPS.WALNUT, body: 3, pattern: patternOf('boards', { cell: 11, along: 'u', seed: 43 }), light: { gloss: 0.36 }, occ: 255,
        }, { z: Z.SURFACE });

        // Exterior Montreal Duplex Cutaway Brick Wall & Propped Storm Screen Door at x = 2276!
        paintSurface(P, shapeRect(2272, 18, 12, 134), formBevel(shapeRect(2272, 18, 12, 134), { width: 2 }), {
          ramp: RAMPS.BRICK, body: 2, pattern: patternOf('courses', { cell: 10, seed: 46 }), occ: OCC_CAST,
        }, { z: Z.PROP - 0.015 });
        // Sloped wooden porch overhang roof capped in fresh snow + delicate icicles!
        paintSurface(P, shapePoly([[2274, 118], [2348, 130], [2348, 139], [2274, 130]]), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: OCC_CAST }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapePoly([[2274, 113], [2350, 126], [2350, 131], [2274, 119]]), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });
        for (const ix of [2294, 2314, 2334, 2344]) {
          paintSurface(P, shapeRect(ix, 134, 2, 5 + (ix % 4)), formFlat(), { ramp: RAMPS.SNOW, body: 4, emis: 22, occ: 0 }, { z: Z.PROP - 0.015 });
        }
        // Glowing brass porch lantern globe beneath overhang
        paintSurface(P, shapeRect(2305, 135, 8, 9), formRound({ of: 'dome', box: [2305, 135, 8, 9] }), { ramp: RAMPS.BRASS, body: 4, emis: 162, occ: 0 }, { z: Z.PROP - 0.018 });
        // Propped-open wooden screen door framing the porch exit
        paintSurface(P, shapeRect(2276, 150, 12, FLOOR_Y - 150), formBevel(shapeRect(2276, 150, 12, FLOOR_Y - 150), { width: 1 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2279, 158, 6, 72), formFlat(), { ramp: RAMPS.SLATE, body: 2, pattern: patternOf('weave', { cell: 4, seed: 47 }), occ: 0 }, { z: Z.PROP - 0.004 });

        // Snowy Exterior Montreal Red-Brick Duplex Wall (2284..2456, y = 122..304) with OPEN DAWN SKY ABOVE!
        paintSurface(P, shapeRect(2284, 122, 168, FLOOR_Y - 122), formFlat(), {
          ramp: RAMPS.BRICK, body: 2, pattern: patternOf('courses', { cell: 10, seed: 47 }), wear: 0.10, occ: 0,
        }, { z: Z.WALL });
        // Carved grey Montreal limestone roof cornice + thick curved snow drift
        paintSurface(P, shapeRect(2282, 120, 174, 5), formBevel(shapeRect(2282, 120, 174, 5), { width: 1 }), { ramp: RAMPS.PLASTER, body: 3, occ: 0 }, { z: Z.WALL - 0.008 });
        paintSurface(P, shapeRect(2282, 114, 174, 7), formPlane({ pitch: 55 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.WALL - 0.01 });

        // WARM GLOWING AMBER KITCHEN WINDOW (x = 2320..2420, y = 144..220) — limestone lintel, curtains & steaming kettle silhouette!
        paintSurface(P, shapeRect(2316, 138, 108, 7), formBevel(shapeRect(2316, 138, 108, 7), { width: 1 }), { ramp: RAMPS.PLASTER, body: 3, occ: 0 }, { z: Z.PROP - 0.002 });
        paintSurface(P, shapeRect(2320, 145, 100, 75), formBevel(shapeRect(2320, 145, 100, 75), { width: 3 }), { ramp: RAMPS.CREAM, body: 4, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2326, 151, 88, 63), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 122, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(2326, 151, 88, 22), formFlat(), { ramp: RAMPS.ORANGE, body: 3, emis: 86, occ: 0 }, { z: Z.PROP - 0.006 });
        // Warm drawn kitchen curtain edges inside glass
        paintSurface(P, shapePoly([[2326, 151], [2342, 151], [2334, 214], [2326, 214]]), formFlat(), { ramp: RAMPS.OXBLOOD, body: 2, emis: 22, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapePoly([[2398, 151], [2414, 151], [2414, 214], [2406, 214]]), formFlat(), { ramp: RAMPS.OXBLOOD, body: 2, emis: 22, occ: 0 }, { z: Z.PROP - 0.008 });
        // Crisp wooden window mullions + snow ledge on outer sill
        paintSurface(P, shapeRect(2368, 151, 4, 63), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(2326, 181, 88, 4), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(2316, 218, 108, 6), formPlane({ pitch: 58 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.015 });
        // Unmistakable steaming gooseneck kettle + TWO mugs silhouetted inside the glowing kitchen window!
        paintSurface(P, shapeRect(2344, 198, 14, 15), formRound({ of: 'cylinder', box: [2344, 198, 14, 15] }), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapePoly([[2344, 209], [2337, 200], [2340, 200], [2344, 205]]), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapeRect(2360, 204, 6, 9), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapeRect(2376, 205, 6, 8), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP - 0.009 });

        // Snowy Wooden Montreal Duplex Porch Deck + Ornate Wrought-Iron Scrollwork Balustrade!
        paintSurface(P, shapeRect(2276, FLOOR_Y, 284, WORLD_H - FLOOR_Y), formPlane({ pitch: 66 }), {
          ramp: RAMPS.SNOW, body: 3, pattern: patternOf('boards', { cell: 12, along: 'u', seed: 49 }), light: { gloss: 0.34 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(2276, FLOOR_Y, 284, 5), formPlane({ pitch: 72 }), {
          ramp: RAMPS.SNOW, body: 4, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        // Ornate wrought-iron porch balustrade with scrollwork loops & snow-capped rail (x = 2448..2556)
        paintSurface(P, shapeRect(2448, 258, 108, 4), formBevel(shapeRect(2448, 258, 108, 4), { width: 1 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.004 });
        paintSurface(P, shapeRect(2448, 256, 108, 2), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(2448, 296, 108, 4), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.004 });
        for (let rx = 2452; rx <= 2552; rx += 10) {
          paintSurface(P, shapeRect(rx, 262, 2, 36), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.004 });
          if (rx % 20 === 12) {
            // Classic Montreal wrought-iron S-scroll ornament between pickets
            paintSurface(P, shapeEllipse(rx + 5, 274, 3, 4), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.004 });
          }
        }

        // Architectural Zone Thresholds
        paintZoneThreshold(P, 638, RAMPS.CONCRETE, RAMPS.STEEL, false);
        paintZoneThreshold(P, 1280, RAMPS.BRICK, RAMPS.WALNUT, false);
        paintZoneThreshold(P, 1920, RAMPS.STEEL, RAMPS.STEEL, true);
      },
    },

    /* ---- STAGE 5: ZONE FURNITURE, MONTREAL LANDMARKS & HUMAN ARTIFACTS ---- */
    {
      name: 'room_furniture',
      paint(ctx) {
        const P = ctx.layers.surface;

        // ================================================================
        // ZONE I PROPS (SLIAS 4F Office — The Doorway, The Kettle, The Drawer)
        // ================================================================
        // 0) Open Office Doorway with warm frosted transom glass & brass kickplate!
        paintSurface(P, shapeRect(18, 118, 52, 20), formBevel(shapeRect(18, 118, 52, 20), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP + 0.02 });
        paintSurface(P, shapeRect(23, 122, 42, 12), formFlat(), { ramp: RAMPS.BRASS, body: 3, emis: 72, occ: 0 }, { z: Z.PROP + 0.015 });
        paintSurface(P, shapeRect(20, 138, 48, 166), formBevel(shapeRect(20, 138, 48, 166), { width: 3 }), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP + 0.02 });
        paintSurface(P, shapeRect(25, 144, 38, 160), formFlat(), { ramp: RAMPS.BRASS, body: 2, emis: 48, occ: 0 }, { z: Z.PROP + 0.015 });
        paintSurface(P, shapeRect(56, 224, 5, 3), formFlat(), { ramp: RAMPS.BRASS, body: 4, occ: 0 }, { z: Z.PROP - 0.005 });

        // 1) Suspended Linear Brass Pendant above desk
        paintSurface(P, shapeRect(298, 30, 1, 42), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(378, 30, 1, 42), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(290, 72, 96, 5), formBevel(shapeRect(290, 72, 96, 5), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(294, 77, 88, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 122, occ: 0 }, { z: Z.PROP - 0.015 });

        // 2) Floor-to-Ceiling Walnut Library Archive + Sliding Brass Ladder Rail!
        paintSurface(P, shapeRect(82, 46, 134, 258), formBevel(shapeRect(82, 46, 134, 258), { width: 3 }), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP + 0.02 });
        paintSurface(P, shapeRect(79, 43, 140, 5), formPlane({ pitch: -40 }), { ramp: RAMPS.WALNUT, body: 3, occ: OCC_CAST }, { z: Z.PROP - 0.004 });
        // Brass rolling ladder bar across upper third
        paintSurface(P, shapeRect(80, 94, 138, 2), formRound({ of: 'cylinder', box: [80, 94, 138, 2] }), { ramp: RAMPS.BRASS, body: 4, light: { gloss: 0.8 }, occ: 0 }, { z: Z.PROP - 0.012 });
        const shelfYs = [58, 98, 138, 178, 218, 258];
        shelfYs.forEach((sy, idx) => {
          paintSurface(P, shapeRect(88, sy, 122, 34), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP + 0.015 });
          paintSurface(P, shapeRect(90, sy, 118, 1), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 58, occ: 0 }, { z: Z.PROP + 0.01 });
          paintBookRow(P, 91, sy + 2, 116, 32, 200 + idx * 17, idx === 2 ? 9 : -1);
          paintSurface(P, shapeRect(86, sy + 34, 126, 4), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        });

        // 3) Framed Normal-Distribution Statistical Chart with subtle grid & 0.0001 tail!
        paintSurface(P, shapeRect(228, 86, 108, 68), formBevel(shapeRect(228, 86, 108, 68), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(232, 90, 100, 60), formFlat(), { ramp: RAMPS.SLATE, body: 0, emis: 12, occ: 0 }, { z: Z.PROP - 0.005 });
        for (let gx = 246; gx <= 318; gx += 18) {
          paintSurface(P, shapeRect(gx, 96, 1, 44), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.007 });
        }
        for (let cx = 0; cx < 56; cx++) {
          const tt = (cx - 28) / 12;
          const cy = Math.round(138 - Math.exp(-tt * tt * 0.5) * 34);
          P.brush({ z: Z.PROP - 0.01, occ: 0, emis: 92 });
          P.put(242 + cx, cy, cx > 44 ? RAMPS.VERMILION[4] : RAMPS.TEAL[4]);
          P.put(242 + cx, cy + 1, cx > 44 ? RAMPS.VERMILION[3] : RAMPS.TEAL[3]);
        }
        paintSurface(P, shapeRect(238, 140, 88, 1), formFlat(), { ramp: RAMPS.TEAL, body: 3, emis: 52, occ: 0 }, { z: Z.PROP - 0.009 });

        // 4) Walnut Tea Console + Bespoke Sculpted Gooseneck Kettle + Two Mismatched Mugs + Barley Tea Tin!
        paintSurface(P, shapeRect(240, 262, 56, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(244, 286, 48, 3), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(244, 267, 3, 37), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(289, 267, 3, 37), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        // Korean barley tea canister resting on lower shelf
        paintSurface(P, shapeRect(256, 275, 11, 11), formRound({ of: 'cylinder', box: [256, 275, 11, 11] }), { ramp: RAMPS.BOOK_SAGE, body: 3, occ: 0 }, { z: Z.PROP - 0.006 });
        stampSprite(ctx, buildGooseneckKettleSprite(), { x: 268, y: 264, layer: 'surface', z: Z.PROP - 0.015 });

        // 5) Walnut Partner's Desk, Green Banker's Lamp, Obituary Draft & Ajar Upper Drawer (참집 stack)
        paintSurface(P, shapeRect(302, 252, 154, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(344, 251, 66, 3), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(308, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(408, 258, 42, 46), formBevel(shapeRect(408, 258, 42, 46), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        // Ajar upper drawer with brass pull & protruding rubber-banded rag cards (참집!)
        paintSurface(P, shapeRect(411, 263, 36, 14), formBevel(shapeRect(411, 263, 36, 14), { width: 2 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(425, 269, 8, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(415, 258, 20, 6), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 22, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(424, 258, 2, 6), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        // Obituary manuscript + red fountain pen
        paintSurface(P, shapeRect(352, 246, 48, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(386, 248, 6, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 24, occ: 0 }, { z: Z.PROP - 0.022 });
        stampSprite(ctx, buildBankerDeskLampSprite(), { x: 322, y: 254, layer: 'surface', z: Z.PROP - 0.022 });
        stampSprite(ctx, buildModernistLoungeChairSprite(), { x: 488, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.01 });
        stampSprite(ctx, buildMinimalistCoatStandSprite(), { x: 544, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.012 });

        // 6) Zurich Symposium Glass Vitrine (x = 562..608, y = 104..172)
        paintSurface(P, shapeRect(562, 104, 46, 68), formBevel(shapeRect(562, 104, 46, 68), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(566, 108, 38, 60), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 16, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(571, 115, 28, 5), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 125, 24, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 132, 18, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 140, 22, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 153, 18, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });

        // ================================================================
        // ZONE II LANDMARKS — MASTER-PAINTER RUE SAINT-LAURENT (−9°C)
        // ================================================================
        paintOrnateMontrealStreetLamp(P, 670, 58);
        paintOrnateMontrealStreetLamp(P, 996, 58);

        // 1) JEAN-TALON WINTER FRUIT STALL (x = 682..804)
        paintSurface(P, shapeRect(686, 198, 5, 106), formBevel(shapeRect(686, 198, 5, 106), { width: 1 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(794, 198, 5, 106), formBevel(shapeRect(794, 198, 5, 106), { width: 1 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        // Pitched striped oxblood & cream canvas awning with scalloped valance, snowdrift & icicles!
        for (let i = 0; i < 8; i++) {
          const ax = 682 + i * 15;
          paintSurface(P, shapeRect(ax, 176, 15, 22), formPlane({ pitch: 38 }), {
            ramp: i % 2 ? RAMPS.OXBLOOD : RAMPS.CREAM, body: 3, pattern: patternOf('weave', { cell: 6, seed: 200 + i }), occ: OCC_CAST,
          }, { z: Z.PROP - 0.01 });
          paintSurface(P, shapeEllipse(ax + 7, 198, 7, 4), formFlat(), { ramp: i % 2 ? RAMPS.OXBLOOD : RAMPS.CREAM, body: 2, occ: 0 }, { z: Z.PROP - 0.011 });
        }
        paintSurface(P, shapeRect(681, 170, 122, 7), formPlane({ pitch: 52 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });
        // Warm glowing Edison café string bulbs under market eaves!
        for (const bx of [702, 722, 742, 762, 782]) {
          paintSurface(P, shapeRect(bx, 202, 3, 4), formRound({ of: 'dome', box: [bx, 202, 3, 4] }), { ramp: RAMPS.BRASS, body: 4, emis: 158, occ: 0 }, { z: Z.PROP - 0.015 });
        }
        // Hanging vintage brass produce scale
        paintSurface(P, shapeRect(776, 202, 1, 18), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(770, 220, 13, 3), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.013 });
        // Weathered timber counter + overflowing slatted crates of Rougemont Bartlett pears & apples!
        paintSurface(P, shapeRect(692, 258, 102, 46), formBevel(shapeRect(692, 258, 102, 46), { width: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, pattern: patternOf('boards', { cell: 9, along: 'u', seed: 202 }), occ: 0,
        }, { z: Z.PROP });
        paintSurface(P, shapeRect(690, 255, 106, 5), formPlane({ pitch: 60 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.008 });
        // Tilted pear crates brimming with golden pears + crimson apples
        for (let k = 0; k < 6; k++) {
          paintSurface(P, shapeEllipse(702 + k * 8, 251, 4, 5), formRound({ of: 'dome', box: [698 + k * 8, 246, 8, 10] }), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });
        }
        for (let k = 0; k < 4; k++) {
          paintSurface(P, shapeEllipse(754 + k * 7, 252, 4, 4), formRound({ of: 'dome', box: [750 + k * 7, 248, 8, 8] }), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });
        }
        // Split wet brown paper bag + slate chalkboard price sign
        paintSurface(P, shapeRect(780, 240, 13, 16), formBevel(shapeRect(780, 240, 13, 16), { width: 1 }), { ramp: RAMPS.WALNUT, body: 4, occ: 0 }, { z: Z.PROP - 0.013 });
        paintSurface(P, shapeRect(706, 226, 38, 16), formBevel(shapeRect(706, 226, 38, 16), { width: 1 }), { ramp: RAMPS.SLATE, body: 0, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(710, 231, 28, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(710, 236, 20, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });

        // 2) PHARMACIE SAINT-LAURENT — AUTHENTIC MONTREAL LIMESTONE & BRICK APOTHECARY (x = 842..970)
        paintSurface(P, shapeRect(842, 118, 128, 186), formBevel(shapeRect(842, 118, 128, 186), { width: 2 }), {
          ramp: RAMPS.BRICK, body: 2, pattern: patternOf('courses', { cell: 10, seed: 215 }), wear: 0.08, occ: 0,
        }, { z: Z.WALL });
        // Carved Montreal grey-limestone cornice + dentils + thick snow cap & icicles!
        paintSurface(P, shapeRect(838, 114, 136, 7), formBevel(shapeRect(838, 114, 136, 7), { width: 2 }), { ramp: RAMPS.PLASTER, body: 3, occ: 0 }, { z: Z.WALL - 0.008 });
        paintSurface(P, shapeRect(838, 108, 136, 6), formPlane({ pitch: 55 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.WALL - 0.01 });
        for (let dx = 844; dx < 964; dx += 10) {
          paintSurface(P, shapeRect(dx, 121, 5, 3), formFlat(), { ramp: RAMPS.PLASTER, body: 2, occ: 0 }, { z: Z.WALL - 0.008 });
        }
        // Backlit emerald apothecary fascia sign
        paintSurface(P, shapeRect(848, 132, 116, 20), formBevel(shapeRect(848, 132, 116, 20), { width: 2 }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(854, 138, 76, 6), formFlat(), { ramp: RAMPS.EMERALD, body: 4, emis: 138, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(854, 146, 52, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 65, occ: 0 }, { z: Z.PROP - 0.01 });
        // 3D beveled iron-bracketed emerald neon cross projecting from building corner!
        paintSurface(P, shapeRect(952, 152, 12, 3), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(961, 144, 8, 26), formBevel(shapeRect(961, 144, 8, 26), { width: 1 }), { ramp: RAMPS.EMERALD, body: 4, emis: 162, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(952, 153, 26, 8), formBevel(shapeRect(952, 153, 26, 8), { width: 1 }), { ramp: RAMPS.EMERALD, body: 4, emis: 162, occ: 0 }, { z: Z.PROP - 0.014 });
        // Rich multi-pane apothecary window revealing lit interior shelves & amber medicine bottles!
        paintSurface(P, shapeRect(852, 162, 68, 100), formBevel(shapeRect(852, 162, 68, 100), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(856, 166, 60, 92), formFlat(), { ramp: RAMPS.EMERALD, body: 1, emis: 54, occ: 0 }, { z: Z.PROP - 0.005 });
        // Hanging glass pendant lamps & 3 shelves of amber/ivory apothecary bottles inside!
        paintSurface(P, shapeRect(872, 170, 6, 5), formRound({ of: 'dome', box: [872, 170, 6, 5] }), { ramp: RAMPS.BRASS, body: 4, emis: 132, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(896, 170, 6, 5), formRound({ of: 'dome', box: [896, 170, 6, 5] }), { ramp: RAMPS.BRASS, body: 4, emis: 132, occ: 0 }, { z: Z.PROP - 0.008 });
        for (const sy of [194, 218, 240]) {
          paintSurface(P, shapeRect(859, sy, 54, 2), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.007 });
          for (let bx = 862; bx < 908; bx += 7) {
            const bh = 6 + ((bx * 3 + sy) % 5);
            paintSurface(P, shapeRect(bx, sy - bh, 4, bh), formFlat(), { ramp: (bx + sy) % 3 === 0 ? RAMPS.BRASS : RAMPS.PAPER, body: 4, emis: 48, occ: 0 }, { z: Z.PROP - 0.008 });
          }
        }
        paintSurface(P, shapeRect(885, 166, 2, 92), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        // Carved stone bulkhead base below display window
        paintSurface(P, shapeRect(852, 262, 68, 42), formBevel(shapeRect(852, 262, 68, 42), { width: 2 }), { ramp: RAMPS.PLASTER, body: 2, pattern: patternOf('panels', { cell: 16, seed: 217 }), occ: 0 }, { z: Z.PROP });
        // Recessed warm apothecary doorway + glowing red OUVERT neon sign
        paintSurface(P, shapeRect(926, 170, 36, 134), formBevel(shapeRect(926, 170, 36, 134), { width: 2 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(931, 178, 26, 72), formFlat(), { ramp: RAMPS.BRASS, body: 3, emis: 72, occ: 0 }, { z: Z.PROP - 0.006 });
        paintSurface(P, shapeRect(936, 224, 16, 7), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 122, occ: 0 }, { z: Z.PROP - 0.01 });

        // 3) STM HEATED GLASS BUS SHELTER & ILLUMINATED DEPARTURE MATRIX (x = 982..1110)
        paintSurface(P, shapePoly([[980, 152], [992, 144], [1104, 144], [1114, 152], [1114, 156], [980, 156]]), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: OCC_CAST }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(984, 140, 126, 6), formPlane({ pitch: 52 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(988, 156, 5, 148), formBevel(shapeRect(988, 156, 5, 148), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1100, 156, 5, 148), formBevel(shapeRect(1100, 156, 5, 148), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        // Frosted glass back panels + recessed backlit departure screen housing
        paintSurface(P, shapeRect(994, 162, 105, 110), formFlat(), { ramp: RAMPS.SLATE, body: 1, emis: 16, occ: 0 }, { z: Z.PROP + 0.01 });
        paintSurface(P, shapeRect(1001, 167, 90, 70), formBevel(shapeRect(1001, 167, 90, 70), { width: 2 }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.004 });
        // Slatted cedar transit bench + classic Montreal red fire hydrant at sidewalk edge!
        paintSurface(P, shapeRect(1002, 276, 86, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.006 });
        paintSurface(P, shapeRect(1010, 281, 4, 23), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1078, 281, 4, 23), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1116, 280, 10, 24), formRound({ of: 'cylinder', box: [1116, 280, 10, 24] }), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeEllipse(1121, 279, 6, 3), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });

        // 4) SLIAS BRUTALIST REMOTE ARCHIVE KIOSK — K-0.9999 STREET TERMINAL (x = 1138..1238)
        paintSurface(P, shapeRect(1138, 146, 100, 158), formBevel(shapeRect(1138, 146, 100, 158), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 18, seed: 240 }), light: { gloss: 0.62 }, occ: 0,
        }, { z: Z.PROP });
        paintSurface(P, shapeRect(1134, 140, 108, 7), formPlane({ pitch: 52 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.012 });
        // Vertical glowing cobalt & teal fiber-optic coolant bars
        paintSurface(P, shapeRect(1142, 156, 3, 140), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 120, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1231, 156, 3, 140), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 102, occ: 0 }, { z: Z.PROP - 0.012 });
        // Deep chamfered CRT display bezel + glowing cobalt terminal screen + backlit keyboard deck
        paintSurface(P, shapeRect(1151, 167, 74, 56), formBevel(shapeRect(1151, 167, 74, 56), { width: 2 }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(1156, 172, 64, 46), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 122, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1152, 231, 72, 9), formPlane({ pitch: 52 }), { ramp: RAMPS.STEEL, body: 3, light: { gloss: 0.55 }, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1158, 234, 60, 3), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 75, occ: 0 }, { z: Z.PROP - 0.012 });
        // Pulsing vermilion unsigned v4.2 warning lamp
        paintSurface(P, shapeRect(1214, 157, 7, 5), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 152, occ: 0 }, { z: Z.PROP - 0.016 });

        // ================================================================
        // ZONE III PROPS (Résidence Saint-Viateur Corridor & Courtyard)
        // ================================================================
        // 1) Residence Community Notice Board behind Mina's table (x = 1306..1444)
        paintSurface(P, shapeRect(1306, 76, 138, 88), formBevel(shapeRect(1306, 76, 138, 88), { width: 3 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1311, 81, 128, 78), formFlat(), { ramp: RAMPS.WALNUT, body: 4, pattern: patternOf('grain', { cell: 10, seed: 310 }), occ: 0 }, { z: Z.PROP - 0.005 });
        const notices = [
          [1318, 88, 26, 30, RAMPS.PAPER], [1354, 86, 28, 32, RAMPS.PAPER],
          [1392, 90, 36, 26, RAMPS.CREAM], [1322, 124, 32, 28, RAMPS.PAPER],
          [1366, 126, 28, 26, RAMPS.TEAL],  [1404, 124, 26, 28, RAMPS.PAPER],
        ];
        for (const [cx, cy, cw, ch, cr] of notices) {
          paintSurface(P, shapeRect(cx, cy, cw, ch), formFlat(), { ramp: cr, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
          paintSurface(P, shapeRect(cx + (cw >> 1) - 1, cy + 2, 3, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 70, occ: 0 }, { z: Z.PROP - 0.012 });
          paintSurface(P, shapeRect(cx + 4, cy + 9, cw - 8, 1), formFlat(), { ramp: RAMPS.SLATE, body: 2, occ: 0 }, { z: Z.PROP - 0.011 });
          paintSurface(P, shapeRect(cx + 4, cy + 13, cw - 12, 1), formFlat(), { ramp: RAMPS.SLATE, body: 2, occ: 0 }, { z: Z.PROP - 0.011 });
        }

        // 2) Mina Seo's Rolling Walnut Audit Table (x = 1326..1468, y = 252..304)
        paintSurface(P, shapeRect(1326, 252, 142, 6), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1332, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1456, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        // Mina's glowing teal ultrabook + stacked manila binders + kraft-sleeved coffee cup
        paintSurface(P, shapeRect(1334, 222, 38, 25), formBevel(shapeRect(1334, 222, 38, 25), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(1337, 225, 32, 19), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 120, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(1334, 247, 46, 5), formPlane({ pitch: 55 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(1372, 245, 24, 7), formBevel(shapeRect(1372, 245, 24, 7), { width: 1 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(1376, 247, 16, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.017 });
        paintSurface(P, shapeRect(1432, 240, 10, 12), formRound({ of: 'cylinder', box: [1432, 240, 10, 12] }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(1432, 244, 10, 4), formFlat(), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.017 });

        // 3) Precision Wall-Mounted Voice & Entropy Oscilloscope (x = 1706..1872, y = 62..166)
        paintSurface(P, shapeRect(1706, 62, 166, 104), formBevel(shapeRect(1706, 62, 166, 104), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.56 }, occ: 0,
        }, { z: Z.PROP - 0.004 });
        paintSurface(P, shapeRect(1712, 68, 154, 90), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(1718, 160, 22, 3), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 98, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1840, 160, 22, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 102, occ: 0 }, { z: Z.PROP - 0.012 });
        for (const kx of [1768, 1784, 1800]) {
          paintSurface(P, shapeRect(kx, 160, 4, 4), formRound({ of: 'dome', box: [kx, 160, 4, 4] }), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });
        }

        // 4) Residence Visitor Sign-in Podium & Brass-Trimmed Records Cabinet (x = 1754..1826)
        paintSurface(P, shapeRect(1754, 186, 72, 118), formBevel(shapeRect(1754, 186, 72, 118), { width: 3 }), {
          ramp: RAMPS.WALNUT, body: 2, occ: 0,
        }, { z: Z.PROP });
        paintSurface(P, shapeRect(1764, 179, 52, 8), formPlane({ pitch: 52 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1788, 179, 2, 8), formFlat(), { ramp: RAMPS.OXBLOOD, body: 2, occ: 0 }, { z: Z.PROP - 0.012 });
        for (let dy = 196; dy <= 274; dy += 26) {
          paintSurface(P, shapeRect(1762, dy, 56, 20), formBevel(shapeRect(1762, dy, 56, 20), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(1780, dy + 4, 18, 4), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
          paintSurface(P, shapeRect(1782, dy + 12, 14, 3), formFlat(), { ramp: RAMPS.STEEL, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        }

        // ================================================================
        // ZONE IV PROPS (Room 4E Dawn Corner + Snowy Montreal Duplex Porch)
        // ================================================================
        // 1) Hana's Dictionary Errata Corkboard (x = 1962..2062, y = 104..198)
        paintSurface(P, shapeRect(1962, 104, 100, 94), formBevel(shapeRect(1962, 104, 100, 94), { width: 3 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1968, 110, 88, 82), formFlat(), { ramp: RAMPS.WALNUT, body: 4, pattern: patternOf('grain', { cell: 10, seed: 410 }), occ: 0 }, { z: Z.PROP - 0.005 });

        // 2) Classic Ribbed Cast-Iron Montreal Steam Radiator + HANA'S FORGOTTEN GREY WOOL GLOVES DRAPED ON TOP!!
        paintSurface(
          P,
          shapeRect(2088, 246, 148, 54),
          formRidged(formFlat(), { along: 'v', period: 9, profile: 'round', depth: 3 }),
          { ramp: RAMPS.CREAM, body: 3, light: { gloss: 0.38 }, occ: 0 },
          { z: Z.PROP - 0.005 }
        );
        paintSurface(P, shapeRect(2080, 286, 8, 6), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        // Hana's grey wool winter gloves left behind on the radiator ("her gloves were still on the radiator")!
        paintSurface(P, shapePoly([[2122, 244], [2138, 244], [2140, 255], [2124, 254]]), formBevel(shapeRect(2122, 244, 18, 11), { width: 1 }), { ramp: RAMPS.PLASTER, body: 3, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapePoly([[2142, 245], [2157, 245], [2159, 256], [2144, 254]]), formBevel(shapeRect(2142, 245, 17, 11), { width: 1 }), { ramp: RAMPS.PLASTER, body: 2, occ: 0 }, { z: Z.PROP - 0.014 });

        // 3) Deep Sunlit Sill — TWO UNMATCHED NOTEBOOKS + White Mug + Six Sharpened 2B Cedar Pencils!
        paintSurface(P, shapeRect(2074, 220, 174, 7), formPlane({ pitch: 60 }), { ramp: RAMPS.CREAM, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2086, 204, 13, 16), formRound({ of: 'cylinder', box: [2086, 204, 13, 16] }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.015 });
        // Hana's sage-green lexicographer notebook
        paintSurface(P, shapeRect(2106, 211, 32, 9), formBevel(shapeRect(2106, 211, 32, 9), { width: 1 }), { ramp: RAMPS.BOOK_SAGE, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });
        // Isaac's navy notebook with crimson bookmark
        paintSurface(P, shapeRect(2142, 212, 30, 8), formBevel(shapeRect(2142, 212, 30, 8), { width: 1 }), { ramp: RAMPS.BOOK_BLUE, body: 2, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(2154, 212, 3, 8), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        // Six sharpened 2B yellow cedar pencils with brass ferrules & pink erasers
        for (let s = 0; s < 6; s++) {
          const sx = 2180 + s * 10;
          const sh = 10 + s * 2;
          paintSurface(P, shapeRect(sx, 220 - sh, 3, sh), formRound({ of: 'cylinder', box: [sx, 220 - sh, 3, sh] }), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.018 });
          paintSurface(P, shapeRect(sx, 216, 3, 4), formFlat(), { ramp: RAMPS.OXBLOOD, body: 3, occ: 0 }, { z: Z.PROP - 0.019 });
          paintSurface(P, shapeRect(sx + 1, 220 - sh - 3, 1, 3), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.021 });
        }

        // 4) Iconic Burnt-Orange Mid-Century Plastic Chair
        stampSprite(ctx, buildPlasticChairSprite(), { x: 2224, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.01 });

        // 5) Weathered Wooden Porch Table holding Sheet 10 & 2B Cedar Pencil (x = 2320..2414)
        paintSurface(P, shapeRect(2320, 252, 94, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2326, 258, 5, 46), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2403, 258, 5, 46), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2342, 246, 48, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, emis: 26, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(2354, 248, 22, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.022 });
        paintSurface(P, shapeRect(2394, 249, 14, 2), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });

        // 6) Brass SLIAS Dispatch Plinth at Porch Steps Edge (x = 2474..2530)
        paintSurface(P, shapeRect(2474, 242, 56, 62), formBevel(shapeRect(2474, 242, 56, 62), { width: 3 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2478, 246, 48, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 75, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2482, 236, 40, 7), formRound({ of: 'dome', box: [2482, 236, 40, 7] }), { ramp: RAMPS.OXBLOOD, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(2490, 224, 24, 13), formRound({ of: 'cylinder', box: [2490, 224, 24, 13] }), { ramp: RAMPS.BRASS, body: 3, emis: 48, light: { gloss: 0.85 }, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(2497, 217, 10, 8), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 86, occ: 0 }, { z: Z.PROP - 0.02 });
      },
    },

    /* ---- STAGE 6: CONTACT & CREVICE AMBIENT OCCLUSION ---- */
    {
      name: 'occlusion',
      paint(ctx) {
        bakeOcclusion(ctx.layers.surface, { radius: 7, strength: 0.52 });
      },
    },

    /* ---- STAGE 7: REFINED CINEMATIC NEAR-FOREGROUND FRAMING (z = 0.22, edge-only, never blocking!) ---- */
    {
      name: 'foreground_frame',
      paint(ctx) {
        const P = ctx.layers.fore;
        const z = 0.22;
        const w = P.w, h = P.h;

        // Zone I far lower-left: soft indoor botanical fig foliage tucked low in corner
        paintSurface(P, shapeEllipse(12, h - 14, 22, 22), formFlat(), { ramp: RAMPS.BOOK_SAGE, body: 0, occ: 0 }, { z });
        paintSurface(P, shapeEllipse(24, h - 8, 16, 14), formFlat(), { ramp: RAMPS.BOOK_SAGE, body: 1, occ: 0 }, { z: z - 0.002 });

        // Zone II Rue Saint-Laurent: Delicate sagging overhead Hydro power line ONLY across upper night sky!
        const z2Start = Math.round(w * 0.26);
        const z2End = Math.round(w * 0.54);
        for (let cx = z2Start; cx < z2End; cx += 6) {
          const u = (cx - z2Start) / Math.max(1, z2End - z2Start);
          const cy = Math.round(12 + Math.sin(u * Math.PI) * 22);
          paintSurface(P, shapeRect(cx, cy, 7, 1), formFlat(), { ramp: RAMPS.COAT, body: 0, occ: 0 }, { z });
          if (cx % 28 === 0) paintSurface(P, shapeRect(cx + 1, cy - 1, 4, 1), formFlat(), { ramp: RAMPS.SNOW, body: 2, occ: 0 }, { z: z - 0.002 });
        }

        // Zone IV Dawn Porch: Subtle organic snow-laden maple twigs tucked strictly in upper-right corner!
        const rEdge = w - 120;
        paintSurface(P, shapePoly([[w, 8], [rEdge + 40, 26], [rEdge + 38, 30], [w, 16]]), formFlat(), { ramp: RAMPS.COAT, body: 0, occ: 0 }, { z });
        paintSurface(P, shapePoly([[w, 6], [rEdge + 42, 23], [rEdge + 42, 26], [w, 9]]), formFlat(), { ramp: RAMPS.SNOW, body: 3, occ: 0 }, { z: z - 0.002 });
        paintSurface(P, shapePoly([[rEdge + 72, 18], [rEdge + 46, 44], [rEdge + 44, 42], [rEdge + 69, 16]]), formFlat(), { ramp: RAMPS.COAT, body: 0, occ: 0 }, { z });
        paintSurface(P, shapeRect(rEdge + 46, 41, 8, 2), formFlat(), { ramp: RAMPS.SNOW, body: 3, occ: 0 }, { z: z - 0.002 });
        paintSurface(P, shapePoly([[rEdge + 92, 14], [rEdge + 78, 34], [rEdge + 76, 32], [rEdge + 89, 12]]), formFlat(), { ramp: RAMPS.COAT, body: 0, occ: 0 }, { z });
        paintSurface(P, shapeRect(w - 14, h - 54, 14, 54), formBevel(shapeRect(w - 14, h - 54, 14, 54), { width: 2 }), { ramp: RAMPS.COAT, body: 0, occ: 0 }, { z });
      },
    },
  ];

  return bakeScene({
    seed,
    view: [VIEW_W, VIEW_H],
    grid,
    layers: stack.layers,
    stages,
  });
}
