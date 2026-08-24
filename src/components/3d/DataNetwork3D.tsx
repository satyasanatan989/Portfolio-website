import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const DataNetwork3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => [
    { label: 'Food Safety', pos: new THREE.Vector3(-2.0, 1.2, 0), color: '#00F0FF' },
    { label: 'Data Analytics', pos: new THREE.Vector3(0, 1.8, 0.5), color: '#3B82F6' },
    { label: 'AI Systems', pos: new THREE.Vector3(2.0, 1.0, -0.5), color: '#8B5CF6' },
    { label: 'Automation', pos: new THREE.Vector3(1.5, -1.2, 0.8), color: '#10B981' },
    { label: 'Visualization', pos: new THREE.Vector3(-1.4, -1.5, -0.4), color: '#FFD700' },
    { label: 'Decision Making', pos: new THREE.Vector3(0, -0.2, 0), color: '#F59E0B' },
  ], []);

  // Build connecting lines array
  const connections = useMemo(() => {
    const lines: THREE.Vector3[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        lines.push(nodes[i].pos);
        lines.push(nodes[j].pos);
      }
    }
    return lines;
  }, [nodes]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.12;
      groupRef.current.rotation.x = Math.sin(time * 0.08) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#00F0FF" />

      {/* Interconnecting Data Lines */}
      <lineSegments>
        <bufferGeometry
          attach="geometry"
          onUpdate={(self) => {
            self.setFromPoints(connections);
          }}
        />
        <lineBasicMaterial attach="material" color="#00F0FF" opacity={0.35} transparent />
      </lineSegments>

      {/* Network Nodes */}
      {nodes.map((node, i) => (
        <group key={i} position={node.pos.toArray()}>
          <mesh>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.8}
              roughness={0.2}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.2} wireframe />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export default DataNetwork3D;
