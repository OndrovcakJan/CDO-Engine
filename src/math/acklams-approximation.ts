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

import { correlation_factor } from "./constants.js";

export function inverseNormalCDF(p = correlation_factor) {
  if (p < 0.02425) {
    const q = Math.sqrt(-2 * Math.log(p));

    const inverseNormalCDF =
      (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
      ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
  }
  return inverseNormalCDF;
}
