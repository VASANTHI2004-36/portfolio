import * as THREE from 'three';

export type SkillAccentKey = 'ai-data' | 'web-backend' | 'cloud-tools' | 'languages' | null;

const ACCENT_HEX: Record<Exclude<SkillAccentKey, null>, string> = {
  'ai-data': '#38bdf8',
  'web-backend': '#d9a55f',
  'cloud-tools': '#2dd4bf',
  languages: '#c084fc',
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export class PortfolioScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private rafId: number | null = null;
  private clock = new THREE.Clock();
  private disposed = false;
  private reducedMotion = false;
  private paused = false;

  // Interactive state
  private targetScroll = 0;
  private smoothScroll = 0;
  private targetVelocity = 0;
  private smoothVelocity = 0;
  private pointer = new THREE.Vector2(0, 0);
  private smoothPointer = new THREE.Vector2(0, 0);
  private pulseEnergy = 0;
  private pulseRadius = 0;
  private activeAccentColor = new THREE.Color('#38bdf8');
  private targetAccentColor = new THREE.Color('#38bdf8');
  private primaryWarmColor = new THREE.Color('#d9a55f');
  private expansionFactor = 1;
  private targetExpansion = 1;

  // Scene assemblies
  private coreGroup = new THREE.Group();
  private vectorGroup = new THREE.Group();
  private planesGroup = new THREE.Group();
  private rings: THREE.Mesh[] = [];
  private innerCore!: THREE.Mesh;
  private wireframeShell!: THREE.LineSegments;
  private fresnelUniforms!: {
    uTime: { value: number };
    uPulse: { value: number };
    uColorA: { value: THREE.Color };
    uColorB: { value: THREE.Color };
  };
  private particleUniforms!: {
    uTime: { value: number };
    uPixelRatio: { value: number };
    uPulse: { value: number };
    uTint: { value: THREE.Color };
  };
  private pulseRing!: THREE.Mesh;
  private pulseRingMat!: THREE.MeshBasicMaterial;
  private stars!: THREE.Points;
  private vectorLines!: THREE.LineSegments;
  private nodeBasePositions: Float32Array = new Float32Array();
  private vectorPoints!: THREE.Points;
  private nodeCount = 96;
  private connectionPairs: Array<[number, number]> = [];
  private linePositions!: Float32Array;
  private tempVecA = new THREE.Vector3();
  private tempVecB = new THREE.Vector3();
  private currentLookAt = new THREE.Vector3(0, 0, 0);
  private targetLookAt = new THREE.Vector3(0, 0, 0);

  constructor(container: HTMLElement) {
    this.container = container;
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#07080b', 0.042);

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.camera.position.set(0, 0.3, 10.5);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setClearColor(0x000000, 0);

    container.appendChild(this.renderer.domElement);

    this.buildLights();
    this.buildCoreAssembly();
    this.buildVectorConstellation();
    this.buildArchitecturalPlanes();
    this.buildStarField();
    this.buildPulseRing();

    this.scene.add(this.coreGroup);
    this.scene.add(this.vectorGroup);
    this.scene.add(this.planesGroup);

    this.bindEvents();
    this.updateResponsivePlacement(width);
    this.animate();
  }

  private buildLights(): void {
    const ambient = new THREE.AmbientLight('#b8c6db', 0.55);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#f4d1a0', 1.65);
    keyLight.position.set(6, 5, 7);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 1.35);
    rimLight.position.set(-7, -2, -5);
    this.scene.add(rimLight);

    const coreLight = new THREE.PointLight('#38bdf8', 1.9, 14);
    coreLight.position.set(0, 0, 0);
    this.coreGroup.add(coreLight);
  }

  private buildCoreAssembly(): void {
    // 1. Inner obsidian faceted core
    const innerGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: '#0e131d',
      metalness: 0.88,
      roughness: 0.22,
      emissive: '#0c2336',
      emissiveIntensity: 0.65,
      flatShading: true,
    });
    this.innerCore = new THREE.Mesh(innerGeo, innerMat);
    this.coreGroup.add(this.innerCore);

    // Subtle crisp edge highlights on inner core
    const innerEdgesGeo = new THREE.EdgesGeometry(innerGeo);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: '#d9a55f',
      transparent: true,
      opacity: 0.42,
    });
    const innerEdges = new THREE.LineSegments(innerEdgesGeo, innerEdgesMat);
    this.innerCore.add(innerEdges);

    // 2. Outer geodesic wireframe lattice
    const shellGeo = new THREE.IcosahedronGeometry(1.92, 2);
    const wireGeo = new THREE.WireframeGeometry(shellGeo);
    shellGeo.dispose();
    const wireMat = new THREE.LineBasicMaterial({
      color: '#9db4cc',
      transparent: true,
      opacity: 0.16,
    });
    this.wireframeShell = new THREE.LineSegments(wireGeo, wireMat);
    this.coreGroup.add(this.wireframeShell);

    // 3. Custom GLSL Fresnel Atmospheric Glow Shell
    this.fresnelUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uColorA: { value: new THREE.Color('#38bdf8') },
      uColorB: { value: new THREE.Color('#d9a55f') },
    };

    const fresnelGeo = new THREE.SphereGeometry(2.04, 48, 48);
    const fresnelMat = new THREE.ShaderMaterial({
      uniforms: this.fresnelUniforms,
      vertexShader: /* glsl */ `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        varying vec3 vPos;
        uniform float uTime;
        uniform float uPulse;

        void main() {
          vPos = position;
          float wobble = sin(position.x * 2.5 + uTime * 0.9) * cos(position.y * 2.2 + uTime * 0.7) * 0.025;
          vec3 displaced = position + normal * (wobble + uPulse * 0.06);
          vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        varying vec3 vPos;
        uniform float uTime;
        uniform float uPulse;
        uniform vec3 uColorA;
        uniform vec3 uColorB;

        void main() {
          float ndotv = clamp(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.8);
          float blend = 0.5 + 0.5 * sin(vPos.y * 1.4 - uTime * 0.5 + vPos.x * 0.8);
          vec3 col = mix(uColorA, uColorB, blend);
          float alpha = fresnel * (0.24 + uPulse * 0.28);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fresnelMesh = new THREE.Mesh(fresnelGeo, fresnelMat);
    this.coreGroup.add(fresnelMesh);

    // 4. Three precision machined orbital gimbal rings
    const ringConfigs = [
      { radius: 2.55, tube: 0.014, color: '#d9a55f', opacity: 0.46, rot: [Math.PI * 0.32, 0.2, 0.1] },
      { radius: 3.12, tube: 0.011, color: '#38bdf8', opacity: 0.34, rot: [-Math.PI * 0.24, Math.PI * 0.38, 0.2] },
      { radius: 3.72, tube: 0.008, color: '#e2e8f0', opacity: 0.17, rot: [Math.PI * 0.48, -0.35, 0.4] },
    ];

    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 128);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      this.rings.push(ring);
      this.coreGroup.add(ring);
    });

    // Small beacon nodes mounted along the rings
    const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const goldNodeMat = new THREE.MeshBasicMaterial({ color: '#f4c77b' });
    const cyanNodeMat = new THREE.MeshBasicMaterial({ color: '#7dd3fc' });

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const ring = this.rings[i % 2];
      const radius = i % 2 === 0 ? 2.55 : 3.12;
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? goldNodeMat : cyanNodeMat);
      node.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      ring.add(node);
    }
  }

  private buildVectorConstellation(): void {
    const count = this.nodeCount;
    const positions = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);
    const colorMix = new Float32Array(count);

    // Fibonacci sphere distribution for balanced semantic vector field
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const radialShell = 3.2 + ((i * 37) % 10) * 0.28;

      const x = Math.cos(theta) * radiusAtY * radialShell;
      const yy = y * radialShell * 0.85;
      const z = Math.sin(theta) * radiusAtY * radialShell;

      positions[i * 3] = x;
      positions[i * 3 + 1] = yy;
      positions[i * 3 + 2] = z;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = yy;
      basePositions[i * 3 + 2] = z;

      phases[i] = (i * 1.618) % (Math.PI * 2);
      sizes[i] = 1.6 + ((i * 19) % 10) * 0.22;
      colorMix[i] = i % 3 === 0 ? 1.0 : i % 3 === 1 ? 0.5 : 0.0;
    }

    this.nodeBasePositions = basePositions;

    // Precompute neighbor pairs
    const maxDistSq = 2.45 * 2.45;
    for (let i = 0; i < count; i++) {
      let neighbors = 0;
      for (let j = i + 1; j < count; j++) {
        const dx = basePositions[i * 3] - basePositions[j * 3];
        const dy = basePositions[i * 3 + 1] - basePositions[j * 3 + 1];
        const dz = basePositions[i * 3 + 2] - basePositions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxDistSq && neighbors < 3) {
          this.connectionPairs.push([i, j]);
          neighbors++;
        }
      }
    }

    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    pointGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    pointGeo.setAttribute('aColorMix', new THREE.BufferAttribute(colorMix, 1));

    this.particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uPulse: { value: 0 },
      uTint: { value: new THREE.Color('#38bdf8') },
    };

    const pointMat = new THREE.ShaderMaterial({
      uniforms: this.particleUniforms,
      vertexShader: /* glsl */ `
        attribute float aPhase;
        attribute float aSize;
        attribute float aColorMix;
        varying float vAlpha;
        varying float vMix;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uPulse;

        void main() {
          vMix = aColorMix;
          float twinkle = 0.6 + 0.4 * sin(uTime * 1.4 + aPhase * 3.0);
          vAlpha = twinkle * (0.65 + uPulse * 0.35);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aSize * uPixelRatio * (1.0 + uPulse * 0.45) * (22.0 / -mvPosition.z);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        varying float vMix;
        uniform vec3 uTint;

        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float strength = smoothstep(0.5, 0.04, d);
          vec3 gold = vec3(0.85, 0.65, 0.37);
          vec3 white = vec3(0.92, 0.95, 1.0);
          vec3 col = vMix > 0.7 ? uTint : (vMix > 0.3 ? gold : white);
          gl_FragColor = vec4(col, strength * vAlpha * 0.85);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.vectorPoints = new THREE.Points(pointGeo, pointMat);
    this.vectorGroup.add(this.vectorPoints);

    // Dynamic connecting lines
    this.linePositions = new Float32Array(this.connectionPairs.length * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(this.linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: '#4f7090',
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.vectorLines = new THREE.LineSegments(lineGeo, lineMat);
    this.vectorGroup.add(this.vectorLines);
  }

  private buildArchitecturalPlanes(): void {
    const planeConfigs = [
      { pos: [-5.4, 2.1, -6.5], rot: [0.1, 0.42, -0.05], size: [3.4, 2.1], color: '#d9a55f' },
      { pos: [5.6, -1.6, -8.5], rot: [-0.08, -0.38, 0.06], size: [3.8, 2.3], color: '#38bdf8' },
      { pos: [-4.8, -2.5, -11.5], rot: [0.05, 0.25, 0.04], size: [3.1, 1.9], color: '#2dd4bf' },
      { pos: [4.9, 2.8, -13.5], rot: [-0.1, -0.25, -0.03], size: [2.8, 1.7], color: '#94a3b8' },
    ];

    planeConfigs.forEach((cfg) => {
      const planeGeo = new THREE.PlaneGeometry(cfg.size[0], cfg.size[1]);
      const edges = new THREE.EdgesGeometry(planeGeo);
      const borderMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.22,
      });
      const fillMat = new THREE.MeshBasicMaterial({
        color: '#0e1624',
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const group = new THREE.Group();
      group.add(new THREE.Mesh(planeGeo, fillMat));
      group.add(new THREE.LineSegments(edges, borderMat));
      group.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      group.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      this.planesGroup.add(group);
    });
  }

  private buildStarField(): void {
    const count = 820;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const spread = 46;
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7;
      pos[i * 3 + 2] = -Math.random() * 34 + 6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: '#cbd5e1',
      size: 0.048,
      transparent: true,
      opacity: 0.36,
      sizeAttenuation: true,
      depthWrite: false,
    });
    this.stars = new THREE.Points(geo, mat);
    this.scene.add(this.stars);
  }

  private buildPulseRing(): void {
    const geo = new THREE.RingGeometry(1.85, 1.98, 96);
    this.pulseRingMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.pulseRing = new THREE.Mesh(geo, this.pulseRingMat);
    this.coreGroup.add(this.pulseRing);
  }

  public setScrollProgress(progress: number, velocity = 0): void {
    this.targetScroll = clamp(progress, 0, 1);
    this.targetVelocity = clamp(velocity, -40, 40);
  }

  public setSkillAccent(key: SkillAccentKey): void {
    if (key && ACCENT_HEX[key]) {
      this.targetAccentColor.set(ACCENT_HEX[key]);
      this.targetExpansion = 1.2;
    } else {
      this.targetAccentColor.set('#38bdf8');
      this.targetExpansion = 1.0;
    }
  }

  public triggerPulse(hexColor = '#38bdf8'): void {
    this.pulseEnergy = 1.0;
    this.pulseRadius = 1.0;
    this.pulseRingMat.color.set(hexColor);
    this.targetAccentColor.set(hexColor);
  }

  private updateResponsivePlacement(width: number): void {
    const isMobile = width < 900;
    const scale = isMobile ? 0.68 : 1.0;
    this.coreGroup.scale.setScalar(scale);
    this.vectorGroup.scale.setScalar(scale);
  }

  private onResize = (): void => {
    if (this.disposed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.particleUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    this.updateResponsivePlacement(width);
  };

  private onPointerMove = (e: PointerEvent): void => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    this.pointer.set(clamp(x, -1, 1), clamp(y, -1, 1));
  };

  private onVisibilityChange = (): void => {
    this.paused = document.hidden;
    if (!this.paused && !this.disposed) {
      this.clock.getDelta();
    }
  };

  private onContextLost = (e: Event): void => {
    e.preventDefault();
    this.paused = true;
  };

  private onContextRestored = (): void => {
    this.paused = false;
  };

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    this.renderer.domElement.addEventListener('webglcontextlost', this.onContextLost, false);
    this.renderer.domElement.addEventListener('webglcontextrestored', this.onContextRestored, false);
  }

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);
    if (this.paused) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    const motionScale = this.reducedMotion ? 0.15 : 1.0;

    // Smoothly damp scroll, velocity, pointer, and color accent
    this.smoothScroll = lerp(this.smoothScroll, this.targetScroll, 0.065);
    this.smoothVelocity = lerp(this.smoothVelocity, this.targetVelocity, 0.08);
    this.smoothPointer.lerp(this.pointer, 0.055);
    this.activeAccentColor.lerp(this.targetAccentColor, 0.06);
    this.expansionFactor = lerp(this.expansionFactor, this.targetExpansion, 0.06);

    // Decay AI retrieval pulse
    if (this.pulseEnergy > 0.001) {
      this.pulseEnergy = Math.max(0, this.pulseEnergy - delta * 0.95);
      this.pulseRadius += delta * 2.8;
      this.pulseRing.scale.setScalar(this.pulseRadius);
      this.pulseRingMat.opacity = this.pulseEnergy * 0.65;
      this.pulseRing.lookAt(this.camera.position);
    } else {
      this.pulseRingMat.opacity = 0;
    }

    const s = this.smoothScroll;
    const isMobile = this.container.clientWidth < 900;

    // Choreograph core position across scroll chapters
    const heroToSkills = smoothstep(0.02, 0.36, s);
    const skillsToProjects = smoothstep(0.36, 0.72, s);
    const projectsToEnd = smoothstep(0.72, 1.0, s);

    const coreX = isMobile
      ? lerp(0, 0, s)
      : lerp(2.65, -2.55, heroToSkills) + lerp(0, 3.1, skillsToProjects) + lerp(0, -0.55, projectsToEnd);
    const coreY = lerp(0.15, 0.35, heroToSkills) + lerp(0, -0.45, skillsToProjects) + lerp(0, 0.5, projectsToEnd);
    const coreZ = lerp(0, -1.8, heroToSkills) + lerp(0, -1.4, skillsToProjects) + lerp(0, 1.9, projectsToEnd);

    this.coreGroup.position.set(coreX, coreY, coreZ);
    this.vectorGroup.position.set(coreX * 0.65, coreY * 0.65, coreZ - 0.5);

    // Subtle mouse-reactive camera orbit
    const camX = this.smoothPointer.x * 0.58 + Math.sin(s * Math.PI * 1.5) * 0.45;
    const camY = 0.25 + this.smoothPointer.y * 0.38 - s * 0.3;
    const camZ = 10.6 - Math.sin(s * Math.PI) * 1.75;

    this.camera.position.set(camX, camY, camZ);
    this.targetLookAt.set(this.smoothPointer.x * 0.22, this.smoothPointer.y * 0.14, 0);
    this.currentLookAt.lerp(this.targetLookAt, 0.05);
    this.camera.lookAt(this.currentLookAt);

    // Rotate core & gimbals with gentle scroll velocity kick
    const velocityBoost = Math.abs(this.smoothVelocity) * 0.008;
    this.innerCore.rotation.y = elapsed * 0.22 * motionScale + s * 3.8;
    this.innerCore.rotation.x = elapsed * 0.14 * motionScale + this.smoothPointer.y * 0.25;
    this.wireframeShell.rotation.y = -elapsed * 0.11 * motionScale - s * 2.2;
    this.wireframeShell.rotation.z = elapsed * 0.06 * motionScale;

    this.rings[0].rotation.z += (0.0028 + velocityBoost * 0.12) * motionScale;
    this.rings[1].rotation.x -= (0.0022 + velocityBoost * 0.1) * motionScale;
    this.rings[2].rotation.y += (0.0018 + velocityBoost * 0.08) * motionScale;

    // Update Fresnel & Particle uniforms
    this.fresnelUniforms.uTime.value = elapsed;
    this.fresnelUniforms.uPulse.value = this.pulseEnergy;
    this.fresnelUniforms.uColorA.value.copy(this.activeAccentColor);
    this.fresnelUniforms.uColorB.value.copy(this.primaryWarmColor);

    this.particleUniforms.uTime.value = elapsed;
    this.particleUniforms.uPulse.value = this.pulseEnergy;
    this.particleUniforms.uTint.value.copy(this.activeAccentColor);

    // Animate vector constellation nodes and connecting lines
    const expand = this.expansionFactor * (1 + Math.sin(s * Math.PI) * 0.28 + this.pulseEnergy * 0.12);
    const posAttr = this.vectorPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < this.nodeCount; i++) {
      const ix = i * 3;
      const wave = Math.sin(elapsed * 0.55 * motionScale + i * 0.37) * 0.14;
      arr[ix] = this.nodeBasePositions[ix] * expand + wave;
      arr[ix + 1] = this.nodeBasePositions[ix + 1] * expand + Math.cos(elapsed * 0.45 * motionScale + i * 0.29) * 0.14;
      arr[ix + 2] = this.nodeBasePositions[ix + 2] * expand;
    }
    posAttr.needsUpdate = true;

    const linePosAttr = this.vectorLines.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < this.connectionPairs.length; i++) {
      const [a, b] = this.connectionPairs[i];
      this.tempVecA.set(arr[a * 3], arr[a * 3 + 1], arr[a * 3 + 2]);
      this.tempVecB.set(arr[b * 3], arr[b * 3 + 1], arr[b * 3 + 2]);
      const base = i * 6;
      this.linePositions[base] = this.tempVecA.x;
      this.linePositions[base + 1] = this.tempVecA.y;
      this.linePositions[base + 2] = this.tempVecA.z;
      this.linePositions[base + 3] = this.tempVecB.x;
      this.linePositions[base + 4] = this.tempVecB.y;
      this.linePositions[base + 5] = this.tempVecB.z;
    }
    linePosAttr.needsUpdate = true;

    this.vectorGroup.rotation.y = elapsed * 0.045 * motionScale + s * 1.45 + this.smoothPointer.x * 0.18;
    this.vectorGroup.rotation.x = this.smoothPointer.y * 0.1;

    // Parallax architectural planes
    this.planesGroup.children.forEach((child, idx) => {
      child.position.y += Math.sin(elapsed * 0.4 * motionScale + idx * 1.5) * 0.0018;
      child.rotation.y += Math.sin(elapsed * 0.2 * motionScale + idx) * 0.0004;
    });
    this.planesGroup.position.z = s * 9.2;

    // Gentle drift of ambient starfield
    this.stars.rotation.y = elapsed * 0.008 * motionScale + this.smoothPointer.x * 0.03;
    this.stars.position.y = s * 2.2;

    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);

    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onPointerMove);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLost);
    this.renderer.domElement.removeEventListener('webglcontextrestored', this.onContextRestored);

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
        materials.forEach((mat) => mat.dispose());
      }
    });

    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
