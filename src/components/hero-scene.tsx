"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Decorative 3D wave field for the hero background. Ties into the "Blue & White"
// wave-logo motif: troughs stay deep navy, crests lighten toward white/blue.
export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.innerWidth < 640;
    if (reducedMotion) return; // Leave the CSS gradient as the static background.

    const segments = isSmall ? 36 : 64;
    const width = mount.clientWidth || 1;
    const height = mount.clientHeight || 1;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1e33, 0.038);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0.6, 3.4, 6.4);
    camera.lookAt(0, -0.4, -1.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(14, 10, segments, segments);
    geometry.rotateX(-Math.PI / 2.35);
    const position = geometry.attributes.position as THREE.BufferAttribute;
    const baseZ = new Float32Array(position.count);
    for (let i = 0; i < position.count; i++) baseZ[i] = position.getZ(i);

    const navy = new THREE.Color(0x0e2e50);
    const blue = new THREE.Color(0x3a6fe0);
    const crest = new THREE.Color(0xeaf2ff);
    const colors = new Float32Array(position.count * 3);
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.45,
      metalness: 0.15,
      transparent: true,
      opacity: 0.92,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Glowing wireframe on the same (animated) geometry reads clearly as a 3D grid.
    const wireMaterial = new THREE.MeshBasicMaterial({ color: 0x9fc4ff, wireframe: true, transparent: true, opacity: 0.22, depthWrite: false });
    const wireMesh = new THREE.Mesh(geometry, wireMaterial);
    wireMesh.position.y = 0.004;
    scene.add(wireMesh);

    const ambient = new THREE.AmbientLight(0x6f8fc9, 1.1);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xb9842f, 0.5);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    let frameId = 0;
    let onScreen = true;
    let running = true;
    let elapsed = 0;
    let lastTime = performance.now();
    const tmpColor = new THREE.Color();

    function start() {
      if (running && !frameId) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(render);
      }
    }

    function render(now: number) {
      frameId = 0;
      // Advance only while visible, so the wave resumes smoothly instead of jumping.
      elapsed += Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const t = elapsed;
      const pos = position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const wave = (Math.sin(x * 0.9 + t * 0.6) * 0.22 + Math.sin(y * 1.3 - t * 0.45) * 0.16 + Math.sin((x + y) * 0.5 + t * 0.3) * 0.12) * 1.5;
        pos.setZ(i, baseZ[i] + wave);
        const h = (wave + 0.5) / 1.0;
        tmpColor.copy(navy).lerp(blue, Math.min(Math.max(h, 0), 1));
        if (wave > 0.28) tmpColor.lerp(crest, Math.min((wave - 0.28) * 1.8, 1));
        colors[i * 3] = tmpColor.r;
        colors[i * 3 + 1] = tmpColor.g;
        colors[i * 3 + 2] = tmpColor.b;
      }
      pos.needsUpdate = true;
      (geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
      geometry.computeVertexNormals();
      mesh.rotation.y = Math.sin(t * 0.08) * 0.05;
      renderer.render(scene, camera);
      if (running) frameId = requestAnimationFrame(render);
    }
    start();

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      running = onScreen && document.visibilityState === "visible";
      start();
    }, { threshold: 0.01 });
    io.observe(mount);

    function onVisibility() {
      running = onScreen && document.visibilityState === "visible";
      start();
    }
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(mount);

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      wireMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="hero-3d" aria-hidden="true" />;
}
