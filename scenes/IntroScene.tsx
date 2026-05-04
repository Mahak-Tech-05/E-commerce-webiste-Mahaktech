'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Html, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { buildIntroTimeline } from '@/animations/introTimeline';

function Particles() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(1200);
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = (Math.random() - 0.5) * 14;
      arr[i + 1] = Math.random() * 6;
      arr[i + 2] = (Math.random() - 0.5) * 14;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#8ce8ff" size={0.04} transparent opacity={0.65} />
    </points>
  );
}

function Laptop({ onReveal }: { onReveal: () => void }) {
  const lid = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (!lid.current || !(camera instanceof THREE.PerspectiveCamera)) return;
    const tl = buildIntroTimeline({ lid: lid.current, camera, onReveal });
    return () => tl.kill();
  }, [camera, onReveal]);

  return (
    <group position={[0, -0.3, 0]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.12, 1.4]} />
        <meshStandardMaterial color="#1b2136" metalness={0.6} roughness={0.3} />
      </mesh>

      <group ref={lid} position={[0, 0.05, -0.7]} rotation={[-0.1, 0, 0]}>
        <mesh position={[0, 0, 0.7]}>
          <boxGeometry args={[2.2, 0.08, 1.4]} />
          <meshStandardMaterial color="#111728" metalness={0.45} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.01, 1.04]}>
          <planeGeometry args={[1.95, 1.1]} />
          <meshBasicMaterial color="#050a18" />
        </mesh>
        <Html position={[0, -0.01, 1.04]} transform distanceFactor={1.1}>
          <div className="pointer-events-none select-none text-center text-4xl font-black tracking-[0.25em] text-glow drop-shadow-[0_0_20px_#66d1ff]">
            MAHAK TECH
          </div>
        </Html>
      </group>
    </group>
  );
}

export function IntroScene({ onReveal }: { onReveal: () => void }) {
  return (
    <Canvas camera={{ position: [0, 1.6, 4.4], fov: 42 }} dpr={[1, 1.6]}>
      <color attach="background" args={['#05060f']} />
      <fog attach="fog" args={['#070a17', 4, 12]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 5, 3]} intensity={1.3} color="#b6d7ff" />
      <spotLight position={[0, 3, 2]} angle={0.45} intensity={2.2} penumbra={0.7} color="#9fd8ff" />
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.2}>
        <Laptop onReveal={onReveal} />
      </Float>
      <Particles />
      <Stars radius={50} depth={20} count={1500} factor={2} saturation={0} />
      <Environment preset="sunset" />
    </Canvas>
  );
}
