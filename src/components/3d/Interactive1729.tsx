"use client";

import { Suspense, useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

function GlowingSphere({ hovered }: { hovered: boolean }) {
  const sphereRef = useRef<THREE.Mesh>(null);
  const speed = hovered ? 1.8 : 0.4;

  const geometry = useMemo(() => new THREE.SphereGeometry(1.6, 24, 24), []);

  useFrame((_, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * speed;
      sphereRef.current.rotation.x += delta * speed * 0.3;
    }
  });

  return (
    <mesh ref={sphereRef} geometry={geometry}>
      <meshBasicMaterial color="#f59e0b" wireframe opacity={0.25} transparent />
    </mesh>
  );
}

function FloatingText() {
  const textRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (textRef.current) {
      textRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }
  });

  return (
    <Text
      ref={textRef}
      fontSize={0.7}
      color="#fbbf24"
      anchorX="center"
      anchorY="middle"
      fillOpacity={0.9}
    >
      1729
    </Text>
  );
}

function Scene({ hovered }: { hovered: boolean }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={1.2} color="#f59e0b" />
      <pointLight position={[-3, -3, 3]} intensity={0.5} color="#818cf8" />
      <GlowingSphere hovered={hovered} />
      <FloatingText />
    </>
  );
}

export default function Interactive1729() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="w-full h-60 sm:h-72 cursor-pointer select-none"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene hovered={hovered} />
        </Suspense>
      </Canvas>
    </div>
  );
}
