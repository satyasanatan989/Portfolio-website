import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const SkillsConstellation3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  const skillDomains = useMemo(
    () => [
      { label: 'HACCP & CCP', pos: [-1.9, 1.2, 0.4], color: '#00F0FF', size: 0.36 },
      { label: 'FSSAI Standards', pos: [1.9, 1.4, -0.2], color: '#3B82F6', size: 0.34 },
      { label: 'ISO 22000', pos: [-1.6, -1.1, 0.5], color: '#10B981', size: 0.32 },
      { label: '7 QC Tools', pos: [1.7, -1.3, -0.4], color: '#FFD700', size: 0.38 },
      { label: 'Milk Analysis', pos: [0, 1.9, 0.7], color: '#F59E0B', size: 0.35 },
      { label: 'Data Analytics', pos: [0, -1.7, -0.6], color: '#8B5CF6', size: 0.37 },
      { label: 'AI QA Workflows', pos: [0, 0, 0], color: '#00F0FF', size: 0.48 },
    ],
    []
  );

  // Connection line vectors connecting peripheral nodes to central AI QA core
  const connections = useMemo(() => {
    const lines: THREE.Vector3[] = [];
    const center = new THREE.Vector3(0, 0, 0);
    skillDomains.forEach((skill) => {
      if (skill.label !== 'AI QA Workflows') {
        const p = new THREE.Vector3(...skill.pos);
        lines.push(p, center);
      }
    });
    return lines;
  }, [skillDomains]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.16;
      groupRef.current.rotation.x = Math.sin(time * 0.08) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 0, 4]} intensity={1.8} color="#00F0FF" />

      {/* Interconnecting Bio-Network Energy Lines */}
      <lineSegments>
        <bufferGeometry
          attach="geometry"
          onUpdate={(self) => {
            self.setFromPoints(connections);
          }}
        />
        <lineBasicMaterial attach="material" color="#00F0FF" opacity={0.45} transparent />
      </lineSegments>

      {/* 3D Food-Tech Skill Molecular Nodes */}
      {skillDomains.map((skill, idx) => (
        <Float key={idx} speed={2 + idx * 0.3} rotationIntensity={0.5} floatIntensity={0.7}>
          <group position={skill.pos as [number, number, number]}>
            <mesh>
              <sphereGeometry args={[skill.size, 32, 32]} />
              <meshStandardMaterial
                color={skill.color}
                emissive={skill.color}
                emissiveIntensity={0.8}
                roughness={0.15}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[skill.size * 1.3, 16, 16]} />
              <meshBasicMaterial color={skill.color} wireframe transparent opacity={0.2} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
};

export default SkillsConstellation3D;
