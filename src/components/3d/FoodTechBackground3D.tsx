import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

const FoodTechBackgroundScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  // 250 Ambient Microscopic Food Tech Particles
  const particlePositions = useMemo(() => {
    const count = 250;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return pos;
  }, []);

  // Floating 3D Food Bio-Molecule Nodes (Protein, Milk Fat, pH, CCP)
  const bioMolecules = useMemo(
    () => [
      { pos: [-4.5, 3.2, -2], color: '#00F0FF', scale: 0.45, type: 'protein' },
      { pos: [5.2, -2.8, -3], color: '#FFD700', scale: 0.5, type: 'lipid' },
      { pos: [-5.8, -3.5, -1.5], color: '#3B82F6', scale: 0.4, type: 'water' },
      { pos: [4.8, 3.8, -2.5], color: '#10B981', scale: 0.42, type: 'haccp' },
      { pos: [0, 4.5, -4], color: '#F59E0B', scale: 0.38, type: 'qa' },
    ],
    []
  );

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle Parallax & Rotation
      groupRef.current.rotation.y = time * 0.03;
      groupRef.current.rotation.x = Math.sin(time * 0.02) * 0.04;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.015;
      particlesRef.current.rotation.z = time * 0.01;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.05;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.0} color="#00F0FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#FFD700" />

      {/* Rotating Background Laboratory Grid Rings */}
      <mesh ref={ring1Ref} position={[0, 0, -6]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[8.5, 0.015, 16, 120]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.15} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0, -7]} rotation={[-Math.PI / 3, 0, 0]}>
        <torusGeometry args={[10.0, 0.01, 16, 120]} />
        <meshBasicMaterial color="#FFD700" transparent opacity={0.12} />
      </mesh>

      {/* Floating 3D Food Bio-Molecule Spheres */}
      {bioMolecules.map((mol, idx) => (
        <Float key={idx} speed={1.5 + idx * 0.2} rotationIntensity={0.4} floatIntensity={0.6}>
          <group position={mol.pos as [number, number, number]}>
            {/* Core Atom */}
            <mesh>
              <sphereGeometry args={[mol.scale, 24, 24]} />
              <meshStandardMaterial
                color={mol.color}
                emissive={mol.color}
                emissiveIntensity={0.5}
                transparent
                opacity={0.65}
                roughness={0.2}
              />
            </mesh>
            {/* Outer Orbital Shell */}
            <mesh>
              <sphereGeometry args={[mol.scale * 1.35, 16, 16]} />
              <meshBasicMaterial color={mol.color} wireframe transparent opacity={0.2} />
            </mesh>
          </group>
        </Float>
      ))}

      {/* 250 Floating Microscopic Food Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#00F0FF"
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export const FoodTechBackground3D: React.FC = () => {
  const { isSupported } = useWebGLSupport();

  if (!isSupported) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-60 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <FoodTechBackgroundScene />
      </Canvas>
    </div>
  );
};

export default FoodTechBackground3D;
