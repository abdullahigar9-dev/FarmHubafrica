"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { Group } from "three";

function FarmLandscape() {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#2f6f3e" />
      </mesh>
      <mesh position={[0, -0.4, -2]}>
        <boxGeometry args={[8, 1.4, 6]} />
        <meshStandardMaterial color="#8c5a2b" />
      </mesh>
      <mesh position={[3.8, 0.2, -1.3]}>
        <boxGeometry args={[2.2, 2.2, 1.8]} />
        <meshStandardMaterial color="#52381d" />
      </mesh>
      <mesh position={[-4.1, 0.45, 1.2]}>
        <boxGeometry args={[2.3, 2.5, 1.3]} />
        <meshStandardMaterial color="#5a3d2e" />
      </mesh>
      <mesh position={[-0.8, 0.25, 2.4]}>
        <cylinderGeometry args={[0.12, 0.2, 1.5, 8]} />
        <meshStandardMaterial color="#6b8f3b" />
      </mesh>
      <mesh position={[1.2, 0.25, 1.7]}>
        <cylinderGeometry args={[0.12, 0.2, 1.5, 8]} />
        <meshStandardMaterial color="#6b8f3b" />
      </mesh>
      <mesh position={[2.9, 0.2, 2.7]}>
        <cylinderGeometry args={[0.11, 0.17, 1.2, 8]} />
        <meshStandardMaterial color="#76a342" />
      </mesh>
      <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[-2.2, 0.7, -0.9]}>
          <sphereGeometry args={[0.35, 24, 24]} />
          <meshStandardMaterial color="#f5d78d" emissive="#8c5a2b" emissiveIntensity={0.2} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0.8, 0.4, -1.5]}>
          <boxGeometry args={[0.35, 0.35, 0.35]} />
          <meshStandardMaterial color="#ffffff" emissive="#9de2ff" emissiveIntensity={0.2} />
        </mesh>
      </Float>
      {[...Array(30)].map((_, index) => {
        const x = (index % 6) * 1.8 - 4.5;
        const z = Math.floor(index / 6) * 1.6 - 3.5;
        return (
          <mesh key={index} position={[x, 0.12, z]}>
            <boxGeometry args={[0.08, 0.8, 0.08]} />
            <meshStandardMaterial color="#7ab24f" />
          </mesh>
        );
      })}
    </group>
  );
}

export function FarmScene() {
  const lights = useMemo(
    () => (
      <>
        <ambientLight intensity={0.8} />
        <directionalLight position={[6, 10, 4]} intensity={1.3} />
        <pointLight position={[-3, 3, 2]} intensity={1.2} color="#7dd3fc" />
        <pointLight position={[4, 2, -4]} intensity={1.1} color="#fbbf24" />
      </>
    ),
    []
  );

  return (
    <div className="relative h-[360px] overflow-hidden rounded-[2rem] border border-white/20 bg-slate-950/50 shadow-[0_30px_120px_rgba(6,182,212,0.25)]">
      <Canvas camera={{ position: [0, 1.6, 7], fov: 40 }}>
        {lights}
        <fog attach="fog" args={["#071423", 2, 18]} />
        <Stars radius={90} depth={80} count={2500} factor={4} saturation={0} fade speed={1} />
        <FarmLandscape />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_55%)]" />
    </div>
  );
}
