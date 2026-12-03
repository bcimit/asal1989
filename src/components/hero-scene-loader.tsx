"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./hero-scene").then((m) => m.HeroScene), { ssr: false });
const ProcessPath = dynamic(() => import("./process-path").then((m) => m.ProcessPath), {
  ssr: false,
  loading: () => <div className="process-3d" aria-hidden="true" />,
});

export function HeroSceneLoader() {
  return <HeroScene />;
}

export function ProcessPathLoader() {
  return <ProcessPath />;
}
