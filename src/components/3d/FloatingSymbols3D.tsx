"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

interface SymbolProps {
  char: string;
  position: [number, number, number];
  color: string;
  speed?: number;
  rotationAxis?: "x" | "y" | "z";
}

function MathSymbol({
  char,
  position,
  color,
  speed = 0.3,
  rotationAxis = "y",
}: SymbolProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation[rotationAxis] += delta * speed;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <Text
        ref={ref}
        position={position}
        fontSize={1.4}
        color={color}
        anchorX="center"
        anchorY="middle"
        fillOpacity={0.35}
      >
        {char}
      </Text>
    </Float>
  );
}

const symbols = [
  {
    char: "π",
    position: [-4, 2, -3] as [number, number, number],
    color: "#818cf8",
    speed: 0.2,
    rotationAxis: "y" as const,
  },
  {
    char: "Σ",
    position: [4, -1, -4] as [number, number, number],
    color: "#a78bfa",
    speed: 0.15,
    rotationAxis: "x" as const,
  },
  {
    char: "∞",
    position: [-3, -2, -2] as [number, number, number],
    color: "#f59e0b",
    speed: 0.25,
    rotationAxis: "z" as const,
  },
  {
    char: "√",
    position: [3, 3, -5] as [number, number, number],
    color: "#6ee7b7",
    speed: 0.18,
    rotationAxis: "y" as const,
  },
  {
    char: "∫",
    position: [0, -3, -6] as [number, number, number],
    color: "#c4b5fd",
    speed: 0.12,
    rotationAxis: "x" as const,
  },
];

export default function FloatingSymbols3D() {
  return (
    <>
      {symbols.map((s) => (
        <MathSymbol
          key={s.char}
          char={s.char}
          position={s.position}
          color={s.color}
          speed={s.speed}
          rotationAxis={s.rotationAxis}
        />
      ))}
    </>
  );
}
