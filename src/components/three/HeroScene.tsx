"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

// ── Animated blob sphere ────────────────────────────────────────────────────
function AnimatedBlob() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.12;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.18;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.2}>
      <Sphere ref={meshRef} args={[1.6, 128, 128]}>
        <MeshDistortMaterial
          color="#6c47ff"
          attach="material"
          distort={0.45}
          speed={2.2}
          roughness={0}
          metalness={0.15}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </Float>
  );
}

// ── Orbiting particles ring ──────────────────────────────────────────────────
function ParticleRing({ count = 1400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Spread across a torus-like band
      const radius = 2.6 + Math.random() * 2.8;
      const theta  = Math.random() * Math.PI * 2;
      const phi    = (Math.random() - 0.5) * 0.65;

      pos[i * 3]     = radius * Math.cos(theta) * Math.cos(phi);
      pos[i * 3 + 1] = radius * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      // Gradient: violet → cyan
      const t = Math.random();
      col[i * 3]     = 0.42 + t * 0.1;
      col[i * 3 + 1] = 0.28 + t * 0.55;
      col[i * 3 + 2] = 1.0;
    }
    return [pos, col];
  }, [count]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.06;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.15;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

// ── Mouse-reactive camera rig ────────────────────────────────────────────────
function CameraRig() {
  const { camera, gl } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useMemo(() => {
    const handler = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    gl.domElement.addEventListener("mousemove", handler);
    return () => gl.domElement.removeEventListener("mousemove", handler);
  }, [gl]);

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.current.y * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ── Main exported scene ──────────────────────────────────────────────────────
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      className="absolute inset-0 w-full h-full"
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#a78bfa" />
      <pointLight position={[-5, -3, -5]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[3, 3, 3]}   intensity={0.6} color="#6c47ff" />

      <Stars
        radius={80}
        depth={60}
        count={3000}
        factor={3}
        saturation={0.3}
        fade
        speed={0.5}
      />

      <ParticleRing />
      <AnimatedBlob />
      <CameraRig />
    </Canvas>
  );
}
