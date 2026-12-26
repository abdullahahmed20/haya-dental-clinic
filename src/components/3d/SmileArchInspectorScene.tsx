'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { createAnteriorToothGeometry } from './ToothGeometry';

export type SimulationMode = 'veneers' | 'aligners' | 'whitening';

interface SmileArchInspectorProps {
  mode: SimulationMode;
  splitPercent: number; // 0..100
  reducedMotion: boolean;
  isMobile: boolean;
}

const UPPER_ARCH = [
  { x: -1.65, y: 0.25, z: -0.78, ry: -0.78, w: 0.34, h: 0.56, d: 0.25, offsetBefore: [0.06, -0.04, 0.05] },
  { x: -1.24, y: 0.16, z: -0.42, ry: -0.52, w: 0.36, h: 0.62, d: 0.25, offsetBefore: [-0.04, 0.06, -0.05] },
  { x: -0.82, y: 0.08, z: -0.15, ry: -0.28, w: 0.32, h: 0.56, d: 0.22, offsetBefore: [0.05, -0.06, 0.09] },
  { x: -0.4, y: 0.04, z: 0.03, ry: -0.11, w: 0.41, h: 0.65, d: 0.23, offsetBefore: [-0.03, 0.04, -0.07] },
  { x: 0.0, y: 0.03, z: 0.09, ry: 0.0, w: 0.42, h: 0.66, d: 0.23, offsetBefore: [0.02, -0.03, 0.06] },
  { x: 0.4, y: 0.04, z: 0.03, ry: 0.11, w: 0.41, h: 0.65, d: 0.23, offsetBefore: [0.04, 0.03, -0.05] },
  { x: 0.82, y: 0.08, z: -0.15, ry: 0.28, w: 0.32, h: 0.56, d: 0.22, offsetBefore: [-0.06, -0.05, 0.08] },
  { x: 1.24, y: 0.16, z: -0.42, ry: 0.52, w: 0.36, h: 0.62, d: 0.25, offsetBefore: [0.05, 0.04, -0.06] },
  { x: 1.65, y: 0.25, z: -0.78, ry: 0.78, w: 0.34, h: 0.56, d: 0.25, offsetBefore: [-0.05, -0.03, 0.05] },
];

function ArchGroup({
  mode,
  splitPercent,
  reducedMotion,
}: {
  mode: SimulationMode;
  splitPercent: number;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const geometries = useMemo(
    () => UPPER_ARCH.map((t) => createAnteriorToothGeometry(t.w, t.h, t.d)),
    []
  );

  // `splitPercent` smoothly blends between "Before" simulation (0) and "After" design (100)
  const harmony = splitPercent / 100;

  useFrame((state) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.38) * 0.18;
    }
  });

  const beforeColor = useMemo(() => new THREE.Color(mode === 'whitening' ? '#DFCFAE' : '#EAE0CA'), [mode]);
  const afterColor = useMemo(() => new THREE.Color('#FFFDF8'), []);
  const currentColor = useMemo(
    () => beforeColor.clone().lerp(afterColor, harmony),
    [beforeColor, afterColor, harmony]
  );

  return (
    <group ref={groupRef} position={[0, -0.08, 0]}>
      {UPPER_ARCH.map((t, idx) => {
        const misalignmentFactor = mode === 'aligners' ? (1 - harmony) * 1.45 : (1 - harmony) * 0.55;
        const px = t.x + t.offsetBefore[0] * misalignmentFactor;
        const py = t.y + t.offsetBefore[1] * misalignmentFactor;
        const pz = t.z + t.offsetBefore[2] * misalignmentFactor;
        const rotZ =
          mode === 'aligners' ? (idx % 2 === 0 ? 1 : -1) * 0.14 * (1 - harmony) : 0;

        // Clear aligner overlay shell visible in 'aligners' mode
        const showAlignerShell = mode === 'aligners';

        return (
          <group key={idx} position={[px, py, pz]} rotation={[0, t.ry, rotZ]}>
            <mesh geometry={geometries[idx]} castShadow receiveShadow>
              <meshPhysicalMaterial
                color={currentColor}
                roughness={THREE.MathUtils.lerp(0.28, 0.09, harmony)}
                metalness={0.02}
                clearcoat={THREE.MathUtils.lerp(0.45, 1.0, harmony)}
                clearcoatRoughness={0.06}
                ior={1.55}
                sheen={0.55}
                sheenColor="#F4E5C8"
                iridescence={0.14 * harmony}
                transmission={0.1}
                thickness={0.9}
              />
            </mesh>
            {showAlignerShell && (
              <mesh geometry={geometries[idx]} scale={[1.07, 1.05, 1.09]}>
                <meshPhysicalMaterial
                  color="#FFFFFF"
                  roughness={0.05}
                  transmission={0.92}
                  ior={1.48}
                  thickness={0.25}
                  transparent
                  opacity={0.38}
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Golden proportion curve guide */}
      <mesh position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.005, 8, 96, Math.PI]} />
        <meshStandardMaterial
          color="#C6A66B"
          metalness={0.9}
          roughness={0.2}
          transparent
          opacity={0.35 + harmony * 0.45}
        />
      </mesh>
    </group>
  );
}

export function SmileArchInspectorScene({
  mode,
  splitPercent,
  reducedMotion,
  isMobile,
}: SmileArchInspectorProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0.2, 4.15], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} color="#FFF9F0" />
      <directionalLight position={[3, 4, 4]} intensity={1.7} color="#FFFFFF" />
      <pointLight position={[-3, -1, 3]} intensity={1.0} color="#E6C994" />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFFFFF"
          position={[3, 3, 4]}
          scale={[5, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#DFC79A"
          position={[-4, 0, 2]}
          scale={[3, 5, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <ArchGroup
        mode={mode}
        splitPercent={splitPercent}
        reducedMotion={reducedMotion}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.75}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
      />
    </Canvas>
  );
}
