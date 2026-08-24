import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const HeroQualitySphere: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const innerMoleculeRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Generate 80 procedural particles inside and around the sphere
  const particlePositions = React.useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 1.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.15;
      groupRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }

    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.z = time * 0.2;
    }

    if (innerMoleculeRef.current) {
      innerMoleculeRef.current.rotation.y = -time * 0.3;
      innerMoleculeRef.current.rotation.z = time * 0.2;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#00F0FF" />
      <pointLight position={[-5, -5, -5]} intensity={1.2} color="#FFD700" />
      <pointLight position={[0, 0, 3]} intensity={1.0} color="#3B82F6" />

      {/* Floating Outer Glassmorphic Food-Quality Sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
        <Sphere ref={outerSphereRef} args={[1.7, 64, 64]}>
          <MeshDistortMaterial
            color="#00F0FF"
            attach="material"
            distort={0.2}
            speed={2}
            roughness={0.1}
            metalness={0.8}
            transmission={0.85}
            thickness={1.2}
            transparent
            opacity={0.55}
            wireframe={false}
          />
        </Sphere>
      </Float>

      {/* Internal Molecular Structure Nodes */}
      <group ref={innerMoleculeRef}>
        {/* Core Central Atom */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.6} roughness={0.2} />
        </mesh>

        {/* Orbiting Quality Indicator Spheres */}
        {[
          { pos: [0.7, 0.5, 0.4], color: '#00F0FF', label: 'CCP' },
          { pos: [-0.6, -0.6, 0.5], color: '#3B82F6', label: 'GMP' },
          { pos: [0.5, -0.7, -0.4], color: '#10B981', label: 'FSMS' },
          { pos: [-0.7, 0.6, -0.5], color: '#F59E0B', label: 'AI' }
        ].map((node, idx) => (
          <group key={idx} position={node.pos as [number, number, number]}>
            <mesh>
              <sphereGeometry args={[0.18, 24, 24]} />
              <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.7} />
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
              <lineBasicMaterial attach="material" color="#00F0FF" opacity={0.4} transparent />
            </line>
          </group>
        ))}

        {/* Outer Orbital Tech Ring */}
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.2, 0.015, 16, 100]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[1.4, 0.012, 16, 100]} />
          <meshBasicMaterial color="#FFD700" transparent opacity={0.5} />
        </mesh>
      </group>

      {/* Floating Microscopic Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#00F0FF"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export default HeroQualitySphere;
