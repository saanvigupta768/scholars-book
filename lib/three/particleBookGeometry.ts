import * as THREE from "three";

/**
 * Procedurally samples particles on the surface of an open book:
 * - Two thick hardcovers angled open in a V
 * - Curved spine at the center cradle
 * - Fan of curved page blocks forming a V, with fine page lines
 *
 * Particles are generated in a deterministic shuffled order so setting
 * geometry.setDrawRange(0, count) smoothly scales particle density across
 * all tiers (120k down to 10k) with zero buffer reallocation.
 */
export function createParticleBookGeometry(maxParticles = 120000): THREE.BufferGeometry {
  const positions = new Float32Array(maxParticles * 3);
  const normals = new Float32Array(maxParticles * 3);
  const seeds = new Float32Array(maxParticles);
  const sizes = new Float32Array(maxParticles);

  // Deterministic PRNG (Mulberry32) so geometry is consistent and reproducible
  let state = 0x5343484f;
  const rand = () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // Pre-compute shuffled indices so any prefix [0..N) is a uniform sample of the whole book
  const order = new Uint32Array(maxParticles);
  for (let i = 0; i < maxParticles; i++) order[i] = i;
  for (let i = maxParticles - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }

  const writeParticle = (
    rawIndex: number,
    px: number,
    py: number,
    pz: number,
    nx: number,
    ny: number,
    nz: number,
    size: number
  ) => {
    const idx = order[rawIndex];
    const i3 = idx * 3;
    positions[i3] = px;
    positions[i3 + 1] = py;
    positions[i3 + 2] = pz;

    const len = Math.hypot(nx, ny, nz) || 1;
    normals[i3] = nx / len;
    normals[i3 + 1] = ny / len;
    normals[i3 + 2] = nz / len;

    seeds[idx] = rand();
    sizes[idx] = size;
  };

  // Book dimensions
  const halfDepth = 1.05; // Z from -1.05 to +1.05
  const coverWidth = 1.45;
  const coverThickness = 0.085;
  const coverAngle = 0.34; // ~19.5 deg V-open angle

  // Partition counts: 24% hardcovers, 8% spine, 44% curved top page surfaces, 24% fine fanned page edges
  const coverCount = Math.floor(maxParticles * 0.24);
  const spineCount = Math.floor(maxParticles * 0.08);
  const pageSurfaceCount = Math.floor(maxParticles * 0.44);
  const pageEdgeCount = maxParticles - coverCount - spineCount - pageSurfaceCount;

  let cursor = 0;

  // 1. Two thick hardcovers (left & right)
  for (let i = 0; i < coverCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const u = rand(); // 0 (spine) -> 1 (outer edge)
    const v = rand() * 2 - 1; // -1..1 along Z
    const faceRoll = rand();

    let lx = 0.08 + u * coverWidth;
    let ly = 0;
    let lz = v * halfDepth;
    let lnx = 0;
    let lny = 1;
    let lnz = 0;

    if (faceRoll < 0.42) {
      // Top inner cover face
      ly = 0;
      lny = 1;
    } else if (faceRoll < 0.84) {
      // Bottom outer cover face
      ly = -coverThickness;
      lny = -1;
    } else if (faceRoll < 0.92) {
      // Fore-edge rim of hardcover
      lx = 0.08 + coverWidth;
      ly = -rand() * coverThickness;
      lnx = 1;
      lny = 0;
    } else {
      // Top/Bottom Z rim of hardcover
      lz = (rand() < 0.5 ? -1 : 1) * halfDepth;
      ly = -rand() * coverThickness;
      lnz = lz > 0 ? 1 : -1;
      lny = 0;
    }

    // Rotate around Z by side * coverAngle
    const angle = side * coverAngle;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const sx = side * lx;
    const wx = sx * cosA - ly * sinA;
    const wy = sx * sinA + ly * cosA;
    const wnx = side * lnx * cosA - lny * sinA;
    const wny = side * lnx * sinA + lny * cosA;

    writeParticle(cursor++, wx, wy, lz, wnx, wny, lnz, 1.35 + rand() * 0.9);
  }

  // 2. Curved rounded spine connecting the two covers
  for (let i = 0; i < spineCount; i++) {
    const theta = (rand() - 0.5) * Math.PI * 0.85; // bottom arc
    const r = 0.12 + rand() * 0.03;
    const z = (rand() * 2 - 1) * halfDepth;
    const px = Math.sin(theta) * r;
    const py = -Math.cos(theta) * r - 0.02;
    writeParticle(cursor++, px, py, z, Math.sin(theta), -Math.cos(theta), 0, 1.4 + rand() * 0.8);
  }

  // Helper for curved page profile forming a sculptural gull-wing V
  const evalPageCurve = (side: number, u: number, layerT: number) => {
    // u: 0 (spine gutter) -> 1 (outer page edge)
    // layerT: 0 (bottom page) -> 1 (top open page)
    const maxAngle = 0.36;
    const fanAngle = maxAngle + layerT * 0.38; // fanned upward V
    const arch = Math.sin(u * Math.PI) * (0.14 + layerT * 0.16) - u * u * 0.07;
    const dist = 0.05 + u * (coverWidth - 0.08);
    const baseY = 0.02 + layerT * 0.22;
    const px = side * dist * Math.cos(fanAngle);
    const py = baseY + dist * Math.sin(fanAngle) + arch;
    // Approximate curve normal
    const slope = Math.tan(fanAngle) + (Math.cos(u * Math.PI) * Math.PI * (0.14 + layerT * 0.16)) / coverWidth;
    const nx = -side * slope;
    const ny = 1;
    return { px, py, nx, ny };
  };

  // 3. Curved top page surfaces & stacked inner page blocks
  const pageLayers = 14;
  for (let i = 0; i < pageSurfaceCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const layerIdx = Math.floor(rand() * pageLayers);
    // Concentrate more particles on top visible spread + fine page lines across layers
    const layerT = rand() < 0.48 ? 1.0 : layerIdx / (pageLayers - 1);
    // Bias u subtly toward fine horizontal page lines on top sheet
    let u = rand();
    let v = rand() * 2 - 1;
    if (layerT === 1.0 && rand() < 0.45) {
      // Quantize v into crisp readable page lines
      const lineIdx = Math.floor(rand() * 26);
      v = -0.82 + (lineIdx / 25) * 1.64 + (rand() - 0.5) * 0.012;
      u = 0.12 + rand() * 0.78;
    }

    const { px, py, nx, ny } = evalPageCurve(side, u, layerT);
    const pz = v * (halfDepth - 0.06);
    writeParticle(cursor++, px, py, pz, nx, ny, 0.08, layerT === 1.0 ? 1.2 + rand() * 0.85 : 1.0 + rand() * 0.7);
  }

  // 4. Fine fanned page edges (fore-edge, top-edge, bottom-edge)
  const edgeSheets = 22;
  for (let i = 0; i < pageEdgeCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const sheetIdx = Math.floor(rand() * edgeSheets);
    const layerT = sheetIdx / (edgeSheets - 1);
    const isForeEdge = rand() < 0.55;

    if (isForeEdge) {
      const u = 0.985 + (rand() - 0.5) * 0.015;
      const v = rand() * 2 - 1;
      const { px, py } = evalPageCurve(side, u, layerT);
      writeParticle(cursor++, px, py, v * (halfDepth - 0.06), side, 0.2, 0, 1.1 + rand() * 0.75);
    } else {
      const u = rand();
      const endSign = rand() < 0.5 ? -1 : 1;
      const { px, py } = evalPageCurve(side, u, layerT);
      writeParticle(cursor++, px, py, endSign * (halfDepth - 0.06), 0, 0.25, endSign, 1.05 + rand() * 0.7);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aNormal", new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setDrawRange(0, maxParticles);
  geometry.computeBoundingSphere();
  return geometry;
}
