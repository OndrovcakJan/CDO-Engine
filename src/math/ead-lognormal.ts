
import { RandomNormal } from "./box-muller-transform.js";

export function LogNormalEad(medianEad: number, sigma: number = 0.75): number {
  const mu = Math.log(medianEad);
  const z = RandomNormal();

  const ead = Math.exp(mu + sigma * z);

  return Math.round(ead);
}
