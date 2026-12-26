'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import { createAnatomicalToothGeometries } from './ToothGeometry';

interface HeroToothSceneProps {
  reducedMotion: boolean;
  isMobile: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

function CausticBackdrop({ reducedMotion }: { reducedMotion: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#F8F6F1') },
      uColorB: { value: new THREE.Color('#E9E1D5') },
      uGold: { value: new THREE.Color('#C6A66B') },
    }),
    []
  );

  useFrame((_, delta) => {
    if (materialRef.current && !reducedMotion) {
      materialRef.current.uniforms.uTime.value += delta * 0.32;
    }
  });

  return (
    <mesh position={[0, 0, -5.5]} scale={[22, 14, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        depthWrite={false}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uGold;
          varying vec2 vUv;

          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float wave = sin(p.x * 2.6 + uTime) * cos(p.y * 2.1 - uTime * 0.7) * 0.5 + 0.5;
            float radial = smoothstep(1.35, 0.05, length(p * vec2(0.85, 1.05)));
            vec3 base = mix(uColorB, uColorA, radial * 0.85 + wave * 0.15);
            float caustic = smoothstep(0.68, 0.98, sin(p.x * 4.5 + uTime * 0.8 + sin(p.y * 3.0)) * 0.5 + 0.5);
            vec3 finalColor = mix(base, uGold, caustic * 0.065 * radial);
            gl_FragColor = vec4(finalColor, 1.0);
          }
        `}
      />
    </mesh>
  );
}

function GoldenParticles({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const radius = 1.6 + Math.random() * 3.8;
      const angle = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(angle) * radius * (Math.random() > 0.3 ? 1 : 0.4);
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
      sc[i] = 0.5 + Math.random() * 1.4;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, scales: sc, phases: ph };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`
          attribute float aScale;
          attribute float aPhase;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vAlpha;

          void main() {
            vec3 transformed = position;
            transformed.y += sin(uTime * 0.55 + aPhase) * 0.18;
            transformed.x += cos(uTime * 0.38 + aPhase) * 0.09;
            vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            gl_PointSize = aScale * 18.0 * uPixelRatio * (1.0 / -mvPosition.z);
            vAlpha = 0.35 + 0.45 * sin(uTime * 1.1 + aPhase);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float glow = pow(1.0 - d * 2.0, 2.2);
            gl_FragColor = vec4(0.84, 0.71, 0.44, glow * max(vAlpha, 0.15));
          }
        `}
      />
    </points>
  );
}

function GlassOrbs({ reducedMotion }: { reducedMotion: boolean }) {
  const orbs = useMemo(
    () => [
      { pos: [-2.25, 0.95, -0.8] as [number, number, number], scale: 0.28, speed: 1.1 },
      { pos: [2.15, -0.65, -0.5] as [number, number, number], scale: 0.22, speed: 1.4 },
      { pos: [1.65, 1.35, -1.2] as [number, number, number], scale: 0.16, speed: 0.9 },
      { pos: [-1.75, -1.05, 0.3] as [number, number, number], scale: 0.14, speed: 1.6 },
    ],
    []
  );

  return (
    <group>
      {orbs.map((orb, idx) => (
        <Float
          key={idx}
          speed={reducedMotion ? 0 : orb.speed}
          rotationIntensity={reducedMotion ? 0 : 0.3}
          floatIntensity={reducedMotion ? 0 : 0.65}
        >
          <mesh position={orb.pos} scale={orb.scale}>
            <icosahedronGeometry args={[1, 4]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.04}
              metalness={0}
              transmission={0.94}
              ior={1.5}
              thickness={0.75}
              reflectivity={0.9}
              envMapIntensity={1.4}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function SmileArcRibbon({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.35, -0.35, -0.6),
      new THREE.Vector3(-1.15, -1.18, 0.28),
      new THREE.Vector3(0, -1.42, 0.55),
      new THREE.Vector3(1.15, -1.18, 0.28),
      new THREE.Vector3(2.35, -0.35, -0.6),
    ]);
    return new THREE.TubeGeometry(curve, 80, 0.013, 12, false);
  }, []);

  useFrame((state) => {
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.45) * 0.03;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.035;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        color="#C6A66B"
        metalness={0.85}
        roughness={0.18}
        emissive="#C6A66B"
        emissiveIntensity={0.22}
      />
    </mesh>
  );
}

function SculptedTooth({
  reducedMotion,
  isMobile,
  scrollProgressRef,
}: HeroToothSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  const { crown, root } = useMemo(
    () => createAnatomicalToothGeometries(isMobile ? 56 : 88, isMobile ? 32 : 48),
    [isMobile]
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current = { x: nx, y: ny };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  useFrame((state, delta) => {
    const scrollP = scrollProgressRef.current;

    if (groupRef.current) {
      if (!reducedMotion) {
        const t = state.clock.elapsedTime;
        const targetRotY = t * 0.28 + pointerTarget.current.x * 0.35 + scrollP * Math.PI * 0.8;
        const targetRotX =
          0.16 + Math.sin(t * 0.5) * 0.05 - pointerTarget.current.y * 0.18 + scrollP * 0.28;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetRotY,
          Math.min(1, delta * 4.5)
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetRotX,
          Math.min(1, delta * 4.5)
        );
        groupRef.current.position.y =
          0.12 + Math.sin(t * 1.05) * 0.08 - scrollP * 0.35;
      } else {
        groupRef.current.rotation.set(0.16, 0.42, 0);
        groupRef.current.position.y = 0.1;
      }
    }

    // Cinematic camera push-in on scroll
    const targetZ = 5.15 - scrollP * 1.15;
    const targetCamY = 0.22 - scrollP * 0.15;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, Math.min(1, delta * 5));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, Math.min(1, delta * 5));
    camera.lookAt(0, 0, 0);
  });

  const scale = isMobile ? 0.92 : 1.12;

  return (
    <group ref={groupRef} scale={scale} position={[0, 0.12, 0]}>
      {/* Realistic Translucent Ceramic Enamel Crown */}
      <mesh geometry={crown} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#FCFBF7"
          roughness={0.11}
          metalness={0.02}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          ior={1.56}
          reflectivity={0.95}
          sheen={0.55}
          sheenRoughness={0.28}
          sheenColor="#F4E6CE"
          iridescence={0.15}
          iridescenceIOR={1.32}
          transmission={0.14}
          thickness={1.2}
          envMapIntensity={1.35}
        />
      </mesh>

      {/* Subtle Warm Mineral Root Trunk */}
      <mesh geometry={root} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#EFE6D5"
          roughness={0.34}
          metalness={0.02}
          clearcoat={0.28}
          clearcoatRoughness={0.24}
          sheen={0.35}
          sheenColor="#DFC79A"
          envMapIntensity={0.95}
        />
      </mesh>

      {/* Subtle Champagne Halo Ring Accent */}
      <mesh rotation={[Math.PI / 2 + 0.18, 0.2, 0]} position={[0, -0.18, 0]}>
        <torusGeometry args={[1.48, 0.006, 12, 96]} />
        <meshStandardMaterial
          color="#C6A66B"
          metalness={0.9}
          roughness={0.16}
          transparent
          opacity={0.52}
        />
      </mesh>
    </group>
  );
}

export function HeroToothScene({
  reducedMotion,
  isMobile,
  scrollProgressRef,
}: HeroToothSceneProps) {
  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.22, 5.15], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <CausticBackdrop reducedMotion={reducedMotion} />

        <ambientLight intensity={0.75} color="#FFF9F0" />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.75}
          color="#FFFDF9"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3.5, 1.5, 2.5]} intensity={1.1} color="#E6C994" />
        <pointLight position={[2.8, -2.2, -1.8]} intensity={0.9} color="#F7EFE0" />

        {/* Procedural Luxury Studio Environment */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFFFFF"
            position={[3, 4, 4]}
            scale={[5, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#F4DFBA"
            position={[-4, 1.5, 2]}
            scale={[4, 5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#FFF7EA"
            position={[0, 5, -2]}
            scale={[6, 6, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <SculptedTooth
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          scrollProgressRef={scrollProgressRef}
        />

        <SmileArcRibbon reducedMotion={reducedMotion} />
        {!isMobile && <GlassOrbs reducedMotion={reducedMotion} />}
        <GoldenParticles count={isMobile ? 42 : 95} reducedMotion={reducedMotion} />

        <ContactShadows
          position={[0, -1.72, 0]}
          opacity={0.24}
          scale={7}
          blur={2.8}
          far={3.5}
          color="#6C5A3B"
        />
      </Canvas>
    </div>
  );
}
