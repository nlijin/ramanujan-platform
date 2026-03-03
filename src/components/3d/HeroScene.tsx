"use client";

import { Suspense, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import ParticleField from "./ParticleField";
import FloatingSymbols3D from "./FloatingSymbols3D";

// Module-level mouse state — avoids React re-renders
const mouse = { x: 0, y: 0 };

/** Smoothly damps camera toward mouse position */
function CameraRig() {
  useFrame((state) => {
    state.camera.position.x += (mouse.x * 1.5 - state.camera.position.x) * 0.04;
    state.camera.position.y += (mouse.y * 1.0 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    },
    [],
  );

  return (
    <div
      className="absolute inset-0 w-full h-full"
      onPointerMove={handlePointerMove}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 55 }}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.4} />

        <Suspense fallback={null}>
          <ParticleField count={500} />
          <FloatingSymbols3D />
          <CameraRig />
        </Suspense>
      </Canvas>
    </div>
  );
}
