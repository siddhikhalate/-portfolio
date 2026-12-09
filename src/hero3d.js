import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  WireframeGeometry,
} from 'three';

const TECH_NODES = [
  { label: 'Spring Boot', sub: 'Microservices & REST', pos: [0, 0.25, 0.55], color: '#38bdf8', scale: 1.18 },
  { label: 'Java 21', sub: 'Core & Concurrency', pos: [-1.75, 1.05, -0.35], color: '#60a5fa', scale: 0.96 },
  { label: 'React + TS', sub: 'UI & State', pos: [1.75, 0.95, -0.2], color: '#818cf8', scale: 0.96 },
  { label: 'PostgreSQL', sub: 'JPA & Flyway', pos: [-1.45, -1.15, 0.25], color: '#38bdf8', scale: 0.94 },
  { label: 'GitHub', sub: 'CI/CD & Source', pos: [1.55, -1.05, -0.4], color: '#a78bfa', scale: 0.92 },
];

const EDGES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 3],
  [2, 4],
  [1, 2],
];

function createNodeSpriteTexture(label, sub, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 104;
  const ctx = canvas.getContext('2d');

  // Rounded pill card
  const r = 18;
  ctx.fillStyle = '#080e1d';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(r, 4);
  ctx.lineTo(canvas.width - r, 4);
  ctx.quadraticCurveTo(canvas.width - 4, 4, canvas.width - 4, r);
  ctx.lineTo(canvas.width - 4, canvas.height - r);
  ctx.quadraticCurveTo(canvas.width - 4, canvas.height - 4, canvas.width - r, canvas.height - 4);
  ctx.lineTo(r, canvas.height - 4);
  ctx.quadraticCurveTo(4, canvas.height - 4, 4, canvas.height - r);
  ctx.lineTo(4, r);
  ctx.quadraticCurveTo(4, 4, r, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Accent indicator dot
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(28, 36, 7, 0, Math.PI * 2);
  ctx.fill();

  // Label text
  ctx.fillStyle = '#f1f5f9';
  ctx.font = '700 24px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 45, 37);

  // Sub-label text
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 17px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(sub, 45, 72);

  return canvas;
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export async function mountHero3D(container) {
  if (!container) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !hasWebGL()) {
    container.dataset.mode = 'static';
    return;
  }

  const width = container.clientWidth || 460;
  const height = container.clientHeight || 380;
  const isMobile = window.innerWidth < 768;

  const renderer = new WebGLRenderer({
    antialias: !isMobile,
    alpha: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(width, height);
  renderer.domElement.className = 'hero-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0, isMobile ? 6.8 : 5.9);

  const cluster = new Group();
  scene.add(cluster);

  // Subtle wireframe icosahedron core
  const coreGeo = new IcosahedronGeometry(1.15, 1);
  const wireGeo = new WireframeGeometry(coreGeo);
  const wireMat = new LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.18,
  });
  const coreWire = new LineSegments(wireGeo, wireMat);
  cluster.add(coreWire);

  // Connection lines between tech nodes
  const edgePoints = [];
  for (const [a, b] of EDGES) {
    edgePoints.push(new Vector3(...TECH_NODES[a].pos));
    edgePoints.push(new Vector3(...TECH_NODES[b].pos));
  }
  const edgeGeo = new BufferGeometry().setFromPoints(edgePoints);
  const edgeMat = new LineBasicMaterial({
    color: 0x818cf8,
    transparent: true,
    opacity: 0.42,
  });
  const edgeLines = new LineSegments(edgeGeo, edgeMat);
  cluster.add(edgeLines);

  // Glowing spheres + readable label sprites
  const sphereGeo = new SphereGeometry(0.11, 16, 16);
  const sprites = [];
  const textures = [];

  for (const node of TECH_NODES) {
    const sphereMat = new MeshBasicMaterial({ color: node.color });
    const sphere = new Mesh(sphereGeo, sphereMat);
    sphere.position.set(...node.pos);
    cluster.add(sphere);

    const canvas = createNodeSpriteTexture(node.label, node.sub, node.color);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    textures.push(texture);

    const spriteMat = new SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const sprite = new Sprite(spriteMat);
    sprite.renderOrder = 2;
    sprite.position.set(node.pos[0], node.pos[1] + 0.3, node.pos[2] + 0.08);
    sprite.scale.set(1.62 * node.scale, 0.52 * node.scale, 1);
    cluster.add(sprite);
    sprites.push({ sprite, baseY: sprite.position.y, phase: Math.random() * Math.PI * 2 });
  }

  // Sparse ambient starfield nodes
  const particleCount = isMobile ? 24 : 48;
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 7.5;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.0 - 0.8;
  }
  const particleGeo = new BufferGeometry();
  particleGeo.setAttribute('position', new BufferAttribute(pPos, 3));
  const particleMat = new PointsMaterial({
    color: 0x7dd3fc,
    size: isMobile ? 0.045 : 0.04,
    transparent: true,
    opacity: 0.5,
  });
  const particles = new Points(particleGeo, particleMat);
  scene.add(particles);

  // Swap static fallback visuals gently behind canvas
  container.appendChild(renderer.domElement);
  container.dataset.mode = 'webgl';

  let pointerX = 0;
  let pointerY = 0;
  let inView = true;
  let rafId = null;
  let lastTime = performance.now();

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const onPointerMove = (e) => {
    if (!canHover) return;
    const rect = container.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  const onPointerLeave = () => {
    pointerX = 0;
    pointerY = 0;
  };

  if (canHover) {
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });
  }

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    }
  });
  ro.observe(container);

  const renderFrame = (now) => {
    if (!inView || document.hidden) {
      rafId = null;
      return;
    }
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const t = now * 0.001;

    // Gentle orbital drift + subtle pointer parallax
    const targetRotY = Math.sin(t * 0.35) * 0.22 + pointerX * 0.25;
    const targetRotX = Math.cos(t * 0.28) * 0.08 + pointerY * 0.14;
    cluster.rotation.y += (targetRotY - cluster.rotation.y) * Math.min(1, dt * 4);
    cluster.rotation.x += (targetRotX - cluster.rotation.x) * Math.min(1, dt * 4);

    coreWire.rotation.y += dt * 0.16;
    coreWire.rotation.x += dt * 0.08;
    particles.rotation.y -= dt * 0.04;

    for (const item of sprites) {
      item.sprite.position.y = item.baseY + Math.sin(t * 1.1 + item.phase) * 0.045;
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);
  };

  const startLoop = () => {
    if (!rafId && inView && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? false;
      if (inView) startLoop();
      else stopLoop();
    },
    { threshold: 0.05 }
  );
  io.observe(container);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  startLoop();
}
