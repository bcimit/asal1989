"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Where each of the four steps sits along the track (0 = start, 1 = end).
// Chosen so each marker sits roughly above its step column on wide screens.
const MARKERS = [0.1, 0.37, 0.63, 0.9];
const TUBE_SEGMENTS = 240;
const TUBE_RADIAL = 12;

// A curved 3D track with one glowing marker per process step. A light travels
// along it as the section scrolls into view, lighting each marker and the
// matching step text (via data-lit on .process-step) as it passes.
export function ProcessPath() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const section = mount.closest("section");
    const steps = section ? Array.from(section.querySelectorAll<HTMLElement>(".process-step")) : [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6, -0.2, 0),
      new THREE.Vector3(-3, 0.7, -1.2),
      new THREE.Vector3(0, -0.45, 0.6),
      new THREE.Vector3(3, 0.6, -0.9),
      new THREE.Vector3(6, 0, 0),
    ]);

    const baseGeo = new THREE.TubeGeometry(curve, TUBE_SEGMENTS, 0.06, TUBE_RADIAL, false);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xcfdae8, roughness: 0.7 });
    scene.add(new THREE.Mesh(baseGeo, baseMat));

    const litGeo = new THREE.TubeGeometry(curve, TUBE_SEGMENTS, 0.08, TUBE_RADIAL, false);
    const litMat = new THREE.MeshStandardMaterial({ color: 0xe3b05f, emissive: 0xb9842f, emissiveIntensity: 0.9, roughness: 0.3 });
    scene.add(new THREE.Mesh(litGeo, litMat));

    const dim = new THREE.Color(0x1b3d61);
    const gold = new THREE.Color(0xe3b05f);
    const black = new THREE.Color(0x000000);
    const goldDark = new THREE.Color(0xb9842f);

    const markerGeo = new THREE.SphereGeometry(0.26, 32, 16);
    const haloGeo = new THREE.RingGeometry(0.38, 0.46, 48);
    const markers = MARKERS.map((t) => {
      const mat = new THREE.MeshStandardMaterial({ color: dim.clone(), emissive: black.clone(), roughness: 0.35, metalness: 0.2 });
      const mesh = new THREE.Mesh(markerGeo, mat);
      mesh.position.copy(curve.getPointAt(t));
      const haloMat = new THREE.MeshBasicMaterial({ color: 0xe3b05f, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(mesh.position);
      scene.add(mesh, halo);
      return { t, mat, mesh, halo, haloMat, lit: 0 };
    });

    const traveler = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xe3b05f, transparent: true, opacity: 0.35, depthWrite: false });
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 12), glowMat);
    const travelerLight = new THREE.PointLight(0xffd9a0, 6, 4, 1.5);
    traveler.add(glow, travelerLight);
    scene.add(traveler);

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(2, 6, 5);
    scene.add(key);

    function resize() {
      const w = mount!.clientWidth || 1;
      const h = mount!.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const dist = Math.max(6.3 / (tanHalf * camera.aspect), 1.8 / tanHalf);
      camera.position.set(0, dist * 0.38, dist);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    }

    let target = reduced ? 1 : 0;
    let progress = target;
    function measure() {
      if (reduced || !section) return;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      target = Math.min(Math.max((vh * 0.85 - r.top) / (r.height * 0.9), 0), 1);
    }

    let time = 0;
    let last = performance.now();

    function draw(dt: number) {
      time += dt;
      progress += (target - progress) * Math.min(dt * 4, 1);
      if (Math.abs(target - progress) < 0.0005) progress = target;

      litGeo.setDrawRange(0, Math.floor(TUBE_SEGMENTS * progress) * TUBE_RADIAL * 6);
      traveler.visible = progress > 0.002 && progress < 0.999;
      traveler.position.copy(curve.getPointAt(Math.min(Math.max(progress, 0), 1)));
      glow.scale.setScalar(1 + Math.sin(time * 4) * 0.12);

      markers.forEach((marker, i) => {
        const on = progress >= marker.t - 0.005;
        marker.lit += ((on ? 1 : 0) - marker.lit) * (reduced ? 1 : Math.min(dt * 6, 1));
        marker.mat.color.lerpColors(dim, gold, marker.lit);
        marker.mat.emissive.lerpColors(black, goldDark, marker.lit);
        const pulse = on && !reduced ? Math.sin(time * 3 + i) * 0.04 : 0;
        marker.mesh.scale.setScalar(1 + marker.lit * 0.25 + pulse);
        marker.halo.quaternion.copy(camera.quaternion);
        marker.haloMat.opacity = marker.lit * (reduced ? 0.5 : 0.45 + Math.sin(time * 3 + i) * 0.2);
        steps[i]?.toggleAttribute("data-lit", on);
      });

      renderer.render(scene, camera);
    }

    let frameId = 0;
    let onScreen = false;
    let running = false;

    function loop(now: number) {
      frameId = 0;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      draw(dt);
      if (running) frameId = requestAnimationFrame(loop);
    }

    function start() {
      if (running && !frameId) {
        last = performance.now();
        frameId = requestAnimationFrame(loop);
      }
    }

    resize();
    measure();
    draw(0);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      running = !reduced && onScreen && document.visibilityState === "visible";
      start();
    }, { threshold: 0 });
    io.observe(mount);

    function onVisibility() {
      running = !reduced && onScreen && document.visibilityState === "visible";
      start();
    }
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("scroll", measure, { passive: true });

    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw(0);
    });
    ro.observe(mount);

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", measure);
      steps.forEach((step) => step.removeAttribute("data-lit"));
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="process-3d" aria-hidden="true" />;
}
