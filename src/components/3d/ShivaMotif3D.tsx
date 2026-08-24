import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const ShivaMotif3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const energyParticles = React.useMemo(() => {
    const count = 70;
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
      groupRef.current.rotation.y = time * 0.12;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x = time * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[0, 5, 5]} intensity={1.8} color="#3B82F6" />
      <pointLight position={[0, -3, 0]} intensity={1.5} color="#00F0FF" />

      {/* Abstract Trident Geometric Motif */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[0, 0, 0]}>
          {/* Central Shaft */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 2.8, 32]} />
            <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={0.8} />
          </mesh>

          {/* Trident Prongs */}
          <mesh position={[-0.4, 1.0, 0]}>
            <coneGeometry args={[0.08, 0.6, 16]} />
            <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.9} />
          </mesh>
          <mesh position={[0, 1.3, 0]}>
            <coneGeometry args={[0.1, 0.8, 16]} />
            <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1.0} />
          </mesh>
          <mesh position={[0.4, 1.0, 0]}>
            <coneGeometry args={[0.08, 0.6, 16]} />
            <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.9} />
          </mesh>
        </group>

        {/* Mountain Cosmic Pyramid Base */}
        <mesh ref={coreRef} position={[0, -0.8, 0]}>
          <tetrahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={0.5}
            wireframe
          />
        </mesh>
      </Float>

      {/* Cosmic Energy Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[energyParticles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#3B82F6"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export default ShivaMotif3D;
