import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Group,
  LineBasicMaterial,
  LineLoop,
  Points,
  PointsMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  Mesh,
  MeshBasicMaterial,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';

const ORBIT_BADGES = [
  { label: 'Java', sub: '17 / 21', color: '#38bdf8', angle: 0.35, zBias: 0.25 },
  { label: 'Spring Boot', sub: 'REST & Security', color: '#60a5fa', angle: 1.6, zBias: 0.35 },
  { label: 'React', sub: 'TypeScript UI', color: '#818cf8', angle: 2.85, zBias: 0.15 },
  { label: 'PostgreSQL', sub: 'JPA & Flyway', color: '#38bdf8', angle: 4.1, zBias: -0.15 },
  { label: 'GitHub', sub: 'Actions CI/CD', color: '#a78bfa', angle: 5.35, zBias: 0.1 },
];

function createBadgeTexture(label, sub, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 296;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  const r = 20;
  ctx.fillStyle = 'rgba(8, 13, 28, 0.96)';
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

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(26, 35, 6.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 23px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 42, 36);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 16px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(sub, 42, 68);

  return canvas;
}

function createOrbitRing(rx, ry, color, opacity) {
  const pts = [];
  const segs = 72;
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    pts.push(new Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
  }
  const geo = new BufferGeometry().setFromPoints(pts);
  const mat = new LineBasicMaterial({ color, transparent: true, opacity });
  return new LineLoop(geo, mat);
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

export function mountHero3D(container) {
  if (!container) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !hasWebGL()) {
    container.dataset.mode = 'static';
    return;
  }

  const width = container.clientWidth || 440;
  const height = container.clientHeight || 420;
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
  camera.position.set(0, 0, isMobile ? 7.5 : 6.9);

  const rig = new Group();
  scene.add(rig);

  const rx = isMobile ? 1.72 : 1.9;
  const ry = isMobile ? 1.56 : 1.62;

  // Dual subtle orbital tracks framing the portrait
  const outerRing = createOrbitRing(rx, ry, 0x38bdf8, 0.34);
  outerRing.rotation.x = 0.14;
  outerRing.rotation.y = -0.1;
  rig.add(outerRing);

  const innerRing = createOrbitRing(rx * 0.86, ry * 0.86, 0x818cf8, 0.24);
  innerRing.rotation.x = -0.18;
  innerRing.rotation.y = 0.12;
  rig.add(innerRing);

  // Orbiting node anchors + crisp tech pill sprites
  const dotGeo = new SphereGeometry(0.065, 12, 12);
  const orbiting = [];

  for (const item of ORBIT_BADGES) {
    const dotMat = new MeshBasicMaterial({ color: item.color });
    const dot = new Mesh(dotGeo, dotMat);
    rig.add(dot);

    const canvas = createBadgeTexture(item.label, item.sub, item.color);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;

    const spriteMat = new SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const sprite = new Sprite(spriteMat);
    sprite.renderOrder = 3;
    const scale = isMobile ? 1.24 : 1.38;
    sprite.scale.set(scale, scale * 0.325, 1);
    rig.add(sprite);

    orbiting.push({ dot, sprite, baseAngle: item.angle, zBias: item.zBias });
  }

  // Sparse ambient particles around outer perimeter
  const particleCount = isMobile ? 22 : 42;
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const rad = 2.0 + Math.random() * 1.4;
    pPos[i * 3] = Math.cos(angle) * rad;
    pPos[i * 3 + 1] = Math.sin(angle) * (rad * 0.85);
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 1.4 - 0.5;
  }
  const pGeo = new BufferGeometry();
  pGeo.setAttribute('position', new BufferAttribute(pPos, 3));
  const pMat = new PointsMaterial({
    color: 0x7dd3fc,
    size: 0.04,
    transparent: true,
    opacity: 0.45,
  });
  const particles = new Points(pGeo, pMat);
  scene.add(particles);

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

    // Gentle orbital motion + subtle pointer tilt
    const targetRotY = pointerX * 0.22;
    const targetRotX = pointerY * 0.14;
    rig.rotation.y += (targetRotY - rig.rotation.y) * Math.min(1, dt * 4);
    rig.rotation.x += (targetRotX - rig.rotation.x) * Math.min(1, dt * 4);

    outerRing.rotation.z = t * 0.06;
    innerRing.rotation.z = -t * 0.05;
    particles.rotation.z += dt * 0.03;

    const orbitSpeed = t * 0.14;
    for (const item of orbiting) {
      const a = item.baseAngle + orbitSpeed;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry;
      const z = Math.sin(a * 1.5) * 0.28 + item.zBias;
      item.dot.position.set(x, y, z);
      item.sprite.position.set(x, y + (y >= 0 ? 0.22 : -0.22), z + 0.05);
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
