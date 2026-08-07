'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Grid } from '@react-three/drei';
import { Suspense, useEffect, useState, useRef } from 'react';
import * as THREE from 'three';

function Scene() {
  const meshGroupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const targetRotationY = useRef(0);
  const elapsedTimeRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate a target rotation based on the user's scroll depth
      targetRotationY.current = window.scrollY * 0.002;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((_, delta) => {
    elapsedTimeRef.current += delta;

    if (meshGroupRef.current) {
      // Continuously spin idle but smoothly accelerate towards the scroll-based rotation
      meshGroupRef.current.rotation.y += (targetRotationY.current - meshGroupRef.current.rotation.y) * 0.1;
      // Add slight floating hover using internal delta timer instead of THREE.Clock
      meshGroupRef.current.position.y = Math.sin(elapsedTimeRef.current) * 0.2;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.2;
      outerRingRef.current.rotation.y += delta * 0.3;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x -= delta * 0.5;
      innerRingRef.current.rotation.y -= delta * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 10, 5]} intensity={1} color="#C0C0C0" />
      <Grid
        infiniteGrid fadeDistance={50} sectionColor="#C0C0C0" cellColor="#18181B" position={[0, -2, 0]}
      />

      <group ref={meshGroupRef}>
        <mesh ref={outerRingRef}>
          <sphereGeometry args={[3.8, 32, 32]} />
          <meshStandardMaterial color="#C0C0C0" emissive="#C0C0C0" emissiveIntensity={1.5} wireframe transparent opacity={0.4} />
        </mesh>

        <mesh ref={innerRingRef} scale={0.8}>
          <sphereGeometry args={[3, 8, 8]} />
          <meshStandardMaterial color="#C0C0C0" emissive="#C0C0C0" emissiveIntensity={0.5} wireframe />
        </mesh>
      </group>
    </>
  );
}

export default function Batcomputer3D() {
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      setHasWebGL(!!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))));
    } catch (e) { setHasWebGL(false); }
  }, []);

  if (!hasWebGL) return <div className="h-96 border border-terminal-green/30 flex items-center justify-center font-tactical text-terminal-green text-sm">[ WEBGL_OFFLINE ]</div>;

  return (
    <div className="h-[30rem] w-full relative -z-10 opacity-70">
      <Canvas camera={{ position: [0, 0, 8] }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <Scene />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
