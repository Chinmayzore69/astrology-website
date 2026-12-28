export const rashis = [
  ["मेष", "Mesha", "♈", "Ram"],
  ["वृषभ", "Vrishabha", "♉", "Bull"],
  ["मिथुन", "Mithuna", "♊", "Twins"],
  ["कर्क", "Karka", "♋", "Crab"],
  ["सिंह", "Simha", "♌", "Lion"],
  ["कन्या", "Kanya", "♍", "Maiden"],
  ["तुला", "Tula", "♎", "Scales"],
  ["वृश्चिक", "Vrishchika", "♏", "Scorpion"],
  ["धनु", "Dhanu", "♐", "Archer"],
  ["मकर", "Makara", "♑", "Makara"],
  ["कुम्भ", "Kumbha", "♒", "Water bearer"],
  ["मीन", "Meena", "♓", "Fish"],
] as const;

// The shortest signed arc keeps dragging continuous across the atan2 seam.
export function angularDelta(previous: number, current: number) {
  return ((current - previous + 540) % 360) - 180;
}

// Normalized radius matching the inner edge of the 12-Rashi band (r=185/300 inside the 92% disc).
export const SPIN_RING_THRESHOLD = 0.54;

export function isSpinRingPoint(radiusNorm: number, threshold = SPIN_RING_THRESHOLD) {
  return radiusNorm >= threshold;
}

export function clampSpinSpeed(speed: number, limit = 220) {
  return Math.max(-limit, Math.min(limit, speed));
}

export const MAX_WHEEL_DPR = 1.5;

export function capDevicePixelRatio(rawDpr: number | undefined, maxDpr = MAX_WHEEL_DPR) {
  const safe = typeof rawDpr === "number" && Number.isFinite(rawDpr) && rawDpr > 0 ? rawDpr : 1;
  return Math.min(safe, maxDpr);
}
