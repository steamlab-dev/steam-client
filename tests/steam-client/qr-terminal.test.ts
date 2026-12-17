/**
 * Unit tests for the local QR matrix encoder and terminal ASCII/Unicode renderer used in live tests.
 */

import { describe, expect, it } from "vitest";
import { encodeQrMatrix, renderQrTerminal } from "./qr-terminal";

describe("qr-terminal", () => {
  it("encodes a Steam challenge URL with valid finder patterns, timing patterns, and BCH format info", () => {
    const url = "https://s.team/q/1/12345678901234567890";
    const matrix = encodeQrMatrix(url);
    const size = matrix.length;

    expect(size).toBeGreaterThanOrEqual(21);
    expect((size - 17) % 4).toBe(0);

    // Top-left 7x7 finder outer ring & 3x3 inner square
    for (let i = 0; i < 7; i++) {
      expect(matrix[0]?.[i]).toBe(true);
      expect(matrix[6]?.[i]).toBe(true);
      expect(matrix[i]?.[0]).toBe(true);
      expect(matrix[i]?.[6]).toBe(true);
    }
    expect(matrix[3]?.[3]).toBe(true);
    expect(matrix[1]?.[1]).toBe(false);

    // Fixed dark module
    expect(matrix[size - 8]?.[8]).toBe(true);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      expect(matrix[6]?.[i]).toBe(i % 2 === 0);
      expect(matrix[i]?.[6]).toBe(i % 2 === 0);
    }

    // Both format info copies match and pass BCH(15,5) syndrome check for EC Level L (0b01)
    const readCopy1 = (): number => {
      let val = 0;
      for (let i = 0; i <= 5; i++) {
        val = (val << 1) | (matrix[8]?.[i] ? 1 : 0);
      }
      val = (val << 1) | (matrix[8]?.[7] ? 1 : 0);
      val = (val << 1) | (matrix[8]?.[8] ? 1 : 0);
      val = (val << 1) | (matrix[7]?.[8] ? 1 : 0);
      for (let i = 5; i >= 0; i--) {
        val = (val << 1) | (matrix[i]?.[8] ? 1 : 0);
      }
      return val;
    };

    const readCopy2 = (): number => {
      let val = 0;
      for (let i = 0; i < 7; i++) {
        val = (val << 1) | (matrix[size - 1 - i]?.[8] ? 1 : 0);
      }
      for (let i = 0; i < 8; i++) {
        val = (val << 1) | (matrix[8]?.[size - 8 + i] ? 1 : 0);
      }
      return val;
    };

    const rawFmt = readCopy1();
    expect(readCopy2()).toBe(rawFmt);

    const unmasked = rawFmt ^ 0x5412;
    expect((unmasked >>> 13) & 0b11).toBe(0b01); // EC level L
    let rem = unmasked;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) {
        rem ^= 0x537 << (i - 10);
      }
    }
    expect(rem).toBe(0);
  });

  it("renders half-block Unicode QR output with quiet zone", () => {
    const rendered = renderQrTerminal("https://s.team/q/1/abc", 2);
    const lines = rendered.split("\n");
    expect(lines.length).toBeGreaterThan(10);
    expect(lines[0]).toMatch(/^█+$/);
  });
});
