// @ts-check
// world_rooms.js — Four-Zone Living Montreal Winter World (2560 x 360)
// Setting: December 2026, Montreal (-9°C).
//   Zone I   (0..640):     SLIAS 4F Office — overheated enclosed glass cage, snow outside
//   Zone II  (640..1280):  Rue Saint-Laurent — WIDE OPEN -9°C exterior (Jean-Talon pears,
//                          Pharmacie emerald cross, bus depot shelter, SLIAS street kiosk)
//   Zone III (1280..1920): Résidence Saint-Viateur — warm care corridor, snowy glass
//                          courtyard, clinical voice scope, Mina Seo & Director Tremblay
//   Zone IV  (1920..2560): Room 4E sunlit sill opening OUT onto a snowy Montreal duplex
//                          porch & exterior stairs under pale winter dawn sky (참집)
// 100% procedural xikhar/pixelcore WebGL2 · 100% Windows ANGLE D3D11 FXC-safe.

import {
  setFrame, Z, OCC_CAST, layerStack, bakeScene, parseGrid,
  rampFrom, mixRamps, buildPalette, registerPalette, hexToLinear,
  shapeRect, shapeEllipse, shapePoly, shapeOp,
  formFlat, formPlane, formRound, formRelief, formBevel, formRidged,
  patternOf, paintSurface, bakeOcclusion,
  createSprite, stampSprite, propOutline, propRim, weatherStains, weatherRuns, bandedCylinder,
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
   MONTREAL WINTER PALETTE (Twilight Indigo, Brick, Snow, Sodium Amber, Dawn)
   -------------------------------------------------------------------------- */
export const RAMPS = {
  SKY_NIGHT: rampFrom([0x060b16, 0x0d182b, 0x172944, 0x254064, 0x3b5f86, 0x6288ae], 6),
  SKY_DAWN:  rampFrom([0x3c526a, 0x668098, 0x94acb8, 0xc4d4de, 0xe6ecef, 0xf7f8f6], 6),
  WALNUT:    rampFrom([0x140e0b, 0x291c15, 0x463022, 0x6a4934, 0x926a4e, 0xbc9372], 6),
  BRICK:     rampFrom([0x1f0e0c, 0x3e1c17, 0x642e25, 0x8a4236, 0xb05d4e, 0xd08070], 6),
  PLASTER:   rampFrom([0x1d2026, 0x333842, 0x505866, 0x767f8c, 0xa2aab6, 0xd0d6de], 6),
  CONCRETE:  rampFrom([0x0e1218, 0x1a212c, 0x2c3645, 0x455366, 0x67788e, 0x90a2b8], 6),
  STEEL:     rampFrom([0x0a0e14, 0x151d28, 0x263242, 0x3f5064, 0x647a92, 0x94acc4], 6),
  SLATE:     rampFrom([0x131a21, 0x232f3a, 0x384856, 0x54697a, 0x7a92a4, 0xa8becd], 6),
  CREAM:     rampFrom([0x403d36, 0x68645a, 0x949084, 0xc2bdb0, 0xe4e0d5, 0xf7f4ec], 6),
  PAPER:     rampFrom([0x5c554a, 0x8e8576, 0xc0b7a6, 0xe4ddd0, 0xfbf8f0], 5),
  SNOW:      rampFrom([0x607286, 0x869cb0, 0xb2c6d8, 0xdbe7f2, 0xf6fafd], 5),
  BRASS:     rampFrom([0x38220a, 0x724814, 0xb27824, 0xe8b248, 0xffe48c], 5),
  COBALT:    rampFrom([0x081a30, 0x123a64, 0x1e66a0, 0x44a2e4, 0x96dcff], 5),
  TEAL:      rampFrom([0x082228, 0x124852, 0x207c88, 0x48bac4, 0x9cf0f4], 5),
  VERMILION: rampFrom([0x2e0808, 0x681410, 0xaa241a, 0xe64c3a, 0xff9484], 5),
  OXBLOOD:   rampFrom([0x1b0b0d, 0x3b161a, 0x62242a, 0x8c3a40, 0xb85e64], 5),
  EMERALD:   rampFrom([0x08211b, 0x144a3c, 0x247c62, 0x44b892, 0x8cf0cc], 5),
  ORANGE:    rampFrom([0x401a0c, 0x7a3416, 0xb85224, 0xe27a3e, 0xfab078], 5),
  BOOK_BLUE: rampFrom([0x142032, 0x273f5e, 0x40648c, 0x6a94bc], 4),
  BOOK_SAGE: rampFrom([0x16241f, 0x2c453c, 0x486b5e, 0x729989], 4),
  SKIN:      rampFrom([0x361e14, 0x724634, 0xb47c5e, 0xdca888, 0xf6d6ba], 5),
  COAT:      rampFrom([0x0d111a, 0x1c2534, 0x324056, 0x52647e, 0x7c90aa], 5),
  TROUSER:   rampFrom([0x0a0d12, 0x171d26, 0x28303e, 0x404c5e], 4),
  HAIR:      rampFrom([0x0c0a0e, 0x1e181e, 0x382c32, 0x58464c], 4),
  SCARF:     rampFrom([0x380c0a, 0x781a14, 0xbc3022, 0xec5e4a, 0xffa494], 5),
};

const ALL_RAMPS = Object.values(RAMPS);
const STEP_TONE = createStepper(ALL_RAMPS);

export function registerArchivePalette() {
  const fill = [0.11, 0.13, 0.18];
  const warmLit = mixRamps([RAMPS.WALNUT, RAMPS.BRICK, RAMPS.CREAM], [hexToLinear(0xffbe68)], { fill, steps: 4 });
  const coolLit = mixRamps([RAMPS.CONCRETE, RAMPS.STEEL, RAMPS.SNOW], [hexToLinear(0x52b8f0)], { fill, steps: 4 });
  const pal = buildPalette({ ramps: [...ALL_RAMPS, ...warmLit, ...coolLit], grey: 6 });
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
      // so foreground weather snow falls exclusively outdoors in Zone II street & Zone IV porch!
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
      { name: 'bg1', z: 0.68, parallax: 0.56, haze: 0.24, detail: 0.82 },
      { name: 'bg2', z: 0.86, parallax: 0.24, haze: 0.52, detail: 0.52 },
    ],
    near: 1,
    sky: true,
    haze: { color: 0x142238, to: 0.56 },
  });
}

/* --------------------------------------------------------------------------
   ARCHITECTURAL & MONTREAL NEIGHBORHOOD HELPERS
   -------------------------------------------------------------------------- */
function paintBookRow(pb, x0, yTop, shelfW, shelfH, seed, ribbonIdx = -1) {
  let cx = x0;
  let i = 0;
  const bookRamps = [RAMPS.WALNUT, RAMPS.BOOK_BLUE, RAMPS.BOOK_SAGE, RAMPS.SLATE, RAMPS.PLASTER, RAMPS.OXBLOOD];
  while (cx < x0 + shelfW - 6) {
    if (i > 2 && i % 8 === 5 && cx + 22 < x0 + shelfW) {
      for (let k = 0; k < 3; k++) {
        const rr = bookRamps[(i + k) % bookRamps.length];
        const sy = yTop + shelfH - 4 - k * 4;
        paintSurface(pb, shapeRect(cx + k, sy, 20 - k * 2, 4), formBevel(shapeRect(cx + k, sy, 20 - k * 2, 4), { width: 1 }), { ramp: rr, body: 2, occ: 0 }, { z: Z.PROP - 0.002 });
      }
      cx += 23;
      i++;
      continue;
    }
    const bw = 4 + Math.floor(hash2(cx, yTop, seed + i * 7) * 5);
    const bh = Math.max(12, shelfH - 2 - Math.floor(hash2(cx, yTop + 3, seed + i * 11) * 7));
    if (cx + bw > x0 + shelfW) break;
    const isRibbonBook = i === ribbonIdx;
    const ramp = isRibbonBook ? RAMPS.VERMILION : bookRamps[Math.floor(hash2(cx, i, seed + 19) * bookRamps.length)];
    const body = isRibbonBook ? 2 : 1 + Math.floor(hash2(i, yTop, seed + 31) * 2);
    const by = yTop + (shelfH - bh);
    paintSurface(pb, shapeRect(cx, by, bw, bh), formRound({ of: 'cylinder', box: [cx, by, bw, bh] }), { ramp, body: Math.min(ramp.length - 2, body), occ: 0 }, { z: Z.PROP });
    if (bw >= 5 && (isRibbonBook || hash2(cx, i, seed + 71) > 0.56)) {
      paintSurface(pb, shapeRect(cx + 1, by + 3, bw - 2, 1), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.004 });
    }
    if (isRibbonBook) {
      paintSurface(pb, shapeRect(cx + 1, yTop + shelfH - 1, 2, 22), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 52, occ: 0 }, { z: Z.PROP - 0.014 });
      paintSurface(pb, shapePoly([[cx + 1, yTop + shelfH + 21], [cx + 3, yTop + shelfH + 21], [cx + 2, yTop + shelfH + 25]]), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 58, occ: 0 }, { z: Z.PROP - 0.014 });
    }
    cx += bw + 1;
    i++;
  }
}

function paintCurtainWallWindow(pb, x, y, w, h, frameRamp, mullionsX, transomsY, opts = {}) {
  const bar = 5;
  paintSurface(pb, shapeRect(x - 3, y - 3, w + 6, 5), formPlane({ pitch: -40 }), { ramp: frameRamp, body: 2, light: { gloss: 0.45 }, occ: OCC_CAST }, { z: Z.PROP - 0.01 });
  paintSurface(pb, shapeRect(x, y, w, bar), formBevel(shapeRect(x, y, w, bar), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x - 4, y + h - bar, w + 8, bar + 3), formPlane({ pitch: 60 }), { ramp: opts.sillRamp || frameRamp, body: 3, light: { gloss: 0.35 }, occ: 0 }, { z: Z.PROP - 0.01 });
  paintSurface(pb, shapeRect(x, y, bar, h), formBevel(shapeRect(x, y, bar, h), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + w - bar, y, bar, h), formBevel(shapeRect(x + w - bar, y, bar, h), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });

  for (let i = 1; i < mullionsX; i++) {
    const mx = Math.round(x + (w * i) / mullionsX);
    paintSurface(pb, shapeRect(mx - 2, y + bar, 3, h - bar * 2), formFlat(), { ramp: frameRamp, body: 1, occ: 0 }, { z: Z.PROP });
  }
  for (let j = 1; j < transomsY; j++) {
    const my = Math.round(y + (h * j) / transomsY);
    paintSurface(pb, shapeRect(x + bar, my - 1, w - bar * 2, 2), formFlat(), { ramp: frameRamp, body: 1, occ: 0 }, { z: Z.PROP });
  }
  if (opts.blindsH) {
    for (let by = y + bar + 2; by < y + bar + opts.blindsH; by += 4) {
      paintSurface(pb, shapeRect(x + bar, by, w - bar * 2, 2), formPlane({ pitch: 30 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP - 0.008 });
    }
  }
  if (opts.frost) {
    for (let i = 0; i < mullionsX; i++) {
      const px = Math.round(x + bar + (i * (w - bar * 2)) / mullionsX);
      const pw = Math.round((w - bar * 2) / mullionsX) - 3;
      paintSurface(pb, shapeRect(px, y + h - bar - 4, pw, 3), formFlat(), { ramp: RAMPS.SNOW, body: 4, emis: 14, occ: 0 }, { z: Z.PROP + 0.005 });
    }
  }
}

function paintZoneThreshold(pb, x, wallRamp, trimRamp, sealed = false) {
  paintSurface(pb, shapeRect(x - 14, 0, 28, 146), formBevel(shapeRect(x - 14, 0, 28, 146), { width: 3 }), {
    ramp: wallRamp, body: 2, pattern: patternOf('panels', { cell: 24, seed: x }), occ: OCC_CAST,
  }, { z: Z.PROP - 0.02 });
  paintSurface(pb, shapeRect(x - 18, 140, 36, 10), formPlane({ pitch: -40 }), { ramp: trimRamp, body: 2, occ: OCC_CAST }, { z: Z.PROP - 0.03 });
  paintSurface(pb, shapeRect(x - 12, 148, 24, 2), formFlat(), { ramp: sealed ? RAMPS.VERMILION : RAMPS.BRASS, body: 4, emis: 88, occ: 0 }, { z: Z.PROP - 0.032 });
  paintSurface(pb, shapeRect(x - 12, 150, 4, FLOOR_Y - 150), formBevel(shapeRect(x - 12, 150, 4, FLOOR_Y - 150), { width: 1 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + 8, 150, 4, FLOOR_Y - 150), formBevel(shapeRect(x + 8, 150, 4, FLOOR_Y - 150), { width: 1 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  if (sealed) {
    // Residence Secure-Unit Magnetic Lock Header (Room 4E threshold)
    paintSurface(pb, shapeRect(x - 18, 118, 36, 18), formBevel(shapeRect(x - 18, 118, 36, 18), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.033 });
    paintSurface(pb, shapeRect(x - 12, 121, 24, 4), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 26, occ: 0 }, { z: Z.PROP - 0.034 });
  }
}

function paintStreetLamp(pb, x, topY = 74) {
  // Tall cast-iron Montreal sodium streetlamp silhouetted against night sky
  paintSurface(pb, shapeRect(x - 4, FLOOR_Y - 18, 9, 18), formBevel(shapeRect(x - 4, FLOOR_Y - 18, 9, 18), { width: 1 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.008 });
  paintSurface(pb, shapeRect(x - 2, topY + 8, 4, FLOOR_Y - topY - 26), formRound({ of: 'cylinder', box: [x - 2, topY + 8, 4, FLOOR_Y - topY - 26] }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.006 });
  // Curved goose-neck bracket arm & amber sodium lantern
  paintSurface(pb, shapeRect(x - 2, topY + 4, 24, 3), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.008 });
  paintSurface(pb, shapeRect(x + 14, topY + 7, 14, 5), formBevel(shapeRect(x + 14, topY + 7, 14, 5), { width: 1 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
  paintSurface(pb, shapeRect(x + 16, topY + 12, 10, 4), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 155, occ: 0 }, { z: Z.PROP - 0.014 });
}

function buildModernistDeskLampSprite() {
  const s = createSprite(36, 44, { z: Z.PROP - 0.02 });
  s.rect(4, 38, 16, 4, RAMPS.STEEL[2]);
  s.rect(6, 36, 12, 2, RAMPS.STEEL[3]);
  s.put(12, 37, RAMPS.BRASS[4]);
  for (let i = 0; i < 24; i++) {
    s.rect(10 - Math.round(i * 0.12), 36 - i, 2, 2, RAMPS.STEEL[3]);
    s.put(11 - Math.round(i * 0.12), 36 - i, RAMPS.STEEL[4]);
  }
  s.rect(6, 10, 26, 4, RAMPS.STEEL[2]);
  s.rect(7, 9, 24, 2, RAMPS.STEEL[4]);
  s.brush({ z: Z.PROP - 0.025, emis: 128 });
  s.rect(9, 14, 21, 2, RAMPS.BRASS[4]);
  s.brush({ z: Z.PROP - 0.02, emis: 0 });
  propOutline(s, 0x090b10, { sides: 'shadow', lightX: 0, lightY: -1 });
  return s;
}

function buildModernistLoungeChairSprite() {
  const s = createSprite(56, 66, { z: Z.PROP - 0.01 });
  s.rect(10, 61, 36, 3, RAMPS.STEEL[3]);
  s.rect(25, 48, 6, 14, RAMPS.STEEL[2]);
  s.rect(10, 10, 34, 38, RAMPS.WALNUT[2]);
  s.rect(12, 8, 30, 4, RAMPS.WALNUT[3]);
  s.rect(13, 13, 28, 24, RAMPS.COAT[2]);
  for (let ry = 18; ry <= 32; ry += 6) s.rect(14, ry, 26, 2, RAMPS.COAT[0]);
  s.rect(8, 36, 38, 12, RAMPS.COAT[2]);
  s.rect(10, 35, 34, 3, RAMPS.COAT[3]);
  s.rect(5, 28, 6, 16, RAMPS.STEEL[3]);
  s.rect(43, 28, 6, 16, RAMPS.STEEL[3]);
  propOutline(s, 0x090c12, { sides: 'shadow', lightX: -1, lightY: -1 });
  propRim(s, STEP_TONE, { lightX: -1, lightY: -1, steps: 1, shade: 1 });
  return s;
}

function buildMinimalistCoatStandSprite() {
  const s = createSprite(38, 126, { z: Z.PROP - 0.015 });
  s.rect(8, 120, 22, 4, RAMPS.STEEL[2]);
  bandedCylinder(s, 17, 10, 4, 110, RAMPS.STEEL, { vertical: true, body: 2, lightX: -1 });
  s.rect(9, 18, 20, 2, RAMPS.STEEL[4]);
  s.rect(6, 20, 18, 58, RAMPS.COAT[1]);
  s.rect(8, 19, 14, 54, RAMPS.COAT[2]);
  s.rect(12, 23, 3, 50, RAMPS.COAT[0]);
  s.rect(24, 56, 3, 64, RAMPS.STEEL[1]);
  s.rect(24, 52, 6, 3, RAMPS.STEEL[3]);
  propOutline(s, 0x080a10, { sides: 'shadow', lightX: -1, lightY: -1 });
  return s;
}

function buildPlasticChairSprite() {
  // Iconic burnt-orange molded plastic chair where Isaac slept sixteen nights beside Hana
  const s = createSprite(48, 72, { z: Z.PROP - 0.01 });
  s.rect(8, 44, 2, 27, RAMPS.STEEL[4]);
  s.rect(38, 44, 2, 27, RAMPS.STEEL[3]);
  s.rect(10, 56, 28, 2, RAMPS.STEEL[2]);
  s.rect(5, 36, 38, 10, RAMPS.ORANGE[2]);
  s.rect(7, 35, 34, 4, RAMPS.ORANGE[3]);
  s.rect(32, 6, 11, 34, RAMPS.ORANGE[2]);
  s.rect(33, 4, 9, 28, RAMPS.ORANGE[3]);
  s.rect(35, 8, 3, 24, RAMPS.ORANGE[4]);
  propOutline(s, 0x1e1410, { sides: 'shadow', lightX: -1, lightY: -1 });
  return s;
}

/* --------------------------------------------------------------------------
   BAKE THE 2560 x 360 FOUR-ZONE LIVING MONTREAL WINTER WORLD
   -------------------------------------------------------------------------- */
export function bakeArchiveWorld(grid, stack, seed = 19) {
  setFrame(VIEW_W, VIEW_H);

  const stages = [
    /* ---- STAGE 1: SEAMLESS DEEP MONTREAL DECEMBER NIGHT SKY ---- */
    {
      name: 'sky',
      paint(ctx) {
        const P = ctx.layers.sky;
        const w = P.w, h = P.h;
        ditherBands(P, 0, 0, w, h, RAMPS.SKY_NIGHT, { seam: 18, kind: 'bayer4' });
        // Faint winter stars across upper night sky
        for (let i = 0; i < 34; i++) {
          const sx = Math.floor(hash2(i, 5, seed) * w);
          const sy = 6 + Math.floor(hash2(i, 17, seed) * 96);
          P.brush({ z: 1.0, occ: 0, emis: i % 3 === 0 ? 58 : 34 });
          P.put(sx, sy, RAMPS.SNOW[i % 2 ? 4 : 3]);
        }
        // Subtle stratified winter snow-cloud bands (soft horizontal haze, never harsh ovals)
        for (let i = 0; i < 6; i++) {
          const cy = 22 + i * 24;
          const cx = Math.floor(hash2(i, 29, seed) * (w - 140));
          const cw = 120 + (i % 3) * 56;
          paintSurface(P, shapeRect(cx, cy, cw, 5), formFlat(), { ramp: RAMPS.SKY_NIGHT, body: 2, occ: 0 }, { z: 1.0 });
          paintSurface(P, shapeRect(cx + 18, cy - 3, cw - 36, 3), formFlat(), { ramp: RAMPS.SKY_NIGHT, body: 3, occ: 0 }, { z: 1.0 });
        }
      },
    },

    /* ---- STAGE 2: BG2 — MOUNT ROYAL, LIT CROSS & MONTREAL SKYLINE ---- */
    {
      name: 'bg2_skyline',
      paint(ctx) {
        const P = ctx.layers.bg2;
        const w = P.w, h = P.h;
        const z = stack.planes[1].z;
        const det = stack.planes[1].detail;

        // Distant Mount Royal silhouette & glowing cross beacon
        const ridge = shapePoly([
          [0, h], [0, 184], [w * 0.14, 152], [w * 0.30, 162], [w * 0.45, 128],
          [w * 0.62, 148], [w * 0.80, 138], [w, 158], [w, h],
        ]);
        paintSurface(P, ridge, formFlat(), { ramp: RAMPS.CONCRETE, body: 1, detail: det, occ: 0 }, { z });
        const crossX = Math.round(w * 0.45);
        paintSurface(P, shapeRect(crossX - 1, 108, 2, 22), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 86, occ: 0 }, { z: z - 0.004 });
        paintSurface(P, shapeRect(crossX - 5, 113, 10, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 86, occ: 0 }, { z: z - 0.004 });

        // Montreal downtown & Plateau distant roofline silhouettes
        let bx = 6;
        let idx = 0;
        while (bx < w - 18) {
          const bw = 26 + Math.floor(hash2(bx, 3, seed) * 30);
          const bh = 72 + Math.floor(hash2(bx, 9, seed) * 92);
          const topY = Math.round(h - 30 - bh);
          const isNightSide = bx < w * 0.70;
          paintSurface(P, shapeRect(bx, topY, bw, bh + 30), formPlane({ yaw: idx % 2 ? 10 : -10 }), {
            ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 12, seed: seed + idx }), detail: det, occ: 0,
          }, { z: z - 0.01 });
          if (idx % 4 === 1) {
            const sx = bx + (bw >> 1);
            paintSurface(P, shapeRect(sx, topY - 18, 1, 18), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: z - 0.012 });
            paintSurface(P, shapeRect(sx - 1, topY - 20, 3, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 120, occ: 0 }, { z: z - 0.014 });
          }
          if (isNightSide) {
            for (let wy = topY + 14; wy < h - 60; wy += 12) {
              const roll = hash2(bx, wy, seed + 19);
              if (roll > 0.62) {
                const warm = roll > 0.74;
                const bandW = Math.max(6, Math.floor((bw - 10) * 0.55));
                paintSurface(P, shapeRect(bx + 5, wy, bandW, 3), formFlat(), {
                  ramp: warm ? RAMPS.BRASS : RAMPS.COBALT, body: 3, emis: warm ? 72 : 52, occ: 0,
                }, { z: z - 0.015 });
              }
            }
          }
          bx += bw + 8;
          idx++;
        }
      },
    },

    /* ---- STAGE 3: BG1 — MONTREAL BRICK TRIPLEXES, SNOWY BALCONIES & MAPLES ---- */
    {
      name: 'bg1_midground',
      paint(ctx) {
        const P = ctx.layers.bg1;
        const w = P.w, h = P.h;
        const z = stack.planes[0].z;
        const det = stack.planes[0].detail;

        // Classic Montreal Plateau / Mile End brick triplex row across the city!
        for (let bx = 8; bx < w; bx += 118) {
          const bw = 86 + Math.floor(hash2(bx, 12, seed) * 20);
          const topY = 148 + Math.floor(hash2(bx, 22, seed) * 28);
          const useBrick = ((bx / 118) | 0) % 2 === 0;
          paintSurface(P, shapeRect(bx, topY, bw, h - topY), formFlat(), {
            ramp: useBrick ? RAMPS.BRICK : RAMPS.CONCRETE, body: 1, pattern: patternOf('panels', { cell: 16, seed: bx }), detail: det, occ: 0,
          }, { z });
          // Snow-capped Montreal flat roof cornice
          paintSurface(P, shapeRect(bx - 3, topY - 4, bw + 6, 5), formPlane({ pitch: 55 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: z - 0.005 });
          // Glowing residential apartment windows & wrought-iron balconies
          for (let ly = topY + 18; ly < h - 42; ly += 32) {
            for (let wx = bx + 10; wx < bx + bw - 18; wx += 24) {
              const lit = hash2(wx, ly, seed + 31) > 0.38;
              paintSurface(P, shapeRect(wx, ly, 12, 18), formFlat(), {
                ramp: lit ? RAMPS.BRASS : RAMPS.STEEL, body: lit ? 3 : 0, emis: lit ? 68 : 0, occ: 0,
              }, { z: z - 0.006 });
              paintSurface(P, shapeRect(wx + 5, ly, 2, 18), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.007 });
            }
            // Iron balcony rail + snow line
            paintSurface(P, shapeRect(bx + 6, ly + 17, bw - 12, 3), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.008 });
            paintSurface(P, shapeRect(bx + 6, ly + 16, bw - 12, 1), formFlat(), { ramp: RAMPS.SNOW, body: 3, occ: 0 }, { z: z - 0.009 });
          }
        }
        // Bare winter Montreal maples & courtyard birches dusted with snow
        for (let tx = 98; tx < w; tx += 144) {
          paintSurface(P, shapeRect(tx, 146, 5, h - 146), formRound({ of: 'cylinder', box: [tx, 146, 5, h - 146] }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapePoly([[tx + 2, 182], [tx - 24, 152], [tx - 21, 150], [tx + 3, 178]]), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapePoly([[tx + 3, 166], [tx + 28, 134], [tx + 30, 137], [tx + 4, 170]]), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapeRect(tx - 22, 150, 12, 2), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: z - 0.011 });
          paintSurface(P, shapeRect(tx + 14, 136, 14, 2), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: z - 0.011 });
        }
      },
    },

    /* ---- STAGE 4: PLAY PLANE — 4 CONTRASTING MONTREAL ZONES ---- */
    {
      name: 'rooms_shell',
      paint(ctx) {
        const P = ctx.layers.surface;

        // ================================================================
        // ZONE I (x = 0..640): SLIAS 4F Office — Enclosed Warm Glass Cage
        // ================================================================
        paintSurface(P, shapeRect(0, 0, 640, 30), formPlane({ pitch: -50 }), {
          ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 48, seed: 3 }), occ: 255,
        }, { z: Z.SURFACE });
        const r1WinCut = shapeRect(354, 42, 176, 194);
        const r1Wall = shapeOp(shapeRect(0, 30, 640, FLOOR_Y - 30), r1WinCut, 'sub');
        paintSurface(P, r1Wall, formFlat(), {
          ramp: RAMPS.PLASTER, body: 2, pattern: patternOf('panels', { cell: 42, seed: 11 }), wear: 0.06, occ: 0,
        }, { z: Z.WALL });
        paintSurface(P, shapeRect(18, 30, 604, 4), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.WALL - 0.012 });
        paintSurface(P, shapeRect(24, 34, 310, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 105, occ: 0 }, { z: Z.WALL - 0.015 });
        paintSurface(P, shapeRect(0, 236, 640, FLOOR_Y - 236), formRidged(formFlat(), { along: 'v', period: 6, profile: 'round', depth: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, occ: 0,
        }, { z: Z.WALL - 0.01 });
        paintSurface(P, shapeRect(0, 234, 640, 3), formPlane({ pitch: 58 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.WALL - 0.012 });
        paintSurface(P, shapeRect(0, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(0, FLOOR_Y, 640, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.02, 16]], seed: 13 }), {
          ramp: RAMPS.WALNUT, body: 2, pattern: patternOf('boards', { cell: 12, along: 'u', seed: 13 }), light: { gloss: 0.42 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(0, FLOOR_Y, 640, 5), formPlane({ pitch: 64 }), {
          ramp: RAMPS.WALNUT, body: 3, light: { gloss: 0.5, receive: 0.72 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintSurface(P, shapeRect(238, FLOOR_Y + 4, 280, 16), formFlat(), {
          ramp: RAMPS.SLATE, body: 1, pattern: patternOf('tiles', { cell: 12, seed: 15 }), occ: 0,
        }, { z: Z.SURFACE - 0.005 });
        paintCurtainWallWindow(P, 350, 38, 184, 202, RAMPS.STEEL, 3, 2, { blindsH: 22, frost: true });

        // ================================================================
        // ZONE II (x = 640..1280): RUE SAINT-LAURENT — WIDE OPEN -9°C EXTERIOR!!
        // NO ceiling, NO enclosed back wall! Wide twilight Montreal sky above
        // storefronts, snowdrifts along the curb, and wet reflective black asphalt!
        // ================================================================
        // Salted winter concrete sidewalk curb + wet reflective black street asphalt
        paintSurface(P, shapeRect(640, FLOOR_Y, 640, 16), formRelief({ shape: shapeRect(640, FLOOR_Y, 640, 16), round: 2, bumps: [[0.016, 12]], seed: 24 }), {
          ramp: RAMPS.CONCRETE, body: 2, pattern: patternOf('panels', { cell: 32, seed: 24 }), light: { gloss: 0.62, reflect: 0.52 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(640, FLOOR_Y + 14, 640, 3), formPlane({ pitch: 58 }), {
          ramp: RAMPS.SNOW, body: 3, occ: 255,
        }, { z: Z.SURFACE - 0.004 });
        // Wet salted Montreal winter road reflecting amber streetlamps & emerald pharmacy cross!
        paintSurface(P, shapeRect(640, FLOOR_Y + 17, 640, WORLD_H - (FLOOR_Y + 17)), formRelief({ shape: shapeRect(640, FLOOR_Y + 17, 640, WORLD_H - (FLOOR_Y + 17)), round: 3, bumps: [[0.02, 16]], seed: 26 }), {
          ramp: RAMPS.STEEL, body: 0, pattern: patternOf('panels', { cell: 24, seed: 26 }), light: { gloss: 0.78, reflect: 0.72 }, occ: 255,
        }, { z: Z.SURFACE });
        // Snowbanks piled gently at street edges
        for (const [sx, sw] of [[650, 44], [818, 36], [976, 38], [1114, 34], [1246, 32]]) {
          paintSurface(P, shapeEllipse(sx + (sw >> 1), FLOOR_Y, sw >> 1, 7), formRound({ of: 'dome', box: [sx, FLOOR_Y - 7, sw, 14] }), {
            ramp: RAMPS.SNOW, body: 3, occ: 0,
          }, { z: Z.PROP - 0.006 });
        }

        // ================================================================
        // ZONE III (x = 1280..1920): RÉSIDENCE SAINT-VIATEUR
        // Warm care-residence corridor with a HUGE glass wall onto snowy courtyard!
        // ================================================================
        paintSurface(P, shapeRect(1280, 0, 640, 30), formPlane({ pitch: -50 }), {
          ramp: RAMPS.SLATE, body: 2, pattern: patternOf('panels', { cell: 48, seed: 30 }), occ: 255,
        }, { z: Z.SURFACE });
        // Wide UNOBSTRUCTED snowy courtyard glass window (x = 1484..1686, y = 42..234)!
        const r3CourtyardCut = shapeRect(1484, 42, 202, 192);
        const r3Wall = shapeOp(shapeRect(1280, 30, 640, FLOOR_Y - 30), r3CourtyardCut, 'sub');
        paintSurface(P, r3Wall, formFlat(), {
          ramp: RAMPS.CREAM, body: 2, pattern: patternOf('panels', { cell: 38, seed: 31 }), wear: 0.08, occ: 0,
        }, { z: Z.WALL });
        // Warm oak institutional chair rail & protective lower paneling
        paintSurface(P, shapeRect(1280, 236, 640, FLOOR_Y - 236), formRidged(formFlat(), { along: 'v', period: 10, profile: 'round', depth: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, occ: 0,
        }, { z: Z.WALL - 0.01 });
        paintSurface(P, shapeRect(1280, 234, 640, 4), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.WALL - 0.012 });
        // Warm overhead residence corridor linear fixtures
        for (const fx of [1380, 1790]) {
          paintSurface(P, shapeRect(fx - 42, 34, 84, 4), formBevel(shapeRect(fx - 42, 34, 84, 4), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(fx - 38, 38, 76, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 108, occ: 0 }, { z: Z.PROP - 0.01 });
        }
        // Polished warm institutional linoleum corridor floor
        paintSurface(P, shapeRect(1280, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(1280, FLOOR_Y, 640, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.016, 14]], seed: 33 }), {
          ramp: RAMPS.PLASTER, body: 2, pattern: patternOf('tiles', { cell: 20, seed: 33 }), light: { gloss: 0.44 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(1280, FLOOR_Y, 640, 5), formPlane({ pitch: 62 }), {
          ramp: RAMPS.CREAM, body: 3, light: { gloss: 0.48 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintCurtainWallWindow(P, 1480, 38, 210, 200, RAMPS.WALNUT, 3, 2, { frost: true, sillRamp: RAMPS.CREAM });

        // ================================================================
        // ZONE IV (x = 1920..2560): ROOM 4E SUNLIT CORNER -> OPEN SNOWY DUPLEX PORCH!
        // Left half (1920..2276): Warm daylight Room 4E (corkboard, radiator, sunlit sill)
        // Right half (2276..2560): WIDE OPEN MONTREAL DAWN SKY, brick duplex facade,
        // warm glowing kitchen window with steaming kettle, snowy wooden porch & steps!
        // ================================================================
        // Ceiling slab ONLY over interior Room 4E (1920..2276)
        paintSurface(P, shapeRect(1920, 0, 356, 30), formPlane({ pitch: -50 }), {
          ramp: RAMPS.CREAM, body: 2, pattern: patternOf('panels', { cell: 42, seed: 40 }), occ: 255,
        }, { z: Z.SURFACE });
        const r4WinCut = shapeRect(2084, 44, 152, 174);
        const r4Wall = shapeOp(shapeRect(1920, 30, 356, FLOOR_Y - 30), r4WinCut, 'sub');
        paintSurface(P, r4Wall, formFlat(), {
          ramp: RAMPS.CREAM, body: 3, pattern: patternOf('panels', { cell: 42, seed: 41 }), wear: 0.04, occ: 0,
        }, { z: Z.WALL });
        paintSurface(P, shapeRect(1920, 286, 356, 18), formFlat(), { ramp: RAMPS.PLASTER, body: 4, occ: 0 }, { z: Z.WALL - 0.01 });
        paintCurtainWallWindow(P, 2080, 40, 160, 182, RAMPS.WALNUT, 3, 2, { frost: true, sillRamp: RAMPS.CREAM });
        // Interior pale hardwood floor (1920..2276)
        paintSurface(P, shapeRect(1920, FLOOR_Y, 356, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(1920, FLOOR_Y, 356, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.016, 14]], seed: 43 }), {
          ramp: RAMPS.WALNUT, body: 3, pattern: patternOf('boards', { cell: 12, along: 'u', seed: 43 }), light: { gloss: 0.34 }, occ: 255,
        }, { z: Z.SURFACE });

        // Exterior Montreal Duplex Cutaway Wall & Storm Door Threshold at x = 2276!
        paintSurface(P, shapeRect(2272, 18, 12, 134), formBevel(shapeRect(2272, 18, 12, 134), { width: 2 }), {
          ramp: RAMPS.BRICK, body: 2, occ: OCC_CAST,
        }, { z: Z.PROP - 0.015 });
        // Wooden porch roof overhang jutting slightly over door (2276..2346) capped with fresh snow!
        paintSurface(P, shapePoly([[2274, 118], [2348, 130], [2348, 138], [2274, 130]]), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: OCC_CAST }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapePoly([[2274, 114], [2348, 126], [2348, 131], [2274, 119]]), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });
        // Glowing yellow porch bulb beneath overhang
        paintSurface(P, shapeRect(2306, 136, 6, 7), formRound({ of: 'dome', box: [2306, 136, 6, 7] }), { ramp: RAMPS.BRASS, body: 4, emis: 155, occ: 0 }, { z: Z.PROP - 0.018 });
        // Half-open wooden screen door framing threshold
        paintSurface(P, shapeRect(2276, 150, 10, FLOOR_Y - 150), formBevel(shapeRect(2276, 150, 10, FLOOR_Y - 150), { width: 1 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });

        // Snowy Exterior Montreal Brick Duplex Wing (2284..2456, y = 120..304) with OPEN DAWN SKY ABOVE!
        paintSurface(P, shapeRect(2284, 124, 168, FLOOR_Y - 124), formFlat(), {
          ramp: RAMPS.BRICK, body: 2, pattern: patternOf('panels', { cell: 18, seed: 47 }), wear: 0.14, occ: 0,
        }, { z: Z.WALL });
        // Thick snow ledge along brick roof cornice (y = 118..126)
        paintSurface(P, shapeRect(2282, 118, 174, 8), formPlane({ pitch: 55 }), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.WALL - 0.01 });
        // WARM GLOWING AMBER KITCHEN WINDOW (x = 2324..2416, y = 148..216) — steaming kettle silhouette inside!
        paintSurface(P, shapeRect(2320, 144, 100, 76), formBevel(shapeRect(2320, 144, 100, 76), { width: 3 }), { ramp: RAMPS.CREAM, body: 4, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2326, 150, 88, 64), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 118, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(2326, 150, 88, 22), formFlat(), { ramp: RAMPS.ORANGE, body: 3, emis: 86, occ: 0 }, { z: Z.PROP - 0.006 });
        // Window wooden sash crossbars + snow on outer sill
        paintSurface(P, shapeRect(2368, 150, 4, 64), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(2326, 180, 88, 4), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(2318, 217, 104, 5), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.015 });
        // Dark kettle silhouette on kitchen sill inside warm glowing window!
        paintSurface(P, shapeRect(2344, 198, 14, 14), formRound({ of: 'cylinder', box: [2344, 198, 14, 14] }), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapePoly([[2344, 208], [2338, 200], [2341, 200], [2344, 205]]), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapeRect(2361, 204, 6, 8), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP - 0.009 });

        // Iconic Montreal Exterior Wooden Porch Deck, Iron Balustrade & Snowy Steps (2276..2560)!
        paintSurface(P, shapeRect(2276, FLOOR_Y, 284, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(2276, FLOOR_Y, 284, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.02, 12]], seed: 49 }), {
          ramp: RAMPS.SNOW, body: 3, pattern: patternOf('boards', { cell: 14, along: 'u', seed: 49 }), light: { gloss: 0.32 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(2276, FLOOR_Y, 284, 5), formPlane({ pitch: 64 }), {
          ramp: RAMPS.SNOW, body: 4, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        // Wrought-iron Montreal porch balustrade running along far edge (x = 2448..2554)
        paintSurface(P, shapeRect(2448, 260, 108, 4), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.004 });
        paintSurface(P, shapeRect(2448, 258, 108, 2), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.005 });
        for (let rx = 2452; rx <= 2552; rx += 10) {
          paintSurface(P, shapeRect(rx, 264, 2, 40), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.004 });
        }

        // Architectural thresholds ONLY between indoor/outdoor transitions (clean, never blocking streets!)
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
        // ZONE I PROPS (SLIAS 4F Office — The Kettle, The Doorway, The Drawer)
        // ================================================================
        // 0) Open Office Doorway on far left (x = 20..68, y = 138..304) with warm hallway light
        paintSurface(P, shapeRect(20, 138, 48, 166), formBevel(shapeRect(20, 138, 48, 166), { width: 3 }), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP + 0.02 });
        paintSurface(P, shapeRect(25, 144, 38, 160), formFlat(), { ramp: RAMPS.BRASS, body: 2, emis: 46, occ: 0 }, { z: Z.PROP + 0.015 });
        paintSurface(P, shapeRect(56, 224, 5, 3), formFlat(), { ramp: RAMPS.BRASS, body: 4, occ: 0 }, { z: Z.PROP - 0.005 });

        // 1) Suspended Pendant above desk
        paintSurface(P, shapeRect(298, 30, 1, 42), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(378, 30, 1, 42), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(290, 72, 96, 5), formBevel(shapeRect(290, 72, 96, 5), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(294, 77, 88, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 124, occ: 0 }, { z: Z.PROP - 0.015 });

        // 2) Walnut Archive Shelving (x = 82..216, y = 48..304)
        paintSurface(P, shapeRect(82, 48, 134, 256), formBevel(shapeRect(82, 48, 134, 256), { width: 3 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP + 0.02 });
        const shelfYs = [58, 98, 138, 178, 218, 258];
        shelfYs.forEach((sy, idx) => {
          paintSurface(P, shapeRect(88, sy, 122, 34), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP + 0.015 });
          paintSurface(P, shapeRect(90, sy, 118, 1), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 70, occ: 0 }, { z: Z.PROP + 0.01 });
          paintBookRow(P, 91, sy + 2, 116, 32, 200 + idx * 17, idx === 2 ? 9 : -1);
          paintSurface(P, shapeRect(86, sy + 34, 126, 4), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        });

        // 3) Framed Statistical Distribution Chart on Wall (x = 228..336, y = 86..154)
        paintSurface(P, shapeRect(228, 86, 108, 68), formBevel(shapeRect(228, 86, 108, 68), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(232, 90, 100, 60), formFlat(), { ramp: RAMPS.SLATE, body: 1, emis: 16, occ: 0 }, { z: Z.PROP - 0.005 });
        for (let cx = 0; cx < 48; cx++) {
          const tt = (cx - 24) / 11;
          const cy = Math.round(136 - Math.exp(-tt * tt * 0.5) * 30);
          P.brush({ z: Z.PROP - 0.01, occ: 0, emis: 92 });
          P.put(242 + cx, cy, cx > 38 ? RAMPS.VERMILION[4] : RAMPS.TEAL[4]);
        }
        paintSurface(P, shapeRect(240, 138, 54, 1), formFlat(), { ramp: RAMPS.TEAL, body: 3, emis: 55, occ: 0 }, { z: Z.PROP - 0.009 });

        // 4) Tea Console + Electric Kettle + TWO Ceramic Mugs (x = 242..294, y = 262..304)
        paintSurface(P, shapeRect(242, 262, 52, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(246, 267, 3, 37), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(287, 267, 3, 37), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(253, 259, 20, 3), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(267, 260, 4, 1), formFlat(), { ramp: RAMPS.ORANGE, body: 4, emis: 120, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(256, 241, 15, 18), formRound({ of: 'cylinder', box: [256, 241, 15, 18] }), { ramp: RAMPS.STEEL, body: 4, light: { gloss: 0.78 }, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapePoly([[256, 253], [249, 243], [252, 243], [256, 249]]), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(271, 244, 4, 11), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        // Two mismatched mugs beside the kettle (Isaac's + Hana's!)
        paintSurface(P, shapeRect(277, 254, 7, 8), formRound({ of: 'cylinder', box: [277, 254, 7, 8] }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(286, 255, 6, 7), formRound({ of: 'cylinder', box: [286, 255, 6, 7] }), { ramp: RAMPS.BOOK_BLUE, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });

        // 5) Walnut Desk, Obituary Draft & Ajar Upper Drawer (참집 stack)
        paintSurface(P, shapeRect(302, 252, 154, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(344, 251, 66, 3), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(308, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(408, 258, 42, 46), formBevel(shapeRect(408, 258, 42, 46), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(412, 263, 34, 14), formBevel(shapeRect(412, 263, 34, 14), { width: 2 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(416, 259, 18, 5), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 20, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(424, 259, 2, 5), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(352, 246, 48, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(386, 248, 6, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 24, occ: 0 }, { z: Z.PROP - 0.022 });
        stampSprite(ctx, buildModernistDeskLampSprite(), { x: 320, y: 254, layer: 'surface', z: Z.PROP - 0.02 });
        stampSprite(ctx, buildModernistLoungeChairSprite(), { x: 488, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.01 });
        stampSprite(ctx, buildMinimalistCoatStandSprite(), { x: 544, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.012 });

        // 6) Zurich Symposium Programme Vitrine (x = 562..608, y = 104..172)
        paintSurface(P, shapeRect(562, 104, 46, 68), formBevel(shapeRect(562, 104, 46, 68), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(566, 108, 38, 60), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 16, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(571, 116, 28, 4), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 126, 24, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 134, 18, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 152, 16, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });

        // ================================================================
        // ZONE II LANDMARKS — OPEN -9°C MONTREAL WINTER STREET (x = 640..1280)
        // ================================================================
        // Streetlamps towering into open twilight sky
        paintStreetLamp(P, 672, 66);
        paintStreetLamp(P, 996, 66);

        // 1) JEAN-TALON MARKET WINTER FRUIT STALL (x = 682..804, y = 174..304)
        // Timber awning poles
        paintSurface(P, shapeRect(688, 198, 4, 106), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(794, 198, 4, 106), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        // Striped oxblood & cream canvas market awning topped with snow!
        for (let i = 0; i < 8; i++) {
          paintSurface(P, shapeRect(682 + i * 15, 178, 15, 22), formPlane({ pitch: 38 }), {
            ramp: i % 2 ? RAMPS.OXBLOOD : RAMPS.CREAM, body: 3, occ: OCC_CAST,
          }, { z: Z.PROP - 0.01 });
        }
        paintSurface(P, shapeRect(682, 173, 120, 6), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });
        // Warm hanging market bulb under awning
        paintSurface(P, shapeRect(741, 200, 2, 12), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(739, 212, 6, 6), formRound({ of: 'dome', box: [739, 212, 6, 6] }), { ramp: RAMPS.BRASS, body: 4, emis: 155, occ: 0 }, { z: Z.PROP - 0.014 });
        // Wooden trestle counter + crates of Rougemont Bartlett pears + split brown paper bag!
        paintSurface(P, shapeRect(692, 258, 102, 46), formBevel(shapeRect(692, 258, 102, 46), { width: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, pattern: patternOf('boards', { cell: 10, along: 'u', seed: 202 }), occ: 0,
        }, { z: Z.PROP });
        for (let k = 0; k < 8; k++) {
          paintSurface(P, shapeEllipse(704 + k * 9, 253, 4, 5), formRound({ of: 'dome', box: [700 + k * 9, 248, 8, 10] }), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });
        }
        // Small wooden sign + damp paper bag
        paintSurface(P, shapeRect(778, 242, 14, 16), formFlat(), { ramp: RAMPS.WALNUT, body: 4, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(710, 232, 34, 14), formBevel(shapeRect(710, 232, 34, 14), { width: 1 }), { ramp: RAMPS.SLATE, body: 0, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(714, 237, 26, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });

        // 2) PHARMACIE SAINT-LAURENT STOREFRONT (x = 846..968, y = 122..304)
        // Warm Montreal red-brick facade stopping at y=122 so wide twilight sky opens above!
        paintSurface(P, shapeRect(846, 122, 122, 182), formBevel(shapeRect(846, 122, 122, 182), { width: 2 }), {
          ramp: RAMPS.BRICK, body: 2, pattern: patternOf('panels', { cell: 16, seed: 215 }), occ: 0,
        }, { z: Z.WALL });
        paintSurface(P, shapeRect(843, 117, 128, 6), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.WALL - 0.008 });
        // Illuminated emerald pharmacy sign fascia + glowing green neon cross!
        paintSurface(P, shapeRect(852, 134, 110, 18), formBevel(shapeRect(852, 134, 110, 18), { width: 1 }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(858, 140, 68, 5), formFlat(), { ramp: RAMPS.EMERALD, body: 4, emis: 132, occ: 0 }, { z: Z.PROP - 0.01 });
        // Glowing emerald-green neon pharmacy cross hanging off right corner (x = 958, y = 148)
        paintSurface(P, shapeRect(962, 146, 6, 22), formFlat(), { ramp: RAMPS.EMERALD, body: 4, emis: 155, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(954, 154, 22, 6), formFlat(), { ramp: RAMPS.EMERALD, body: 4, emis: 155, occ: 0 }, { z: Z.PROP - 0.014 });
        // Warm lit pharmacy display window & prescription counter silhouettes inside!
        paintSurface(P, shapeRect(856, 166, 64, 96), formBevel(shapeRect(856, 166, 64, 96), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(860, 170, 56, 88), formFlat(), { ramp: RAMPS.EMERALD, body: 2, emis: 66, occ: 0 }, { z: Z.PROP - 0.006 });
        paintSurface(P, shapeRect(864, 184, 48, 3), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 48, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(864, 206, 48, 3), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 48, occ: 0 }, { z: Z.PROP - 0.008 });
        // Pharmacy glass door (x = 926..960)
        paintSurface(P, shapeRect(926, 174, 34, 130), formBevel(shapeRect(926, 174, 34, 130), { width: 2 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(931, 182, 24, 68), formFlat(), { ramp: RAMPS.BRASS, body: 3, emis: 62, occ: 0 }, { z: Z.PROP - 0.006 });
        paintSurface(P, shapeRect(936, 226, 14, 7), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 112, occ: 0 }, { z: Z.PROP - 0.01 });

        // 3) GARE D'AUTOCARS / STM GLASS BUS SHELTER & ILLUMINATED ROUTE BOARD (x = 984..1108, y = 148..304)
        paintSurface(P, shapeRect(984, 148, 124, 8), formBevel(shapeRect(984, 148, 124, 8), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: OCC_CAST }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(984, 144, 124, 5), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(988, 156, 4, 148), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1100, 156, 4, 148), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        // Translucent frosted glass back panel + illuminated departure/branch board (animated in main.js!)
        paintSurface(P, shapeRect(994, 162, 104, 108), formFlat(), { ramp: RAMPS.SLATE, body: 1, emis: 18, occ: 0 }, { z: Z.PROP + 0.01 });
        paintSurface(P, shapeRect(1002, 168, 88, 68), formBevel(shapeRect(1002, 168, 88, 68), { width: 2 }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.004 });
        // Cold wooden transit bench
        paintSurface(P, shapeRect(1004, 276, 82, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.006 });
        paintSurface(P, shapeRect(1012, 281, 4, 23), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1076, 281, 4, 23), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });

        // 4) SLIAS REMOTE PUBLIC ARCHIVE KIOSK / K-0.9999 QUERY BOOTH (x = 1138..1238, y = 148..304)
        paintSurface(P, shapeRect(1138, 148, 100, 156), formBevel(shapeRect(1138, 148, 100, 156), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 20, seed: 240 }), light: { gloss: 0.55 }, occ: 0,
        }, { z: Z.PROP });
        paintSurface(P, shapeRect(1136, 143, 104, 6), formFlat(), { ramp: RAMPS.SNOW, body: 4, occ: 0 }, { z: Z.PROP - 0.012 });
        // Vertical cobalt coolant/status light rails flanking the street terminal
        paintSurface(P, shapeRect(1142, 156, 3, 140), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 112, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1231, 156, 3, 140), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 96, occ: 0 }, { z: Z.PROP - 0.012 });
        // Illuminated cobalt K-0.9999 screen + angled keyboard shelf
        paintSurface(P, shapeRect(1152, 168, 72, 54), formBevel(shapeRect(1152, 168, 72, 54), { width: 2 }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(1156, 172, 64, 46), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 118, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1154, 232, 68, 8), formPlane({ pitch: 52 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        // Pulsing vermilion unsigned v4.2 status lamp
        paintSurface(P, shapeRect(1214, 158, 6, 5), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 148, occ: 0 }, { z: Z.PROP - 0.016 });

        // ================================================================
        // ZONE III PROPS (Résidence Saint-Viateur Corridor & Courtyard)
        // ================================================================
        // 1) Residence Wall Notice Board behind Mina's table (x = 1306..1444, y = 78..164)
        paintSurface(P, shapeRect(1306, 78, 138, 86), formBevel(shapeRect(1306, 78, 138, 86), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1311, 83, 128, 76), formFlat(), { ramp: RAMPS.CREAM, body: 2, occ: 0 }, { z: Z.PROP - 0.005 });
        const notices = [
          [1318, 90, 26, 28, RAMPS.PAPER], [1354, 88, 28, 30, RAMPS.PAPER],
          [1392, 92, 36, 26, RAMPS.CREAM], [1324, 124, 30, 26, RAMPS.PAPER],
          [1368, 126, 26, 24, RAMPS.TEAL],  [1404, 124, 26, 28, RAMPS.PAPER],
        ];
        for (const [cx, cy, cw, ch, cr] of notices) {
          paintSurface(P, shapeRect(cx, cy, cw, ch), formFlat(), { ramp: cr, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
          paintSurface(P, shapeRect(cx + (cw >> 1) - 1, cy + 2, 3, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 70, occ: 0 }, { z: Z.PROP - 0.012 });
        }

        // 2) Mina Seo's Visitor / Audit Table (x = 1326..1468, y = 252..304)
        paintSurface(P, shapeRect(1326, 252, 142, 6), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1332, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1456, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        // Mina's glowing cyan laptop + Draft 7 printout + coffee mug
        paintSurface(P, shapeRect(1334, 222, 38, 24), formBevel(shapeRect(1334, 222, 38, 24), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(1337, 225, 32, 18), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 116, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(1384, 246, 40, 6), formPlane({ pitch: 55 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(1390, 248, 24, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(1432, 241, 10, 11), formRound({ of: 'cylinder', box: [1432, 241, 10, 11] }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.016 });

        // 3) Clinical Voice & Semantic Scope Monitor cleanly mounted on right wall (x = 1706..1872, y = 62..166)
        paintSurface(P, shapeRect(1706, 62, 166, 104), formBevel(shapeRect(1706, 62, 166, 104), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.5 }, occ: 0,
        }, { z: Z.PROP - 0.004 });
        paintSurface(P, shapeRect(1712, 68, 154, 92), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(1720, 161, 20, 3), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 92, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1840, 161, 20, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 96, occ: 0 }, { z: Z.PROP - 0.012 });

        // 4) Residence Visitor Log Podium & Locked Records Cabinet (x = 1754..1826, y = 186..304)
        paintSurface(P, shapeRect(1754, 186, 72, 118), formBevel(shapeRect(1754, 186, 72, 118), { width: 3 }), {
          ramp: RAMPS.WALNUT, body: 2, occ: 0,
        }, { z: Z.PROP });
        // Open visitor sign-in ledger resting on top (Dec 3 M. Seo!)
        paintSurface(P, shapeRect(1764, 180, 50, 7), formPlane({ pitch: 52 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        for (let dy = 196; dy <= 274; dy += 26) {
          paintSurface(P, shapeRect(1762, dy, 56, 20), formBevel(shapeRect(1762, dy, 56, 20), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(1780, dy + 4, 18, 4), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
          paintSurface(P, shapeRect(1782, dy + 12, 14, 3), formFlat(), { ramp: RAMPS.STEEL, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        }

        // ================================================================
        // ZONE IV PROPS (Room 4E Sunlit Corner + Snowy Montreal Duplex Porch)
        // ================================================================
        // 1) Hana's Dictionary Errata Corkboard (x = 1962..2062, y = 104..198)
        paintSurface(P, shapeRect(1962, 104, 100, 94), formBevel(shapeRect(1962, 104, 100, 94), { width: 2 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1967, 109, 90, 84), formFlat(), { ramp: RAMPS.WALNUT, body: 4, occ: 0 }, { z: Z.PROP - 0.005 });

        // 2) Cast-Iron Radiator under Room 4E Window (x = 2088..2236, y = 246..304)
        paintSurface(
          P,
          shapeRect(2088, 246, 148, 54),
          formRidged(formFlat(), { along: 'v', period: 9, profile: 'round', depth: 3 }),
          { ramp: RAMPS.CREAM, body: 3, light: { gloss: 0.35 }, occ: 0 },
          { z: Z.PROP - 0.005 }
        );
        paintSurface(P, shapeRect(2080, 286, 8, 6), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });

        // 3) Deep Sunlit Sill — TWO UNMATCHED NOTEBOOKS + White Mug + Six 2B Cedar Pencils!
        paintSurface(P, shapeRect(2074, 220, 174, 7), formPlane({ pitch: 60 }), { ramp: RAMPS.CREAM, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2086, 204, 13, 16), formRound({ of: 'cylinder', box: [2086, 204, 13, 16] }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.015 });
        // Hana's sage-green lexicographer notebook (definitions without headwords)
        paintSurface(P, shapeRect(2106, 211, 32, 9), formBevel(shapeRect(2106, 211, 32, 9), { width: 1 }), { ramp: RAMPS.BOOK_SAGE, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });
        // Isaac's navy notebook (headwords without definitions)
        paintSurface(P, shapeRect(2142, 212, 30, 8), formBevel(shapeRect(2142, 212, 30, 8), { width: 1 }), { ramp: RAMPS.BOOK_BLUE, body: 2, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(2154, 212, 3, 8), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        // Six 2B cedar pencils shaved to 14-degree cones
        for (let s = 0; s < 6; s++) {
          const sx = 2180 + s * 10;
          const sh = 9 + s * 2;
          paintSurface(P, shapeRect(sx, 220 - sh, 3, sh), formRound({ of: 'cylinder', box: [sx, 220 - sh, 3, sh] }), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.PROP - 0.018 });
          paintSurface(P, shapeRect(sx, 217, 3, 3), formFlat(), { ramp: RAMPS.OXBLOOD, body: 3, occ: 0 }, { z: Z.PROP - 0.019 });
          paintSurface(P, shapeRect(sx + 1, 220 - sh - 3, 1, 3), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.021 });
        }

        // 4) Iconic Burnt-Orange Plastic Chair beside Hana's bed/window
        stampSprite(ctx, buildPlasticChairSprite(), { x: 2224, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.01 });

        // 5) Wooden Porch Table outside the warm kitchen window holding Sheet 10 (x = 2320..2414, y = 252..304)
        paintSurface(P, shapeRect(2320, 252, 94, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2326, 258, 5, 46), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2403, 258, 5, 46), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        // Sheet 10 facsimile paper + 2B cedar pencil resting beside it
        paintSurface(P, shapeRect(2342, 246, 48, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, emis: 26, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(2354, 248, 22, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.022 });
        paintSurface(P, shapeRect(2394, 249, 14, 2), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });

        // 6) Brass SLIAS Dispatch Box / Countersignature Plinth at Porch Steps Edge (x = 2474..2530, y = 242..304)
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
        bakeOcclusion(ctx.layers.surface, { radius: 6, strength: 0.48 });
      },
    },

    /* ---- STAGE 7: SUBTLE FOREGROUND FRAMING (Never blocking open streets or porch!) ---- */
    {
      name: 'foreground_frame',
      paint(ctx) {
        const P = ctx.layers.fore;
        const z = 0.12;
        const w = P.w, h = P.h;
        // Soft bottom edge rail only + light side framing at far ends
        paintSurface(P, shapeRect(0, 0, 14, 52), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
        paintSurface(P, shapeRect(w - 14, 0, 14, 52), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
        paintSurface(P, shapeRect(0, h - 8, w, 8), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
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
