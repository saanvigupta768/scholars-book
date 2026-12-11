import * as THREE from "three";

/**
 * Generates a 256x1 hard-banded chrome ramp texture strictly from our palette:
 * dark mocha #2E1F14, mocha #4A3324, lavender #E6E0F0, platinum #E5E4E2,
 * thin dark band, mocha #6F4E37, lavender #E6E0F0, #BDB4CE.
 */
export function createChromeRampTexture(): THREE.CanvasTexture {
  const width = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0.0, "#2E1F14");
    grad.addColorStop(0.14, "#4A3324");
    grad.addColorStop(0.28, "#E6E0F0");
    grad.addColorStop(0.45, "#E5E4E2");
    grad.addColorStop(0.55, "#E5E4E2");
    grad.addColorStop(0.58, "#2E1F14"); // thin sharp dark horizon band
    grad.addColorStop(0.62, "#6F4E37");
    grad.addColorStop(0.76, "#E6E0F0");
    grad.addColorStop(0.9, "#BDB4CE");
    grad.addColorStop(1.0, "#E5E4E2");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a 256x256 spherical MatCap texture using the same sharp chrome bands
 * for the solid chrome/platinum pedestal.
 */
export function createChromeMatcapTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Vertical chrome horizon gradient across sphere
    const vGrad = ctx.createLinearGradient(0, 0, 0, size);
    vGrad.addColorStop(0.0, "#E6E0F0");
    vGrad.addColorStop(0.32, "#E5E4E2");
    vGrad.addColorStop(0.47, "#2E1F14");
    vGrad.addColorStop(0.51, "#4A3324");
    vGrad.addColorStop(0.56, "#E5E4E2");
    vGrad.addColorStop(0.76, "#E6E0F0");
    vGrad.addColorStop(0.92, "#BDB4CE");
    vGrad.addColorStop(1.0, "#4A3324");
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, size, size);

    // Subtle radial specular highlight top-left
    const rad = ctx.createRadialGradient(size * 0.36, size * 0.28, 4, size * 0.42, size * 0.34, size * 0.48);
    rad.addColorStop(0, "rgba(229, 228, 226, 0.72)");
    rad.addColorStop(0.45, "rgba(230, 224, 240, 0.16)");
    rad.addColorStop(1, "rgba(46, 31, 20, 0.18)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
