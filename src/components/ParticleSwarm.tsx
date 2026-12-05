"use client";

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSwarmProps {
  handPosition: { x: number, y: number, z: number };
  speedMultiplier: number;
}

export default function ParticleSwarm({ handPosition, speedMultiplier }: ParticleSwarmProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const count = 25000;
  
  // Reusable dummy object for positioning
  const dummy = useMemo(() => new THREE.Object3D(), []);
  // Reusable color object
  const color = useMemo(() => new THREE.Color(), []);

  // Base geometry and material
  const geometry = useMemo(() => new THREE.BoxGeometry(0.04, 0.04, 0.04), []);
  const material = useMemo(() => new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending }), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Global simulation time, adjusted by hand gesture speed
    const time = state.clock.elapsedTime * speedMultiplier;

    // We interpolate the user hand input to drive a hyper-dimensional rotation effect
    // handPosition x and y drive the 4D rotation axes
    const rotX = handPosition.y * Math.PI;
    const rotY = handPosition.x * Math.PI;
    const zoom = handPosition.z;

    for (let i = 0; i < count; i++) {
      // 1. TESSERACT PROJECTION LOGIC (Math over Logic, Zero GC)
      // Map i to 4D coordinates (x, y, z, w) on a hypersphere/tesseract
      const u = (i / count) * Math.PI * 2.0;
      const v = ((i % 100) / 100) * Math.PI;
      const w = ((i % 250) / 250) * Math.PI * 2.0;

      // Base 4D rotations (Breathing effect via time)
      const r = 2.0 + Math.sin(time * 0.5 + i * 0.001) * 0.5;

      let x4 = r * Math.sin(u) * Math.cos(v);
      let y4 = r * Math.sin(u) * Math.sin(v);
      let z4 = r * Math.cos(u);
      let w4 = r * Math.sin(w) * Math.cos(time * 0.2);

      // Apply User Rotation (from neural navigation)
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);

      // Rotate in 3D
      let tempY = y4 * cx - z4 * sx;
      let tempZ = y4 * sx + z4 * cx;
      y4 = tempY;
      z4 = tempZ;

      let tempX = x4 * cy - z4 * sy;
      tempZ = x4 * sy + z4 * cy;
      x4 = tempX;
      z4 = tempZ;

      // Stereographic projection from 4D to 3D
      // w4 drives the depth projection
      const distance = 3.0; // Projection distance
      const w_factor = 1.0 / (distance - w4);
      
      let finalX = x4 * w_factor * (1.0 + zoom);
      let finalY = y4 * w_factor * (1.0 + zoom);
      let finalZ = z4 * w_factor * (1.0 + zoom);

      // Add a slight noise field
      finalX += Math.sin(finalY * 5.0 + time) * 0.1;
      finalY += Math.cos(finalZ * 5.0 + time) * 0.1;

      // Ensure stability lock
      finalX = isNaN(finalX) ? 0 : finalX;
      finalY = isNaN(finalY) ? 0 : finalY;
      finalZ = isNaN(finalZ) ? 0 : finalZ;

      // 2. MUTATE DUMMY POSITION
      dummy.position.set(finalX, finalY, finalZ);
      
      // Orient particles along their movement or origin
      dummy.lookAt(0, 0, 0);
      dummy.updateMatrix();
      
      meshRef.current.setMatrixAt(i, dummy.matrix);

      // 3. MUTATE COLOR
      // Hyper-dimensional coloring based on original w4 depth and time
      const hue = (i / count) + time * 0.1;
      const saturation = 0.8 + Math.sin(w4 * 2.0) * 0.2;
      const lightness = 0.3 + w_factor * 0.4;
      
      color.setHSL(hue % 1.0, Math.abs(saturation), Math.abs(lightness));
      meshRef.current.setColorAt(i, color);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]}>
    </instancedMesh>
  );
}
