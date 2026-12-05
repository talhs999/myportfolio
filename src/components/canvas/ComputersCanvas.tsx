"use client";
import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import CanvasLoader from './CanvasLoader';

function Computers({ isMobile }: { isMobile: boolean }) {
  const computer = useGLTF('/desktop_pc/scene.gltf');

  useEffect(() => {
    computer.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((mat) => {
          if (!mat) return;
          const stdMat = mat as THREE.MeshStandardMaterial;
          const maps = [stdMat.map, stdMat.emissiveMap, stdMat.roughnessMap, stdMat.normalMap];
          maps.forEach((tex) => {
            if (tex) {
              tex.anisotropy = 16;
              tex.minFilter = THREE.LinearMipmapLinearFilter;
              tex.magFilter = THREE.LinearFilter;
              tex.needsUpdate = true;
            }
          });
          stdMat.needsUpdate = true;
        });
      }
    });
  }, [computer.scene]);

  return (
    <mesh>
      <ambientLight intensity={0.65} color="#e0f2fe" />
      <hemisphereLight intensity={0.55} color="#bae6fd" groundColor="#030712" />
      <directionalLight
        position={[10, 18, 12]}
        intensity={1.9}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <spotLight
        position={[-16, 35, 10]}
        angle={0.18}
        penumbra={0.6}
        intensity={2.2}
        color="#e0f2fe"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight intensity={1.6} color="#38bdf8" position={[-6, 4, 6]} />
      <pointLight intensity={1.1} color="#22d3ee" position={[6, 2, -4]} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.62 : 0.78}
        position={isMobile ? [0, -2.3, -1.6] : [0, -2.95, -1.2]}
        rotation={[-0.01, -0.25, -0.06]}
      />
    </mesh>
  );
}

export default function ComputersCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 640px)');
    setIsMobile(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return (
    <Canvas
      frameloop="always"
      shadows
      dpr={[1.5, 2]}
      camera={{ position: [14.5, 2.4, 4.2], fov: 24 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
        <Computers isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
}
