"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type LonLat = [number, number];

// Simplified, low-poly state outlines (longitude, latitude). Deliberately
// stylised rather than survey-accurate: this is a decorative locator map.
const STATES: { name: string; color: number; outline: LonLat[]; label: LonLat }[] = [
  {
    name: "Maharashtra",
    color: 0x1b3d61,
    label: [77.6, 20.3],
    outline: [
      [72.6, 20.2], [72.8, 19.0], [73.0, 18.2], [73.3, 17.0], [73.5, 16.0], [74.2, 15.8], [74.4, 16.4],
      [75.2, 16.6], [76.1, 17.3], [76.9, 18.0], [77.5, 18.2], [77.6, 18.7], [78.3, 19.3], [79.2, 18.8],
      [80.0, 19.3], [80.6, 20.5], [80.3, 21.4], [79.0, 21.6], [78.0, 21.5], [76.5, 21.4], [75.0, 21.6],
      [74.2, 22.0], [73.6, 21.3], [72.9, 20.8],
    ],
  },
  {
    name: "Karnataka",
    color: 0x2b5a8a,
    label: [76.5, 15.8],
    outline: [
      [74.3, 15.6], [74.1, 14.9], [74.5, 14.0], [74.7, 13.2], [74.9, 12.8], [75.2, 12.2], [75.8, 11.9],
      [76.2, 11.6], [76.9, 11.6], [77.6, 11.9], [78.3, 12.6], [78.4, 13.3], [77.9, 13.9], [77.4, 14.6],
      [77.3, 15.5], [77.5, 16.4], [77.4, 17.5], [77.5, 18.2], [76.9, 18.0], [76.1, 17.3], [75.2, 16.6],
      [74.4, 16.4],
    ],
  },
];

// Label nudges (px) keep the two close pairs (Mumbai/Thane, Udupi/Mangalore) readable.
const PINS: { city: string; at: LonLat; nudge: [number, number] }[] = [
  { city: "Mumbai", at: [72.88, 19.07], nudge: [-1, 0.6] },
  { city: "Thane", at: [73.02, 19.24], nudge: [1, -0.6] },
  { city: "Udupi", at: [74.75, 13.34], nudge: [1, -0.6] },
  { city: "Mangalore", at: [74.86, 12.91], nudge: [1, 0.7] },
];

const CENTER: LonLat = [76.6, 16.8];
const SCALE = 0.9;
const DEPTH = 0.28;

function toPlane([lon, lat]: LonLat) {
  return new THREE.Vector2((lon - CENTER[0]) * SCALE, (lat - CENTER[1]) * SCALE);
}
// Shapes are drawn in X/Y and the geometry is then laid flat, so north points away.
function toWorld(point: LonLat, height = 0) {
  const p = toPlane(point);
  return new THREE.Vector3(p.x, height, -p.y);
}

export function CityMap({ selected, onSelect }: { selected: string; onSelect: (city: string) => void }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stateLabelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const selectedRef = useRef(selected);
  const onSelectRef = useRef(onSelect);
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);
  useEffect(() => {
    selectedRef.current = selected;
    redrawRef.current();
  }, [selected]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    const canvasHost = canvasHostRef.current!;
    canvasHost.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(-4, 9, 6);
    scene.add(sun);

    for (const state of STATES) {
      const shape = new THREE.Shape(state.outline.map(toPlane));
      const geo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1 });
      geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: state.color, roughness: 0.55, metalness: 0.1, flatShading: true }));
      scene.add(mesh);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), new THREE.LineBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0.55 }));
      scene.add(edges);
    }

    const top = DEPTH + 0.04;
    const headGeo = new THREE.SphereGeometry(0.13, 24, 12);
    const stemGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 8);
    stemGeo.translate(0, 0.5, 0);
    const ringGeo = new THREE.RingGeometry(0.12, 0.17, 40);
    ringGeo.rotateX(-Math.PI / 2);
    const blue = new THREE.Color(0x3a6fe0);
    const gold = new THREE.Color(0xe3b05f);

    const pins = PINS.map((pin, i) => {
      const base = toWorld(pin.at, top);
      const headMat = new THREE.MeshStandardMaterial({ color: blue.clone(), emissive: 0x000000, roughness: 0.3 });
      const head = new THREE.Mesh(headGeo, headMat);
      const stem = new THREE.Mesh(stemGeo, new THREE.MeshStandardMaterial({ color: 0xeaf2ff, roughness: 0.4 }));
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xe3b05f, transparent: true, opacity: 0, depthWrite: false });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      stem.position.copy(base);
      ring.position.set(base.x, base.y + 0.01, base.z);
      head.userData.city = pin.city;
      scene.add(stem, head, ring);
      return { ...pin, base, head, headMat, stem, ring, ringMat, delay: i * 0.18, sel: 0 };
    });
    const heads = pins.map((p) => p.head);

    function resize() {
      const w = mount!.clientWidth || 1;
      const h = mount!.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const dist = Math.max(5.6 / tanHalf, 4.4 / (tanHalf * camera.aspect));
      camera.userData.dist = dist;
      camera.updateProjectionMatrix();
    }

    const projected = new THREE.Vector3();
    function placeLabel(el: HTMLElement | null, world: THREE.Vector3, nudge: [number, number] = [0, 0]) {
      if (!el) return;
      projected.copy(world).project(camera);
      const w = mount!.clientWidth;
      const h = mount!.clientHeight;
      const x = (projected.x + 1) / 2 * w;
      const y = (1 - projected.y) / 2 * h;
      let side = nudge[0];
      let dy = nudge[1];
      // Not enough room on the left (narrow screens): put the label on the right, below the pin.
      if (side < 0 && x - el.offsetWidth - 12 < 4) { side = 1; dy = 1.1; }
      const dx = side < 0 ? "calc(-100% - 12px)" : side > 0 ? "12px" : "-50%";
      el.style.transform = `translate(${x}px, ${y}px) translate(${dx}, calc(-50% + ${dy * 14}px))`;
    }

    let time = 0;
    let last = performance.now();

    function draw(dt: number) {
      time += dt;
      const dist = camera.userData.dist as number;
      const sway = reduced ? 0 : Math.sin(time * 0.25) * 0.45;
      camera.position.set(sway, dist * 0.9, dist * 0.42);
      camera.lookAt(0, 0, 0.15);

      pins.forEach((pin, i) => {
        const isSel = selectedRef.current === pin.city;
        pin.sel += ((isSel ? 1 : 0) - pin.sel) * (reduced ? 1 : Math.min(dt * 6, 1));
        const rise = reduced ? 1 : THREE.MathUtils.smoothstep(time - pin.delay, 0, 0.9);
        const height = (0.7 + pin.sel * 0.35) * rise;
        pin.stem.scale.set(1, Math.max(height, 0.001), 1);
        pin.head.position.set(pin.base.x, pin.base.y + height, pin.base.z);
        pin.head.scale.setScalar((1 + pin.sel * 0.45) * Math.max(rise, 0.001));
        pin.headMat.color.lerpColors(blue, gold, pin.sel);
        pin.headMat.emissive.copy(gold).multiplyScalar(pin.sel * 0.35);
        const wave = reduced ? 0.5 : (time * 0.7 + i * 0.25) % 1;
        pin.ring.scale.setScalar(1 + wave * 3.2);
        pin.ringMat.opacity = rise * (1 - wave) * (0.25 + pin.sel * 0.6);
        const label = labelRefs.current[i];
        placeLabel(label, pin.head.position, pin.nudge);
        label?.toggleAttribute("data-selected", isSel);
      });
      STATES.forEach((state, i) => placeLabel(stateLabelRefs.current[i], toWorld(state.label, top)));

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
    redrawRef.current = () => { if (!running) draw(0); };

    resize();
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
    const ro = new ResizeObserver(() => { resize(); if (!running) draw(0); });
    ro.observe(mount);

    // Pins are clickable on the canvas too (the labels and city buttons are the accessible route).
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    function hitCity(event: PointerEvent) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(heads)[0];
      return hit ? (hit.object.userData.city as string) : null;
    }
    function onPointerMove(event: PointerEvent) {
      renderer.domElement.style.cursor = hitCity(event) ? "pointer" : "";
    }
    function onClick(event: PointerEvent) {
      const city = hitCity(event);
      if (city) onSelectRef.current(city);
    }
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("click", onClick as EventListener);

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick as EventListener);
      redrawRef.current = () => {};
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === canvasHost) canvasHost.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={mountRef} className="city-map">
      <div ref={canvasHostRef} className="city-map-canvas" />
      {STATES.map((state, i) => (
        <span key={state.name} ref={(el) => { stateLabelRefs.current[i] = el; }} className="city-map-state" aria-hidden="true">{state.name}</span>
      ))}
      {PINS.map((pin, i) => (
        <button
          key={pin.city}
          ref={(el) => { labelRefs.current[i] = el; }}
          type="button"
          className="city-map-label"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onSelect(pin.city)}
        >
          {pin.city}
        </button>
      ))}
    </div>
  );
}
