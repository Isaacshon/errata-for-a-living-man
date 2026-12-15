// @ts-check
// world_rooms.js — Procedural 4-Room Connected Montreal Archive World (1920 x 272)
// Built 100% from pixelcore surface primitives (PLANE / SHAPE / FORM / MATERIAL / LIGHT).
// Zero sprite sheets, zero bitmaps: every surface carries real normals, depth bytes,
// occluders, emissives, material flags (gloss / reflect / transl), and contact AO.

import {
  setFrame, Z, OCC_CAST, layerStack, bakeScene, parseGrid,
  rampFrom, mixRamps, buildPalette, registerPalette, hexToLinear,
  shapeRect, shapeEllipse, shapePoly, shapeEdge, shapeOp, shapeMask, shapeFn,
  formFlat, formPlane, formRound, formRelief, formBevel, formRidged,
  patternOf, patternSum, paintSurface, bakeOcclusion,
  hash2,
} from './engine/pixelcore.js';

export const VIEW_W = 480;
export const VIEW_H = 270;
export const WORLD_W = 1920; // 4 rooms x 480 px
export const WORLD_H = 272;  // 34 tiles x 8 px
export const FLOOR_Y = 224;  // tile row 28 * 8 px

export const ROOMS = [
  { id: 'doc1', index: 0, x0: 0,    x1: 480,  spawnX: 204, name: 'ROOM I · JULIAN DOH OFFICE (4F SLIAS)',   short: 'I · Office' },
  { id: 'doc2', index: 1, x0: 480,  x1: 960,  spawnX: 646, name: 'ROOM II · SUB-BASEMENT RACK B-04',        short: 'II · Rack B-04' },
  { id: 'doc3', index: 2, x0: 960,  x1: 1440, spawnX: 1124, name: 'ROOM III · MINA SEO AUDIT DESK (02:51)', short: 'III · Audit 19-B' },
  { id: 'doc4', index: 3, x0: 1440, x1: 1920, spawnX: 1520, name: 'ROOM IV · PLATEAU EAST WING (POST-1208)', short: 'IV · East Wing' },
];

export const INTERACTABLES = [
  // Room I — Julian's Office
  { id: 'r1-books',   room: 'doc1', x: 114, y: 150, w: 66, h: 74, prompt: '[E] 2016 TEXTBOOK & DICTUM',   action: 'doc1', focus: 'motto',   accent: 0xe6604c },
  { id: 'r1-kettle',  room: 'doc1', x: 208, y: 174, w: 28, h: 50, prompt: '[E] STEAMING KETTLE NOTE',      action: 'toast', text: 'Oct 2024: Doh stepped over to refill the kettle the moment Achterberg noticed the Korean index cards.' },
  { id: 'r1-desk',    room: 'doc1', x: 274, y: 168, w: 64, h: 56, prompt: '[E] ADVANCE OBITUARY (DOC I)',  action: 'doc1', focus: 'top',     accent: 0xffc478 },
  { id: 'r1-drawer',  room: 'doc1', x: 326, y: 184, w: 30, h: 40, prompt: '[E] INDEX CARD STACK (CHAMJIB)',action: 'card', accent: 0xe6604c },
  { id: 'r1-zurich',  room: 'doc1', x: 426, y: 122, w: 40, h: 56, prompt: '[E] ZURICH PROGRAMME (NOV 12)', action: 'doc1', focus: 'zurich',  accent: 0x7eb8e8 },
  // Room II — Sub-Basement Rack B-04
  { id: 'r2-lto',     room: 'doc2', x: 568, y: 144, w: 84, h: 80, prompt: '[E] LTO TAPE VAULT (v4.1)',     action: 'toast', text: 'Signed checkpoint v4.1 cutoff: October 30, 2026 (14,120 historical entries). Under Directive 2025-11, quarantined weights move here for 20 years.' },
  { id: 'r2-rack',    room: 'doc2', x: 712, y: 132, w: 72, h: 92, prompt: '[E] RACK B-04 · v4.2 FORK',     action: 'doc2', focus: 'fork',    accent: 0xe6604c },
  { id: 'r2-console', room: 'doc2', x: 842, y: 164, w: 74, h: 60, prompt: '[E] QUERY TERMINAL · LENS',     action: 'doc2', focus: 'lens',    accent: 0x58a8e8 },
  // Room III — Mina's Audit Desk
  { id: 'r3-audit',   room: 'doc3', x: 1044, y: 166, w: 82, h: 58, prompt: '[E] AUDIT 19-B (DRAFT 7)',     action: 'doc3', focus: 'top',     accent: 0x72c2d8 },
  { id: 'r3-scope',   room: 'doc3', x: 1184, y: 106, w: 112, h: 72, prompt: '[E] ENTROPY SCOPE & LOGITS',  action: 'doc3', focus: 'entropy', accent: 0x82b8e2 },
  { id: 'r3-cabinet', room: 'doc3', x: 1290, y: 148, w: 48, h: 76, prompt: '[E] RAW LOGS (EXHIBITS A-E)',  action: 'doc3', focus: 'exhibits',accent: 0xe6604c },
  // Room IV — Plateau East Wing
  { id: 'r4-seal',    room: 'doc4', x: 1422, y: 164, w: 36, h: 60, prompt: '[E] PACKET POST-1208 SEAL',    action: 'doc4', focus: 'top',     accent: 0xe6604c, alwaysReachable: true },
  { id: 'r4-board',   room: 'doc4', x: 1508, y: 136, w: 62, h: 66, prompt: '[E] RECOVERED ERRATA SLIPS',   action: 'doc4', focus: 'top',     accent: 0xe6604c },
  { id: 'r4-sill',    room: 'doc4', x: 1626, y: 150, w: 106, h: 74, prompt: '[E] WINDOWSILL & 6 SPOONS',   action: 'doc4', focus: 'body',    accent: 0xf4eee0 },
  { id: 'r4-sheet10', room: 'doc4', x: 1790, y: 168, w: 62, h: 56, prompt: '[E] SHEET 10 (PENCIL & OCR)',  action: 'doc4', focus: 'sheet10', accent: 0xe6604c },
  { id: 'r4-sign',    room: 'doc4', x: 1866, y: 168, w: 42, h: 56, prompt: '[E] COUNTERSIGN CASE 19-B',    action: 'countersign',             accent: 0xffc478 },
];

/* --------------------------------------------------------------------------
   PALETTE RAMPS (Harmonious Editorial Archival Palette + Lit Mix Ramps)
   -------------------------------------------------------------------------- */
export const RAMPS = {
  SKY_NIGHT: rampFrom([0x0b101b, 0x142034, 0x22344f, 0x385070, 0x5d7898], 5),
  SKY_DAWN:  rampFrom([0x4d6074, 0x7a8fa0, 0xa8bac8, 0xd4dfe6, 0xedf2f5], 5),
  WALNUT:    rampFrom([0x1c1410, 0x35251c, 0x563d2d, 0x7b5b44, 0xa48063], 6),
  PLASTER:   rampFrom([0x2d2b28, 0x4b4741, 0x6f695f, 0x999184, 0xc4bcb0], 6),
  CONCRETE:  rampFrom([0x181d24, 0x2a313c, 0x424c5b, 0x626e80, 0x8995a8], 6),
  STEEL:     rampFrom([0x12161d, 0x232a35, 0x3a4554, 0x5a6a7d, 0x8698ad], 6),
  SLATE:     rampFrom([0x1b2126, 0x2f3840, 0x48545e, 0x697884, 0x93a3b0], 6),
  CREAM:     rampFrom([0x4c473e, 0x7a7366, 0xa9a08f, 0xd4cbb9, 0xf2ece0], 6),
  PAPER:     rampFrom([0x665e52, 0x998f7e, 0xc9bfb0, 0xe8e0d0, 0xfaf6ec], 5),
  BRASS:     rampFrom([0x422c10, 0x7c5620, 0xb88636, 0xe8bc62, 0xffe49c], 5),
  COBALT:    rampFrom([0x0f253c, 0x1c486e, 0x2e72a6, 0x5ca4dc, 0xa8dcff], 5),
  VERMILION: rampFrom([0x3b0f0c, 0x741e18, 0xb22e22, 0xe25644, 0xff9c8c], 5),
  ORANGE:    rampFrom([0x4a2010, 0x843c1c, 0xbd5c2a, 0xe28246, 0xf8b27c], 5),
  BOOK_BLUE: rampFrom([0x1a283c, 0x2f4968, 0x4a6f96, 0x749cc2], 4),
  BOOK_SAGE: rampFrom([0x1d2c26, 0x354e44, 0x547466, 0x7ea090], 4),
  // Hero ramps (Reviewer SLIAS-REV-02: charcoal trench coat + vermilion scarf)
  SKIN:      rampFrom([0x3a2016, 0x7a4c38, 0xb88062, 0xdfad8c, 0xf6d8bc], 5),
  COAT:      rampFrom([0x141820, 0x262e3c, 0x3e4a5e, 0x627288, 0x8c9eb4], 5),
  TROUSER:   rampFrom([0x0e1016, 0x1d222c, 0x323a48, 0x4c5668], 4),
  HAIR:      rampFrom([0x100e12, 0x241d22, 0x403338, 0x625056], 4),
  SCARF:     rampFrom([0x42100c, 0x842018, 0xc43628, 0xef6652, 0xffa898], 5),
};

export function registerArchivePalette() {
  const fill = [0.16, 0.17, 0.21];
  const warmLit = mixRamps([RAMPS.WALNUT, RAMPS.PLASTER, RAMPS.CREAM], [hexToLinear(0xffc478)], { fill, steps: 5 });
  const coolLit = mixRamps([RAMPS.CONCRETE, RAMPS.STEEL, RAMPS.SLATE], [hexToLinear(0x58a8e8)], { fill, steps: 5 });
  const allRamps = Object.values(RAMPS);
  const pal = buildPalette({ ramps: [...allRamps, ...warmLit, ...coolLit] });
  registerPalette('errata', pal);
  return pal;
}

/* --------------------------------------------------------------------------
   COLLISION GRID (240 x 34 tiles = 1920 x 272 px; solid flat floor y = 224)
   -------------------------------------------------------------------------- */
export function buildWorldGrid() {
  const cols = WORLD_W / 8; // 240
  const rows = WORLD_H / 8; // 34
  const floorRow = FLOOR_Y / 8; // 28
  const lines = [];
  for (let r = 0; r < rows; r++) {
    if (r >= floorRow) {
      lines.push('#'.repeat(cols));
    } else {
      lines.push('.'.repeat(cols));
    }
  }
  return parseGrid(lines);
}

/* --------------------------------------------------------------------------
   LAYER STACK & PROCEDURAL 4-ROOM BAKER
   -------------------------------------------------------------------------- */
export function createArchiveStack() {
  return layerStack({
    planes: [
      { name: 'bg1', z: 0.68, parallax: 0.60, haze: 0.24, detail: 0.72 },
      { name: 'bg2', z: 0.86, parallax: 0.28, haze: 0.56, detail: 0.46 },
    ],
    near: 1,
    sky: true,
    haze: { color: 0x202c3d, to: 0.58 },
  });
}

function paintBookRow(pb, x0, yTop, shelfW, shelfH, seed, ribbonIdx = -1) {
  let cx = x0;
  let i = 0;
  const bookRamps = [RAMPS.WALNUT, RAMPS.BOOK_BLUE, RAMPS.BOOK_SAGE, RAMPS.SLATE, RAMPS.PLASTER];
  while (cx < x0 + shelfW - 4) {
    const bw = 3 + Math.floor(hash2(cx, yTop, seed + i * 7) * 4);
    const bh = Math.max(8, shelfH - 2 - Math.floor(hash2(cx, yTop + 3, seed + i * 11) * 5));
    if (cx + bw > x0 + shelfW) break;
    const isRibbonBook = i === ribbonIdx;
    const ramp = isRibbonBook ? RAMPS.VERMILION : bookRamps[Math.floor(hash2(cx, i, seed + 19) * bookRamps.length)];
    const body = isRibbonBook ? 2 : 1 + Math.floor(hash2(i, yTop, seed + 31) * 2);
    paintSurface(
      pb,
      shapeRect(cx, yTop + (shelfH - bh), bw, bh),
      formRound({ of: 'cylinder', box: [cx, yTop + (shelfH - bh), bw, bh] }),
      { ramp, body: Math.min(ramp.length - 2, body), occ: 0 },
      { z: Z.PROP }
    );
    if (isRibbonBook) {
      // Hanging vermilion silk ribbon marking Julian's 2016 textbook epigraph
      paintSurface(
        pb,
        shapeRect(cx + 1, yTop + shelfH - 1, 2, 16),
        formFlat(),
        { ramp: RAMPS.VERMILION, body: 3, emis: 40, occ: 0 },
        { z: Z.PROP - 0.01 }
      );
    }
    cx += bw + 1;
    i++;
  }
}

function paintWindowFrame(pb, x, y, w, h, frameRamp, panesX, panesY, glassTint, emisGlow = 0) {
  // Subtle translucent frost glass glow (keeps sky/bg visible behind via thin edges or light frost)
  if (emisGlow > 0) {
    paintSurface(
      pb,
      shapeRect(x + 4, y + 4, w - 8, h - 8),
      formFlat(),
      { ramp: glassTint, body: glassTint.length - 2, emis: emisGlow, occ: 0, light: { transl: 0.6 } },
      { z: Z.WALL + 0.02 }
    );
  }
  const bar = 4;
  // Outer jambs & lintel
  paintSurface(pb, shapeRect(x, y, w, bar), formBevel(shapeRect(x, y, w, bar), { width: 2 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x, y + h - bar - 2, w, bar + 2), formPlane({ pitch: 55 }), { ramp: frameRamp, body: 3, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x, y, bar, h), formBevel(shapeRect(x, y, bar, h), { width: 2 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + w - bar, y, bar, h), formBevel(shapeRect(x + w - bar, y, bar, h), { width: 2 }), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  // Mullions
  for (let i = 1; i < panesX; i++) {
    const mx = Math.round(x + (w * i) / panesX);
    paintSurface(pb, shapeRect(mx - 1, y + bar, 2, h - bar * 2), formFlat(), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  }
  for (let j = 1; j < panesY; j++) {
    const my = Math.round(y + (h * j) / panesY);
    paintSurface(pb, shapeRect(x + bar, my - 1, w - bar * 2, 2), formFlat(), { ramp: frameRamp, body: 2, occ: 0 }, { z: Z.PROP });
  }
}

function paintArchwayDivider(pb, x, wallRamp, trimRamp, sealed = false) {
  // Structural partition wall from ceiling down to archway header (y = 0..118) + jamb pillars
  paintSurface(
    pb,
    shapeRect(x - 10, 0, 20, 118),
    formBevel(shapeRect(x - 10, 0, 20, 118), { width: 3 }),
    { ramp: wallRamp, body: 2, pattern: patternOf('panels', { cell: 18, seed: x }), occ: OCC_CAST },
    { z: Z.PROP - 0.02 }
  );
  // Header lintel
  paintSurface(
    pb,
    shapeRect(x - 14, 112, 28, 10),
    formPlane({ pitch: -35 }),
    { ramp: trimRamp, body: 2, occ: OCC_CAST },
    { z: Z.PROP - 0.03 }
  );
  // Subtle doorframe pilasters flanking opening (occ 0 so hero walks cleanly behind/through)
  paintSurface(pb, shapeRect(x - 11, 122, 5, FLOOR_Y - 122), formBevel(shapeRect(x - 11, 122, 5, FLOOR_Y - 122), { width: 2 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  paintSurface(pb, shapeRect(x + 6, 122, 5, FLOOR_Y - 122), formBevel(shapeRect(x + 6, 122, 5, FLOOR_Y - 122), { width: 2 }), { ramp: trimRamp, body: 2, occ: 0 }, { z: Z.PROP });
  if (sealed) {
    // Archival security sensor housing above Room IV doorway
    paintSurface(pb, shapeRect(x - 12, 100, 24, 9), formFlat(), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.03 });
  }
}

export function bakeArchiveWorld(grid, stack, seed = 19) {
  setFrame(VIEW_W, VIEW_H);

  const stages = [
    /* ---- STAGE 1: SKY (Montreal Winter Twilight -> Dawn Over Room IV) ---- */
    {
      name: 'sky',
      paint(ctx) {
        const P = ctx.layers.sky;
        const w = P.w, h = P.h;
        // Banded twilight sky across left 72%, cold pale winter morning sky on right 28%
        for (let y = 0; y < h; y++) {
          const t = y / h;
          const nightStep = Math.min(RAMPS.SKY_NIGHT.length - 1, Math.floor(t * RAMPS.SKY_NIGHT.length));
          const dawnStep = Math.min(RAMPS.SKY_DAWN.length - 1, Math.floor(t * RAMPS.SKY_DAWN.length));
          for (let x = 0; x < w; x++) {
            const isDawn = x > w * 0.51 + Math.round(Math.sin(y * 0.09) * 5);
            const col = isDawn ? RAMPS.SKY_DAWN[dawnStep] : RAMPS.SKY_NIGHT[nightStep];
            P.brush({ z: 1.0, occ: 0 });
            P.put(x, y, col);
          }
        }
        // Subtle quiet winter clouds
        for (let i = 0; i < 8; i++) {
          const cx = Math.round(((i * 97 + 42) % w));
          const cy = 24 + (i % 3) * 24;
          const cw = 48 + (i % 4) * 20;
          const isDawn = cx > w * 0.50;
          const ramp = isDawn ? RAMPS.SKY_DAWN : RAMPS.SKY_NIGHT;
          paintSurface(P, shapeEllipse(cx, cy, cw >> 1, 7), formFlat(), { ramp, body: ramp.length - 1, occ: 0 }, { z: 1.0 });
        }
      },
    },

    /* ---- STAGE 2: BG2 (Distant Montreal Rooftops, Chimneys & Mount Royal) ---- */
    {
      name: 'bg2_skyline',
      paint(ctx) {
        const P = ctx.layers.bg2;
        const w = P.w, h = P.h;
        const z = stack.planes[1].z;
        const det = stack.planes[1].detail;

        // Mount Royal gentle ridge silhouette
        const ridge = shapePoly([
          [0, h], [0, 128], [w * 0.14, 108], [w * 0.30, 118], [w * 0.48, 96],
          [w * 0.66, 112], [w * 0.84, 102], [w, 116], [w, h],
        ]);
        paintSurface(P, ridge, formFlat(), { ramp: RAMPS.CONCRETE, body: 1, detail: det, occ: 0 }, { z });

        // Montreal mansard rooftops & chimneys across bg2
        let bx = 6;
        let idx = 0;
        while (bx < w - 16) {
          const bw = 28 + Math.floor(hash2(bx, 3, seed) * 26);
          const bh = 48 + Math.floor(hash2(bx, 9, seed) * 44);
          const topY = Math.round(h - 36 - bh);
          const roof = shapeRect(bx, topY, bw, bh + 36);
          paintSurface(P, roof, formPlane({ yaw: idx % 2 ? 18 : -18 }), {
            ramp: RAMPS.SLATE, body: 2, pattern: patternOf('courses', { cell: 9, seed: seed + idx }), detail: det, occ: 0,
          }, { z: z - 0.01 });
          // Snow cap along roof ridge
          paintSurface(P, shapeRect(bx, topY, bw, 3), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 3, occ: 0 }, { z: z - 0.015 });
          // Tiny warm lit attic windows on night side
          if (bx < w * 0.72) {
            for (let wy = topY + 12; wy < h - 52; wy += 16) {
              for (let wx = bx + 6; wx < bx + bw - 8; wx += 11) {
                if (hash2(wx, wy, seed + 5) > 0.68) {
                  paintSurface(P, shapeRect(wx, wy, 4, 6), formFlat(), { ramp: RAMPS.BRASS, body: 3, emis: 75, occ: 0 }, { z: z - 0.016 });
                }
              }
            }
          }
          bx += bw + 4;
          idx++;
        }
      },
    },

    /* ---- STAGE 3: BG1 (Mid-Ground Courtyard Brick & Bare Winter Trees) ---- */
    {
      name: 'bg1_midground',
      paint(ctx) {
        const P = ctx.layers.bg1;
        const w = P.w, h = P.h;
        const z = stack.planes[0].z;
        const det = stack.planes[0].detail;

        // Mid-ground Montreal brick facades & snowy cornice outside windows
        for (let bx = 10; bx < w; bx += 78) {
          const bw = 54 + Math.floor(hash2(bx, 12, seed) * 18);
          const topY = 122 + Math.floor(hash2(bx, 22, seed) * 28);
          paintSurface(P, shapeRect(bx, topY, bw, h - topY), formFlat(), {
            ramp: RAMPS.WALNUT, body: 1, pattern: patternOf('courses', { cell: 7, seed: bx }), detail: det, occ: 0,
          }, { z });
          paintSurface(P, shapeRect(bx - 2, topY - 2, bw + 4, 4), formPlane({ pitch: 55 }), { ramp: RAMPS.CREAM, body: 3, occ: 0 }, { z: z - 0.005 });
        }
        // Bare winter tree branches visible past window panes
        for (let tx = 64; tx < w; tx += 112) {
          const trunk = shapeRect(tx, 96, 4, h - 96);
          paintSurface(P, trunk, formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapePoly([[tx + 2, 126], [tx - 16, 104], [tx - 14, 102], [tx + 3, 122]]), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: z - 0.01 });
          paintSurface(P, shapePoly([[tx + 2, 114], [tx + 22, 92], [tx + 24, 94], [tx + 4, 117]]), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: z - 0.01 });
        }
      },
    },

    /* ---- STAGE 4: PLAY PLANE — 4 ROOMS ARCHITECTURE & FLOORS ---- */
    {
      name: 'rooms_shell',
      paint(ctx) {
        const P = ctx.layers.surface;
        // Ceiling beam across entire 1920px corridor
        paintSurface(
          P,
          shapeRect(0, 0, WORLD_W, 24),
          formPlane({ pitch: -48 }),
          { ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 32, seed: 3 }), occ: 255 },
          { z: Z.SURFACE }
        );

        // === ROOM I (x = 0..480): Julian's 4F Office ===
        // Back wall with tall window cutout (x = 300..396, y = 44..172)
        const r1Wall = shapeOp(shapeRect(0, 24, 480, FLOOR_Y - 24), shapeRect(300, 44, 96, 128), 'sub');
        paintSurface(P, r1Wall, formFlat(), {
          ramp: RAMPS.PLASTER, body: 2, pattern: patternOf('boards', { cell: 24, along: 'v', seed: 11 }), wear: 0.04, occ: 0,
        }, { z: Z.WALL });
        // Ceiling crown molding strip
        paintSurface(P, shapeRect(0, 24, 480, 5), formPlane({ pitch: -45 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.WALL - 0.015 });
        // Walnut wainscoting lower wall (y = 176..224)
        paintSurface(P, shapeRect(0, 176, 480, FLOOR_Y - 176), formBevel(shapeRect(0, 176, 480, FLOOR_Y - 176), { width: 2 }), {
          ramp: RAMPS.WALNUT, body: 2, pattern: patternOf('boards', { cell: 12, along: 'v', seed: 12 }), occ: 0,
        }, { z: Z.WALL - 0.01 });
        // Oak floor slab (y = 224..272)
        paintSurface(P, shapeRect(0, FLOOR_Y, 480, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(0, FLOOR_Y, 480, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.03, 14]], seed: 13 }), {
          ramp: RAMPS.WALNUT, body: 2, pattern: patternOf('boards', { cell: 8, along: 'u', seed: 13 }), wear: 0.22, occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(0, FLOOR_Y, 480, 4), formPlane({ pitch: 62 }), {
          ramp: RAMPS.WALNUT, body: 3, light: { gloss: 0.25 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintWindowFrame(P, 296, 40, 104, 136, RAMPS.WALNUT, 2, 3, RAMPS.SKY_NIGHT, 0);

        // === ROOM II (x = 480..960): Sub-Basement Server Vault ===
        paintSurface(P, shapeRect(480, 24, 480, FLOOR_Y - 24), formFlat(), {
          ramp: RAMPS.CONCRETE, body: 1, pattern: patternOf('courses', { cell: 18, seed: 21 }), wear: 0.28, occ: 0,
        }, { z: Z.WALL });
        // Concrete structural vertical pilasters
        for (const px of [504, 650, 774, 924]) {
          paintSurface(P, shapeRect(px, 24, 16, FLOOR_Y - 24), formBevel(shapeRect(px, 24, 16, FLOOR_Y - 24), { width: 3 }), {
            ramp: RAMPS.CONCRETE, body: 2, pattern: patternOf('courses', { cell: 14, seed: px }), occ: 0,
          }, { z: Z.WALL - 0.02 });
        }
        // Overhead cylindrical steel ventilation duct (y = 28..44)
        paintSurface(P, shapeRect(486, 28, 468, 16), formRound({ of: 'cylinderX', box: [486, 28, 468, 16] }), {
          ramp: RAMPS.STEEL, body: 2, pattern: patternOf('panels', { cell: 24, seed: 22 }), light: { gloss: 0.45 }, occ: 0,
        }, { z: Z.PROP });
        // Glossy damp concrete vault floor (reflects rack cobalt & vermilion LEDs!)
        paintSurface(P, shapeRect(480, FLOOR_Y, 480, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(480, FLOOR_Y, 480, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.03, 12]], seed: 24 }), {
          ramp: RAMPS.CONCRETE, body: 2, pattern: patternOf('panels', { cell: 22, seed: 24 }), occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(480, FLOOR_Y, 480, 5), formPlane({ pitch: 64 }), {
          ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.55, receive: 0.65 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });

        // === ROOM III (x = 960..1440): Mina Seo's 02:51 Audit Desk ===
        const r3Wall = shapeOp(shapeRect(960, 24, 480, FLOOR_Y - 24), shapeRect(1332, 48, 78, 120), 'sub');
        paintSurface(P, r3Wall, formFlat(), {
          ramp: RAMPS.SLATE, body: 2, pattern: patternOf('panels', { cell: 28, seed: 31 }), wear: 0.16, occ: 0,
        }, { z: Z.WALL });
        // Lower dado rail
        paintSurface(P, shapeRect(960, 178, 480, FLOOR_Y - 178), formFlat(), {
          ramp: RAMPS.SLATE, body: 1, pattern: patternOf('boards', { cell: 16, along: 'v', seed: 32 }), occ: 0,
        }, { z: Z.WALL - 0.01 });
        // Slate tile floor
        paintSurface(P, shapeRect(960, FLOOR_Y, 480, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(960, FLOOR_Y, 480, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.025, 10]], seed: 33 }), {
          ramp: RAMPS.SLATE, body: 2, pattern: patternOf('tiles', { cell: 12, seed: 33 }), occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(960, FLOOR_Y, 480, 4), formPlane({ pitch: 60 }), {
          ramp: RAMPS.SLATE, body: 3, light: { gloss: 0.25 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintWindowFrame(P, 1328, 44, 86, 128, RAMPS.STEEL, 2, 2, RAMPS.SKY_NIGHT, 0);

        // === ROOM IV (x = 1440..1920): Plateau East Wing (Pale Winter Daylight) ===
        const r4Wall = shapeOp(shapeRect(1440, 24, 480, FLOOR_Y - 24), shapeRect(1568, 44, 114, 122), 'sub');
        paintSurface(P, r4Wall, formFlat(), {
          ramp: RAMPS.CREAM, body: 3, pattern: patternOf('panels', { cell: 32, seed: 41 }), wear: 0.03, occ: 0,
        }, { z: Z.WALL });
        // Pale baseboard
        paintSurface(P, shapeRect(1440, 208, 480, 16), formFlat(), {
          ramp: RAMPS.PLASTER, body: 3, occ: 0,
        }, { z: Z.WALL - 0.01 });
        // Institutional pale linoleum tiles
        paintSurface(P, shapeRect(1440, FLOOR_Y, 480, WORLD_H - FLOOR_Y), formRelief({ shape: shapeRect(1440, FLOOR_Y, 480, WORLD_H - FLOOR_Y), round: 4, bumps: [[0.02, 10]], seed: 43 }), {
          ramp: RAMPS.CREAM, body: 2, pattern: patternOf('tiles', { cell: 14, seed: 43 }), occ: 255,
        }, { z: Z.SURFACE });
        paintSurface(P, shapeRect(1440, FLOOR_Y, 480, 4), formPlane({ pitch: 62 }), {
          ramp: RAMPS.CREAM, body: 4, light: { gloss: 0.3 }, occ: 255,
        }, { z: Z.SURFACE, ztest: false });
        paintWindowFrame(P, 1564, 40, 122, 130, RAMPS.CREAM, 2, 2, RAMPS.SKY_DAWN, 0);

        // Room archway dividers
        paintArchwayDivider(P, 476, RAMPS.WALNUT, RAMPS.STEEL, false);
        paintArchwayDivider(P, 956, RAMPS.CONCRETE, RAMPS.STEEL, false);
        paintArchwayDivider(P, 1440, RAMPS.STEEL, RAMPS.STEEL, true);
      },
    },

    /* ---- STAGE 5: ROOM PROPS & FURNITURE (All Lit Forms) ---- */
    {
      name: 'room_furniture',
      paint(ctx) {
        const P = ctx.layers.surface;

        // === ROOM I PROPS ===
        // Floor-to-ceiling walnut bookshelves (x = 24..176, y = 44..224)
        paintSurface(P, shapeRect(24, 44, 152, 180), formBevel(shapeRect(24, 44, 152, 180), { width: 3 }), {
          ramp: RAMPS.WALNUT, body: 1, pattern: patternOf('boards', { cell: 14, along: 'v', seed: 101 }), occ: 0,
        }, { z: Z.PROP + 0.02 });
        const shelfYs = [52, 84, 116, 148, 180];
        shelfYs.forEach((sy, idx) => {
          // Dark shelf recess
          paintSurface(P, shapeRect(30, sy, 140, 26), formFlat(), { ramp: RAMPS.WALNUT, body: 0, occ: 0 }, { z: Z.PROP + 0.015 });
          // Individual books + single vermilion ribbon on shelf 2 (y = 116)
          paintBookRow(P, 32, sy + 2, 136, 24, 200 + idx * 17, idx === 2 ? 12 : -1);
          // Shelf lip facing up
          paintSurface(P, shapeRect(28, sy + 26, 144, 4), formPlane({ pitch: 55 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        });

        // Side stand + steaming stainless electric kettle (human-scaled y = 196..224)
        paintSurface(P, shapeRect(192, 196, 32, 4), formPlane({ pitch: 55 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(195, 200, 3, 24), formFlat(), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(218, 200, 3, 24), formFlat(), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(202, 182, 11, 14), formRound({ of: 'cylinder', box: [202, 182, 11, 14] }), {
          ramp: RAMPS.STEEL, body: 3, light: { gloss: 0.7 }, occ: 0,
        }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(213, 185, 4, 8), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });

        // Heavy walnut study desk (human-scaled y = 190..224)
        paintSurface(P, shapeRect(234, 190, 114, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, light: { gloss: 0.25 }, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(238, 195, 26, 29), formBevel(shapeRect(238, 195, 26, 29), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(316, 195, 28, 29), formBevel(shapeRect(316, 195, 28, 29), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        // Upper right drawer slightly ajar with white cotton index card peek + brass pull
        paintSurface(P, shapeRect(319, 198, 22, 10), formBevel(shapeRect(319, 198, 22, 10), { width: 1 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(327, 202, 6, 2), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(321, 195, 12, 3), formFlat(), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.02 });
        // Open Advance Obituary manuscript & red seal on blotter
        paintSurface(P, shapeRect(264, 186, 34, 4), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(288, 187, 4, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.025 });
        // Warm brass desk lamp (x = 248, y = 164..190)
        paintSurface(P, shapeRect(244, 186, 12, 4), formRound({ of: 'dome', box: [244, 186, 12, 4] }), { ramp: RAMPS.BRASS, body: 2, light: { gloss: 0.7 }, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(249, 172, 2, 14), formFlat(), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapePoly([[242, 174], [258, 174], [254, 165], [246, 165]]), formRound({ of: 'cone', box: [242, 165, 16, 9] }), {
          ramp: RAMPS.BRASS, body: 3, light: { gloss: 0.6 }, occ: 0,
        }, { z: Z.PROP - 0.025 });
        paintSurface(P, shapeRect(247, 173, 6, 2), formFlat(), { ramp: RAMPS.BRASS, body: 4, emis: 92, occ: 0 }, { z: Z.PROP - 0.028 });

        // Framed Zurich Symposium Programme on right wall (x = 408..444, y = 104..148)
        paintSurface(P, shapeRect(408, 104, 36, 44), formBevel(shapeRect(408, 104, 36, 44), { width: 2 }), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(412, 108, 28, 36), formFlat(), { ramp: RAMPS.PAPER, body: 3, occ: 0 }, { z: Z.PROP - 0.005 });
        paintSurface(P, shapeRect(416, 114, 20, 3), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(416, 122, 18, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(416, 128, 14, 2), formFlat(), { ramp: RAMPS.SLATE, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });

        // === ROOM II PROPS (Sub-Basement Server Vault) ===
        // LTO Magnetic Tape Library (x = 526..618, y = 104..224)
        paintSurface(P, shapeRect(526, 104, 92, 120), formBevel(shapeRect(526, 104, 92, 120), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 1, pattern: patternOf('panels', { cell: 18, seed: 201 }), occ: 0,
        }, { z: Z.PROP + 0.01 });
        for (let ty = 114; ty <= 198; ty += 22) {
          paintSurface(P, shapeRect(534, ty, 76, 16), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP + 0.005 });
          for (let tx = 538; tx < 606; tx += 7) {
            paintSurface(P, shapeRect(tx, ty + 2, 5, 12), formBevel(shapeRect(tx, ty + 2, 5, 12), { width: 1 }), {
              ramp: RAMPS.CONCRETE, body: 2 + ((tx + ty) % 2), occ: 0,
            }, { z: Z.PROP });
          }
        }

        // Steel Server Rack B-04 (slias-arch-02, x = 678..748, y = 94..224)
        paintSurface(P, shapeRect(678, 94, 70, 130), formBevel(shapeRect(678, 94, 70, 130), { width: 3 }), {
          ramp: RAMPS.STEEL, body: 0, pattern: patternOf('panels', { cell: 14, seed: 204 }), light: { gloss: 0.45 }, occ: 0,
        }, { z: Z.PROP });
        // Rack server blades
        for (let ry = 104; ry <= 204; ry += 14) {
          paintSurface(P, shapeRect(686, ry, 54, 10), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.005 });
          // Cobalt LED strip (subtle emissive)
          paintSurface(P, shapeRect(692, ry + 4, 18, 2), formFlat(), { ramp: RAMPS.COBALT, body: 3, emis: 95, occ: 0 }, { z: Z.PROP - 0.01 });
        }
        // Single Vermilion Status Diode on Rack B-04 (v4.2 UNSIGNED!)
        paintSurface(P, shapeRect(730, 122, 4, 4), formFlat(), { ramp: RAMPS.VERMILION, body: 4, emis: 128, occ: 0 }, { z: Z.PROP - 0.015 });

        // Overhead Projection Screen Frame (live pixel memory vignette renders inside via r.batch!)
        paintSurface(P, shapeRect(768, 72, 92, 62), formBevel(shapeRect(768, 72, 92, 62), { width: 3 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(773, 77, 82, 52), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.005 });

        // Reviewer Query Console Desk (human-scaled y = 192..224)
        paintSurface(P, shapeRect(804, 192, 90, 5), formPlane({ pitch: 56 }), { ramp: RAMPS.STEEL, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(810, 197, 6, 27), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(882, 197, 6, 27), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(826, 168, 34, 24), formBevel(shapeRect(826, 168, 34, 24), { width: 2 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(830, 172, 26, 16), formFlat(), { ramp: RAMPS.COBALT, body: 3, emis: 95, occ: 0 }, { z: Z.PROP - 0.015 });

        // === ROOM III PROPS (Mina Seo's 02:51 AM Forensic Audit Room) ===
        paintSurface(P, shapeRect(998, 190, 96, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1004, 195, 6, 29), formFlat(), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1084, 195, 6, 29), formFlat(), { ramp: RAMPS.WALNUT, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1006, 174, 20, 15), formPlane({ yaw: -16 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(1009, 177, 15, 10), formFlat(), { ramp: RAMPS.COBALT, body: 4, emis: 95, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(1038, 186, 30, 4), formPlane({ pitch: 55 }), { ramp: RAMPS.PAPER, body: 4, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(1044, 187, 18, 2), formFlat(), { ramp: RAMPS.VERMILION, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        paintSurface(P, shapeRect(1076, 182, 8, 8), formRound({ of: 'cylinder', box: [1076, 182, 8, 8] }), { ramp: RAMPS.PLASTER, body: 3, occ: 0 }, { z: Z.PROP - 0.015 });

        // Wall-Mounted Semantic Entropy Scope Frame (x = 1122..1246, y = 68..146)
        paintSurface(P, shapeRect(1122, 68, 124, 78), formBevel(shapeRect(1122, 68, 124, 78), { width: 3 }), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1128, 74, 112, 66), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z: Z.PROP - 0.005 });

        // 4-Drawer Steel Log Cabinet (Exhibits A-E, x = 1268..1312, y = 136..224)
        paintSurface(P, shapeRect(1268, 136, 44, 88), formBevel(shapeRect(1268, 136, 44, 88), { width: 2 }), {
          ramp: RAMPS.STEEL, body: 2, light: { gloss: 0.35 }, occ: 0,
        }, { z: Z.PROP });
        for (let dy = 142; dy <= 202; dy += 20) {
          paintSurface(P, shapeRect(1273, dy, 34, 16), formBevel(shapeRect(1273, dy, 34, 16), { width: 1 }), { ramp: RAMPS.STEEL, body: 3, occ: 0 }, { z: Z.PROP - 0.005 });
          paintSurface(P, shapeRect(1285, dy + 6, 10, 3), formFlat(), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.PROP - 0.01 });
        }

        // === ROOM IV PROPS (Plateau East Wing — Pale Winter Daylight) ===
        // Wall Errata Pinboard (x = 1476..1540, y = 104..166)
        paintSurface(P, shapeRect(1476, 104, 64, 62), formBevel(shapeRect(1476, 104, 64, 62), { width: 2 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1480, 108, 56, 54), formFlat(), { ramp: RAMPS.PLASTER, body: 3, occ: 0 }, { z: Z.PROP - 0.005 });

        // Cast-Iron Radiator under east-wing window (formRidged VERTICAL ribs!)
        paintSurface(
          P,
          shapeRect(1574, 184, 100, 38),
          formRidged(formFlat(), { along: 'v', period: 7, profile: 'round', depth: 3 }),
          { ramp: RAMPS.CREAM, body: 3, light: { gloss: 0.3 }, occ: 0 },
          { z: Z.PROP - 0.005 }
        );
        // Sill Shelf & Objects (x = 1560..1690, y = 166..172)
        paintSurface(P, shapeRect(1560, 168, 130, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.CREAM, body: 4, occ: 0 }, { z: Z.PROP - 0.01 });
        // 1) White melamine mug
        paintSurface(P, shapeRect(1574, 157, 9, 11), formRound({ of: 'cylinder', box: [1574, 157, 9, 11] }), { ramp: RAMPS.PAPER, body: 4, light: { gloss: 0.5 }, occ: 0 }, { z: Z.PROP - 0.015 });
        // 2) Two stacked slate-blue dictionary notebooks
        paintSurface(P, shapeRect(1592, 162, 22, 6), formBevel(shapeRect(1592, 162, 22, 6), { width: 1 }), { ramp: RAMPS.BOOK_BLUE, body: 2, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(1594, 158, 20, 4), formBevel(shapeRect(1594, 158, 20, 4), { width: 1 }), { ramp: RAMPS.BOOK_BLUE, body: 3, occ: 0 }, { z: Z.PROP - 0.018 });
        // 3) Six honey-wood spoons sorted neatly by ascending length!
        for (let s = 0; s < 6; s++) {
          const sx = 1622 + s * 10;
          const sh = 5 + s; // ascending length!
          paintSurface(P, shapeRect(sx, 168 - sh, 3, sh), formFlat(), { ramp: RAMPS.BRASS, body: 2, occ: 0 }, { z: Z.PROP - 0.018 });
          paintSurface(P, shapeEllipse(sx + 1, 168 - sh, 2, 2), formFlat(), { ramp: RAMPS.BRASS, body: 3, occ: 0 }, { z: Z.PROP - 0.02 });
        }

        // Burnt-Orange Plastic Chair beside radiator (x = 1698..1732, y = 168..224)
        paintSurface(P, shapeRect(1702, 200, 3, 24), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1725, 200, 3, 24), formFlat(), { ramp: RAMPS.STEEL, body: 1, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1699, 194, 32, 7), formPlane({ pitch: 55 }), { ramp: RAMPS.ORANGE, body: 3, light: { gloss: 0.4 }, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1724, 168, 7, 28), formBevel(shapeRect(1724, 168, 7, 28), { width: 2 }), { ramp: RAMPS.ORANGE, body: 2, light: { gloss: 0.4 }, occ: 0 }, { z: Z.PROP - 0.01 });

        // Sunlit Sheet 10 Writing Table (human-scaled y = 190..224)
        paintSurface(P, shapeRect(1756, 190, 70, 5), formPlane({ pitch: 58 }), { ramp: RAMPS.WALNUT, body: 3, occ: 0 }, { z: Z.PROP - 0.01 });
        paintSurface(P, shapeRect(1762, 195, 5, 29), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1816, 195, 5, 29), formFlat(), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1772, 186, 34, 4), formPlane({ pitch: 60 }), { ramp: RAMPS.PAPER, body: 4, emis: 22, occ: 0 }, { z: Z.PROP - 0.018 });
        paintSurface(P, shapeRect(1780, 187, 18, 1), formFlat(), { ramp: RAMPS.VERMILION, body: 2, occ: 0 }, { z: Z.PROP - 0.022 });

        // SLIAS Four-Eyes Countersignature Seal Pedestal (y = 184..224)
        paintSurface(P, shapeRect(1848, 184, 38, 40), formBevel(shapeRect(1848, 184, 38, 40), { width: 3 }), { ramp: RAMPS.WALNUT, body: 2, occ: 0 }, { z: Z.PROP });
        paintSurface(P, shapeRect(1858, 174, 18, 10), formRound({ of: 'cylinder', box: [1858, 174, 18, 10] }), { ramp: RAMPS.BRASS, body: 3, emis: 42, light: { gloss: 0.7 }, occ: 0 }, { z: Z.PROP - 0.015 });
        paintSurface(P, shapeRect(1863, 170, 8, 5), formFlat(), { ramp: RAMPS.VERMILION, body: 3, emis: 75, occ: 0 }, { z: Z.PROP - 0.02 });
      },
    },

    /* ---- STAGE 6: CONTACT & CREVICE AMBIENT OCCLUSION ---- */
    {
      name: 'occlusion',
      paint(ctx) {
        bakeOcclusion(ctx.layers.surface, { radius: 4, strength: 0.45 });
      },
    },

    /* ---- STAGE 7: FOREGROUND PARALLAX FRAMING COLUMNS (2.5D Depth!) ---- */
    {
      name: 'foreground_frame',
      paint(ctx) {
        const P = ctx.layers.fore;
        const z = 0.14;
        // Subtle dark ink-toned vertical framing edges near room boundaries
        const cols = [0, Math.round(P.w * 0.25), Math.round(P.w * 0.50), Math.round(P.w * 0.75), P.w - 14];
        for (const cx of cols) {
          paintSurface(P, shapeRect(cx, 0, 12, 36), formFlat(), { ramp: RAMPS.STEEL, body: 0, occ: 0 }, { z });
        }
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
