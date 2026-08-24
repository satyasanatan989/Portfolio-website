import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const HanumanMotif3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  const warmParticles = React.useMemo(() => {
    const count = 75;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[0, 5, 5]} intensity={2.0} color="#F59E0B" />
      <pointLight position={[0, -2, 3]} intensity={1.5} color="#FFD700" />

      {/* Abstract Gada Execution Geometry */}
      <Float speed={2} rotationIntensity={0.25} floatIntensity={0.5}>
        <group position={[0, 0, 0]}>
          {/* Gada Handle */}
          <mesh position={[0, -0.4, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 2.2, 32]} />
            <meshStandardMaterial
              color="#F59E0B"
              emissive="#F59E0B"
              emissiveIntensity={0.7}
              metalness={0.8}
            />
          </mesh>

          {/* Gada Spherical Mace Head */}
          <mesh position={[0, 0.9, 0]}>
            <sphereGeometry args={[0.6, 32, 32]} />
            <meshStandardMaterial
              color="#FFD700"
              emissive="#FFD700"
              emissiveIntensity={0.8}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>

          {/* Concentric Golden Ring */}
          <mesh position={[0, 0.9, 0]} rotation={[Math.PI / 4, 0, 0]}>
            <torusGeometry args={[0.85, 0.02, 16, 100]} />
            <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.9} />
          </mesh>
        </group>
      </Float>

      {/* Warm Golden Sunrise Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[warmParticles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#FFD700"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export default HanumanMotif3D;
