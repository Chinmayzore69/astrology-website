import { describe, expect, it } from "vitest";
import {
  angularDelta,
  capDevicePixelRatio,
  clampSpinSpeed,
  isSpinRingPoint,
  rashis,
} from "@/lib/vedic-wheel";

describe("Vedic wheel", () => {
  it("includes all twelve Hindu zodiac signs with distinct symbols", () => {
    expect(rashis.map(([name]) => name)).toEqual([
      "मेष",
      "वृषभ",
      "मिथुन",
      "कर्क",
      "सिंह",
      "कन्या",
      "तुला",
      "वृश्चिक",
      "धनु",
      "मकर",
      "कुम्भ",
      "मीन",
    ]);
    expect(new Set(rashis.map((rashi) => rashi[2])).size).toBe(12);
  });
  it("allows clockwise and anticlockwise rotation", () => {
    expect(angularDelta(10, 40)).toBe(30);
    expect(angularDelta(40, 10)).toBe(-30);
  });
  it("does not jump when a drag crosses the angle boundary", () => {
    expect(angularDelta(179, -179)).toBe(2);
    expect(angularDelta(-179, 179)).toBe(-2);
  });
  it("separates the zodiac spin ring from the inner 3D tilt zone", () => {
    expect(isSpinRingPoint(0.85)).toBe(true);
    expect(isSpinRingPoint(0.6)).toBe(true);
    expect(isSpinRingPoint(0.4)).toBe(false);
    expect(isSpinRingPoint(0.1)).toBe(false);
  });
  it("clamps clockwise and anticlockwise flick velocities safely", () => {
    expect(clampSpinSpeed(400)).toBe(220);
    expect(clampSpinSpeed(-400)).toBe(-220);
    expect(clampSpinSpeed(-45)).toBe(-45);
  });
  it("caps devicePixelRatio to 1.5 for smooth rendering on high-DPI and low-end GPUs", () => {
    expect(capDevicePixelRatio(3)).toBe(1.5);
    expect(capDevicePixelRatio(2)).toBe(1.5);
    expect(capDevicePixelRatio(1)).toBe(1);
    expect(capDevicePixelRatio(0)).toBe(1);
    expect(capDevicePixelRatio(undefined)).toBe(1);
  });
});
