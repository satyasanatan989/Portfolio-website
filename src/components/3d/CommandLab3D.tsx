import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const CommandLab3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.1;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.2;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#00F0FF" />
      <pointLight position={[0, -2, 2]} intensity={1.5} color="#10B981" />

      {/* Futuristic Command Platform Base */}
      <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.5, 3.2, 32]} />
        <meshBasicMaterial color="#0A1024" side={THREE.DoubleSide} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, -1.79, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.1, 3.25, 32]} />
        <meshBasicMaterial color="#00F0FF" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      {/* Holographic Concentric Surveillance Rings */}
      <mesh ref={ring1Ref} position={[0, 0, 0]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.0, 0.02, 16, 100]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.8} />
      </mesh>

      <mesh ref={ring2Ref} position={[0, 0, 0]} rotation={[-Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.3, 0.015, 16, 100]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.7} />
      </mesh>

      {/* Central Holographic Command Core */}
      <Float speed={3} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[0.9, 2]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#00F0FF"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>
      </Float>

      {/* Floating Status Nodes around Command Core */}
      {[
        { pos: [1.8, 0.8, 0], color: '#00F0FF' },
        { pos: [-1.8, -0.6, 0.5], color: '#10B981' },
        { pos: [0, 1.9, -1.0], color: '#FFD700' },
        { pos: [-1.2, 1.2, 1.2], color: '#3B82F6' },
      ].map((node, i) => (
        <group key={i} position={node.pos as [number, number, number]}>
          <mesh>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export default CommandLab3D;
