export function RandomNormal(): number {
  let u = 0;
  let v = 0;

  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();

  const radius = Math.sqrt(-2.0 * Math.log(u));
  const theta = 2.0 * Math.PI * v;

  const z1 = radius * Math.cos(theta);

  return z1;
}
