import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function PCModel3D({
  selected,
  openUp,
  zoom,
  isCompatible,
  resetSignal,
  onZoomIn,
  onZoomOut,
  onResetView,
}) {
  const containerRef = useRef(null);
  const stateRef = useRef({
    selected,
    openUp,
    zoom,
    isCompatible,
    rotY: -0.58,
    rotX: 0.16,
    targetRotY: -0.58,
    targetRotX: 0.16,
    autoSpin: false,
  });

  stateRef.current.selected = selected;
  stateRef.current.openUp = openUp;
  stateRef.current.zoom = zoom;
  stateRef.current.isCompatible = isCompatible;

  useEffect(() => {
    stateRef.current.targetRotY = -0.58;
    stateRef.current.targetRotX = 0.16;
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Bright light-studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x7c3aed, 2.2, 12);
    rimLight.position.set(-2.2, 1.4, 2.2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xe0e7ff, 0.9);
    fillLight.position.set(-3, 2, 4);
    scene.add(fillLight);

    const innerLed = new THREE.PointLight(0x8b5cf6, 1.8, 5.5);
    innerLed.position.set(0.1, 0.3, 0.3);
    scene.add(innerLed);

    // Root PC Rig Group
    const pcRoot = new THREE.Group();
    scene.add(pcRoot);

    // Light-themed pearl-white & brushed-silver studio materials
    const chassisDark = new THREE.MeshStandardMaterial({
      color: 0xe6e8ee,
      metalness: 0.25,
      roughness: 0.32,
    });
    const chassisFrame = new THREE.MeshStandardMaterial({
      color: 0xcbd2dc,
      metalness: 0.45,
      roughness: 0.28,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x11151c,
      metalness: 0.35,
      roughness: 0.55,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.88,
      roughness: 0.22,
    });
    const purpleGlowMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x7c3aed,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.3,
      roughness: 0.2,
    });
    const darkHeatsink = new THREE.MeshStandardMaterial({
      color: 0x232732,
      metalness: 0.78,
      roughness: 0.3,
    });

    // =========================================================
    // 1. BASE PC CHASSIS (always visible)
    // =========================================================
    const chassis = new THREE.Group();
    pcRoot.add(chassis);

    // Dimensions: width(X)=1.25, height(Y)=2.55, depth(Z)=2.25
    const addBox = (parent, w, h, d, mat, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };

    // Top, Bottom, Backplate (right/left walls), Rear, Front bezel
    addBox(chassis, 1.28, 0.08, 2.32, chassisDark, 0, 1.28, 0); // Top
    addBox(chassis, 1.28, 0.08, 2.32, chassisDark, 0, -1.28, 0); // Bottom
    addBox(chassis, 0.08, 2.52, 2.32, chassisDark, -0.6, 0, 0); // Back motherboard tray wall
    addBox(chassis, 1.28, 2.52, 0.08, chassisDark, 0, 0, -1.12); // Rear panel
    addBox(chassis, 1.28, 0.48, 2.26, chassisFrame, 0, -1.0, 0); // Lower PSU shroud
    // Front mesh frame
    addBox(chassis, 1.28, 2.52, 0.12, chassisFrame, 0, 0, 1.12);
    // 4 rubber feet
    [
      [-0.48, -1.36, 0.88],
      [0.48, -1.36, 0.88],
      [-0.48, -1.36, -0.88],
      [0.48, -1.36, -0.88],
    ].forEach(([fx, fy, fz]) => addBox(chassis, 0.22, 0.1, 0.22, chassisDark, fx, fy, fz));

    // 3 Front Intake Glowing Fan Rings
    const frontFans = [];
    for (let i = 0; i < 3; i++) {
      const fy = -0.35 + i * 0.68;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.025, 10, 28), purpleGlowMat);
      ring.position.set(0.02, fy, 1.19);
      chassis.add(ring);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 16), darkHeatsink);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(0.02, fy, 1.18);
      chassis.add(hub);
      frontFans.push(ring);
    }

    // Subtle interior LED strip along top edge
    addBox(chassis, 0.04, 0.03, 1.95, purpleGlowMat, 0.45, 1.21, 0);

    // Removable Tempered Glass Side Panel (opens outward with "Open up" slider!)
    const glassPanel = new THREE.Group();
    const glassSheet = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.44), glassMat);
    glassSheet.rotation.y = Math.PI / 2;
    glassPanel.add(glassSheet);
    // Thin metallic trim on glass
    addBox(glassPanel, 0.02, 2.48, 0.05, chassisFrame, 0, 0, 1.1);
    addBox(glassPanel, 0.02, 2.48, 0.05, chassisFrame, 0, 0, -1.1);
    addBox(glassPanel, 0.02, 0.05, 2.24, chassisFrame, 0, 1.22, 0);
    addBox(glassPanel, 0.02, 0.05, 2.24, chassisFrame, 0, -1.22, 0);
    glassPanel.position.set(0.64, 0, 0);
    pcRoot.add(glassPanel);

    // =========================================================
    // 2. MOTHERBOARD
    // =========================================================
    const moboGroup = new THREE.Group();
    addBox(moboGroup, 0.05, 1.62, 1.48, pcbMat, 0, 0, 0);
    addBox(moboGroup, 0.14, 0.56, 0.24, darkHeatsink, 0.08, 0.42, -0.52); // I/O VRM cover
    addBox(moboGroup, 0.12, 0.18, 0.62, darkHeatsink, 0.07, 0.68, -0.05); // Top VRM heatsink
    addBox(moboGroup, 0.08, 0.34, 0.34, darkHeatsink, 0.05, -0.45, 0.38); // Chipset heatsink
    addBox(moboGroup, 0.06, 0.05, 0.72, metalMat, 0.05, -0.22, -0.18); // Primary PCIe slot
    addBox(moboGroup, 0.06, 0.04, 0.52, chassisFrame, 0.05, -0.48, -0.24); // Secondary PCIe
    addBox(moboGroup, 0.04, 0.36, 0.36, metalMat, 0.04, 0.26, -0.06); // CPU socket frame
    addBox(moboGroup, 0.04, 1.48, 0.02, purpleGlowMat, 0.04, 0, 0.71); // Edge LED trace
    moboGroup.position.set(-0.5, 0.2, -0.16);
    pcRoot.add(moboGroup);

    // =========================================================
    // 3. PROCESSOR (CPU)
    // =========================================================
    const cpuGroup = new THREE.Group();
    addBox(cpuGroup, 0.03, 0.28, 0.28, new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.4 }), 0, 0, 0);
    addBox(cpuGroup, 0.04, 0.23, 0.23, metalMat, 0.03, 0, 0);
    cpuGroup.position.set(-0.43, 0.46, -0.22);
    pcRoot.add(cpuGroup);

    // =========================================================
    // 4. MEMORY (RAM — up to 4 glowing sticks)
    // =========================================================
    const ramGroup = new THREE.Group();
    const ramSticks = [];
    for (let i = 0; i < 4; i++) {
      const stick = new THREE.Group();
      addBox(stick, 0.16, 0.62, 0.04, darkHeatsink, 0, 0, 0);
      addBox(stick, 0.03, 0.62, 0.042, purpleGlowMat, 0.085, 0, 0);
      stick.position.set(0, 0, i * 0.095);
      ramGroup.add(stick);
      ramSticks.push(stick);
    }
    ramGroup.position.set(-0.37, 0.48, 0.16);
    pcRoot.add(ramGroup);

    // =========================================================
    // 5. GRAPHICS CARD (GPU with 3 spinning fans)
    // =========================================================
    const gpuGroup = new THREE.Group();
    addBox(gpuGroup, 0.56, 0.22, 1.38, darkHeatsink, 0, 0, 0); // Main shroud
    addBox(gpuGroup, 0.54, 0.03, 1.36, metalMat, 0, 0.12, 0); // Metallic backplate
    addBox(gpuGroup, 0.04, 0.05, 1.24, purpleGlowMat, 0.28, 0.03, 0); // Glowing side bar
    const gpuFans = [];
    for (let i = 0; i < 3; i++) {
      const fanGroup = new THREE.Group();
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 8, 22), metalMat);
      rim.rotation.x = Math.PI / 2;
      fanGroup.add(rim);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.01, 0.04), chassisFrame);
        blade.rotation.y = (b * Math.PI) / 3;
        fanGroup.add(blade);
      }
      fanGroup.position.set(0.02, -0.12, -0.4 + i * 0.4);
      gpuGroup.add(fanGroup);
      gpuFans.push(fanGroup);
    }
    gpuGroup.position.set(-0.18, -0.06, -0.12);
    pcRoot.add(gpuGroup);

    // =========================================================
    // 6. COOLER (AIO Liquid Block + Top Radiator OR Air Tower)
    // =========================================================
    const coolerGroup = new THREE.Group();
    // AIO sub-assembly
    const aioSub = new THREE.Group();
    const pumpBody = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 24), darkHeatsink);
    pumpBody.rotation.z = Math.PI / 2;
    aioSub.add(pumpBody);
    const pumpRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 10, 28), purpleGlowMat);
    pumpRing.rotation.y = Math.PI / 2;
    pumpRing.position.x = 0.09;
    aioSub.add(pumpRing);
    // Top 360mm radiator
    addBox(aioSub, 0.62, 0.16, 1.65, darkHeatsink, 0.3, 0.68, 0.22);
    addBox(aioSub, 0.56, 0.03, 1.55, purpleGlowMat, 0.3, 0.59, 0.22);
    // Curved AIO tubes
    const tubeCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.05, 0.05, 0.12),
      new THREE.Vector3(0.28, 0.26, 0.45),
      new THREE.Vector3(0.3, 0.62, 0.72),
    ]);
    const tubeCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.05, -0.05, 0.12),
      new THREE.Vector3(0.32, 0.18, 0.52),
      new THREE.Vector3(0.32, 0.62, 0.8),
    ]);
    const tubeMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 });
    aioSub.add(new THREE.Mesh(new THREE.TubeGeometry(tubeCurve1, 18, 0.028, 8, false), tubeMat));
    aioSub.add(new THREE.Mesh(new THREE.TubeGeometry(tubeCurve2, 18, 0.028, 8, false), tubeMat));
    coolerGroup.add(aioSub);

    // Air Tower sub-assembly
    const airSub = new THREE.Group();
    addBox(airSub, 0.46, 0.54, 0.44, metalMat, 0.18, 0, 0);
    addBox(airSub, 0.48, 0.06, 0.46, darkHeatsink, 0.18, 0.28, 0);
    addBox(airSub, 0.06, 0.48, 0.44, darkHeatsink, 0.42, 0, 0);
    coolerGroup.add(airSub);

    coolerGroup.position.set(-0.34, 0.46, -0.22);
    pcRoot.add(coolerGroup);

    // =========================================================
    // 7. STORAGE (M.2 NVMe SSD)
    // =========================================================
    const storageGroup = new THREE.Group();
    addBox(storageGroup, 0.05, 0.11, 0.46, darkHeatsink, 0, 0, 0);
    addBox(storageGroup, 0.055, 0.025, 0.36, cyanGlowMat, 0.01, 0, 0);
    storageGroup.position.set(-0.44, -0.34, -0.14);
    pcRoot.add(storageGroup);

    // =========================================================
    // 8. POWER SUPPLY (PSU)
    // =========================================================
    const psuGroup = new THREE.Group();
    addBox(psuGroup, 0.72, 0.36, 0.78, darkHeatsink, 0, 0, 0);
    addBox(psuGroup, 0.03, 0.06, 0.52, purpleGlowMat, 0.37, 0, 0);
    psuGroup.position.set(-0.15, -1.0, -0.62);
    pcRoot.add(psuGroup);

    // Base positions for smooth explode ("Open up") animation
    const partConfigs = [
      { key: 'motherboard', group: moboGroup, baseX: -0.5, explodeX: 0.18 },
      { key: 'cpu', group: cpuGroup, baseX: -0.43, explodeX: 0.42 },
      { key: 'ram', group: ramGroup, baseX: -0.37, explodeX: 0.56 },
      { key: 'gpu', group: gpuGroup, baseX: -0.18, explodeX: 0.72 },
      { key: 'cooler', group: coolerGroup, baseX: -0.34, explodeX: 0.85 },
      { key: 'storage', group: storageGroup, baseX: -0.44, explodeX: 0.48 },
      { key: 'psu', group: psuGroup, baseX: -0.15, explodeX: 0.65 },
    ];

    // Pointer drag orbit controls
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      stateRef.current.targetRotY += dx * 0.01;
      stateRef.current.targetRotX = Math.max(
        -0.55,
        Math.min(0.65, stateRef.current.targetRotX + dy * 0.008)
      );
    };

    const onPointerUp = () => {
      dragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // ResizeObserver for crisp responsive rendering
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(200, entry.contentRect.width);
      const h = Math.max(200, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop
    let rafId = null;
    const animate = () => {
      const s = stateRef.current;

      // Smooth camera zoom
      const targetZ = 6.2 / Math.max(0.65, Math.min(1.85, s.zoom));
      camera.position.z += (targetZ - camera.position.z) * 0.1;

      // Smooth orbit damping
      s.rotY += (s.targetRotY - s.rotY) * 0.12;
      s.rotX += (s.targetRotX - s.rotX) * 0.12;
      pcRoot.rotation.y = s.rotY;
      pcRoot.rotation.x = s.rotX;

      // Glass panel opens smoothly with "Open up" slider
      const targetGlassX = 0.64 + s.openUp * 1.15;
      glassPanel.position.x += (targetGlassX - glassPanel.position.x) * 0.12;
      glassMat.opacity = 0.16 * (1 - s.openUp * 0.55);

      // Compatibility LED colour feedback (purple when valid, red when incompatible)
      const targetLedHex = s.isCompatible ? 0x7c3aed : 0xef4444;
      purpleGlowMat.emissive.lerp(new THREE.Color(targetLedHex), 0.1);
      innerLed.color.lerp(new THREE.Color(targetLedHex), 0.1);
      rimLight.color.lerp(new THREE.Color(targetLedHex), 0.1);

      // Show/hide and animate each installed part
      partConfigs.forEach(({ key, group, baseX, explodeX }) => {
        const chosen = s.selected[key];
        const isInstalled = Boolean(chosen);
        group.visible = isInstalled;
        if (!isInstalled) return;

        const targetX = baseX + s.openUp * explodeX;
        group.position.x += (targetX - group.position.x) * 0.14;
      });

      // RAM sticks count (2 vs 4)
      if (s.selected.ram) {
        const count = s.selected.ram.sticks || 2;
        ramSticks.forEach((stick, idx) => {
          stick.visible = idx < count;
        });
      }

      // Cooler style (AIO vs Air Tower)
      if (s.selected.cooler) {
        const isAio = s.selected.cooler.coolerType === 'aio';
        aioSub.visible = isAio;
        airSub.visible = !isAio;
      }

      // Spin GPU fans when installed
      if (s.selected.gpu) {
        gpuFans.forEach((f) => {
          f.rotation.y += 0.14;
        });
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="pc3d-viewport" data-cursor="drag">
      <div ref={containerRef} className="pc3d-canvas-host" />

      {/* Top-right Zoom In / Zoom Out / Reset buttons matching buildyourpc.jpeg */}
      <div className="pc3d-controls" aria-label="3D model controls">
        <button
          type="button"
          className="pc3d-ctrl-btn"
          onClick={onZoomIn}
          aria-label="Zoom in 3D PC"
          title="Zoom in"
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 5.75V12.25M5.75 9H12.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <button
          type="button"
          className="pc3d-ctrl-btn"
          onClick={onZoomOut}
          aria-label="Zoom out 3D PC"
          title="Zoom out"
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5.75 9H12.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <button
          type="button"
          className="pc3d-ctrl-btn"
          onClick={onResetView}
          aria-label="Reset 3D view"
          title="Reset view"
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M14.5 9A5.5 5.5 0 1 1 12.8 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M13 2.75V5.25H10.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <span className="pc3d-hint">Drag to rotate 360°</span>
    </div>
  );
}
