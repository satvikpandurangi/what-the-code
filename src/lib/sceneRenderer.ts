import * as THREE from "three";

// Render the layered interface only while it responds to input. No idle loop.
export function mountScene(host: HTMLElement, chapter: number, accent: string) {
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.5),
  );
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.45;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0, 9);
  scene.add(new THREE.HemisphereLight(0xd5dbff, 0x191825, 2.6));
  const key = new THREE.DirectionalLight(0xffffff, 4.5);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(accent, 5);
  rim.position.set(4, 0, -3);
  scene.add(rim);
  const group = new THREE.Group();
  scene.add(group);
  const outline = new THREE.Shape();
  const w = 2.1,
    h = 1.5,
    r = 0.18;
  outline.moveTo(-w + r, -h);
  outline.lineTo(w - r, -h);
  outline.quadraticCurveTo(w, -h, w, -h + r);
  outline.lineTo(w, h - r);
  outline.quadraticCurveTo(w, h, w - r, h);
  outline.lineTo(-w + r, h);
  outline.quadraticCurveTo(-w, h, -w, h - r);
  outline.lineTo(-w, -h + r);
  outline.quadraticCurveTo(-w, -h, -w + r, -h);
  const panelGeometry = new THREE.ExtrudeGeometry(outline, {
    depth: 0.035,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    curveSegments: 8,
  });
  const barGeometry = new THREE.BoxGeometry(1, 0.035, 0.025),
    tileGeometry = new THREE.BoxGeometry(0.94, 0.75, 0.055);
  const materials = [
    new THREE.MeshStandardMaterial({
      color: 0x222537,
      metalness: 0.65,
      roughness: 0.35,
    }),
    new THREE.MeshStandardMaterial({
      color: accent,
      metalness: 0.35,
      roughness: 0.4,
    }),
    new THREE.MeshStandardMaterial({
      color: 0x171b2a,
      metalness: 0.5,
      roughness: 0.28,
    }),
    new THREE.MeshStandardMaterial({
      color: 0xa7a2ff,
      metalness: 0.35,
      roughness: 0.45,
      emissive: accent,
      emissiveIntensity: 0.12,
    }),
  ];
  for (let i = 0; i < 3; i++) {
    const panel = new THREE.Mesh(panelGeometry, materials[i]);
    panel.position.set((i - 1) * 0.19, (i - 1) * 0.15, (i - 1) * 0.52);
    group.add(panel);
  }
  for (let i = 0; i < 3; i++) {
    const tile = new THREE.Mesh(
      tileGeometry,
      materials[(i + chapter) % 2 === 0 ? 1 : 3],
    );
    tile.position.set((i - 1) * 1.15, -0.5, 0.63);
    group.add(tile);
  }
  for (let i = 0; i < 4; i++) {
    const bar = new THREE.Mesh(barGeometry, materials[3]);
    bar.scale.x = i === 0 ? 1.7 : 1.1;
    bar.position.set(-0.95, 0.95 - i * 0.16, 0.63);
    group.add(bar);
  }
  group.rotation.set(-0.12, -0.4, -0.08);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    last = -Infinity,
    targetX = -0.4,
    targetY = -0.12;
  const draw = (time: number) => {
    frame = 0;
    if (document.hidden) return;
    if (time - last < 32) {
      frame = requestAnimationFrame(draw);
      return;
    }
    last = time;
    group.rotation.y += (targetX - group.rotation.y) * 0.13;
    group.rotation.x += (targetY - group.rotation.x) * 0.13;
    renderer.render(scene, camera);
    if (
      !reduced.matches &&
      (Math.abs(group.rotation.y - targetX) > 0.001 ||
        Math.abs(group.rotation.x - targetY) > 0.001)
    )
      frame = requestAnimationFrame(draw);
  };
  const render = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const resize = new ResizeObserver(() => {
    const width = host.clientWidth,
      height = host.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
    render();
  });
  resize.observe(host);
  const pointer = (e: PointerEvent) => {
    if (reduced.matches) return;
    const rect = host.getBoundingClientRect();
    targetX = -0.4 + ((e.clientX - rect.left) / rect.width - 0.5) * 0.25;
    targetY = -0.12 + ((e.clientY - rect.top) / rect.height - 0.5) * 0.16;
    render();
  };
  const scroll = () => {
    if (reduced.matches) return;
    const rect = host.getBoundingClientRect();
    targetX =
      -0.4 + Math.max(-0.2, Math.min(0.2, (-rect.top / innerHeight) * 0.2));
    render();
  };
  const visibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else render();
  };
  const lost = (event: Event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    renderer.domElement.style.display = "none";
  };
  const motion = () => {
    targetX = -0.4;
    targetY = -0.12;
    render();
  };
  host.addEventListener("pointermove", pointer);
  window.addEventListener("scroll", scroll, { passive: true });
  document.addEventListener("visibilitychange", visibility);
  renderer.domElement.addEventListener("webglcontextlost", lost);
  reduced.addEventListener("change", motion);
  render();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    host.removeEventListener("pointermove", pointer);
    window.removeEventListener("scroll", scroll);
    document.removeEventListener("visibilitychange", visibility);
    renderer.domElement.removeEventListener("webglcontextlost", lost);
    reduced.removeEventListener("change", motion);
    panelGeometry.dispose();
    barGeometry.dispose();
    tileGeometry.dispose();
    materials.forEach((material) => material.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
