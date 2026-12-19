"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrbitControls,
  RoundedBox,
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

interface FloatingModuleSpec {
  id: string;
  basePos: [number, number, number];
  size: [number, number, number];
  color: string;
  speed: number;
  phase: number;
  isWire?: boolean;
}

const MODULES: FloatingModuleSpec[] = [
  { id: "c0", basePos: [0, 0.1, 0], size: [0.95, 0.95, 0.95], color: "#E30613", speed: 0.7, phase: 0 },
  { id: "c1", basePos: [-1.15, 0.85, 0.35], size: [0.52, 0.52, 0.52], color: "#FFFFFF", speed: 1.05, phase: 1.1 },
  { id: "c2", basePos: [1.18, 0.72, -0.25], size: [0.46, 0.68, 0.46], color: "#151515", speed: 0.9, phase: 2.3 },
  { id: "c3", basePos: [-1.05, -0.82, -0.2], size: [0.58, 0.38, 0.58], color: "#E30613", speed: 1.15, phase: 3.4 },
  { id: "c4", basePos: [1.05, -0.78, 0.45], size: [0.5, 0.5, 0.5], color: "#FFFFFF", speed: 0.85, phase: 4.2 },
  { id: "c5", basePos: [0.05, 1.38, -0.45], size: [0.42, 0.42, 0.42], color: "#FFF1F2", speed: 1.25, phase: 5.1 },
  { id: "c6", basePos: [-0.22, -1.3, 0.3], size: [0.38, 0.38, 0.38], color: "#A8000C", speed: 1.0, phase: 1.9 },
  { id: "c7", basePos: [1.62, 0.05, 0.1], size: [0.32, 0.32, 0.32], color: "#E30613", speed: 1.35, phase: 2.9 },
  { id: "c8", basePos: [-1.62, -0.04, 0.15], size: [0.34, 0.34, 0.34], color: "#FFFFFF", speed: 1.2, phase: 0.6 },
];

// Subtle GLSL Shader Backdrop for subtle fluid red-white light wave
const shaderVertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const shaderFragment = `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  void main() {
    vec2 center = vec2(0.5, 0.5) + uPointer * 0.12;
    float d = distance(vUv, center);
    float pulse = sin(d * 10.0 - uTime * 1.4) * 0.5 + 0.5;
    float glow = smoothstep(0.55, 0.0, d);
    vec3 color = mix(vec3(1.0), vec3(0.851, 0.016, 0.161), glow * (0.14 + pulse * 0.05));
    gl_FragColor = vec4(color, glow * 0.42);
  }
`;

function AntigravityModule({
  spec,
  reduceMotion,
}: {
  spec: FloatingModuleSpec;
  reduceMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const offset = useRef(new THREE.Vector3(0, 0, 0));
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const home = useMemo(() => new THREE.Vector3(...spec.basePos), [spec.basePos]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.getElapsedTime();

    if (reduceMotion) {
      mesh.position.copy(home);
      return;
    }

    // Cursor projected into scene plane
    const cursorX = state.pointer.x * 2.4;
    const cursorY = state.pointer.y * 2.0;

    // Gentle autonomous antigravity float even when cursor is stationary
    const floatX = Math.sin(t * spec.speed + spec.phase) * 0.08;
    const floatY = Math.cos(t * spec.speed * 0.85 + spec.phase) * 0.11;
    const floatZ = Math.sin(t * spec.speed * 0.6 + spec.phase) * 0.06;

    const currentX = home.x + floatX + offset.current.x;
    const currentY = home.y + floatY + offset.current.y;

    const dx = currentX - cursorX;
    const dy = currentY - cursorY;
    const dist = Math.hypot(dx, dy);

    // Repulsion force when cursor approaches -> separates elements, springs back when away
    const repulsionRadius = 1.45;
    if (dist < repulsionRadius && dist > 0.001) {
      const strength = ((repulsionRadius - dist) / repulsionRadius) * 0.045;
      velocity.current.x += (dx / dist) * strength;
      velocity.current.y += (dy / dist) * strength;
      velocity.current.z += (spec.basePos[2] >= 0 ? 1 : -1) * strength * 0.65;
    }

    // Hooke's law spring return to rest offset (0,0,0) + damping
    const stiffness = 6.5;
    const damping = 0.86;
    velocity.current.x += (-offset.current.x * stiffness) * Math.min(delta, 0.05);
    velocity.current.y += (-offset.current.y * stiffness) * Math.min(delta, 0.05);
    velocity.current.z += (-offset.current.z * stiffness) * Math.min(delta, 0.05);

    velocity.current.multiplyScalar(damping);
    offset.current.add(velocity.current);

    mesh.position.set(
      home.x + floatX + offset.current.x,
      home.y + floatY + offset.current.y,
      home.z + floatZ + offset.current.z
    );

    mesh.rotation.x = Math.sin(t * 0.4 * spec.speed + spec.phase) * 0.35 + offset.current.y * 0.6;
    mesh.rotation.y = Math.cos(t * 0.35 * spec.speed + spec.phase) * 0.45 + offset.current.x * 0.6;
  });

  return (
    <RoundedBox
      ref={meshRef}
      args={spec.size}
      radius={0.08}
      smoothness={4}
      position={spec.basePos}
      castShadow
      receiveShadow
    >
      <meshPhysicalMaterial
        color={spec.color}
        metalness={spec.color === "#FFFFFF" || spec.color === "#FFF1F2" ? 0.08 : 0.45}
        roughness={spec.color === "#FFFFFF" || spec.color === "#FFF1F2" ? 0.16 : 0.24}
        clearcoat={0.9}
        clearcoatRoughness={0.15}
      />
    </RoundedBox>
  );
}

function AntigravityScene({ reduceMotion }: { reduceMotion: boolean }) {
  const clusterRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const shaderMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  // Connected technology node coordinates
  const connectorGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const pairs: [number, number][] = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 5],
      [2, 5],
      [3, 6],
      [4, 6],
      [2, 7],
      [1, 8],
    ];
    for (const [a, b] of pairs) {
      pts.push(new THREE.Vector3(...MODULES[a].basePos));
      pts.push(new THREE.Vector3(...MODULES[b].basePos));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = reduceMotion ? 0 : t;
      shaderMatRef.current.uniforms.uPointer.value.set(
        state.pointer.x,
        state.pointer.y
      );
    }

    if (reduceMotion) return;

    // Scroll-controlled rotation + mouse parallax
    const scrollAngle =
      typeof window !== "undefined" ? window.scrollY * 0.0012 : 0;

    if (clusterRef.current) {
      const targetY = state.pointer.x * 0.35 + scrollAngle;
      const targetX = -state.pointer.y * 0.2;
      clusterRef.current.rotation.y +=
        (targetY - clusterRef.current.rotation.y) * Math.min(1, delta * 3.5);
      clusterRef.current.rotation.x +=
        (targetX - clusterRef.current.rotation.x) * Math.min(1, delta * 3.5);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.16;
    }

    // Dynamic lighting responding to cursor movement
    if (cursorLightRef.current) {
      cursorLightRef.current.position.x +=
        (state.pointer.x * 3.5 - cursorLightRef.current.position.x) *
        Math.min(1, delta * 5);
      cursorLightRef.current.position.y +=
        (state.pointer.y * 3.0 - cursorLightRef.current.position.y) *
        Math.min(1, delta * 5);
    }
  });

  return (
    <>
      {/* Subtle GLSL Shader Plane behind the 3D cluster */}
      <mesh position={[0, 0, -2.2]}>
        <planeGeometry args={[9, 9]} />
        <shaderMaterial
          ref={shaderMatRef}
          vertexShader={shaderVertex}
          fragmentShader={shaderFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* Dynamic cursor-tracking point light */}
      <pointLight
        ref={cursorLightRef}
        position={[0, 0, 3.2]}
        intensity={2.2}
        color="#E30613"
        distance={8}
      />

      <group ref={clusterRef}>
        {/* Connecting technology node lines */}
        <lineSegments geometry={connectorGeometry}>
          <lineBasicMaterial color="#151515" transparent opacity={0.18} />
        </lineSegments>

        {/* Independent Antigravity-physics 3D modules */}
        {MODULES.map((spec) => (
          <AntigravityModule
            key={spec.id}
            spec={spec}
            reduceMotion={reduceMotion}
          />
        ))}

        {/* Precision Orbital Rings */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.15, 0.014, 12, 120]} />
          <meshStandardMaterial
            color="#E30613"
            transparent
            opacity={0.55}
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={outerRingRef} rotation={[-Math.PI / 3.2, -0.35, 0]}>
          <torusGeometry args={[2.48, 0.01, 12, 120]} />
          <meshStandardMaterial
            color="#151515"
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>
    </>
  );
}

export default function Hero3DCanvas() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 5.8], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 6, 5]} intensity={1.45} castShadow />
          <directionalLight position={[-4, -3, 3]} intensity={0.65} color="#FFF1F2" />
          <AntigravityScene reduceMotion={shouldReduceMotion} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 1.65}
            minPolarAngle={Math.PI / 2.8}
          />
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer
                form="circle"
                intensity={2.6}
                position={[0, 5, -9]}
                scale={2}
                color="#ffffff"
              />
              <Lightformer
                form="ring"
                intensity={1.6}
                position={[-5, 2, -1]}
                scale={3}
                color="#E30613"
              />
              <Lightformer
                form="rect"
                intensity={1.8}
                position={[5, -2, 1]}
                scale={[5, 2, 1]}
                color="#F7F8FA"
              />
            </group>
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
}
