import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import * as THREE from 'three';

function SecurityGrid3D() {
  const gridRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.z = state.clock.elapsedTime * 0.02;
    }
  });
  
  return (
    <group ref={gridRef}>
      <Grid
        args={[20, 20]}
        cellColor="#00d4ff"
        sectionColor="#00ffc8"
        cellThickness={0.5}
        sectionThickness={1}
        fadeDistance={15}
        fadeStrength={1}
      />
    </group>
  );
}

export const HolographicBackground: React.FC = () => {
  const [nodes, setNodes] = React.useState<Array<{ id: number; top: number; left: number; delay: number }>>([]);
  const [beams, setBeams] = React.useState<Array<{ id: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newNodes: Array<{ id: number; top: number; left: number; delay: number }> = [];
    for (let i = 0; i < 20; i++) {
      newNodes.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 4
      });
    }
    setNodes(newNodes);
    
    const newBeams: Array<{ id: number; delay: number }> = [];
    for (let i = 0; i < 3; i++) {
      newBeams.push({
        id: i,
        delay: i * 2.5
      });
    }
    setBeams(newBeams);
  }, []);
  
  return (
    <div className="holographic-bg">
      <div className="security-grid"></div>
      <div className="holo-glitch"></div>
      
      {/* Security Nodes */}
      {nodes.map((node) => (
        <div
          key={node.id}
          className="security-node"
          style={{
            top: `${node.top}%`,
            left: `${node.left}%`,
            animationDelay: `${node.delay}s`
          }}
        />
      ))}
      
      {/* Scan Beams */}
      {beams.map((beam) => (
        <div
          key={beam.id}
          className="scan-beam"
          style={{
            animationDelay: `${beam.delay}s`
          }}
        />
      ))}
      
      {/* Connection Lines */}
      {nodes.slice(0, 10).map((node, i) => {
        const nextNode = nodes[i + 1];
        if (!nextNode) return null;
        return (
          <div
            key={`line-${i}`}
            className="connection-line"
            style={{
              top: `${node.top}%`,
              left: `${node.left}%`,
              width: `${Math.abs(nextNode.left - node.left)}%`,
              transform: `rotate(${Math.atan2(nextNode.top - node.top, nextNode.left - node.left) * 180 / Math.PI}deg)`,
              animationDelay: `${node.delay}s`
            }}
          />
        );
      })}
      
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#00ffc8" />
        <SecurityGrid3D />
      </Canvas>
    </div>
  );
};

