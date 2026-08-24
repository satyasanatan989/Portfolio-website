import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const SkillsConstellation3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  const skillDomains = [
    { label: 'HACCP', pos: [-1.8, 1.2, 0.4], color: '#00F0FF', size: 0.35 },
    { label: 'FSSAI', pos: [1.8, 1.4, -0.2], color: '#3B82F6', size: 0.32 },
    { label: 'ISO 22000', pos: [-1.5, -1.0, 0.5], color: '#10B981', size: 0.3 },
    { label: '7 QC Tools', pos: [1.6, -1.2, -0.4], color: '#FFD700', size: 0.38 },
    { label: 'RCA / CAPA', pos: [0, 1.8, 0.8], color: '#F59E0B', size: 0.34 },
    { label: 'Data Analytics', pos: [0, -1.6, -0.6], color: '#8B5CF6', size: 0.36 },
    { label: 'AI Workflows', pos: [0, 0, 0], color: '#00F0FF', size: 0.45 },
  ];

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 4]} intensity={1.5} color="#00F0FF" />

      {skillDomains.map((skill, idx) => (
        <Float key={idx} speed={2} rotationIntensity={0.5} floatIntensity={0.6}>
          <mesh position={skill.pos as [number, number, number]}>
            <sphereGeometry args={[skill.size, 32, 32]} />
            <meshStandardMaterial
              color={skill.color}
              emissive={skill.color}
              emissiveIntensity={0.7}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

export default SkillsConstellation3D;
