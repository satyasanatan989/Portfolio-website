import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const HeroQualitySphere: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const innerMoleculeRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Generate 120 procedural food particles inside and around the sphere
  const particlePositions = useMemo(() => {
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 1.1 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.18;
      groupRef.current.rotation.x = Math.sin(time * 0.12) * 0.12;
    }

    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.z = time * 0.25;
    }

    if (innerMoleculeRef.current) {
      innerMoleculeRef.current.rotation.y = -time * 0.35;
      innerMoleculeRef.current.rotation.z = time * 0.22;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.8} color="#00F0FF" />
      <pointLight position={[-5, -5, -5]} intensity={1.4} color="#FFD700" />
      <pointLight position={[0, 0, 3]} intensity={1.2} color="#3B82F6" />

      {/* Floating Glassmorphic Food-Quality & Molecular Orb */}
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.9}>
        <Sphere ref={outerSphereRef} args={[1.75, 64, 64]}>
          <MeshDistortMaterial
            color="#00F0FF"
            attach="material"
            distort={0.25}
            speed={2.2}
            roughness={0.08}
            metalness={0.85}
            transmission={0.88}
            thickness={1.3}
            transparent
            opacity={0.6}
            wireframe={false}
          />
        </Sphere>
      </Float>

      {/* Internal Food-Science Molecular Structure Nodes */}
      <group ref={innerMoleculeRef}>
        {/* Core Central Protein & Lactose Atom */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial
            color="#FFD700"
            emissive="#FFD700"
            emissiveIntensity={0.8}
            roughness={0.15}
          />
        </mesh>

        {/* Orbiting Food Safety & Quality Indicator Spheres */}
        {[
          { pos: [0.75, 0.55, 0.45], color: '#00F0FF', label: 'CCP' },
          { pos: [-0.65, -0.65, 0.55], color: '#3B82F6', label: 'GMP' },
          { pos: [0.55, -0.75, -0.45], color: '#10B981', label: 'FSMS' },
          { pos: [-0.75, 0.65, -0.55], color: '#F59E0B', label: 'AI' },
          { pos: [0, 0.9, -0.2], color: '#FFD700', label: 'OPTEK-17' },
        ].map((node, idx) => (
          <group key={idx} position={node.pos as [number, number, number]}>
            <mesh>
              <sphereGeometry args={[0.19, 24, 24]} />
              <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.85} />
            </mesh>
            {/* Connecting Bond Tube */}
            <line>
              <bufferGeometry
                attach="geometry"
                onUpdate={(self) => {
                  self.setFromPoints([
                    new THREE.Vector3(0, 0, 0),
                    new THREE.Vector3(-node.pos[0], -node.pos[1], -node.pos[2])
                  ]);
                }}
              />
              <lineBasicMaterial attach="material" color="#00F0FF" opacity={0.5} transparent />
            </line>
          </group>
        ))}

        {/* Outer Orbital Food Tech Sensor Rings */}
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.25, 0.018, 16, 100]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[1.45, 0.014, 16, 100]} />
          <meshBasicMaterial color="#FFD700" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Floating Nutrient & Lipid Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#00F0FF"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export default HeroQualitySphere;
