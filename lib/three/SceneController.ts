import * as THREE from "three";
import { createChromeRampTexture, createChromeMatcapTexture } from "./chromeRamp";
import { createParticleBookGeometry } from "./particleBookGeometry";

export type DeviceTier = "high" | "laptop" | "tablet" | "phone" | "low" | "none";

export const TIER_CONFIG: Record<
  Exclude<DeviceTier, "none">,
  { particles: number; dpr: number }
> = {
  high: { particles: 120000, dpr: 1.75 },
  laptop: { particles: 60000, dpr: 1.75 },
  tablet: { particles: 35000, dpr: 1.5 },
  phone: { particles: 20000, dpr: 1.25 },
  low: { particles: 10000, dpr: 1.0 },
};

const TIER_ORDER: Exclude<DeviceTier, "none">[] = ["high", "laptop", "tablet", "phone", "low"];

const MAX_IMPULSES = 16;

const BOOK_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aNormal;
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uIntroProgress; // 0 = swirling dust, 1 = assembled book
  uniform vec4 uImpulsesPos[${MAX_IMPULSES}]; // xyz = local space pos, w = age (sec)
  uniform vec4 uImpulsesVel[${MAX_IMPULSES}]; // xyz = velocity/dir, w = strength

  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying float vSeed;

  // Compact 3D hash-noise for swirling intro & subtle idle drift
  float hash13(vec3 p3) {
    p3 = fract(p3 * 0.1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vSeed = aSeed;
    vec3 pos = position;

    // 1. Intro swirl: dust cloud converges smoothly into book home positions
    if (uIntroProgress < 0.999) {
      float inv = 1.0 - uIntroProgress;
      float easeInv = inv * inv * (3.0 - 2.0 * inv);
      float swirlAngle = (aSeed * 6.28318 + uTime * 1.4) + easeInv * 4.2;
      float radius = (0.9 + aSeed * 2.1) * easeInv;
      vec3 cloudOffset = vec3(
        cos(swirlAngle) * radius,
        sin(aSeed * 12.56 + uTime * 1.2) * 1.25 * easeInv + easeInv * 0.35,
        sin(swirlAngle) * radius * 0.85
      );
      pos = mix(pos + cloudOffset, pos, uIntroProgress);
    }

    // 2. Idle slow breathing drift
    float breath = sin(uTime * 1.15 + aSeed * 6.2831) * 0.016;
    pos += aNormal * breath;

    // 3. Stateless 16-slot GPU impulse ring buffer for cursor/touch scatter
    for (int i = 0; i < ${MAX_IMPULSES}; i++) {
      vec4 impPos = uImpulsesPos[i];
      vec4 impVel = uImpulsesVel[i];
      float age = impPos.w;
      float strength = impVel.w;

      if (strength > 0.001 && age >= 0.0 && age < 1.35) {
        vec3 diff = pos - impPos.xyz;
        float dist = length(diff);
        float radius = 0.72 + strength * 0.18;
        if (dist < radius) {
          float falloff = 1.0 - (dist / radius);
          falloff = falloff * falloff;
          // Exponential decay over ~1.2s
          float decay = exp(-age * 2.45);
          // Rise quickly then glide back smoothly
          float envelope = smoothstep(0.0, 0.08, age) * decay;
          vec3 radialDir = dist > 0.001 ? diff / dist : aNormal;
          // Slight swirl orthogonal to view Z
          vec3 swirlDir = vec3(-radialDir.y, radialDir.x, radialDir.z * 0.35);
          vec3 push = radialDir * 0.55 + swirlDir * 0.28 + impVel.xyz * 0.35;
          pos += push * falloff * envelope * strength;
        }
      }
    }

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vec4 mvPos = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPos;

    vWorldNormal = normalize(mat3(modelMatrix) * aNormal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    // Keep particle size constant during scatter (no fading)
    float distScale = clamp(7.2 / max(-mvPos.z, 1.0), 0.75, 2.2);
    gl_PointSize = aSize * uPixelRatio * distScale;
  }
`;

const BOOK_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uChromeRamp;
  uniform float uTime;

  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying float vSeed;

  void main() {
    // Soft round disc per particle
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;
    float discAlpha = smoothstep(1.0, 0.45, r2);

    // Lit-sphere normal shading mapped through 256x1 chrome ramp
    vec3 n = normalize(vWorldNormal);
    vec3 v = normalize(vViewDir);
    // Combine surface normal with point-disc spherical normal for 3D bead glint
    vec3 beadN = normalize(vec3(uv * 0.45, sqrt(max(0.0, 1.0 - r2 * 0.25))));
    vec3 litN = normalize(mix(n, beadN, 0.22));

    vec3 lightDir = normalize(vec3(0.45, 0.82, 0.55));
    float ndl = dot(litN, lightDir) * 0.5 + 0.5;
    float viewReflect = dot(reflect(-v, litN), vec3(0.0, 1.0, 0.35)) * 0.5 + 0.5;
    float rampU = clamp(mix(ndl, viewReflect, 0.48), 0.02, 0.98);

    vec3 chromeCol = texture2D(uChromeRamp, vec2(rampU, 0.5)).rgb;

    // Fresnel rim in Pale Lavender (#E6E0F0)
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.4);
    vec3 lavender = vec3(0.902, 0.878, 0.941);
    chromeCol = mix(chromeCol, lavender, fresnel * 0.55);

    // Random subtle sparkle glints
    float twinkle = sin(uTime * 3.2 + vSeed * 80.0);
    float sparkle = smoothstep(0.965, 1.0, twinkle) * 0.55;
    chromeCol += vec3(0.898, 0.894, 0.886) * sparkle;

    gl_FragColor = vec4(chromeCol, discAlpha * 0.95);
  }
`;

export interface SceneControllerOptions {
  canvas: HTMLCanvasElement;
  initialTier: Exclude<DeviceTier, "none">;
  reducedMotion: boolean;
  skipIntro: boolean;
  onTierDowngrade?: (newTier: Exclude<DeviceTier, "none">) => void;
  onContextLost?: () => void;
  onContextRestored?: () => void;
}

export class SceneController {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private rootGroup: THREE.Group;
  private bookGroup: THREE.Group;
  private bookGeometry: THREE.BufferGeometry;
  private bookMaterial: THREE.ShaderMaterial;
  private bookPoints: THREE.Points;
  private chromeRampTex: THREE.CanvasTexture;
  private matcapTex: THREE.CanvasTexture;
  private pedestalGroup: THREE.Group;
  private disposables: Array<{ dispose: () => void }> = [];

  private anchorEl: HTMLElement | null = null;
  private currentTier: Exclude<DeviceTier, "none">;
  private reducedMotion: boolean;
  private isDisposed = false;
  private isTabHidden = false;
  private isOffscreen = false;
  private rafId = 0;
  private lastFrameTime = performance.now();
  private elapsed = 0;
  private introElapsed = 0;
  private readonly introDuration = 2.4;

  // Ring buffer of 16 GPU pointer impulses
  private impulseWriteIdx = 0;
  private impulsePosData: THREE.Vector4[] = [];
  private impulseVelData: THREE.Vector4[] = [];
  private impulseBirthTimes: number[] = [];

  // Lerped anchor world placement
  private targetPos = new THREE.Vector3(1.5, 0.0, 0.0);
  private curPos = new THREE.Vector3(1.5, 0.0, 0.0);
  private targetScale = 1.0;
  private curScale = 1.0;

  // Adaptive FPS monitor
  private fpsSamples: number[] = [];
  private lowFpsTimer = 0;
  private halfRateToggle = false;
  private onTierDowngrade?: (newTier: Exclude<DeviceTier, "none">) => void;
  private onContextLost?: () => void;
  private onContextRestored?: () => void;

  // Pointer state for hover sway & scatter
  private lastPointerClient = { x: -9999, y: -9999, time: 0 };
  private hoverNorm = { x: 0, y: 0 };

  constructor(opts: SceneControllerOptions) {
    this.canvas = opts.canvas;
    this.currentTier = opts.initialTier;
    this.reducedMotion = opts.reducedMotion;
    this.onTierDowngrade = opts.onTierDowngrade;
    this.onContextLost = opts.onContextLost;
    this.onContextRestored = opts.onContextRestored;
    this.introElapsed = opts.skipIntro || opts.reducedMotion ? this.introDuration : 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    const tierCfg = TIER_CONFIG[this.currentTier];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tierCfg.dpr));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    this.camera.position.set(0, 0.65, 6.2);
    this.camera.lookAt(0, 0.05, 0);

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    // 1. Generated Chrome Ramp & MatCap
    this.chromeRampTex = createChromeRampTexture();
    this.matcapTex = createChromeMatcapTexture();
    this.disposables.push(this.chromeRampTex, this.matcapTex);

    // 2. Particle Open Book
    this.bookGroup = new THREE.Group();
    this.bookGroup.position.set(0, 0.04, 0);
    this.bookGroup.rotation.set(0.32, 0.0, 0.0);
    this.rootGroup.add(this.bookGroup);

    const maxParticles = TIER_CONFIG.high.particles;
    this.bookGeometry = createParticleBookGeometry(maxParticles);
    this.bookGeometry.setDrawRange(0, tierCfg.particles);
    this.disposables.push(this.bookGeometry);

    for (let i = 0; i < MAX_IMPULSES; i++) {
      this.impulsePosData.push(new THREE.Vector4(0, 0, 0, 99));
      this.impulseVelData.push(new THREE.Vector4(0, 0, 0, 0));
      this.impulseBirthTimes.push(-99);
    }

    this.bookMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uChromeRamp: { value: this.chromeRampTex },
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, tierCfg.dpr) },
        uIntroProgress: { value: opts.skipIntro || opts.reducedMotion ? 1.0 : 0.0 },
        uImpulsesPos: { value: this.impulsePosData },
        uImpulsesVel: { value: this.impulseVelData },
      },
      vertexShader: BOOK_VERTEX_SHADER,
      fragmentShader: BOOK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    this.disposables.push(this.bookMaterial);

    this.bookPoints = new THREE.Points(this.bookGeometry, this.bookMaterial);
    this.bookGroup.add(this.bookPoints);

    // 3. Pedestal, Lavender Ring, Light Cone, Floor Reflection & Vignette
    this.pedestalGroup = this.buildPedestalAndLighting();
    this.rootGroup.add(this.pedestalGroup);

    this.bindEvents();
    this.syncAnchorImmediate();

    if (this.reducedMotion) {
      this.renderOnce();
    } else {
      this.lastFrameTime = performance.now();
      this.rafId = requestAnimationFrame(this.animate);
    }
  }

  private buildPedestalAndLighting(): THREE.Group {
    const group = new THREE.Group();
    group.position.set(0, -0.72, 0);

    // Round chrome/platinum pedestal cylinder with MatCap
    const pedGeo = new THREE.CylinderGeometry(1.18, 1.32, 0.16, 48);
    const pedMat = new THREE.MeshMatcapMaterial({
      matcap: this.matcapTex,
      color: new THREE.Color("#E5E4E2"),
    });
    const pedMesh = new THREE.Mesh(pedGeo, pedMat);
    group.add(pedMesh);
    this.disposables.push(pedGeo, pedMat);

    // Thin glowing Pale Lavender ring around top bevel
    const ringGeo = new THREE.TorusGeometry(1.2, 0.016, 12, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#E6E0F0"),
      transparent: true,
      opacity: 0.92,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0.085;
    group.add(ringMesh);
    this.disposables.push(ringGeo, ringMat);

    // Soft light cone above the sculpture
    const coneGeo = new THREE.CylinderGeometry(0.45, 1.55, 2.8, 32, 1, true);
    const coneMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color("#E6E0F0") },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          float fadeY = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
          gl_FragColor = vec4(uColor, fadeY * 0.085);
        }
      `,
    });
    const coneMesh = new THREE.Mesh(coneGeo, coneMat);
    coneMesh.position.y = 1.48;
    group.add(coneMesh);
    this.disposables.push(coneGeo, coneMat);

    // Faint floor reflection + soft room vignette beneath pedestal (cheap gradient disc)
    const floorGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const floorMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uLavender: { value: new THREE.Color("#E6E0F0") },
        uMochaDark: { value: new THREE.Color("#2E1F14") },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uLavender;
        uniform vec3 uMochaDark;
        varying vec2 vUv;
        void main() {
          float d = length((vUv - 0.5) * 2.0);
          float refl = smoothstep(0.65, 0.0, d) * 0.22;
          float vignette = smoothstep(0.25, 0.95, d) * (1.0 - smoothstep(0.75, 1.0, d)) * 0.28;
          vec3 col = mix(uMochaDark, uLavender, refl / max(refl + vignette, 0.001));
          float alpha = clamp(refl + vignette, 0.0, 0.34);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.095;
    group.add(floorMesh);
    this.disposables.push(floorGeo, floorMat);

    return group;
  }

  public setAnchor(el: HTMLElement | null) {
    this.anchorEl = el;
    this.updateAnchorTarget();
  }

  private updateAnchorTarget() {
    if (!this.anchorEl) return;
    const rect = this.anchorEl.getBoundingClientRect();
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;

    // Check if sculpture is mostly off-screen
    this.isOffscreen = rect.bottom < -40 || rect.top > vh + 40;

    // Convert anchor center to NDC (-1..1)
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const ndcX = (cx / vw) * 2 - 1;
    const ndcY = -((cy / vh) * 2 - 1);

    // Project onto z = 0 plane at camera distance
    const vFov = (this.camera.fov * Math.PI) / 180;
    const dist = this.camera.position.z;
    const visibleHeight = 2 * Math.tan(vFov / 2) * dist;
    const visibleWidth = visibleHeight * this.camera.aspect;

    this.targetPos.set(ndcX * visibleWidth * 0.5, ndcY * visibleHeight * 0.5 + 0.08, 0);

    // Fit sculpture cleanly inside anchor box without overlapping text
    const anchorWorldW = (rect.width / vw) * visibleWidth;
    const anchorWorldH = (rect.height / vh) * visibleHeight;
    const fitScale = Math.min(anchorWorldW / 3.4, anchorWorldH / 2.65);
    this.targetScale = Math.max(0.45, Math.min(1.22, fitScale));
  }

  private syncAnchorImmediate() {
    this.updateAnchorTarget();
    this.curPos.copy(this.targetPos);
    this.curScale = this.targetScale;
    this.rootGroup.position.copy(this.curPos);
    this.rootGroup.scale.setScalar(this.curScale);
  }

  private addImpulse(clientX: number, clientY: number, vxClient: number, vyClient: number, strength: number) {
    if (!this.anchorEl) return;
    const rect = this.anchorEl.getBoundingClientRect();
    // Ignore pointers far from the sculpture anchor
    const pad = 110;
    if (
      clientX < rect.left - pad ||
      clientX > rect.right + pad ||
      clientY < rect.top - pad ||
      clientY > rect.bottom + pad
    ) {
      return;
    }

    // Map screen pointer to book local space via ray-plane intersection at book center
    const ndc = new THREE.Vector2(
      (clientX / window.innerWidth) * 2 - 1,
      -(clientY / window.innerHeight) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, this.camera);

    const bookWorldPos = new THREE.Vector3();
    this.bookGroup.getWorldPosition(bookWorldPos);
    const planeNormal = new THREE.Vector3(0, 0, 1);
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(planeNormal, bookWorldPos);
    const hitWorld = new THREE.Vector3();
    if (!raycaster.ray.intersectPlane(plane, hitWorld)) return;

    const hitLocal = this.bookGroup.worldToLocal(hitWorld.clone());

    const idx = this.impulseWriteIdx;
    this.impulseWriteIdx = (this.impulseWriteIdx + 1) % MAX_IMPULSES;

    this.impulsePosData[idx].set(hitLocal.x, hitLocal.y, hitLocal.z, 0);
    this.impulseVelData[idx].set(
      THREE.MathUtils.clamp(vxClient * 0.04, -1.5, 1.5),
      THREE.MathUtils.clamp(-vyClient * 0.04, -1.5, 1.5),
      0.2,
      strength
    );
    this.impulseBirthTimes[idx] = this.elapsed;
  }

  private handlePointerMove = (e: PointerEvent) => {
    const now = performance.now();
    const dt = Math.max(8, now - this.lastPointerClient.time);
    const dx = this.lastPointerClient.x > -5000 ? e.clientX - this.lastPointerClient.x : 0;
    const dy = this.lastPointerClient.y > -5000 ? e.clientY - this.lastPointerClient.y : 0;
    const speed = Math.hypot(dx, dy) / dt; // px/ms

    this.lastPointerClient = { x: e.clientX, y: e.clientY, time: now };
    this.hoverNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.hoverNorm.y = (e.clientY / window.innerHeight) * 2 - 1;

    if (!this.reducedMotion && (dx !== 0 || dy !== 0)) {
      const strength = Math.min(1.6, 0.45 + speed * 0.55);
      this.addImpulse(e.clientX, e.clientY, dx, dy, strength);
    }
  };

  private handlePointerDown = (e: PointerEvent) => {
    if (this.reducedMotion) return;
    this.addImpulse(e.clientX, e.clientY, 0, 0, 1.9);
  };

  private handleResize = () => {
    if (this.isDisposed) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    const cfg = TIER_CONFIG[this.currentTier];
    const dpr = Math.min(window.devicePixelRatio || 1, cfg.dpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.bookMaterial.uniforms.uPixelRatio.value = dpr;
    this.syncAnchorImmediate();
    if (this.reducedMotion) this.renderOnce();
  };

  private handleScroll = () => {
    this.updateAnchorTarget();
    if (this.reducedMotion) {
      this.syncAnchorImmediate();
      this.renderOnce();
    }
  };

  private handleVisibilityChange = () => {
    this.isTabHidden = document.hidden;
    if (!this.isTabHidden && !this.reducedMotion && !this.isDisposed) {
      this.lastFrameTime = performance.now();
      cancelAnimationFrame(this.rafId);
      this.rafId = requestAnimationFrame(this.animate);
    }
  };

  private handleContextLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(this.rafId);
    this.onContextLost?.();
  };

  private handleContextRestored = () => {
    this.onContextRestored?.();
    if (!this.reducedMotion && !this.isDisposed) {
      this.lastFrameTime = performance.now();
      this.rafId = requestAnimationFrame(this.animate);
    }
  };

  private bindEvents() {
    window.addEventListener("pointermove", this.handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", this.handlePointerDown, { passive: true });
    window.addEventListener("resize", this.handleResize, { passive: true });
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    this.canvas.addEventListener("webglcontextlost", this.handleContextLost);
    this.canvas.addEventListener("webglcontextrestored", this.handleContextRestored);
  }

  public downgradeTier() {
    const idx = TIER_ORDER.indexOf(this.currentTier);
    if (idx === -1 || idx >= TIER_ORDER.length - 1) return false;
    const nextTier = TIER_ORDER[idx + 1];
    this.currentTier = nextTier;
    const nextCfg = TIER_CONFIG[nextTier];

    // Reduce particle count by ~35-45% instantly via drawRange + lower DPR
    this.bookGeometry.setDrawRange(0, nextCfg.particles);
    const dpr = Math.min(window.devicePixelRatio || 1, nextCfg.dpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.bookMaterial.uniforms.uPixelRatio.value = dpr;
    this.onTierDowngrade?.(nextTier);
    return true;
  }

  private renderOnce() {
    this.renderer.render(this.scene, this.camera);
  }

  private animate = (now: number) => {
    if (this.isDisposed || this.isTabHidden) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.08);
    this.lastFrameTime = now;

    // Render at half frame rate when sculpture is mostly off-screen
    if (this.isOffscreen) {
      this.halfRateToggle = !this.halfRateToggle;
      if (this.halfRateToggle) return;
    }

    // Live adaptive FPS monitor (if average FPS < 40 for 2s, step down tier)
    if (dt > 0 && !this.isOffscreen) {
      const fps = 1 / dt;
      this.fpsSamples.push(fps);
      if (this.fpsSamples.length > 45) this.fpsSamples.shift();
      const avgFps = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
      if (avgFps < 40 && this.fpsSamples.length >= 20) {
        this.lowFpsTimer += dt;
        if (this.lowFpsTimer >= 2.0) {
          this.lowFpsTimer = 0;
          this.fpsSamples = [];
          this.downgradeTier();
        }
      } else {
        this.lowFpsTimer = Math.max(0, this.lowFpsTimer - dt * 0.5);
      }
    }

    this.elapsed += dt;
    this.bookMaterial.uniforms.uTime.value = this.elapsed;

    // Intro progress (~2.4s eased convergence)
    if (this.introElapsed < this.introDuration) {
      this.introElapsed = Math.min(this.introDuration, this.introElapsed + dt);
      const t = this.introElapsed / this.introDuration;
      const eased = 1 - Math.pow(1 - t, 3);
      this.bookMaterial.uniforms.uIntroProgress.value = eased;
    }

    // Update impulse ages
    for (let i = 0; i < MAX_IMPULSES; i++) {
      if (this.impulseBirthTimes[i] >= 0) {
        this.impulsePosData[i].w = this.elapsed - this.impulseBirthTimes[i];
      }
    }

    // Smoothly lerp anchor position and scale
    this.updateAnchorTarget();
    this.curPos.lerp(this.targetPos, 0.12);
    this.curScale += (this.targetScale - this.curScale) * 0.12;
    this.rootGroup.position.copy(this.curPos);
    this.rootGroup.scale.setScalar(this.curScale);

    // Gentle auto-rotation (~12 deg sway = 0.21 rad) + subtle cursor lean
    const sway = Math.sin(this.elapsed * 0.55) * 0.21;
    this.bookGroup.rotation.y = sway + this.hoverNorm.x * 0.16;
    this.bookGroup.rotation.x = 0.32 - this.hoverNorm.y * 0.09;

    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    this.isDisposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerdown", this.handlePointerDown);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("scroll", this.handleScroll);
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    this.canvas.removeEventListener("webglcontextrestored", this.handleContextRestored);

    for (const d of this.disposables) {
      d.dispose();
    }
    this.renderer.dispose();
  }
}
