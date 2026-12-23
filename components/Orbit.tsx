"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Stars } from "@react-three/drei";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Group } from "three";
import { worlds } from "@/data/worlds";

function Planet({ index, onSelect }: { index: number; onSelect: () => void }) {
  const ref = useRef<Group>(null);
  const [hover, setHover] = useState(false);
  const world = worlds[index];
  const radius = 1.6 + index * 0.85;

  useFrame((_, delta) => {
    if (ref.current && !hover) ref.current.rotation.y += delta * (0.35 - index * 0.05);
  });

  return (
    <group ref={ref} rotation={[0, index * 1.3, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.006, 8, 120]} />
        <meshBasicMaterial color="#5B6C99" />
      </mesh>
      <mesh
        position={[radius, 0, 0]}
        scale={hover ? 1.4 : 1}
        onClick={onSelect}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color={world.color} />
        <Html center position={[0, 0.5, 0]} style={{ pointerEvents: "none", whiteSpace: "nowrap", fontSize: 12 }}>
          {world.name}
        </Html>
      </mesh>
    </group>
  );
}

export default function Orbit() {
  const router = useRouter();
  return (
    <div className="h-[60vh] w-full">
      <Canvas camera={{ position: [0, 7, 9], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[0, 0, 0]} intensity={30} />
        <Stars count={1500} radius={60} factor={3} />
        <mesh>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshBasicMaterial color="#FF7A3D" />
        </mesh>
        {worlds.map((w, i) => (
          <Planet key={w.slug} index={i} onSelect={() => router.push(`/worlds/${w.slug}`)} />
        ))}
      </Canvas>
    </div>
  );
}