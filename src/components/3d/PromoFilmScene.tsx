'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import {
  createAnatomicalToothGeometries,
  createAnteriorToothGeometry,
} from './ToothGeometry';

interface PromoFilmSceneProps {
  progress: number; // 0 -> 1 across 5 cinematic acts
  isMobile: boolean;
  reducedMotion: boolean;
}

const ARCH_SPECS = [
  { x: -1.48, y: 0.14, z: -0.58, ry: -0.62, w: 0.34, h: 0.56, d: 0.24 },
  { x: -1.04, y: 0.04, z: -0.26, ry: -0.42, w: 0.36, h: 0.61, d: 0.24 },
  { x: -0.62, y: -0.02, z: -0.06, ry: -0.22, w: 0.33, h: 0.56, d: 0.21 },
  { x: -0.22, y: -0.05, z: 0.05, ry: -0.08, w: 0.4, h: 0.64, d: 0.22 },
  { x: 0.22, y: -0.05, z: 0.05, ry: 0.08, w: 0.4, h: 0.64, d: 0.22 },
  { x: 0.62, y: -0.02, z: -0.06, ry: 0.22, w: 0.33, h: 0.56, d: 0.21 },
  { x: 1.04, y: 0.04, z: -0.26, ry: 0.42, w: 0.36, h: 0.61, d: 0.24 },
  { x: 1.48, y: 0.14, z: -0.58, ry: 0.62, w: 0.34, h: 0.56, d: 0.24 },
];

function GoldenExplosionParticles({
  progress,
  count,
  reducedMotion,
}: {
  progress: number;
  count: number;
  reducedMotion: boolean;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { origins, directions, scales, seeds } = useMemo(() => {
    const orig = new Float32Array(count * 3);
    const dir = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const sd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.2 + Math.random() * 0.6;

      orig[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      orig[i * 3 + 1] = Math.cos(phi) * r * 0.6;
      orig[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;

      const spread = 2.6 + Math.random() * 4.2;
      dir[i * 3] = Math.sin(phi) * Math.cos(theta) * spread * 1.4;
      dir[i * 3 + 1] = Math.cos(phi) * spread * 0.85;
      dir[i * 3 + 2] = (Math.random() - 0.3) * spread;

      sc[i] = 0.7 + Math.random() * 1.6;
      sd[i] = Math.random() * Math.PI * 2;
    }

    return { origins: orig, directions: dir, scales: sc, seeds: sd };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uSpread: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: {
        value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1,
      },
    }),
    []
  );

  useFrame((state) => {
    if (!materialRef.current) return;
    // Particles burst during stage 3->4 (progress 0.52 to 0.92)
    const burst = THREE.MathUtils.clamp((progress - 0.48) / 0.44, 0, 1);
    const easedBurst = 1 - Math.pow(1 - burst, 3);
    materialRef.current.uniforms.uSpread.value = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uSpread.value,
      easedBurst,
      0.1
    );
    if (!reducedMotion) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[origins, 3]} />
        <bufferAttribute attach="attributes-aDirection" args={[directions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          attribute vec3 aDirection;
          attribute float aScale;
          attribute float aSeed;
          uniform float uSpread;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vAlpha;

          void main() {
            vec3 pos = position + aDirection * uSpread;
            pos.y += sin(uTime * 0.9 + aSeed) * 0.08 * uSpread;
            pos.x += cos(uTime * 0.7 + aSeed) * 0.06 * uSpread;
            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = aScale * (14.0 + 18.0 * uSpread) * uPixelRatio * (1.0 / -mv.z);
            vAlpha = smoothstep(0.02, 0.25, uSpread) * (0.4 + 0.45 * sin(uTime * 1.4 + aSeed));
            gl_Position = projectionMatrix * mv;
          }
        `}
        fragmentShader={`
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float core = pow(1.0 - d * 2.0, 2.0);
            gl_FragColor = vec4(0.88, 0.75, 0.48, core * vAlpha);
          }
        `}
      />
    </points>
  );
}

function CinematicStage({
  progress,
  isMobile,
  reducedMotion,
}: PromoFilmSceneProps) {
  const { camera } = useThree();
  const singleToothRef = useRef<THREE.Group>(null);
  const archRef = useRef<THREE.Group>(null);
  const smileRibbonRef = useRef<THREE.Mesh>(null);

  const { crown, root } = useMemo(
    () => createAnatomicalToothGeometries(isMobile ? 52 : 84, isMobile ? 28 : 44),
    [isMobile]
  );

  const archGeometries = useMemo(
    () => ARCH_SPECS.map((s) => createAnteriorToothGeometry(s.w, s.h, s.d)),
    []
  );

  const smileCurveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.85, 0.16, -0.58),
      new THREE.Vector3(-1.02, -0.35, -0.05),
      new THREE.Vector3(0, -0.52, 0.25),
      new THREE.Vector3(1.02, -0.35, -0.05),
      new THREE.Vector3(1.85, 0.16, -0.58),
    ]);
    return new THREE.TubeGeometry(curve, 64, 0.012, 10, false);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Stage weights:
    // 0.00 - 0.22: Tooth emerges in dark space
    // 0.22 - 0.48: Camera glides closer to tooth
    // 0.48 - 0.74: Single tooth morphs/dissolves into luminous 8-tooth smile arch
    // 0.74 - 1.00: Golden particles spread & arch recedes softly for brand reveal

    const approach = THREE.MathUtils.clamp(progress / 0.45, 0, 1);
    const morph = THREE.MathUtils.clamp((progress - 0.38) / 0.28, 0, 1);
    const finale = THREE.MathUtils.clamp((progress - 0.72) / 0.28, 0, 1);

    // Camera choreography
    const targetCamZ =
      5.6 - approach * 2.15 + morph * 1.15 + finale * 0.75;
    const targetCamY = 0.25 - approach * 0.15 + finale * 0.12;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, Math.min(1, delta * 4));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, Math.min(1, delta * 4));
    camera.lookAt(0, 0, 0);

    // Single tooth scale-out as arch blooms in
    if (singleToothRef.current) {
      const toothScale = THREE.MathUtils.lerp(1.08, 0.001, Math.pow(morph, 1.3));
      const emergeOpacity = THREE.MathUtils.clamp(progress / 0.12, 0.25, 1);
      singleToothRef.current.scale.setScalar(toothScale * emergeOpacity);
      if (!reducedMotion) {
        singleToothRef.current.rotation.y = t * 0.35 + progress * 2.1;
        singleToothRef.current.rotation.x = 0.12 - approach * 0.1;
      }
      singleToothRef.current.visible = morph < 0.96;
    }

    // Smile arch blooms smoothly into position
    if (archRef.current) {
      const archProgress = THREE.MathUtils.smoothstep(morph, 0.05, 1);
      archRef.current.scale.setScalar(0.35 + 0.65 * archProgress);
      archRef.current.position.y = THREE.MathUtils.lerp(0.25, 0.08 + finale * 0.18, archProgress);
      archRef.current.rotation.y = reducedMotion
        ? 0
        : Math.sin(t * 0.45) * 0.12 * archProgress;
      archRef.current.visible = morph > 0.04;

      archRef.current.children.forEach((child, idx) => {
        const spec = ARCH_SPECS[idx];
        if (!spec) return;
        const spread = THREE.MathUtils.smoothstep(morph, 0.08, 1);
        child.position.set(
          spec.x * spread,
          spec.y * spread,
          spec.z * spread
        );
        child.rotation.y = spec.ry * spread;
        const scalePop = THREE.MathUtils.lerp(0.01, 1 - finale * 0.18, spread);
        child.scale.setScalar(scalePop);
      });
    }

    if (smileRibbonRef.current) {
      const ribbonVisible = morph > 0.25;
      smileRibbonRef.current.visible = ribbonVisible;
      const mat = smileRibbonRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = THREE.MathUtils.clamp((morph - 0.25) * 1.4, 0, 1) * (1 - finale * 0.45);
    }
  });

  return (
    <>
      <color attach="background" args={['#141312']} />
      <fog attach="fog" args={['#141312', 4.5, 11]} />

      <ambientLight intensity={0.28} color="#F8EEDB" />
      <spotLight
        position={[3.5, 4.5, 4]}
        angle={0.42}
        penumbra={0.85}
        intensity={2.6}
        color="#FFF9EE"
      />
      <pointLight position={[-3.2, -1.2, 2.5]} intensity={1.45} color="#C6A66B" />
      <pointLight position={[0, 2.2, -2.5]} intensity={1.8} color="#DFC79A" />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#FFFFFF"
          position={[4, 3, 4]}
          scale={[4, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#D8B87E"
          position={[-4, 0, 2]}
          scale={[3, 5, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Act 1 & 2: Realistic Ceramic Tooth in Dark Studio */}
      <group ref={singleToothRef} position={[0, 0.05, 0]}>
        <mesh geometry={crown}>
          <meshPhysicalMaterial
            color="#FCF9F2"
            roughness={0.1}
            metalness={0.03}
            clearcoat={1}
            clearcoatRoughness={0.05}
            ior={1.56}
            iridescence={0.18}
            sheen={0.55}
            sheenColor="#E6C994"
            transmission={0.12}
            thickness={1.1}
          />
        </mesh>
        <mesh geometry={root}>
          <meshPhysicalMaterial
            color="#E5D9C4"
            roughness={0.32}
            clearcoat={0.3}
            sheen={0.4}
            sheenColor="#C6A66B"
          />
        </mesh>
      </group>

      {/* Act 3: Transformed Radiant Healthy Smile Arch */}
      <group ref={archRef}>
        {archGeometries.map((geo, idx) => (
          <mesh key={idx} geometry={geo}>
            <meshPhysicalMaterial
              color="#FFFDF9"
              roughness={0.08}
              metalness={0.02}
              clearcoat={1}
              clearcoatRoughness={0.04}
              ior={1.56}
              sheen={0.6}
              sheenColor="#F2DFBA"
              iridescence={0.14}
              emissive="#FFF6E5"
              emissiveIntensity={0.08}
            />
          </mesh>
        ))}
      </group>

      {/* Glowing Golden Smile Contour */}
      <mesh ref={smileRibbonRef} geometry={smileCurveGeo}>
        <meshStandardMaterial
          color="#C6A66B"
          metalness={0.92}
          roughness={0.14}
          emissive="#C6A66B"
          emissiveIntensity={0.75}
          transparent
        />
      </mesh>

      {/* Act 4: Spreading Golden Particles */}
      <GoldenExplosionParticles
        progress={progress}
        count={isMobile ? 90 : 180}
        reducedMotion={reducedMotion}
      />

      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 22 : 45}
          scale={[6, 3.5, 3]}
          size={1.8}
          speed={0.3}
          opacity={0.45}
          color="#DFC79A"
        />
      )}
    </>
  );
}

export function PromoFilmScene({
  progress,
  isMobile,
  reducedMotion,
}: PromoFilmSceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0.25, 5.6], fov: 35 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <CinematicStage
        progress={progress}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
