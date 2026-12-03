"use client";

import { useRef, type ReactNode } from "react";

// A card that tilts in 3D toward the pointer, with a moving light glare.
// Children marked .tilt-layer float above the surface for a parallax depth effect.
// When idle (and on touch screens) it drifts gently on its own; CSS turns all
// motion off for visitors who prefer reduced motion.
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-x", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--tilt-y", `${(x - 0.5) * 18}deg`);
    el.style.setProperty("--glare-x", `${x * 100}%`);
    el.style.setProperty("--glare-y", `${y * 100}%`);
    el.dataset.active = "true";
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    delete el.dataset.active;
  }

  return (
    <div className={`tilt-stage ${className}`}>
      <div ref={ref} className="tilt-card" onPointerMove={onMove} onPointerLeave={onLeave}>
        {children}
        <span className="tilt-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
