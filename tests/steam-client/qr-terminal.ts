/**
 * Minimal ISO/IEC 18004 QR Code (Model 2, Byte mode, Error Correction Level L)
 * encoder and Unicode half-block terminal renderer for interactive live tests.
 */

// [totalDataCodewords, ecCodewordsPerBlock, group1Blocks, group1DataCodewords, group2Blocks, group2DataCodewords]
type VersionSpec = readonly [number, number, number, number, number, number];

const EC_L_SPECS: readonly VersionSpec[] = [
  [0, 0, 0, 0, 0, 0], // placeholder 0
  [19, 7, 1, 19, 0, 0], // v1 (21x21)
  [34, 10, 1, 34, 0, 0], // v2 (25x25)
  [55, 15, 1, 55, 0, 0], // v3 (29x29)
  [80, 20, 1, 80, 0, 0], // v4 (33x33)
  [108, 26, 1, 108, 0, 0], // v5 (37x37)
  [136, 18, 2, 68, 0, 0], // v6 (41x41)
  [156, 20, 2, 78, 0, 0], // v7 (45x45)
  [194, 24, 2, 97, 0, 0], // v8 (49x49)
  [232, 30, 2, 116, 0, 0], // v9 (53x53)
  [274, 18, 2, 68, 2, 69], // v10 (57x57)
];

const ALIGNMENT_COORDS: readonly (readonly number[])[] = [
  [],
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) {
      x ^= 0x11d;
    }
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255] as number;
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) {
    return 0;
  }
  return GF_EXP[((GF_LOG[a] as number) + (GF_LOG[b] as number)) % 255] as number;
}

function rsGeneratorPoly(ecLen: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < ecLen; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i] as number;
    for (let j = 0; j < poly.length; j++) {
      next[j] = (next[j] as number) ^ (poly[j] as number);
      next[j + 1] = (next[j + 1] as number) ^ gfMul(poly[j] as number, factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data: Uint8Array, ecLen: number): Uint8Array {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = (data[i] as number) ^ (res[0] as number);
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        res[j] = (res[j] as number) ^ gfMul(gen[j + 1] as number, factor);
      }
    }
  }
  return res;
}

function selectVersion(byteLength: number): number {
  for (let v = 1; v < EC_L_SPECS.length; v++) {
    const spec = EC_L_SPECS[v] as VersionSpec;
    const countBits = v <= 9 ? 8 : 16;
    const overheadBits = 4 + countBits;
    const capacityBits = spec[0] * 8;
    if (overheadBits + byteLength * 8 <= capacityBits) {
      return v;
    }
  }
  throw new Error(`QR payload too long (${byteLength} bytes); maximum supported is 271 bytes`);
}

function buildCodewords(payload: Uint8Array, version: number): Uint8Array {
  const spec = EC_L_SPECS[version] as VersionSpec;
  const totalDataBytes = spec[0];
  const ecBytesPerBlock = spec[1];
  const g1Blocks = spec[2];
  const g1DataBytes = spec[3];
  const g2Blocks = spec[4];
  const g2DataBytes = spec[5];

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Byte mode indicator (0100) + character count
  pushBits(0b0100, 4);
  pushBits(payload.length, version <= 9 ? 8 : 16);
  for (const byte of payload) {
    pushBits(byte, 8);
  }

  const maxBits = totalDataBytes * 8;
  const terminatorLen = Math.min(4, maxBits - bits.length);
  pushBits(0, terminatorLen);
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  const dataBytes = new Uint8Array(totalDataBytes);
  let byteIdx = 0;
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) {
      b = (b << 1) | (bits[i + j] ?? 0);
    }
    dataBytes[byteIdx++] = b;
  }

  let padToggle = true;
  while (byteIdx < totalDataBytes) {
    dataBytes[byteIdx++] = padToggle ? 0xec : 0x11;
    padToggle = !padToggle;
  }

  // Split into RS blocks & interleave
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  for (let b = 0; b < g1Blocks; b++) {
    const block = dataBytes.subarray(offset, offset + g1DataBytes);
    dataBlocks.push(block);
    ecBlocks.push(rsComputeEc(block, ecBytesPerBlock));
    offset += g1DataBytes;
  }
  for (let b = 0; b < g2Blocks; b++) {
    const block = dataBytes.subarray(offset, offset + g2DataBytes);
    dataBlocks.push(block);
    ecBlocks.push(rsComputeEc(block, ecBytesPerBlock));
    offset += g2DataBytes;
  }

  const totalCodewords = totalDataBytes + (g1Blocks + g2Blocks) * ecBytesPerBlock;
  const result = new Uint8Array(totalCodewords);
  let outIdx = 0;

  const maxDataLen = Math.max(g1DataBytes, g2DataBytes);
  for (let i = 0; i < maxDataLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) {
        result[outIdx++] = block[i] as number;
      }
    }
  }
  for (let i = 0; i < ecBytesPerBlock; i++) {
    for (const ec of ecBlocks) {
      result[outIdx++] = ec[i] as number;
    }
  }

  return result;
}

function bchFormatBits(mask: number): number {
  // EC Level L = 01
  const data = (0b01 << 3) | mask;
  let rem = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((rem >>> i) & 1) {
      rem ^= 0x537 << (i - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function bchVersionBits(version: number): number {
  let rem = version << 12;
  for (let i = 17; i >= 12; i--) {
    if ((rem >>> i) & 1) {
      rem ^= 0x1f25 << (i - 12);
    }
  }
  return (version << 12) | rem;
}

function createMatrix(version: number): {
  modules: boolean[][];
  isFunction: boolean[][];
  size: number;
} {
  const size = version * 4 + 17;
  const modules = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const isFunction = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));

  const setFn = (r: number, c: number, dark: boolean) => {
    const row = modules[r];
    const fnRow = isFunction[r];
    if (row && fnRow) {
      row[c] = dark;
      fnRow[c] = true;
    }
  };

  const drawFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) {
          continue;
        }
        const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
        setFn(r, c, dist !== 2 && dist !== 4);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Alignment patterns
  const coords = ALIGNMENT_COORDS[version] ?? [];
  for (const cr of coords) {
    for (const cc of coords) {
      if ((cr <= 8 && cc <= 8) || (cr <= 8 && cc >= size - 9) || (cr >= size - 9 && cc <= 8)) {
        continue;
      }
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          setFn(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setFn(6, i, i % 2 === 0);
    setFn(i, 6, i % 2 === 0);
  }

  // Dark module & reserve format/version areas
  setFn(size - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      setFn(8, i, false);
      setFn(i, 8, false);
    }
  }
  for (let i = 0; i < 8; i++) {
    setFn(8, size - 1 - i, false);
    if (i < 7) {
      setFn(size - 1 - i, 8, false);
    }
  }

  if (version >= 7) {
    const vBits = bchVersionBits(version);
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >>> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = size - 11 + (i % 3);
      setFn(a, b, bit);
      setFn(b, a, bit);
    }
  }

  return { modules, isFunction, size };
}

function placeCodewords(
  modules: boolean[][],
  isFunction: boolean[][],
  size: number,
  codewords: Uint8Array,
): void {
  let bitIndex = 0;
  const totalBits = codewords.length * 8;
  let upward = true;

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) {
      right = 5;
    }
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let colOffset = 0; colOffset < 2; colOffset++) {
        const c = right - colOffset;
        if (!isFunction[r]?.[c]) {
          let dark = false;
          if (bitIndex < totalBits) {
            dark = (((codewords[bitIndex >>> 3] as number) >>> (7 - (bitIndex & 7))) & 1) === 1;
            bitIndex++;
          }
          const row = modules[r];
          if (row) {
            row[c] = dark;
          }
        }
      }
    }
    upward = !upward;
  }
}

function maskCondition(mask: number, r: number, c: number): boolean {
  switch (mask) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}

function applyMaskAndFormat(
  baseModules: boolean[][],
  isFunction: boolean[][],
  size: number,
  mask: number,
): boolean[][] {
  const grid = baseModules.map((row, r) =>
    row.map((val, c) => (!isFunction[r]?.[c] && maskCondition(mask, r, c) ? !val : val)),
  );

  const fmt = bchFormatBits(mask);
  const setFmt = (r: number, c: number, bitIndexFromLsb: number) => {
    const row = grid[r];
    if (row) {
      row[c] = ((fmt >>> bitIndexFromLsb) & 1) === 1;
    }
  };

  // Top-left format copy: bit 14 (MSB) at (8,0) .. bit 0 (LSB) at (0,8)
  for (let i = 0; i <= 5; i++) {
    setFmt(8, i, 14 - i);
  }
  setFmt(8, 7, 8);
  setFmt(8, 8, 7);
  setFmt(7, 8, 6);
  for (let i = 0; i <= 5; i++) {
    setFmt(5 - i, 8, 5 - i);
  }

  // Bottom-left + top-right format copy: bit 14 at (size-1,8) .. bit 0 at (8,size-1)
  for (let i = 0; i < 7; i++) {
    setFmt(size - 1 - i, 8, 14 - i);
  }
  for (let i = 0; i < 8; i++) {
    setFmt(8, size - 8 + i, 7 - i);
  }

  return grid;
}

function computePenalty(grid: boolean[][], size: number): number {
  let penalty = 0;

  // Rule 1 & Rule 3 (rows and columns)
  for (let r = 0; r < size; r++) {
    let runColorRow = false;
    let runLenRow = 0;
    let runColorCol = false;
    let runLenCol = 0;

    for (let c = 0; c < size; c++) {
      const rowBit = Boolean(grid[r]?.[c]);
      if (rowBit === runColorRow) {
        runLenRow++;
      } else {
        if (runLenRow >= 5) {
          penalty += runLenRow - 2;
        }
        runColorRow = rowBit;
        runLenRow = 1;
      }

      const colBit = Boolean(grid[c]?.[r]);
      if (colBit === runColorCol) {
        runLenCol++;
      } else {
        if (runLenCol >= 5) {
          penalty += runLenCol - 2;
        }
        runColorCol = colBit;
        runLenCol = 1;
      }
    }
    if (runLenRow >= 5) {
      penalty += runLenRow - 2;
    }
    if (runLenCol >= 5) {
      penalty += runLenCol - 2;
    }
  }

  // Rule 2: 2x2 blocks of same color
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = grid[r]?.[c];
      if (v === grid[r]?.[c + 1] && v === grid[r + 1]?.[c] && v === grid[r + 1]?.[c + 1]) {
        penalty += 3;
      }
    }
  }

  // Rule 3: 1:1:3:1:1 finder-like pattern with 4 light modules on either side
  const isFinderLike = (getBit: (idx: number) => boolean, start: number): boolean => {
    const b0 = getBit(start);
    const b1 = getBit(start + 1);
    const b2 = getBit(start + 2);
    const b3 = getBit(start + 3);
    const b4 = getBit(start + 4);
    const b5 = getBit(start + 5);
    const b6 = getBit(start + 6);
    if (!(b0 && !b1 && b2 && b3 && b4 && !b5 && b6)) {
      return false;
    }
    const leftClear =
      start >= 4 &&
      !getBit(start - 1) &&
      !getBit(start - 2) &&
      !getBit(start - 3) &&
      !getBit(start - 4);
    const rightClear =
      start + 10 < size &&
      !getBit(start + 7) &&
      !getBit(start + 8) &&
      !getBit(start + 9) &&
      !getBit(start + 10);
    return leftClear || rightClear;
  };

  for (let r = 0; r < size; r++) {
    const row = grid[r];
    if (!row) {
      continue;
    }
    for (let c = 0; c <= size - 11; c++) {
      if (isFinderLike((idx) => Boolean(row[idx]), c)) {
        penalty += 40;
      }
      if (isFinderLike((idx) => Boolean(grid[idx]?.[r]), c)) {
        penalty += 40;
      }
    }
  }

  // Rule 4: dark module ratio
  let darkCount = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r]?.[c]) {
        darkCount++;
      }
    }
  }
  const percentDiff = Math.abs((darkCount * 100) / (size * size) - 50);
  penalty += Math.floor(percentDiff / 5) * 10;

  return penalty;
}

/**
 * Encodes a UTF-8 string as an ISO/IEC 18004 QR Code matrix (`true` = dark module).
 */
export function encodeQrMatrix(text: string): boolean[][] {
  const payload = Buffer.from(text, "utf8");
  const version = selectVersion(payload.length);
  const codewords = buildCodewords(payload, version);
  const { modules, isFunction, size } = createMatrix(version);
  placeCodewords(modules, isFunction, size, codewords);

  let bestGrid: boolean[][] | null = null;
  let bestPenalty = Number.POSITIVE_INFINITY;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = applyMaskAndFormat(modules, isFunction, size, mask);
    const penalty = computePenalty(candidate, size);
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestGrid = candidate;
    }
  }

  return bestGrid as boolean[][];
}

/**
 * Renders a scannable QR code using Unicode half-block characters (`█`, `▀`, `▄`, ` `)
 * with a quiet zone border suitable for dark-background terminals.
 */
export function renderQrTerminal(text: string, quietZone = 2): string {
  const matrix = encodeQrMatrix(text);
  const size = matrix.length;
  const total = size + quietZone * 2;
  const isDark = (r: number, c: number): boolean => {
    const mr = r - quietZone;
    const mc = c - quietZone;
    if (mr < 0 || mr >= size || mc < 0 || mc >= size) {
      return false;
    }
    return Boolean(matrix[mr]?.[mc]);
  };

  const lines: string[] = [];
  for (let r = 0; r < total; r += 2) {
    let line = "";
    for (let c = 0; c < total; c++) {
      const topDark = isDark(r, c);
      const bottomDark = r + 1 < total ? isDark(r + 1, c) : false;
      if (!topDark && !bottomDark) {
        line += "█";
      } else if (!topDark && bottomDark) {
        line += "▀";
      } else if (topDark && !bottomDark) {
        line += "▄";
      } else {
        line += " ";
      }
    }
    lines.push(line);
  }
  return lines.join("\n");
}
