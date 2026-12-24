import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

interface AgriScrollSceneProps {
  theme?: 'light' | 'dark';
}

export const AgriScrollScene: React.FC<AgriScrollSceneProps> = ({ theme = 'dark' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const isLight = theme === 'light';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const container = containerRef.current;
    const isMobile = window.innerWidth < 768;

    // 1. Lenis Smooth Scroll synced with GSAP ScrollTrigger
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // 2. Three.js Scene, Camera & Renderer
    const scene = new THREE.Scene();
    const bgColor = isLight ? '#F8F7F4' : '#0F1412';
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.FogExp2(bgColor, isLight ? 0.052 : 0.058);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 1.15, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // 3. Lighting (Morning Emerald -> Warm Golden Sunlight)
    const ambientLight = new THREE.AmbientLight(isLight ? '#dcfce7' : '#1f4e37', isLight ? 1.55 : 1.1);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight('#fde047', isLight ? 1.8 : 1.4);
    sunLight.position.set(4, 6, 4);
    scene.add(sunLight);

    const rimLight = new THREE.PointLight('#22c55e', isLight ? 1.3 : 1.8, 14);
    rimLight.position.set(-2.5, 1.5, 2.5);
    scene.add(rimLight);

    // 4. Terraced Soil Particles (InstancedMesh, Rich Soil Brown)
    const soilCount = isMobile ? 44 : 110;
    const soilGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.14, 6);
    const soilMat = new THREE.MeshStandardMaterial({
      color: isLight ? '#6b4c35' : '#3f2e21',
      roughness: 0.92,
      metalness: 0.05,
      flatShading: true,
    });
    const soilMesh = new THREE.InstancedMesh(soilGeo, soilMat, soilCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < soilCount; i++) {
      const ring = Math.floor(i / 14);
      const angle = (i % 14) * ((Math.PI * 2) / 14) + ring * 0.35;
      const radius = 0.35 + ring * 0.42 + ((i % 3) * 0.08);
      dummy.position.set(
        Math.cos(angle) * radius,
        -1.65 - ring * 0.09 + ((i % 2) * 0.04),
        Math.sin(angle) * radius * 0.75
      );
      dummy.rotation.y = angle;
      const s = 0.8 + (i % 4) * 0.18;
      dummy.scale.set(s, 1, s);
      dummy.updateMatrix();
      soilMesh.setMatrixAt(i, dummy.matrix);
    }
    soilMesh.instanceMatrix.needsUpdate = true;
    scene.add(soilMesh);

    // 5. Hero Glowing Seed (0% - 20% -> drops into soil 20% - 45%)
    const seedGeo = new THREE.IcosahedronGeometry(0.24, 1);
    const seedMat = new THREE.MeshStandardMaterial({
      color: '#eab308',
      emissive: '#22c55e',
      emissiveIntensity: 0.65,
      roughness: 0.35,
      metalness: 0.2,
      flatShading: true,
    });
    const seedMesh = new THREE.Mesh(seedGeo, seedMat);
    seedMesh.position.set(0, 0.25, 0);
    seedMesh.scale.set(1, 1.35, 1);
    scene.add(seedMesh);

    // 6. Sprout + Full Crop Stalk Group (20% - 100%)
    const plantGroup = new THREE.Group();
    plantGroup.position.set(0, -1.55, 0);
    scene.add(plantGroup);

    const stemGeo = new THREE.CylinderGeometry(0.045, 0.085, 2.2, 6);
    stemGeo.translate(0, 1.1, 0);
    const stemMat = new THREE.MeshStandardMaterial({
      color: isLight ? '#15803d' : '#22c55e',
      roughness: 0.55,
      flatShading: true,
    });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    stemMesh.scale.set(1, 0.001, 1);
    plantGroup.add(stemMesh);

    // Curved leaf blade helper
    const createLeaf = (rotY: number, tiltZ: number, yPos: number, len = 0.75) => {
      const leafGeo = new THREE.ConeGeometry(0.14, len, 4);
      leafGeo.translate(0, len / 2, 0);
      leafGeo.rotateZ(tiltZ);
      const leaf = new THREE.Mesh(leafGeo, stemMat);
      leaf.position.y = yPos;
      leaf.rotation.y = rotY;
      leaf.scale.setScalar(0.001);
      plantGroup.add(leaf);
      return leaf;
    };

    const sproutLeafL = createLeaf(0.2, 0.65, 0.22, 0.65);
    const sproutLeafR = createLeaf(Math.PI + 0.2, 0.65, 0.25, 0.65);
    const midLeafL = createLeaf(1.4, 0.72, 0.85, 0.88);
    const midLeafR = createLeaf(4.5, 0.72, 1.05, 0.85);
    const topLeafL = createLeaf(2.4, 0.55, 1.55, 0.75);
    const topLeafR = createLeaf(5.5, 0.55, 1.65, 0.75);

    // Golden Grain / Harvest Head
    const grainGroup = new THREE.Group();
    grainGroup.position.y = 2.15;
    grainGroup.scale.setScalar(0.001);
    plantGroup.add(grainGroup);

    const grainGeo = new THREE.OctahedronGeometry(0.11, 0);
    const grainMat = new THREE.MeshStandardMaterial({
      color: '#eab308',
      emissive: '#ca8a04',
      emissiveIntensity: 0.45,
      roughness: 0.3,
      flatShading: true,
    });
    for (let g = 0; g < 7; g++) {
      const grain = new THREE.Mesh(grainGeo, grainMat);
      grain.position.set(
        Math.sin(g * 1.9) * 0.11,
        g * 0.1,
        Math.cos(g * 1.9) * 0.11
      );
      grain.scale.set(0.85, 1.4, 0.85);
      grainGroup.add(grain);
    }

    // 7. Golden Pollen / Nutrient Particles (InstancedMesh)
    const pollenCount = isMobile ? 32 : 85;
    const pollenGeo = new THREE.OctahedronGeometry(0.04, 0);
    const pollenMat = new THREE.MeshBasicMaterial({
      color: isLight ? '#d97706' : '#eab308',
      transparent: true,
      opacity: isLight ? 0.65 : 0.75,
    });
    const pollenMesh = new THREE.InstancedMesh(pollenGeo, pollenMat, pollenCount);
    const pollenSeeds = Array.from({ length: pollenCount }, (_, i) => ({
      x: (Math.sin(i * 73.1) * 0.5 + 0) * 5.2,
      y: -1.6 + ((i * 0.37) % 4.5),
      z: (Math.cos(i * 41.7) * 0.5) * 3.8,
      speed: 0.25 + (i % 5) * 0.08,
      phase: i * 0.7,
    }));
    scene.add(pollenMesh);

    // 8. Isometric Crop Field Grid (75% - 100% pull-back reveal)
    const fieldCount = isMobile ? 24 : 64;
    const fieldGeo = new THREE.ConeGeometry(0.09, 0.85, 4);
    fieldGeo.translate(0, 0.425, 0);
    const fieldMat = new THREE.MeshStandardMaterial({
      color: '#16a34a',
      roughness: 0.7,
      flatShading: true,
    });
    const fieldMesh = new THREE.InstancedMesh(fieldGeo, fieldMat, fieldCount);
    const cols = isMobile ? 6 : 8;
    const fieldCoords: { x: number; z: number; phase: number }[] = [];
    for (let i = 0; i < fieldCount; i++) {
      const gx = (i % cols) - cols / 2 + 0.5;
      const gz = Math.floor(i / cols) - cols / 2 + 0.5;
      const x = gx * 1.15;
      const z = gz * 1.15 - 1.5;
      fieldCoords.push({ x, z, phase: i * 0.4 });
    }
    scene.add(fieldMesh);

    // 9. GSAP ScrollTrigger Master Progress (scrub: 1.5)
    const scrollState = { progress: 0 };
    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5,
      onUpdate: (self) => {
        scrollState.progress = self.progress;
      },
    });

    // Mouse Parallax (desktop only)
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // 10. 60fps Render Loop
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const p = scrollState.progress; // 0.0 -> 1.0

      // Stage 1 (0 -> 0.22): Seed floats, then drops into soil (0.18 -> 0.32)
      const dropT = THREE.MathUtils.clamp((p - 0.16) / 0.16, 0, 1);
      seedMesh.position.y = THREE.MathUtils.lerp(0.25 + Math.sin(t * 2.1) * 0.08, -1.55, dropT);
      seedMesh.rotation.y = t * 0.7;
      seedMesh.scale.setScalar(Math.max(0.001, 1 - dropT * 0.95));
      seedMat.emissiveIntensity = 0.65 + Math.sin(t * 3) * 0.2;

      // Stage 2 (0.20 -> 0.45): Two bright green leaves sprout upward
      const sproutT = THREE.MathUtils.clamp((p - 0.20) / 0.22, 0, 1);
      sproutLeafL.scale.setScalar(Math.max(0.001, sproutT));
      sproutLeafR.scale.setScalar(Math.max(0.001, sproutT));

      // Stage 3 (0.42 -> 0.75): Full crop stalk + leaves + golden grain head
      const stalkT = THREE.MathUtils.clamp((p - 0.38) / 0.34, 0, 1);
      stemMesh.scale.set(1, Math.max(0.001, 0.15 + stalkT * 0.95), 1);

      const midT = THREE.MathUtils.clamp((p - 0.45) / 0.2, 0, 1);
      midLeafL.scale.setScalar(Math.max(0.001, midT));
      midLeafR.scale.setScalar(Math.max(0.001, midT));

      const topT = THREE.MathUtils.clamp((p - 0.56) / 0.2, 0, 1);
      topLeafL.scale.setScalar(Math.max(0.001, topT));
      topLeafR.scale.setScalar(Math.max(0.001, topT));

      const grainT = THREE.MathUtils.clamp((p - 0.64) / 0.18, 0, 1);
      grainGroup.scale.setScalar(Math.max(0.001, grainT));
      grainGroup.position.y = 0.32 + stalkT * 1.85;

      // Gentle breeze sway + calm breathing idle loop at 90%-100%
      plantGroup.rotation.z = Math.sin(t * 1.4) * 0.045 * (0.3 + stalkT);

      // Lighting warms from cool morning emerald to bright golden sunlight
      const sunWarmth = THREE.MathUtils.clamp(p * 1.35, 0, 1);
      sunLight.intensity = 1.1 + sunWarmth * 1.1;
      rimLight.color.set('#22c55e').lerp(new THREE.Color('#eab308'), sunWarmth * 0.55);
      grainMat.emissiveIntensity = 0.4 + sunWarmth * 0.5 + Math.sin(t * 2.2) * 0.12;

      // Stage 4 (0.72 -> 0.95): Isometric field pull-back reveal
      const fieldT = THREE.MathUtils.clamp((p - 0.68) / 0.22, 0, 1);
      for (let i = 0; i < fieldCount; i++) {
        const fc = fieldCoords[i];
        const dist = Math.hypot(fc.x, fc.z);
        const s = dist < 0.9 ? 0.001 : Math.max(0.001, fieldT * (0.75 + Math.sin(fc.phase) * 0.2));
        dummy.position.set(fc.x, -1.7, fc.z);
        dummy.rotation.set(0, fc.phase, Math.sin(t * 1.6 + fc.phase) * 0.08);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        fieldMesh.setMatrixAt(i, dummy.matrix);
      }
      fieldMesh.instanceMatrix.needsUpdate = true;

      // Golden pollen / harvest particles drifting upward
      const pollenBoost = 1 + THREE.MathUtils.clamp((p - 0.18) * 1.2, 0, 1.4);
      for (let i = 0; i < pollenCount; i++) {
        const ps = pollenSeeds[i];
        const yOffset = ((ps.y + t * ps.speed * pollenBoost + 1.6) % 4.6) - 1.6;
        dummy.position.set(
          ps.x + Math.sin(t + ps.phase) * 0.18,
          yOffset,
          ps.z + Math.cos(t * 0.8 + ps.phase) * 0.18
        );
        const pScale = (0.45 + pollenBoost * 0.35) * (0.7 + 0.3 * Math.sin(t * 2 + ps.phase));
        dummy.scale.setScalar(pScale);
        dummy.rotation.set(t, t * 0.7, 0);
        dummy.updateMatrix();
        pollenMesh.setMatrixAt(i, dummy.matrix);
      }
      pollenMesh.instanceMatrix.needsUpdate = true;

      // Camera choreography + mouse parallax
      const targetCamZ = THREE.MathUtils.lerp(6.2, 9.2, fieldT);
      const targetCamY = THREE.MathUtils.lerp(1.15, 2.55, fieldT) - p * 0.15;
      camera.position.x += (mouse.x - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - mouse.y - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(0, -0.35 + stalkT * 0.45, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      scrollTriggerInstance.kill();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();

      soilGeo.dispose();
      soilMat.dispose();
      seedGeo.dispose();
      seedMat.dispose();
      stemGeo.dispose();
      stemMat.dispose();
      grainGeo.dispose();
      grainMat.dispose();
      pollenGeo.dispose();
      pollenMat.dispose();
      fieldGeo.dispose();
      fieldMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, isLight]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 50% 25%, rgba(22, 163, 74, 0.14), rgba(238, 246, 240, 1) 65%)'
            : 'radial-gradient(circle at 50% 25%, rgba(34, 197, 94, 0.14), rgba(10, 22, 18, 1) 65%)',
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default AgriScrollScene;
