"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type HeroSceneProps = {
  className?: string;
};

/**
 * Isometric wireframe "facility" scene (cooling towers, reactor dome,
 * turbine hall, glowing pipelines, rising vapor) rendered behind the hero.
 *
 * - Client-only (load it through HeroBackground, which uses next/dynamic)
 * - Pauses when off-screen or the tab is hidden
 * - Renders a single static frame under prefers-reduced-motion
 * - Fully disposes WebGL resources on unmount (safe with React StrictMode)
 */
export default function HeroScene({ className = "" }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    // ---------- Renderer ----------
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return; // WebGL not available: hero simply shows without the scene
    }
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);

    // ---------- Scene + isometric camera ----------
    const scene = new THREE.Scene();
    const FRUSTUM = 14;
    const camera = new THREE.OrthographicCamera(
      -FRUSTUM,
      FRUSTUM,
      FRUSTUM,
      -FRUSTUM,
      1,
      1000
    );
    camera.position.set(20, 20, 20);
    camera.lookAt(0, 0, 0);

    // ---------- Lights ----------
    // three r155+ uses physical light units; the PI factor keeps the Stitch look.
    scene.add(new THREE.AmbientLight(0x1a2e1c, 1.5 * Math.PI));
    const dirLight = new THREE.DirectionalLight(0xa5ffa5, 2 * Math.PI);
    dirLight.position.set(15, 30, 10);
    scene.add(dirLight);
    const greenPoint = new THREE.PointLight(0x06f906, 3 * Math.PI, 25, 0);
    greenPoint.position.set(0, 4, 0);
    scene.add(greenPoint);

    const root = new THREE.Group();
    scene.add(root);

    // ---------- Materials ----------
    const buildingMat = new THREE.MeshPhongMaterial({
      color: 0x0a100b,
      flatShading: true,
      shininess: 30,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const buildingMatLight = new THREE.MeshPhongMaterial({
      color: 0x111c13,
      flatShading: true,
      shininess: 50,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x06f906,
      transparent: true,
      opacity: 0.75,
    });
    const faintWireMat = new THREE.LineBasicMaterial({
      color: 0x06f906,
      transparent: true,
      opacity: 0.25,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x06f906,
      transparent: true,
      opacity: 0.9,
    });
    const pipeMat = new THREE.MeshPhongMaterial({
      color: 0x052e0a,
      emissive: 0x034007,
    });
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x55ff55 });
    const steamMat = new THREE.MeshBasicMaterial({
      color: 0x06f906,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
    });

    // Mesh with crisp green edges
    const technical = (
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      edgeMat: THREE.LineBasicMaterial = wireMat
    ) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edgeMat));
      return mesh;
    };

    // ---------- 1. Grid + plinth ----------
    const grid = new THREE.GridHelper(26, 26, 0x06f906, 0x063309);
    grid.position.y = -0.05;
    root.add(grid);

    const base = technical(new THREE.BoxGeometry(22, 0.4, 18), buildingMat);
    base.position.y = -0.2;
    root.add(base);

    // ---------- 2. Reactor dome + pulsing core ring ----------
    const reactor = new THREE.Group();
    reactor.position.set(-3.5, 0, -1);

    const domeBase = technical(
      new THREE.CylinderGeometry(2.4, 2.4, 3.2, 32),
      buildingMatLight
    );
    domeBase.position.y = 1.6;
    reactor.add(domeBase);

    const domeCap = technical(
      new THREE.SphereGeometry(2.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      buildingMatLight
    );
    domeCap.position.y = 3.2;
    reactor.add(domeCap);

    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.08, 8, 32),
      glowMat
    );
    coreRing.rotation.x = Math.PI / 2;
    coreRing.position.y = 1.6;
    reactor.add(coreRing);
    root.add(reactor);

    // ---------- 3. Hyperboloid cooling towers ----------
    const TOWER_HEIGHT = 7;
    const createCoolingTower = (x: number, z: number, scale: number) => {
      const tower = new THREE.Group();
      tower.position.set(x, 0, z);
      tower.scale.setScalar(scale);

      const points: THREE.Vector2[] = [];
      const segments = 16;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const r =
          2.4 -
          1.2 * Math.sin(t * Math.PI * 0.85) +
          (t > 0.75 ? (t - 0.75) * 1.6 : 0);
        points.push(new THREE.Vector2(r, t * TOWER_HEIGHT));
      }
      tower.add(technical(new THREE.LatheGeometry(points, 28), buildingMat));

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(1.72, 0.07, 8, 28),
        glowMat
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = TOWER_HEIGHT;
      tower.add(rim);
      return tower;
    };

    const tower1 = createCoolingTower(4.5, -3.5, 1.05);
    const tower2 = createCoolingTower(4.5, 3.5, 0.95);
    root.add(tower1, tower2);

    // ---------- 4. Turbine hall, vents, control block ----------
    const turbine = technical(new THREE.BoxGeometry(6.5, 2.5, 3.8), buildingMat);
    turbine.position.set(-3.5, 1.25, 4.5);
    root.add(turbine);

    for (let i = -2; i <= 2; i += 1.6) {
      const vent = technical(
        new THREE.BoxGeometry(0.9, 0.6, 1.4),
        buildingMatLight,
        faintWireMat
      );
      vent.position.set(-3.5 + i, 2.8, 4.5);
      root.add(vent);
    }

    const control = technical(
      new THREE.BoxGeometry(3.6, 1.8, 2.8),
      buildingMatLight
    );
    control.position.set(-7.5, 0.9, 0.5);
    root.add(control);

    // ---------- 5. Pipelines ----------
    const createPipeline = (pts: THREE.Vector3[], radius = 0.16) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, 32, radius, 8, false);
      const mesh = new THREE.Mesh(geo, pipeMat);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), faintWireMat));
      root.add(mesh);
      return curve;
    };

    const pipe1 = createPipeline([
      new THREE.Vector3(-1.4, 0.8, -1),
      new THREE.Vector3(1.2, 0.8, -1),
      new THREE.Vector3(1.2, 0.8, -3.2),
      new THREE.Vector3(3.0, 0.8, -3.2),
    ]);
    const pipe2 = createPipeline([
      new THREE.Vector3(-1.4, 1.2, 0),
      new THREE.Vector3(1.0, 1.2, 1.5),
      new THREE.Vector3(1.0, 0.8, 3.2),
      new THREE.Vector3(3.0, 0.8, 3.2),
    ]);
    createPipeline([
      new THREE.Vector3(-3.5, 0.6, 1.2),
      new THREE.Vector3(-3.5, 0.6, 2.5),
    ]);

    // ---------- 6. Energy packets flowing through pipes ----------
    const packetGeo = new THREE.SphereGeometry(0.24, 8, 8);
    const PACKET_COUNT = 14;
    const packets = Array.from({ length: PACKET_COUNT }, (_, i) => {
      const mesh = new THREE.Mesh(packetGeo, packetMat);
      root.add(mesh);
      return {
        mesh,
        curve: i % 2 === 0 ? pipe1 : pipe2,
        offset: i / PACKET_COUNT,
        speed: 0.12,
      };
    });

    // ---------- 7. Rising vapor from the towers ----------
    const steamGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    const STEAM_COUNT = 45;
    const steam = Array.from({ length: STEAM_COUNT }, (_, i) => {
      const mesh = new THREE.Mesh(steamGeo, steamMat);
      const towerPos = i % 2 === 0 ? tower1.position : tower2.position;
      mesh.position.set(
        towerPos.x + (Math.random() - 0.5) * 1.5,
        TOWER_HEIGHT + Math.random() * 4.5,
        towerPos.z + (Math.random() - 0.5) * 1.5
      );
      root.add(mesh);
      return {
        mesh,
        baseX: towerPos.x,
        baseZ: towerPos.z,
        speed: 0.025 + Math.random() * 0.035, // units per 60fps frame
        rotSpeed: (Math.random() - 0.5) * 0.04,
      };
    });

    // ---------- Mouse parallax (desktop only) ----------
    let targetRotY = 0;
    let targetRotX = 0;
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = x * 0.22;
      targetRotX = -y * 0.12;
    };
    if (finePointer && !prefersReducedMotion) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    // ---------- Responsive layout ----------
    const layout = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;

      const aspect = w / h;
      const isDesktop = w >= 1024;
      // On narrow/tall screens widen the frustum so the whole facility fits.
      const d = isDesktop
        ? FRUSTUM
        : Math.min(Math.max(FRUSTUM, 13 / aspect), 30);

      camera.left = -d * aspect;
      camera.right = d * aspect;
      camera.top = d;
      camera.bottom = -d;
      camera.updateProjectionMatrix();

      // Desktop: sit to the right of the hero copy. Mobile: centered, lower.
      root.position.set(isDesktop ? 3.5 : 0, isDesktop ? -2 : -3, 0);

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, isDesktop ? 2 : 1.5)
      );
      renderer.setSize(w, h, false);
    };

    // ---------- Animation ----------
    let elapsed = 0;
    const update = (dt: number) => {
      elapsed += dt;
      const frames = dt * 60; // normalize per-frame speeds from the original

      root.rotation.y +=
        (targetRotY - root.rotation.y) * 0.05 + Math.sin(elapsed * 0.4) * 0.0006;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.05;

      const pulse = (Math.sin(elapsed * 3) + 1) * 0.5;
      coreRing.scale.setScalar(1 + pulse * 0.04);
      glowMat.opacity = 0.5 + pulse * 0.5;
      greenPoint.intensity = (2 + pulse * 2.5) * Math.PI;

      for (const p of packets) {
        p.offset = (p.offset + dt * p.speed) % 1;
        p.curve.getPointAt(p.offset, p.mesh.position);
      }

      for (const s of steam) {
        const m = s.mesh;
        m.position.y += s.speed * frames;
        m.rotation.x += s.rotSpeed * frames;
        m.rotation.y += s.rotSpeed * frames;
        const spread = ((m.position.y - TOWER_HEIGHT) / 5.5) * 1.8;
        m.position.x = s.baseX + Math.sin(elapsed + m.position.y) * spread;
        m.position.z = s.baseZ + Math.cos(elapsed + m.position.y) * spread;
        if (m.position.y > 12.5) m.position.y = TOWER_HEIGHT;
      }
    };

    const clock = new THREE.Clock(false);
    let raf = 0;
    let running = false;
    let inView = true;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      update(Math.min(clock.getDelta(), 0.05)); // clamp after tab switches
      renderer.render(scene, camera);
    };

    const start = () => {
      if (running || prefersReducedMotion) return;
      running = true;
      clock.start();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      clock.stop();
      cancelAnimationFrame(raf);
    };

    const renderStatic = () => {
      update(0);
      renderer.render(scene, camera);
    };

    // Resize
    const ro = new ResizeObserver(() => {
      layout();
      if (!running) renderStatic();
    });
    ro.observe(container);

    // Pause when off-screen
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !document.hidden) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(container);

    // Pause when tab hidden
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    layout();
    renderStatic();
    start();

    // ---------- Cleanup ----------
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibility);

      scene.traverse((obj) => {
        const item = obj as THREE.Mesh;
        item.geometry?.dispose();
        const mat = item.material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });

      renderer.dispose();
      renderer.forceContextLoss();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" className={className} />;
}
