"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useMemo, useRef } from "react";
import * as THREE from "three";

type GlobeVisualizationProps = {
  deviceTier: "high" | "medium" | "low";
};

function Particles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      const radius = 1.52 + Math.sin(i * 0.08) * 0.02;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return particleGeometry;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) {
      return;
    }

    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.025;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.045;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#f0e8ff"
        size={0.028}
        sizeAttenuation
        transparent
        opacity={0.92}
        depthWrite={false}
      />
    </points>
  );
}

function OrbitRing({
  radius,
  rotation,
  color,
}: {
  radius: number;
  rotation: [number, number, number];
  color: string;
}) {
  const lineRef = useRef<THREE.LineLoop>(null);
  const points = useMemo(() => {
    const ringPoints: THREE.Vector3[] = [];

    for (let i = 0; i < 128; i += 1) {
      const angle = (i / 128) * Math.PI * 2;
      ringPoints.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.46,
          Math.sin(angle) * radius * 0.06
        )
      );
    }

    return ringPoints;
  }, [radius]);

  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  useFrame((state) => {
    if (!lineRef.current) {
      return;
    }

    lineRef.current.rotation.z = rotation[2] + state.clock.elapsedTime * 0.035;
  });

  return (
    <lineLoop ref={lineRef} rotation={rotation} geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={0.65} />
    </lineLoop>
  );
}

function Scene({ count }: { count: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const wireframeGeometry = useMemo(() => new THREE.SphereGeometry(1, 28, 28), []);

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.03;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.05;
  });

  return (
    <group ref={groupRef} scale={0.78}> {/* changes the size of the globe */}
      <ambientLight intensity={0.85} />
      <pointLight position={[2, 2, 3]} color="#ffffff" intensity={25} />
      <pointLight position={[-3, -2, -3]} color="#7f3dff" intensity={12} />
      <Particles count={count} />
      <OrbitRing radius={2.1} rotation={[1.1, 0.2, 0]} color="#cb86ff" />
      <OrbitRing radius={1.9} rotation={[0.4, 0.9, Math.PI / 2.2]} color="#8448ff" />
      <mesh scale={2.05}>
        <primitive object={wireframeGeometry} attach="geometry" />
        <meshBasicMaterial color="#9e64ff" transparent opacity={0.05} wireframe />
      </mesh>
    </group>
  );
}

export const GlobeVisualization = memo(function GlobeVisualization({
  deviceTier,
}: GlobeVisualizationProps) {
  const particleCount = deviceTier === "low" ? 520 : deviceTier === "medium" ? 880 : 1320;
  const dpr: [number, number] = deviceTier === "low" ? [1, 1] : [1, 1.15];

  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 34 }}
      frameloop="always"
      dpr={dpr}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      {
        // Lag came from paying for a continuously animating canvas plus several fullscreen
        // filtered layers. The scene stays isolated, memoized, and intentionally low-detail so
        // scrolling doesn't constantly compete with a heavy hero render.
      }
      <fog attach="fog" args={["#050507", 4.8, 9]} />
      <Scene count={particleCount} />
    </Canvas>
  );
});
