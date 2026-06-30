import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useMousePosition } from '../../hooks/useMousePosition';

function Particles({ count = 200 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#a855f7"
        sizeAttenuation
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function FloatingGeometry() {
  return (
    <group>
      {/* Icosahedron */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-2, 1.5, -1]} scale={0.8}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshDistortMaterial
            color="#a855f7"
            envMapIntensity={0}
            transparent
            opacity={0.15}
            wireframe
          />
        </mesh>
      </Float>

      {/* Torus Knot */}
      <Float speed={2} rotationIntensity={0.8} floatIntensity={0.6}>
        <mesh position={[2.5, -1, -2]} scale={0.6}>
          <torusKnotGeometry args={[1, 0.3, 128, 32]} />
          <meshBasicMaterial
            color="#06b6d4"
            transparent
            opacity={0.12}
            wireframe
          />
        </mesh>
      </Float>

      {/* Sphere */}
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.7}>
        <mesh position={[0, -0.5, -1.5]} scale={0.5}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            envMapIntensity={0}
            transparent
            opacity={0.1}
            wireframe
          />
        </mesh>
      </Float>

      {/* Small Octahedron */}
      <Float speed={2.5} rotationIntensity={1} floatIntensity={0.4}>
        <mesh position={[-1.5, -1.8, -0.5]} scale={0.35}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color="#a855f7"
            transparent
            opacity={0.2}
            wireframe
          />
        </mesh>
      </Float>

      {/* Second small icosahedron */}
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.5}>
        <mesh position={[3, 0.8, -1.5]} scale={0.4}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color="#06b6d4"
            transparent
            opacity={0.15}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

function Scene() {
  const mouse = useMousePosition();

  useFrame((state) => {
    // Subtle camera movement based on mouse
    state.camera.position.x += (mouse.normalizedX * 0.5 - state.camera.position.x) * 0.02;
    state.camera.position.y += (mouse.normalizedY * 0.3 - state.camera.position.y) * 0.02;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <Particles count={300} />
      <FloatingGeometry />
    </>
  );
}

export default function ParticleScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}