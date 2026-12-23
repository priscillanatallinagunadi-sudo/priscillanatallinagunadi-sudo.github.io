export function orbit(r0: number, k: number) {
  const M = 1;
  const h = k * Math.sqrt((M * r0 * r0) / (r0 - 3 * M));
  let u = 1 / r0;
  let v = 0;
  const step = 0.005;
  const points: [number, number][] = [[r0, 0]];

  for (let phi = step; phi < 12 * Math.PI; phi += step) {
    v += (-u + M / (h * h) + 3 * M * u * u) * step;
    u += v * step;
    if (u <= 0.01) return { points, fate: "It flew far away" };
    const r = 1 / u;
    points.push([r * Math.cos(phi), r * Math.sin(phi)]);
    if (r <= 2 * M) return { points, fate: "It fell into the black hole" };
  }
  return { points, fate: "Still orbiting when the simulation ended" };
}
