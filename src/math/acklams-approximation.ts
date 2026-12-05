import {
  a1,
  a2,
  a3,
  a4,
  a5,
  a6,
  b1,
  b2,
  b3,
  b4,
  b5,
  c1,
  c2,
  c3,
  c4,
  c5,
  c6,
  d1,
  d2,
  d3,
  d4,
} from "./constants.js";

export function inverseNormalCDF(p: number): number {
  if (p <= 0 || p >= 1 || Number.isNaN(p)) {
    throw new RangeError("Parametr p musí být v otevřeném intervalu (0, 1).");
  }

  if (p < 0.02425) {
    const q = Math.sqrt(-2 * Math.log(p));

    return (
      (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
      ((((d1 * q + d2) * q + d3) * q + d4) * q + 1)
    );
  }

  if (p > 1 - 0.02425) {
    const q = Math.sqrt(-2 * Math.log(1 - p));

    return -(
      (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
      ((((d1 * q + d2) * q + d3) * q + d4) * q + 1)
    );
  }

  const q = p - 0.5;
  const r = q * q;
  return (
    ((((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q) /
    (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1)
  );
}
