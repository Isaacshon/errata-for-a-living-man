// @ts-check
// world_rooms.js — Near-Future Montreal Institutional Noir Archive (2560 x 360)
// Setting: December 2026, Saint-Laurent Institute for Applied Statistics (SLIAS).
// High-density 640x360 pixel-cinema aesthetic combining neo-brutalist concrete,
// floor-to-ceiling smart-glass curtain walls, recessed linear LED coves, liquid-cooled
// server monoliths, OLED wall telemetry, and tactile analog artifacts (cotton cards,
// 2B graphite Sheet 10, shaved cedar pencils). 100% D3D11 FXC shader-lock compatible.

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
export const WORLD_W = 2560; // 4 rooms x 640 px
export const WORLD_H = 360;  // 45 tiles x 8 px
export const FLOOR_Y = 304;  // tile row 38 * 8 px

export const ROOMS = [
  { id: 'doc1', index: 0, x0: 0,    x1: 640,  spawnX: 118,  name: 'ROOM I · ISAAC DOH OFFICE (4F SLIAS)',    short: 'I · Office' },
  { id: 'doc2', index: 1, x0: 640,  x1: 1280, spawnX: 736,  name: 'ROOM II · SUB-BASEMENT RACK B-04',        short: 'II · Rack B-04' },
  { id: 'doc3', index: 2, x0: 1280, x1: 1920, spawnX: 1334, name: 'ROOM III · MINA SEO AUDIT LAB (02:51)',   short: 'III · Audit 19-B' },
  { id: 'doc4', index: 3, x0: 1920, x1: 2560, spawnX: 1986, name: 'ROOM IV · PLATEAU EAST WING (POST-1208)', short: 'IV · East Wing' },
];

export const INTERACTABLES = [
  // Room I — Isaac's 4F Near-Future Research Suite (x = 0..640)
  { id: 'r1-books',   room: 'doc1', x: 114,  y: 176, w: 164, h: 164, prompt: 'CLICK · 41-YR ARCHIVE & RIBBON',   action: 'books',    accent: 0xe6604c },
  { id: 'r1-board',   room: 'doc1', x: 280,  y: 120, w: 116, h: 72,  prompt: 'CLICK · PULSE 0.9999 MANIFOLD',    action: 'manifold', accent: 0x56aeb4 },
  { id: 'r1-kettle',  room: 'doc1', x: 266,  y: 256, w: 46,  h: 64,  prompt: 'CLICK · BOIL KETTLE (STEAM)',      action: 'kettle',   accent: 0xdceeff },
  { id: 'r1-desk',    room: 'doc1', x: 356,  y: 256, w: 96,  h: 68,  prompt: 'CLICK · TOGGLE SURPRISAL X-RAY',   action: 'xray',     accent: 0xffc478 },
  { id: 'r1-drawer',  room: 'doc1', x: 430,  y: 268, w: 46,  h: 52,  prompt: 'CLICK · INSPECT 참집 CARD (4.85b)', action: 'card',     accent: 0xe6604c },
  { id: 'r1-zurich',  room: 'doc1', x: 585,  y: 138, w: 50,  h: 72,  prompt: 'CLICK · VERIFY ZURICH ABSENTIA',   action: 'zurich',   accent: 0x7eb8e8 },
  // Room II — Sub-Basement Cryo-Vault & Rack B-04 (x = 640..1280)
  { id: 'r2-lto',     room: 'doc2', x: 762,  y: 204, w: 130, h: 180, prompt: 'CLICK · DISPATCH LTO-9 PICKER',    action: 'lto',      accent: 0x56aeb4 },
  { id: 'r2-rack',    room: 'doc2', x: 944,  y: 200, w: 104, h: 196, prompt: 'CLICK · SAMPLE v4.2 FORK (log₂3)', action: 'fork',     accent: 0xe6604c },
  { id: 'r2-screen',  room: 'doc2', x: 1086, y: 120, w: 144, h: 96,  prompt: 'CLICK · CYCLE OLED ALIBI FEED',    action: 'fork',     accent: 0x58a8e8 },
  { id: 'r2-console', room: 'doc2', x: 1136, y: 244, w: 136, h: 86,  prompt: 'CLICK · PULSE PROBABILITY LENS',   action: 'lens',     accent: 0x58a8e8 },
  // Room III — Mina's 02:51 Forensic Lab (x = 1280..1920)
  { id: 'r3-audit',   room: 'doc3', x: 1400, y: 246, w: 148, h: 92,  prompt: 'CLICK · DR. MINA SEO (TRACK CHG)', action: 'mina',     accent: 0x72c2d8 },
  { id: 'r3-scope',   room: 'doc3', x: 1586, y: 124, w: 188, h: 120, prompt: 'CLICK · CYCLE ENTROPY SCOPE',      action: 'scope',    accent: 0x82b8e2 },
  { id: 'r3-cabinet', room: 'doc3', x: 1731, y: 236, w: 68,  h: 130, prompt: 'CLICK · PROBE EVIDENCE VAULT',     action: 'cabinet',  accent: 0xe6604c },
  // Room IV — Plateau East Wing Daylight Annex (x = 1920..2560)
  { id: 'r4-seal',    room: 'doc4', x: 1920, y: 224, w: 46,  h: 144, prompt: 'CLICK · TEST HYDRAULIC AIRLOCK',   action: 'seal',     accent: 0xe6604c, alwaysReachable: true },
  { id: 'r4-board',   room: 'doc4', x: 2012, y: 152, w: 100, h: 96,  prompt: 'CLICK · HASH ERRATA ORACLE',       action: 'oracle',   accent: 0xe6604c },
  { id: 'r4-sill',    room: 'doc4', x: 2178, y: 216, w: 188, h: 108, prompt: 'CLICK · 6 CEDAR PENCILS (5.61b)',  action: 'sill',     accent: 0xf4eee0 },
  { id: 'r4-sheet10', room: 'doc4', x: 2402, y: 256, w: 98,  h: 72,  prompt: 'CLICK · STRIKE SHEET 10 (0.51)',   action: 'sheet10',  accent: 0xe6604c },
  { id: 'r4-sign',    room: 'doc4', x: 2500, y: 252, w: 62,  h: 82,  prompt: 'CLICK · COUNTERSIGN CASE 19-B',    action: 'countersign', accent: 0xffc478 },
];

/* --------------------------------------------------------------------------
   NEAR-FUTURE NOIR PALETTE (Neo-Brutalist Glass, Amber LED, Cryo-Cyan, Red)
   -------------------------------------------------------------------------- */
export const RAMPS = {
  SKY_NIGHT: rampFrom([0x050912, 0x0b1526, 0x13243e, 0x1f3a5c, 0x35587c, 0x5c82a6], 6),
  SKY_DAWN:  rampFrom([0x384d62, 0x627c92, 0x90a8b8, 0xc0d2dc, 0xe2eaee, 0xf5f8f8], 6),
  WALNUT:    rampFrom([0x140e0b, 0x291c15, 0x463022, 0x6a4934, 0x926a4e, 0xbc9372], 6),
  PLASTER:   rampFrom([0x1a1d22, 0x2e333b, 0x4a515c, 0x6e7682, 0x9aa2ad, 0xc8cfd8], 6),
  CONCRETE:  rampFrom([0x0e1218, 0x1a212c, 0x2c3645, 0x455366, 0x67788e, 0x90a2b8], 6),
  STEEL:     rampFrom([0x0a0e14, 0x151d28, 0x263242, 0x3f5064, 0x647a92, 0x94acc4], 6),
  SLATE:     rampFrom([0x10171d, 0x1e2a33, 0x32424f, 0x4d6272, 0x728a9c, 0x9eb6c6], 6),
  CREAM:     rampFrom([0x3a3935, 0x626059, 0x8e8b82, 0xbcb8ad, 0xe0ddd3, 0xf5f2ea], 6),
  PAPER:     rampFrom([0x5c554a, 0x8e8576, 0xc0b7a6, 0xe4ddd0, 0xfbf8f0], 5),
  BRASS:     rampFrom([0x38220a, 0x724814, 0xb27824, 0xe8b248, 0xffe48c], 5),
  COBALT:    rampFrom([0x081a30, 0x123a64, 0x1e66a0, 0x44a2e4, 0x96dcff], 5),
  TEAL:      rampFrom([0x082228, 0x124852, 0x207c88, 0x48bac4, 0x9cf0f4], 5),
  VERMILION: rampFrom([0x2e0808, 0x681410, 0xaa241a, 0xe64c3a, 0xff9484], 5),
  OXBLOOD:   rampFrom([0x1b0b0d, 0x3b161a, 0x62242a, 0x8c3a40, 0xb85e64], 5),
  EMERALD:   rampFrom([0x081f1a, 0x144438, 0x24725c, 0x48a888, 0x8ae0c0], 5),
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
  const fill = [0.10, 0.12, 0.17];
  const warmLit = mixRamps([RAMPS.WALNUT, RAMPS.PLASTER, RAMPS.CREAM], [hexToLinear(0xffbe68)], { fill, steps: 4 });
  const coolLit = mixRamps([RAMPS.CONCRETE, RAMPS.STEEL, RAMPS.SLATE], [hexToLinear(0x4cb6f4)], { fill, steps: 4 });
  const pal = buildPalette({ ramps: [...ALL_RAMPS, ...warmLit, ...coolLit], grey: 6 });
  registerPalette('errata', pal);
  return pal;
}

export function buildWorldGrid() {
  const cols = WORLD_W / 8; // 320
  const rows = WORLD_H / 8; // 45
  const floorRow = FLOOR_Y / 8; // 38
  const lines = [];
  for (let r = 0; r < rows; r++) lines.push((r >= floorRow ? '#' : '.').repeat(cols));
  return parseGrid(lines);
}

export function createArchiveStack() {
  return layerStack({
    planes: [
      { name: 'bg1', z: 0.68, parallax: 0.56, haze: 0.26, detail: 0.80 },
      { name: 'bg2', z: 0.86, parallax: 0.24, haze: 0.54, detail: 0.50 },
    ],
    near: 1,
    sky: true,
    haze: { color: 0x122034, to: 0.62 },
  });
}

/* --------------------------------------------------------------------------
   NEAR-FUTURE ARCHITECTURAL & PROP HELPERS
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
  // Sleek anodized aluminum architectural curtain-wall casing
  paintSurface(pb, shapeRect(x - 3, y - 3, w + 6, 5), formPlane({ pitch: -40 }), { ramp: frameRamp, body: 2, light: { gloss: 0.5 }, occ: OCC_CAST }, { z: Z.PROP - 0.01 });
  paintSurface(pb, shapeRect(x, y, w, bar), formBevel(shapeRect(x, y, w, bar), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x - 4, y + h - bar, w + 8, bar + 3), formPlane({ pitch: 60 }), { ramp: opts.sillRamp || frameRamp, body: 3, light: { gloss: 0.4 }, occ: 0 }, { z: Z.PROP - 0.01 });
  paintSurface(pb, shapeRect(x, y, bar, h), formBevel(shapeRect(x, y, bar, h), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + w - bar, y, bar, h), formBevel(shapeRect(x + w - bar, y, bar, h), { width: 1 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });

  // Slim dark-aluminum structural mullions
  for (let i = 1; i < mullionsX; i++) {
    const mx = Math.round(x + (w * i) / mullionsX);
    paintSurface(pb, shapeRect(mx - 2, y + bar, 3, h - bar * 2), formFlat(), { ramp: frameRamp, body: 1, light: { gloss: 0.45 }, occ: 0 }, { z: Z.PROP });
  }
  for (let j = 1; j < transomsY; j++) {
    const my = Math.round(y + (h * j) / transomsY);
    paintSurface(pb, shapeRect(x + bar, my - 1, w - bar * 2, 2), formFlat(), { ramp: frameRamp, body: 1, occ: 0 }, { z: Z.PROP });
  }
  // Partially lowered motorized micro-louver architectural blinds at top of window
  if (opts.blindsH) {
    for (let by = y + bar + 2; by < y + bar + opts.blindsH; by += 4) {
      paintSurface(pb, shapeRect(x + bar, by, w - bar * 2, 2), formPlane({ pitch: 30 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP - 0.008 });
    }
  }
  // Subtle smart-glass corner telemetry readout (temperature / time etched in cyan)
  if (opts.smartHud) {
    paintSurface(pb, shapeRect(x + w - 34, y + h - 22, 24, 2), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 82, occ: 0 }, { z: Z.PROP - 0.012 });
    paintSurface(pb, shapeRect(x + w - 28, y + h - 16, 18, 2), formFlat(), { ramp: RAMPS.TEAL, body: 3, emis: 64, occ: 0 }, { z: Z.PROP - 0.012 });
  }
  // Subtle frost along bottom glass edge
  if (opts.frost) {
    for (let i = 0; i < mullionsX; i++) {
      const px = Math.round(x + bar + (i * (w - bar * 2)) / mullionsX);
      const pw = Math.round((w - bar * 2) / mullionsX) - 3;
      paintSurface(pb, shapeRect(px, y + h - bar - 4, pw, 3), formFlat(), { ramp: RAMPS.SKY_DAWN, body: 4, emis: 16, occ: 0 }, { z: Z.PROP + 0.005 });
    }
  }
}

function paintArchitecturalBulkhead(pb, x, wallRamp, trimRamp, sealed = false) {
  // Neo-brutalist angled concrete & brushed-steel portal header (y = 0..146)
  paintSurface(pb, shapeRect(x - 16, 0, 32, 146), formBevel(shapeRect(x - 16, 0, 32, 146), { width: 4 }), {
    ramp: wallRamp, body: 2, pattern: patternOf('panels', { cell: 24, seed: x }), occ: OCC_CAST,
  }, { z: Z.PROP - 0.02 });
  // Chamfered steel lintel with subtle recessed LED strip
  paintSurface(pb, shapeRect(x - 20, 140, 40, 11), formPlane({ pitch: -40 }), { ramp: trimRamp, body: 2, light: { gloss: 0.5 }, occ: OCC_CAST }, { z: Z.PROP - 0.03 });
  paintSurface(pb, shapeRect(x - 14, 149, 28, 2), formFlat(), { ramp: sealed ? RAMPS.VERMILION : RAMPS.TEAL, body: 4, emis: 92, occ: 0 }, { z: Z.PROP - 0.032 });
  // Slim metallic doorway jambs (occ 0 so Reviewer walks cleanly through)
  paintSurface(pb, shapeRect(x - 14, 151, 5, FLOOR_Y - 151), formBevel(shapeRect(x - 14, 151, 5, FLOOR_Y - 151), { width: 1 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + 9, 151, 5, FLOOR_Y - 151), formBevel(shapeRect(x + 9, 151, 5, FLOOR_Y - 151), { width: 1 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  if (sealed) {
    // Biometric hydraulic airlock header & caution chevrons above Room IV
    paintSurface(pb, shapeRect(x - 22, 118, 44, 18), formBevel(shapeRect(x - 22, 118, 44, 18), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.55 }, occ: 0 }, { z: Z.PROP - 0.033 });
    for (let sx = x - 18; sx < x + 16; sx += 8) {
      paintSurface(pb, shapeRect(sx, 136, 4, 4), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.034 });
    }
  }
}

function buildModernistDeskLampSprite() {
  // Sleek near-future brushed-aluminum cantilevered LED architectural desk lamp
  const s = createSprite(36, 44, { z: Z.PROP - 0.02 });
  // Weighted dark-steel base + brass touch dimmer dot
  s.rect(4, 38, 16, 4, RAMPS.STEEL[2]);
  s.rect(6, 36, 12, 2, RAMPS.STEEL[3]);
  s.put(12, 37, RAMPS.BRASS[4]);
  // Slim angled brushed-aluminum arm
  for (let i = 0; i < 24; i++) {
    s.rect(10 - Math.round(i * 0.12), 36 - i, 2, 2, RAMPS.STEEL[3]);
    s.put(11 - Math.round(i * 0.12), 36 - i, RAMPS.STEEL[4]);
  }
  // Horizontal ultra-thin cantilevered LED blade head
  s.rect(6, 10, 26, 4, RAMPS.STEEL[2]);
  s.rect(7, 9, 24, 2, RAMPS.STEEL[4]);
  // Warm amber linear LED bar glowing underneath
  s.brush({ z: Z.PROP - 0.025, emis: 128 });
  s.rect(9, 14, 21, 2, RAMPS.BRASS[4]);
  s.brush({ z: Z.PROP - 0.02, emis: 0 });
  propOutline(s, 0x090b10, { sides: 'shadow', lightX: 0, lightY: -1 });
  return s;
}

function buildModernistLoungeChairSprite() {
  // Architectural molded walnut & charcoal-leather cantilever lounge chair (2026 executive suite)
  const s = createSprite(56, 66, { z: Z.PROP - 0.01 });
  // Brushed chrome pedestal base & swivel stem
  s.rect(10, 61, 36, 3, RAMPS.STEEL[3]);
  s.rect(25, 48, 6, 14, RAMPS.STEEL[2]);
  s.rect(27, 48, 2, 14, RAMPS.STEEL[4]);
  // Curved walnut outer shell
  s.rect(10, 10, 34, 38, RAMPS.WALNUT[2]);
  s.rect(12, 8, 30, 4, RAMPS.WALNUT[3]);
  // Ribbed charcoal-oxblood leather cushions
  s.rect(13, 13, 28, 24, RAMPS.COAT[2]);
  for (let ry = 18; ry <= 32; ry += 6) s.rect(14, ry, 26, 2, RAMPS.COAT[0]);
  s.rect(8, 36, 38, 12, RAMPS.COAT[2]);
  s.rect(10, 35, 34, 3, RAMPS.COAT[3]);
  // Sculpted matte-aluminum armrest loops
  s.rect(5, 28, 6, 16, RAMPS.STEEL[3]);
  s.rect(43, 28, 6, 16, RAMPS.STEEL[3]);
  propOutline(s, 0x090c12, { sides: 'shadow', lightX: -1, lightY: -1 });
  propRim(s, STEP_TONE, { lightX: -1, lightY: -1, steps: 1, shade: 1 });
  return s;
}

function buildMinimalistCoatStandSprite() {
  // Sleek anodized matte-steel coat stand holding Isaac's technical wool overcoat & umbrella
  const s = createSprite(38, 126, { z: Z.PROP - 0.015 });
  s.rect(8, 120, 22, 4, RAMPS.STEEL[2]);
  bandedCylinder(s, 17, 10, 4, 110, RAMPS.STEEL, { vertical: true, body: 2, lightX: -1 });
  s.rect(9, 18, 20, 2, RAMPS.STEEL[4]);
  // Hanging structured dark wool overcoat
  s.rect(6, 20, 18, 58, RAMPS.COAT[1]);
  s.rect(8, 19, 14, 54, RAMPS.COAT[2]);
  s.rect(12, 23, 3, 50, RAMPS.COAT[0]);
  s.rect(18, 25, 2, 46, RAMPS.COAT[3]);
  // Compact architectural black umbrella hooked on right
  s.rect(24, 56, 3, 64, RAMPS.STEEL[1]);
  s.rect(24, 52, 6, 3, RAMPS.STEEL[3]);
  propOutline(s, 0x080a10, { sides: 'shadow', lightX: -1, lightY: -1 });
  return s;
}

function buildPlasticChairSprite() {
  // Room IV iconic burnt-orange mid-century molded plastic chair with chrome wire legs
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
   BAKE THE 2560 x 360 NEAR-FUTURE MONTREAL ARCHIVE WORLD
   -------------------------------------------------------------------------- */
export function bakeArchiveWorld(grid, stack, seed = 19) {
  setFrame(VIEW_W, VIEW_H);

  const stages = [
    /* ---- STAGE 1: DITHERED WINTER TWILIGHT -> PALE MORNING SKY ---- */
    {
      name: 'sky',
      paint(ctx) {
        const P = ctx.layers.sky;
        const w = P.w, h = P.h;
        const splitX = Math.round(w * 0.56);
        ditherBands(P, 0, 0, splitX + 18, h, RAMPS.SKY_NIGHT, { seam: 14, kind: 'bayer4' });
        ditherBands(P, splitX - 18, 0, w - (splitX - 18), h, RAMPS.SKY_DAWN, { seam: 16, kind: 'bayer4' });
        for (let y = 0; y < h; y++) {
          const t = y / h;
          const nStep = Math.min(RAMPS.SKY_NIGHT.length - 1, Math.floor(t * RAMPS.SKY_NIGHT.length));
          const dStep = Math.min(RAMPS.SKY_DAWN.length - 1, Math.floor(t * RAMPS.SKY_DAWN.length));
          for (let x = splitX - 24; x < splitX + 24; x++) {
            const u = (x - (splitX - 24)) / 48;
            const col = ((x + y * 3) & 7) / 8 < u ? RAMPS.SKY_DAWN[dStep] : RAMPS.SKY_NIGHT[nStep];
            P.brush({ z: 1.0, occ: 0 });
            P.put(x, y, col);
          }
        }
        // High-altitude winter cloud bands catching city glow
        for (let i = 0; i < 11; i++) {
          const cx = Math.round(((i * 119 + 34) % w));
          const cy = 24 + (i % 4) * 24;
          const cw = 72 + (i % 4) * 28;
          const isDawn = cx > splitX - 10;
          const ramp = isDawn ? RAMPS.SKY_DAWN : RAMPS.SKY_NIGHT;
          paintSurface(P, shapeEllipse(cx, cy, cw >> 1, 7), formFlat(), { ramp, body: ramp.length - 2, occ: 0 }, { z: 1.0 });
          paintSurface(P, shapeEllipse(cx - 10, cy - 2, cw >> 2, 4), formFlat(), { ramp, body: ramp.length - 1, occ: 0 }, { z: 1.0 });
        }
      },
    },

    /* ---- STAGE 2: BG2 — NEAR-FUTURE MONTREAL GLASS TOWERS & MOUNT ROYAL ---- */
    {
      name: 'bg2_skyline',
      paint(ctx) {
        const P = ctx.layers.bg2;
        const w = P.w, h = P.h;
        const z = stack.planes[1].z;
        const det = stack.planes[1].detail;

        // Distant Mount Royal silhouette & glowing cross beacon
        const ridge = shapePoly([
          [0, h], [0, 186], [w * 0.14, 158], [w * 0.30, 168], [w * 0.46, 136],
          [w * 0.64, 156], [w * 0.82, 146], [w, 164], [w, h],
        ]);
        paintSurface(P, ridge, formFlat(), { ramp: RAMPS.CONCRETE, body: 1, detail: det, occ: 0 }, { z });
        const crossX = Math.round(w * 0.46);
        paintSurface(P, shapeRect(crossX - 1, 118, 2, 20), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 75, occ: 0 }, { z: z - 0.004 });
        paintSurface(P, shapeRect(crossX - 5, 123, 10, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 75, occ: 0 }, { z: z - 0.004 });

        // Elevated near-future REM transit viaduct running across mid-skyline
        paintSurface(P, shapeRect(0, h - 68, w, 6), formPlane({ pitch: 30 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: z - 0.006 });
        for (let vx = 18; vx < w; vx += 64) {
          paintSurface(P, shapeRect(vx, h - 62, 6, 62), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.006 });
          paintSurface(P, shapeRect(vx + 2, h - 67, 14, 2), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 72, occ: 0 }, { z: z - 0.007 });
        }

        // Sleek near-future Montreal glass-and-steel skyscrapers with vertical LED edges & antenna beacons
        let bx = 4;
        let idx = 0;
        while (bx < w - 18) {
          const bw = 28 + Math.floor(hash2(bx, 3, seed) * 32);
          const bh = 90 + Math.floor(hash2(bx, 9, seed) * 110);
          const topY = Math.round(h - 28 - bh);
          const isNightSide = bx < w * 0.72;
          // Angled modern chamfered tower crown
          if (idx % 3 === 0) {
            const crown = shapePoly([[bx, topY + 14], [bx + bw, topY], [bx + bw, topY + 14]]);
            paintSurface(P, crown, formFlat(), { ramp: RAMPS.STEEL, body: 2, detail: det, occ: 0 }, { z: z - 0.009 });
          }
          paintSurface(P, shapeRect(bx, topY + (idx % 3 === 0 ? 14 : 0), bw, bh + 28), formPlane({ yaw: idx % 2 ? 14 : -14 }), {
            ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 12, seed: seed + idx }), detail: det, occ: 0,
          }, { z: z - 0.01 });
          // Vertical architectural cyan/amber light edge strip on modern towers
          if (isNightSide && idx % 2 === 0) {
            const edgeRamp = idx % 4 === 0 ? RAMPS.TEAL : RAMPS.BRASS;
            paintSurface(P, shapeRect(bx + 2, topY + 16, 2, Math.min(84, bh - 16)), formFlat(), { ramp: edgeRamp, body: 3, emis: 78, occ: 0 }, { z: z - 0.013 });
          }
          // Rooftop comms spire + glowing red aviation warning beacon!
          if (idx % 3 === 1) {
            const sx = bx + (bw >> 1);
            paintSurface(P, shapeRect(sx, topY - 22, 1, 22), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: z - 0.012 });
            paintSurface(P, shapeRect(sx - 1, topY - 24, 3, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 130, occ: 0 }, { z: z - 0.014 });
          }
          // Continuous horizontal glass office window bands (near-future research towers)
          if (isNightSide) {
            for (let wy = topY + 18; wy < h - 72; wy += 11) {
              const roll = hash2(bx, wy, seed + 19);
              if (roll > 0.56) {
                const warm = roll > 0.80;
                const bandW = Math.max(8, Math.floor((bw - 10) * (0.4 + 0.6 * hash2(wy, bx, seed + 23))));
                paintSurface(P, shapeRect(bx + 5, wy, bandW, 3), formFlat(), {
                  ramp: warm ? RAMPS.BRASS : RAMPS.COBALT, body: 3, emis: warm ? 74 : 62, occ: 0,
                }, { z: z - 0.015 });
              }
            }
          }
          bx += bw + 6;
          idx++;
        }
      },
    },

    /* ---- STAGE 3: BG1 — ADJACENT SLIAS GLASS COURTYARD WING & WINTER MAPLES ---- */
    {
      name: 'bg1_midground',
      paint(ctx) {
        const P = ctx.layers.bg1;
        const w = P.w, h = P.h;
        const z = stack.planes[0].z;
        const det = stack.planes[0].detail;

        // Adjacent neo-brutalist concrete & curtain-glass research institute wing across courtyard
        for (let bx = 10; bx < w; bx += 116) {
          const bw = 82 + Math.floor(hash2(bx, 12, seed) * 22);
          const topY = 128 + Math.floor(hash2(bx, 22, seed) * 32);
          // Concrete slab facade with recessed horizontal glass laboratory floors
          paintSurface(P, shapeRect(bx, topY, bw, h - topY), formFlat(), {
            ramp: RAMPS.CONCRETE, body: 1, pattern: patternOf('panels', { cell: 18, seed: bx }), detail: det, occ: 0,
          }, { z });
          // Snow-dusted roof parapet + thin glowing architectural cornice strip
          paintSurface(P, shapeRect(bx - 2, topY - 3, bw + 4, 4), formPlane({ pitch: 55 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: z - 0.005 });
          // Illuminated horizontal research-lab curtain glass ribbons
          for (let ly = topY + 18; ly < h - 30; ly += 28) {
            const lit = hash2(bx, ly, seed + 31) > 0.34;
            paintSurface(P, shapeRect(bx + 6, ly, bw - 12, 13), formFlat(), {
              ramp: lit ? (hash2(ly, bx, 7) > 0.5 ? RAMPS.TEAL : RAMPS.BRASS) : RAMPS.STEEL,
              body: lit ? 3 : 0, emis: lit ? 58 : 0, occ: 0,
            }, { z: z - 0.006 });
            // Thin aluminum glass dividers
            for (let mx = bx + 20; mx < bx + bw - 12; mx += 18) {
              paintSurface(P, shapeRect(mx, ly, 2, 13), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.007 });
            }
          }
        }
        // Minimalist courtyard light bollards & bare winter trees dusted with snow
        for (let tx = 96; tx < w; tx += 156) {
          paintSurface(P, shapeRect(tx, 140, 5, h - 140), formRound({ of: 'cylinder', box: [tx, 140, 5, h - 140] }), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapePoly([[tx + 2, 174], [tx - 24, 144], [tx - 21, 142], [tx + 3, 170]]), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapePoly([[tx + 3, 158], [tx + 28, 128], [tx + 30, 131], [tx + 4, 162]]), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapeRect(tx - 22, 142, 12, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: z - 0.011 });
        }
      },
    },

    /* ---- STAGE 4: PLAY PLANE — 4 NEAR-FUTURE ARCHITECTURAL ROOM SHELLS ---- */
    {
      name: 'rooms_shell',
      paint(ctx) {
        const P = ctx.layers.surface;
        // Continuous recessed architectural concrete ceiling slab (y = 0..30)
        paintSurface(P, shapeRect(0, 0, WORLD_W, 30), formPlane({ pitch: -50 }), {
          ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 48, seed: 3 }), occ: 255,
        }, { z: Z.SURFACE });

        // ================================================================
        // ROOM I (x = 0..640): 4F SLIAS Senior Fellow Office (2026)
        // Architectural concrete + vertical slatted walnut acoustic wall +
        // floor-to-ceiling smart curtain-wall glass + linear LED ceiling cove
        // ================================================================
        const r1WinCut = shapeRect(354, 42, 176, 194);
        const r1Wall = shapeOp(shapeRect(0, 30, 640, FLOOR_Y - 30), r1WinCut, 'sub');
        paintSurface(P, r1Wall, formFlat(), {
          ramp: RAMPS.PLASTER, body: 2, pattern: patternOf('panels', { cell: 42, seed: 11 }), wear: 0.06, occ: 0,
        }, { z: Z.WALL });
        // Recessed warm linear LED ceiling cove strip (sleek near-future architecture!)
        paintSurface(P, shapeRect(18, 30, 604, 4), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.WALL - 0.012 });
        paintSurface(P, shapeRect(24, 34, 310, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 105, occ: 0 }, { z: Z.WALL - 0.015 });
        // Vertical slatted walnut acoustic lower wall paneling (y = 236..304)
        paintSurface(P, shapeRect(0, 236, 640, FLOOR_Y - 236), formRidged(formFlat(), { along: 'v', period: 6, profile: 'round', depth: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, occ: 0,
        }, { z: Z.WALL - 0.01 });
        paintSurface(P, shapeRect(0, 234, 640, 3), formPlane({ pitch: 58 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.WALL - 0.012 });
        // Polished dark architectural concrete & walnut-inlay floor (y = 304..360)
        paintSurface(P, shapeRect(0, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(0, FLOOR_Y, 640, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.02, 16]], seed: 13 }), {
          ramp: RAMPS.WALNUT, body: 2, pattern: patternOf('boards', { cell: 12, along: 'u', seed: 13 }), light: { gloss: 0.42 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(0, FLOOR_Y, 640, 5), formPlane({ pitch: 64 }), {
          ramp: RAMPS.WALNUT, body: 3, light: { gloss: 0.5, receive: 0.72 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        // Minimalist geometric charcoal woven studio rug beneath desk area
        paintSurface(P, shapeRect(238, FLOOR_Y + 4, 280, 16), formFlat(), {
          ramp: RAMPS.SLATE, body: 1, pattern: patternOf('tiles', { cell: 12, seed: 15 }), occ: 0,
        }, { z: Z.SURFACE - 0.005 });
        paintSurface(P, shapeRect(240, FLOOR_Y + 5, 276, 1), formFlat(), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.SURFACE - 0.006 });
        // Floor-to-ceiling near-future aluminum smart-glass curtain window + louver blinds + corner HUD
        paintCurtainWallWindow(P, 350, 38, 184, 202, RAMPS.STEEL, 3, 2, { blindsH: 22, smartHud: true, frost: true });

        // ================================================================
        // ROOM II (x = 640..1280): Sub-Basement Cryo-Vault & Rack B-04
        // ================================================================
        paintSurface(P, shapeRect(640, 30, 640, FLOOR_Y - 30), formFlat(), {
          ramp: RAMPS.CONCRETE, body: 1, pattern: patternOf('panels', { cell: 28, seed: 21 }), wear: 0.28, occ: 0,
        }, { z: Z.WALL });
        weatherStains(P, 648, 42, 624, 240, RAMPS.CONCRETE, 221, { amount: 0.30, lo: 0, hi: 1, z: [Z.WALL - 0.02, Z.WALL + 0.02] });
        // Angled brutalist concrete blast-ribs + glowing vertical fiber status strips
        for (const px of [668, 848, 1026, 1222]) {
          paintSurface(P, shapeRect(px, 30, 22, FLOOR_Y - 30), formBevel(shapeRect(px, 30, 22, FLOOR_Y - 30), { width: 4 }), {
            ramp: RAMPS.CONCRETE, body: 2, pattern: patternOf('panels', { cell: 18, seed: px }), occ: 0,
          }, { z: Z.WALL - 0.02 });
          paintSurface(P, shapeRect(px + 9, 64, 3, 180), formFlat(), { ramp: RAMPS.COBALT, body: 3, emis: 72, occ: 0 }, { z: Z.WALL - 0.024 });
        }
        // Overhead twin cryo-cooling manifold pipes & illuminated optical data bus rail
        paintSurface(P, shapeRect(648, 34, 624, 16), formRound({ of: 'cylinderX', box: [648, 34, 624, 16] }), {
          ramp: RAMPS.STEEL, body: 2, pattern: patternOf('panels', { cell: 32, seed: 22 }), light: { gloss: 0.55 }, occ: 0,
        }, { z: Z.PROP });
        // Translucent cyan liquid-coolant pipe running beneath duct
        paintSurface(P, shapeRect(652, 52, 616, 4), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 86, occ: 0 }, { z: Z.PROP - 0.006 });
        // Circular turbine exhaust vent housing (live rotating blades in main.js)
        paintSurface(P, shapeEllipse(878, 92, 20, 20), formBevel(shapeEllipse(878, 92, 20, 20), { width: 3 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.WALL - 0.015 });
        paintSurface(P, shapeEllipse(878, 92, 15, 15), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.WALL - 0.016 });
        // Hazard illuminated curb strip along lower concrete wall
        paintSurface(P, shapeRect(640, 294, 640, 10), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.WALL - 0.015 });
        for (let hx = 656; hx < 1264; hx += 20) {
          paintSurface(P, shapePoly([[hx, 296], [hx + 8, 296], [hx + 4, 304], [hx - 4, 304]]), formFlat(), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.WALL - 0.018 });
        }
        // Mirror-gloss wet dark epoxy concrete vault floor (reflects server LEDs & actors via fx.mirror!)
        paintSurface(P, shapeRect(640, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(640, FLOOR_Y, 640, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.02, 14]], seed: 24 }), {
          ramp: RAMPS.CONCRETE, body: 1, pattern: patternOf('panels', { cell: 28, seed: 24 }), light: { gloss: 0.72, reflect: 0.65 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(640, FLOOR_Y, 640, 6), formPlane({ pitch: 66 }), {
          ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.78, receive: 0.78, reflect: 0.72 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });

        // ================================================================
        // ROOM III (x = 1280..1920): Mina Seo's 02:51 Forensic Lab
        // ================================================================
        const r3WinCut = shapeRect(1784, 42, 106, 192);
        const r3Wall = shapeOp(shapeRect(1280, 30, 640, FLOOR_Y - 30), r3WinCut, 'sub');
        paintSurface(P, r3Wall, formFlat(), {
          ramp: RAMPS.SLATE, body: 2, pattern: patternOf('panels', { cell: 36, seed: 31 }), wear: 0.14, occ: 0,
        }, { z: Z.WALL });
        weatherRuns(P, 1286, 1900, 34, RAMPS.SLATE[0], 309, { max: 12, density: 0.22 });
        // Acoustic ribbed lower wall & brushed steel dado rail
        paintSurface(P, shapeRect(1280, 236, 640, FLOOR_Y - 236), formRidged(formFlat(), { along: 'v', period: 8, profile: 'round', depth: 2 }), {
          ramp: RAMPS.SLATE, body: 1, occ: 0,
        }, { z: Z.WALL - 0.01 });
        paintSurface(P, shapeRect(1280, 234, 640, 3), formPlane({ pitch: 55 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.WALL - 0.012 });
        // Suspended ultra-thin linear cool-teal architectural light bars
        for (const fx of [1372, 1586]) {
          paintSurface(P, shapeRect(fx - 52, 30, 1, 14), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
          paintSurface(P, shapeRect(fx + 51, 30, 1, 14), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
          paintSurface(P, shapeRect(fx - 60, 44, 120, 5), formBevel(shapeRect(fx - 60, 44, 120, 5), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(fx - 54, 49, 108, 2), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 118, occ: 0 }, { z: Z.PROP - 0.01 });
        }
        // Seamless dark slate epoxy tiles
        paintSurface(P, shapeRect(1280, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(1280, FLOOR_Y, 640, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.02, 12]], seed: 33 }), {
          ramp: RAMPS.SLATE, body: 2, pattern: patternOf('tiles', { cell: 20, seed: 33 }), light: { gloss: 0.42 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(1280, FLOOR_Y, 640, 5), formPlane({ pitch: 62 }), {
          ramp: RAMPS.SLATE, body: 3, light: { gloss: 0.48 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintCurtainWallWindow(P, 1780, 38, 114, 198, RAMPS.STEEL, 2, 2, { blindsH: 14, smartHud: true, frost: true });

        // ================================================================
        // ROOM IV (x = 1920..2560): Plateau East Wing (Minimalist Daylight Annex)
        // ================================================================
        const r4WinCut = shapeRect(2092, 42, 174, 176);
        const r4Wall = shapeOp(shapeRect(1920, 30, 640, FLOOR_Y - 30), r4WinCut, 'sub');
        paintSurface(P, r4Wall, formFlat(), {
          ramp: RAMPS.CREAM, body: 3, pattern: patternOf('panels', { cell: 42, seed: 41 }), wear: 0.03, occ: 0,
        }, { z: Z.WALL });
        // Minimalist shadow-gap ceiling & pale baseboard
        paintSurface(P, shapeRect(1920, 30, 640, 4), formPlane({ pitch: -45 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.WALL - 0.012 });
        paintSurface(P, shapeRect(1920, 286, 640, 18), formFlat(), { ramp: RAMPS.PLASTER, body: 4, occ: 0 }, { z: Z.WALL - 0.01 });
        // Bright minimalist pale terrazzo/linoleum floor
        paintSurface(P, shapeRect(1920, FLOOR_Y, 640, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(1920, FLOOR_Y, 640, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.018, 14]], seed: 43 }), {
          ramp: RAMPS.CREAM, body: 2, pattern: patternOf('tiles', { cell: 20, seed: 43 }), light: { gloss: 0.36 }, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(1920, FLOOR_Y, 640, 5), formPlane({ pitch: 64 }), {
          ramp: RAMPS.CREAM, body: 4, light: { gloss: 0.44 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintCurtainWallWindow(P, 2088, 38, 182, 184, RAMPS.STEEL, 3, 2, { frost: true, sillRamp: RAMPS.CREAM });

        // Massive neo-brutalist portals between rooms
        paintArchitecturalBulkhead(P, 638, RAMPS.CONCRETE, RAMPS.STEEL, false);
        paintArchitecturalBulkhead(P, 1278, RAMPS.CONCRETE, RAMPS.STEEL, false);
        paintArchitecturalBulkhead(P, 1920, RAMPS.STEEL, RAMPS.STEEL, true);
      },
    },

    /* ---- STAGE 5: NEAR-FUTURE EQUIPMENT & TACTILE ANALOG ARTIFACTS ---- */
    {
      name: 'room_furniture',
      paint(ctx) {
        const P = ctx.layers.surface;

        // ================================================================
        // ROOM I PROPS (Isaac's Near-Future 4F Research Suite)
        // ================================================================
        // 1) Suspended Minimalist Linear Architectural Pendant above desk (x = 320, y = 30..78)
        paintSurface(P, shapeRect(298, 30, 1, 42), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(378, 30, 1, 42), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(290, 72, 96, 5), formBevel(shapeRect(290, 72, 96, 5), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.6 }, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(294, 77, 88, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 124, occ: 0 }, { z: Z.PROP - 0.015 });

        // 2) Architectural Backlit Walnut & Steel Archive Shelving (x = 22..206, y = 48..304)
        paintSurface(P, shapeRect(22, 48, 184, 256), formBevel(shapeRect(22, 48, 184, 256), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 1, occ: 0,
        }, { z: Z.PROP + 0.02 });
        const shelfYs = [58, 98, 138, 178, 218, 258];
        shelfYs.forEach((sy, idx) => {
          paintSurface(P, shapeRect(28, sy, 172, 34), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP + 0.015 });
          // Subtle warm recessed architectural LED strip under each shelf ceiling!
          paintSurface(P, shapeRect(30, sy, 168, 1), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 74, occ: 0 }, { z: Z.PROP + 0.01 });
          paintBookRow(P, 31, sy + 2, 166, 32, 200 + idx * 17, idx === 2 ? 12 : -1);
          paintSurface(P, shapeRect(26, sy + 34, 176, 4), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        });

        // 3) Edge-Lit Frosted Glass Statistical Formula Wall Board (x = 222..338, y = 84..156)
        paintSurface(P, shapeRect(222, 84, 116, 72), formBevel(shapeRect(222, 84, 116, 72), { width: 2 }), { ramp: RAMPS.STEEL, body: 3, light: { gloss: 0.6 }, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(226, 88, 108, 64), formFlat(), { ramp: RAMPS.SLATE, body: 1, emis: 20, occ: 0 }, { z: Z.PROP - 0.005 });
        // Edge-lit cyan glass LED rim along top & bottom
        paintSurface(P, shapeRect(226, 88, 108, 1), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 92, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(226, 151, 108, 1), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 92, occ: 0 }, { z: Z.PROP - 0.008 });
        // Bright cyan distribution curve + vermilion 0.0001 residual tail!
        for (let cx = 0; cx < 48; cx++) {
          const t = (cx - 24) / 11;
          const cy = Math.round(136 - Math.exp(-t * t * 0.5) * 32);
          P.brush({ z: Z.PROP - 0.01, occ: 0, emis: 95 });
          P.put(236 + cx, cy, cx > 38 ? RAMPS.VERMILION[4] : RAMPS.TEAL[4]);
        }
        paintSurface(P, shapeRect(234, 138, 54, 1), formFlat(), { ramp: RAMPS.TEAL, body: 3, emis: 60, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapeRect(294, 100, 32, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 70, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapeRect(294, 109, 24, 2), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 75, occ: 0 }, { z: Z.PROP - 0.009 });
        paintSurface(P, shapeRect(294, 120, 28, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 95, occ: 0 }, { z: Z.PROP - 0.009 });
        // Minimalist digital wall clock readout beside glass board (x = 224, y = 166)
        paintSurface(P, shapeRect(224, 166, 38, 16), formBevel(shapeRect(224, 166, 38, 16), { width: 1 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(228, 171, 30, 6), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.005 });

        // 4) Cantilevered Tea Console + Precision Electric Gooseneck Kettle (x = 246..292, y = 262..304)
        paintSurface(P, shapeRect(246, 262, 46, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(250, 267, 3, 37), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(285, 267, 3, 37), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        // Brushed-steel precision electric kettle on glowing temperature base
        paintSurface(P, shapeRect(255, 259, 20, 3), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(269, 260, 4, 1), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 110, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(258, 241, 15, 18), formRound({ of: 'cylinder', box: [258, 241, 15, 18] }), {
          ramp: RAMPS.STEEL, body: 4, light: { gloss: 0.8 }, occ: 0,
        }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapePoly([[258, 253], [251, 243], [254, 243], [258, 249]]), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(273, 244, 4, 11), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(279, 254, 7, 8), formRound({ of: 'cylinder', box: [279, 254, 7, 8] }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });

        // 5) Architectural Walnut & Brushed-Steel Study Desk (x = 302..456, y = 252..304)
        paintSurface(P, shapeRect(302, 252, 154, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.WALNUT, body: 3, light: { gloss: 0.35 }, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(344, 251, 66, 3), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.014 });
        // Brushed-steel left frame leg + walnut right drawer pedestal
        paintSurface(P, shapeRect(308, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(308, 298, 36, 4), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(408, 258, 42, 46), formBevel(shapeRect(408, 258, 42, 46), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        // Upper right drawer ajar showing the tactile white cotton 참집 index card stack!
        paintSurface(P, shapeRect(412, 263, 34, 14), formBevel(shapeRect(412, 263, 34, 14), { width: 2 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(423, 269, 12, 2), formFlat(), { ramp: RAMPS.STEEL, body: 4, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(416, 259, 18, 5), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 20, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(424, 259, 2, 5), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        // Advance Obituary manuscript + red seal + sleek closed matte-black workstation dock
        paintSurface(P, shapeRect(352, 246, 48, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(386, 248, 6, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 24, occ: 0 }, { z: Z.PROP - 0.022 });
        paintSurface(P, shapeRect(334, 247, 14, 5), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(336, 249, 4, 1), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 90, occ: 0 }, { z: Z.PROP - 0.018 });
        // Cantilevered LED architectural desk lamp
        stampSprite(ctx, buildModernistDeskLampSprite(), { x: 320, y: 254, layer: 'surface', z: Z.PROP - 0.02 });

        // 6) Modernist Lounge Chair & Minimalist Steel Coat Stand
        stampSprite(ctx, buildModernistLoungeChairSprite(), { x: 488, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.01 });
        stampSprite(ctx, buildMinimalistCoatStandSprite(), { x: 544, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.012 });

        // 7) Backlit Archival Glass Vitrine — Zurich Symposium Programme (x = 562..608, y = 104..172)
        paintSurface(P, shapeRect(562, 104, 46, 68), formBevel(shapeRect(562, 104, 46, 68), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.55 }, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(566, 108, 38, 60), formFlat(), { ramp: RAMPS.PAPER, body: 4, emis: 16, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(571, 116, 28, 4), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 126, 24, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 134, 18, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 144, 24, 2), formFlat(), { ramp: RAMPS.SLATE, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(571, 154, 14, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });

        // ================================================================
        // ROOM II PROPS (Sub-Basement Cryo-Vault & Automated LTO Silo)
        // ================================================================
        // 1) Automated Robotic LTO-9 Archival Tape Silo (x = 698..828, y = 114..304)
        paintSurface(P, shapeRect(698, 114, 130, 190), formBevel(shapeRect(698, 114, 130, 190), { width: 4 }), {
          ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 24, seed: 201 }), light: { gloss: 0.5 }, occ: 0,
        }, { z: Z.PROP + 0.01 });
        // Vertical brushed-steel optical picker rail down center (animated picker in main.js!)
        paintSurface(P, shapeRect(760, 122, 6, 174), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.008 });
        for (let ty = 130; ty <= 262; ty += 32) {
          paintSurface(P, shapeRect(708, ty, 48, 24), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP + 0.005 });
          paintSurface(P, shapeRect(770, ty, 48, 24), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP + 0.005 });
          for (let tx = 712; tx < 752; tx += 8) {
            paintSurface(P, shapeRect(tx, ty + 3, 5, 18), formBevel(shapeRect(tx, ty + 3, 5, 18), { width: 1 }), { ramp: RAMPS.CONCRETE, body: 2 + ((tx + ty) % 2), occ: 0 }, { z: Z.PROP });
            paintSurface(P, shapeRect(tx + 62, ty + 3, 5, 18), formBevel(shapeRect(tx + 62, ty + 3, 5, 18), { width: 1 }), { ramp: RAMPS.CONCRETE, body: 2 + ((tx + ty) % 2), occ: 0 }, { z: Z.PROP });
          }
        }
        // Raised steel fiber-optic floor bridge
        paintSurface(P, shapeRect(828, 294, 66, 10), formPlane({ pitch: 50 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(830, 298, 62, 2), formFlat(), { ramp: RAMPS.COBALT, body: 3, emis: 75, occ: 0 }, { z: Z.PROP - 0.004 });

        // 2) Monolithic Liquid-Cooled Server Rack B-04 (slias-arch-02, x = 894..994, y = 100..304)
        paintSurface(P, shapeRect(894, 100, 100, 204), formBevel(shapeRect(894, 100, 100, 204), { width: 4 }), {
          ramp: RAMPS.STEEL, body: 0, pattern: patternOf('panels', { cell: 18, seed: 204 }), light: { gloss: 0.6 }, occ: 0,
        }, { z: Z.PROP });
        // Vertical glowing liquid-coolant riser tubes flanking Rack B-04!
        paintSurface(P, shapeRect(897, 108, 3, 188), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 98, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(988, 108, 3, 188), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 92, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(904, 92, 80, 10), formBevel(shapeRect(904, 92, 80, 10), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.005 });
        for (let ry = 114; ry <= 274; ry += 20) {
          paintSurface(P, shapeRect(904, ry, 80, 14), formBevel(shapeRect(904, ry, 80, 14), { width: 1 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(910, ry + 5, 28, 3), formFlat(), { ramp: RAMPS.COBALT, body: 3, emis: 110, occ: 0 }, { z: Z.PROP - 0.01 });
          for (let gx = 944; gx < 976; gx += 5) {
            paintSurface(P, shapeRect(gx, ry + 3, 2, 8), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.008 });
          }
        }
        // Pulsing Vermilion Unsigned v4.2 Alert Diode
        paintSurface(P, shapeRect(968, 138, 6, 6), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 150, occ: 0 }, { z: Z.PROP - 0.016 });

        // 3) Frameless OLED Telemetry Projection Wall Screen (x = 1014..1158, y = 72..168)
        paintSurface(P, shapeRect(1014, 72, 144, 96), formBevel(shapeRect(1014, 72, 144, 96), { width: 3 }), { ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.55 }, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1022, 80, 128, 80), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.005 });
        // Thin glowing status rail below OLED display
        paintSurface(P, shapeRect(1022, 164, 128, 2), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 86, occ: 0 }, { z: Z.PROP - 0.01 });

        // 4) Futuristic Angled Forensic Query Console + Ultrawide Curved Monitor (x = 1068..1208, y = 252..304)
        paintSurface(P, shapeRect(1068, 252, 140, 7), formPlane({ pitch: 58 }), { ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.5 }, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1078, 259, 6, 45), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1192, 259, 6, 45), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        // Thin-bezel ultrawide holographic-glass query display + cantilever arm
        paintSurface(P, shapeRect(1132, 240, 6, 12), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(1100, 212, 68, 30), formBevel(shapeRect(1100, 212, 68, 30), { width: 2 }), { ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.6 }, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1104, 216, 60, 22), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 112, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(1102, 248, 44, 4), formPlane({ pitch: 45 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });
        // Minimalist lab stool
        paintSurface(P, shapeRect(1172, 274, 24, 5), formRound({ of: 'dome', box: [1172, 274, 24, 5] }), { ramp: RAMPS.COAT, body: 2, occ: 0 }, { z: Z.PROP - 0.008 });
        paintSurface(P, shapeRect(1182, 279, 4, 25), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1174, 300, 20, 4), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });

        // ================================================================
        // ROOM III PROPS (Mina Seo's 02:51 Forensic Diagnostics Lab)
        // ================================================================
        // 1) Edge-Lit Frosted Glass Evidence Wall behind Mina's workstation (x = 1302..1446, y = 76..168)
        paintSurface(P, shapeRect(1302, 76, 144, 92), formBevel(shapeRect(1302, 76, 144, 92), { width: 2 }), { ramp: RAMPS.STEEL, body: 3, light: { gloss: 0.55 }, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1306, 80, 136, 84), formFlat(), { ramp: RAMPS.SLATE, body: 1, emis: 18, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(1306, 80, 136, 1), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 86, occ: 0 }, { z: Z.PROP - 0.008 });
        const cards = [
          [1316, 90, 24, 26, RAMPS.PAPER], [1352, 88, 28, 30, RAMPS.PAPER],
          [1394, 92, 34, 24, RAMPS.CREAM], [1324, 128, 30, 24, RAMPS.PAPER],
          [1370, 128, 24, 26, RAMPS.TEAL],  [1406, 124, 26, 28, RAMPS.PAPER],
        ];
        for (const [cx, cy, cw, ch, cr] of cards) {
          paintSurface(P, shapeRect(cx, cy, cw, ch), formFlat(), { ramp: cr, body: 3, emis: cr === RAMPS.TEAL ? 45 : 0, occ: 0 }, { z: Z.PROP - 0.01 });
          paintSurface(P, shapeRect(cx + (cw >> 1) - 1, cy + 2, 3, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 75, occ: 0 }, { z: Z.PROP - 0.012 });
        }

        // 2) Mina Seo's 02:51 Steel & Walnut Audit Workstation (x = 1326..1474, y = 252..304)
        paintSurface(P, shapeRect(1326, 252, 148, 6), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1332, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1462, 258, 6, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        // Dual thin-bezel telemetry monitor + glowing cyan laptop
        paintSurface(P, shapeRect(1332, 214, 42, 26), formBevel(shapeRect(1332, 214, 42, 26), { width: 1 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.014 });
        paintSurface(P, shapeRect(1335, 217, 36, 20), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 118, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(1348, 240, 10, 12), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.012 });
        // Draft 7 printout with red track-changes + coffee mug + binders
        paintSurface(P, shapeRect(1386, 246, 40, 6), formPlane({ pitch: 55 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(1392, 248, 24, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(1434, 241, 10, 11), formRound({ of: 'cylinder', box: [1434, 241, 10, 11] }), { ramp: RAMPS.PLASTER, body: 4, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(1448, 238, 18, 14), formBevel(shapeRect(1448, 238, 18, 14), { width: 1 }), { ramp: RAMPS.BOOK_BLUE, body: 2, occ: 0 }, { z: Z.PROP - 0.014 });
        // Slim cantilevered task lamp
        paintSurface(P, shapeRect(1462, 224, 2, 28), formFlat(), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(1436, 212, 28, 4), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(1438, 216, 22, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 118, occ: 0 }, { z: Z.PROP - 0.02 });

        // 3) Seamless Frameless OLED Semantic Entropy Wall Scope (x = 1492..1680, y = 64..184)
        paintSurface(P, shapeRect(1492, 64, 188, 120), formBevel(shapeRect(1492, 64, 188, 120), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.55 }, occ: 0,
        }, { z: Z.PROP });
        paintSurface(P, shapeRect(1498, 70, 176, 108), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(1506, 179, 24, 3), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 95, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(1642, 179, 24, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 98, occ: 0 }, { z: Z.PROP - 0.012 });

        // 4) Biometric 4-Drawer Steel Forensic Evidence Vault (Exhibits A-E, x = 1698..1764, y = 172..304)
        paintSurface(P, shapeRect(1698, 172, 66, 132), formBevel(shapeRect(1698, 172, 66, 132), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.5 }, occ: 0,
        }, { z: Z.PROP });
        // Tiny biometric LED keypad mounted on cabinet upper bevel
        paintSurface(P, shapeRect(1752, 176, 8, 10), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1754, 178, 4, 3), formFlat(), { ramp: RAMPS.TEAL, body: 4, emis: 95, occ: 0 }, { z: Z.PROP - 0.012 });
        for (let dy = 180; dy <= 270; dy += 30) {
          paintSurface(P, shapeRect(1705, dy, 46, 24), formBevel(shapeRect(1705, dy, 46, 24), { width: 2 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(1720, dy + 4, 16, 6), formFlat(), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
          paintSurface(P, shapeRect(1722, dy + 6, 12, 2), formFlat(), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.012 });
          paintSurface(P, shapeRect(1720, dy + 15, 16, 3), formFlat(), { ramp: RAMPS.STEEL, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        }

        // ================================================================
        // ROOM IV PROPS (Plateau East Wing — Minimalist Near-Future Daylight
        //                 Sanctuary Contrasting Analog Human Traces)
        // ================================================================
        // 1) Wall Errata Magnetic Display Board (x = 1962..2062, y = 104..198)
        paintSurface(P, shapeRect(1962, 104, 100, 94), formBevel(shapeRect(1962, 104, 100, 94), { width: 2 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1967, 109, 90, 84), formFlat(), { ramp: RAMPS.PLASTER, body: 4, occ: 0 }, { z: Z.PROP - 0.005 });

        // 2) Cast-Iron Radiator under Tall Architectural Window (x = 2098..2260, y = 244..304)
        paintSurface(
          P,
          shapeRect(2098, 244, 162, 56),
          formRidged(formFlat(), { along: 'v', period: 9, profile: 'round', depth: 3 }),
          { ramp: RAMPS.CREAM, body: 3, light: { gloss: 0.35 }, occ: 0 },
          { z: Z.PROP - 0.005 }
        );
        paintSurface(P, shapeRect(2090, 286, 8, 6), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2088, 282, 6, 3), formFlat(), { ramp: RAMPS.OXBLOOD, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });

        // 3) Deep Sunlit Windowsill & Tactile Analog Objects (x = 2080..2278, y = 220..228)
        paintSurface(P, shapeRect(2080, 220, 198, 7), formPlane({ pitch: 60 }), { ramp: RAMPS.CREAM, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2098, 204, 13, 16), formRound({ of: 'cylinder', box: [2098, 204, 13, 16] }), { ramp: RAMPS.PAPER, body: 4, light: { gloss: 0.6 }, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(2111, 208, 4, 8), formFlat(), { ramp: RAMPS.PAPER, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(2126, 212, 34, 8), formBevel(shapeRect(2126, 212, 34, 8), { width: 1 }), { ramp: RAMPS.BOOK_BLUE, body: 2, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(2130, 206, 30, 6), formBevel(shapeRect(2130, 206, 30, 6), { width: 1 }), { ramp: RAMPS.BOOK_BLUE, body: 3, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(2148, 206, 3, 14), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        // Six 2B cedar pencils shaved to 14-degree cones, sorted by ascending length (Erratum 5.61b)
        for (let s = 0; s < 6; s++) {
          const sx = 2174 + s * 15;
          const sh = 9 + s * 2;
          paintSurface(P, shapeRect(sx, 220 - sh, 3, sh), formRound({ of: 'cylinder', box: [sx, 220 - sh, 3, sh] }), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.PROP - 0.018 });
          // Brass ferrule near base
          paintSurface(P, shapeRect(sx, 217, 3, 3), formFlat(), { ramp: RAMPS.OXBLOOD, body: 3, occ: 0 }, { z: Z.PROP - 0.019 });
          // Tapered cedar cone + 2B graphite tip
          paintSurface(P, shapeRect(sx, 220 - sh - 2, 3, 2), formFlat(), { ramp: RAMPS.PAPER, body: 2, occ: 0 }, { z: Z.PROP - 0.02 });
          paintSurface(P, shapeRect(sx + 1, 220 - sh - 4, 1, 2), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.021 });
        }

        // 4) Iconic Burnt-Orange Plastic Chair
        stampSprite(ctx, buildPlasticChairSprite(), { x: 2310, y: FLOOR_Y + 2, layer: 'surface', z: Z.PROP - 0.01 });

        // 5) Minimalist Sunlit Sheet 10 Writing Table (x = 2354..2452, y = 252..304)
        paintSurface(P, shapeRect(2354, 252, 98, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2360, 258, 5, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2441, 258, 5, 46), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2376, 246, 48, 6), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, emis: 26, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(2388, 248, 22, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.022 });
        paintSurface(P, shapeRect(2430, 249, 14, 2), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });

        // 6) Architectural Stone & Brass SLIAS Countersignature Seal Plinth (x = 2472..2528, y = 242..304)
        paintSurface(P, shapeRect(2472, 242, 56, 62), formBevel(shapeRect(2472, 242, 56, 62), { width: 3 }), { ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.4 }, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(2476, 246, 48, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 75, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(2480, 236, 40, 7), formRound({ of: 'dome', box: [2480, 236, 40, 7] }), { ramp: RAMPS.OXBLOOD, body: 3, occ: 0 }, { z: Z.PROP - 0.012 });
        paintSurface(P, shapeRect(2488, 224, 24, 13), formRound({ of: 'cylinder', box: [2488, 224, 24, 13] }), { ramp: RAMPS.BRASS, body: 3, emis: 48, light: { gloss: 0.85 }, occ: 0 }, { z: Z.PROP - 0.016 });
        paintSurface(P, shapeRect(2495, 217, 10, 8), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 86, occ: 0 }, { z: Z.PROP - 0.02 });
      },
    },

    /* ---- STAGE 6: CONTACT & CREVICE AMBIENT OCCLUSION ---- */
    {
      name: 'occlusion',
      paint(ctx) {
        bakeOcclusion(ctx.layers.surface, { radius: 6, strength: 0.52 });
      },
    },

    /* ---- STAGE 7: 2.5D FOREGROUND ARCHITECTURAL SILHOUETTES ---- */
    {
      name: 'foreground_frame',
      paint(ctx) {
        const P = ctx.layers.fore;
        const z = 0.12;
        const w = P.w, h = P.h;
        const cols = [0, Math.round(w * 0.25), Math.round(w * 0.50), Math.round(w * 0.75), w - 18];
        for (const cx of cols) {
          paintSurface(P, shapeRect(cx, 0, 18, 60), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
          paintSurface(P, shapeRect(cx, h - 28, 22, 28), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
        }
        paintSurface(P, shapeRect(Math.round(w * 0.34), 0, 10, 42), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
        paintSurface(P, shapeRect(Math.round(w * 0.62), 0, 8, 36), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
        paintSurface(P, shapeRect(0, h - 10, w, 10), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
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
