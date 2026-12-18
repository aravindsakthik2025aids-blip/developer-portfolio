import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { prefersReducedMotion } from '../animations/gsapConfig';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function CyberTorusReactor({ pointerRef, detailLevel }) {
  const groupRef = useRef(null);
  const knotRef = useRef(null);
  const wireRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const shardsRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.42 + t * 0.06;
      const targetRotX = -pointerRef.current.y * 0.28;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.position.y = 0.15 + Math.sin(t * 0.9) * 0.16;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.18;
      knotRef.current.rotation.y += delta * 0.24;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.15;
      wireRef.current.rotation.z += delta * 0.1;
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.35;
    if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.28;
    if (shardsRef.current) {
      shardsRef.current.rotation.y -= delta * 0.25;
      shardsRef.current.rotation.x += delta * 0.12;
    }
  });

  const tubularSegments = detailLevel === 'high' ? 110 : 72;
  const shardPositions = [
    [2.4, 0.9, 0.3],
    [-2.2, -1.0, 0.5],
    [0.9, 2.2, -0.4],
    [-1.5, 1.8, 0.7],
    [1.8, -1.9, 0.4],
  ];

  return (
    <group ref={groupRef} position={[1.85, 0.15, -1.1]}>
      {/* Luminous chrome-silver torus knot reactor */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.92, 0.26, tubularSegments, 24]} />
        <meshStandardMaterial
          color="#9aa69e"
          metalness={0.88}
          roughness={0.2}
          emissive="#1b3010"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Outer neon-green wireframe containment cage */}
      <mesh ref={wireRef} scale={1.45}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshBasicMaterial color="#B6FF4A" wireframe transparent opacity={0.24} />
      </mesh>

      {/* Counter-rotating orbital telemetry rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.5, 0.35, 0]}>
        <torusGeometry args={[2.25, 0.015, 16, 96]} />
        <meshBasicMaterial color="#B6FF4A" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.45, 0]}>
        <torusGeometry args={[2.55, 0.01, 16, 96]} />
        <meshBasicMaterial color="#F5F7F4" transparent opacity={0.28} />
      </mesh>

      {/* Orbiting geometric shards */}
      <group ref={shardsRef}>
        {shardPositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#B6FF4A' : '#F5F7F4'} wireframe />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function AmbientParticles({ count }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 15;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.035;
      pointsRef.current.rotation.x += delta * 0.012;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#B6FF4A"
        size={0.042}
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Background3D() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [mode, setMode] = useState('off');

  useEffect(() => {
    if (prefersReducedMotion()) {
      setMode('off');
      return undefined;
    }

    const updateMode = () => {
      const w = window.innerWidth;
      if (w >= 1024) setMode('high');
      else if (w >= 640) setMode('medium');
      else setMode('low');
    };
    updateMode();

    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('resize', updateMode, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('resize', updateMode);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, []);

  if (mode === 'off') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cyber-grid opacity-55"
      />
    );
  }

  const particleCount = mode === 'high' ? 140 : mode === 'medium' ? 75 : 35;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-cyber-grid absolute inset-0 opacity-50" />
      <div
        className="absolute right-[8%] top-[14%] h-[500px] w-[500px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(140, 255, 0, 0.22) 0%, rgba(182, 255, 74, 0.06) 45%, transparent 72%)',
        }}
      />

      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.4], fov: 45 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'none' }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 4]} intensity={2.8} color="#FFFFFF" />
          <pointLight position={[-3, -2, 3]} intensity={2.8} color="#8CFF00" />
          <pointLight position={[3, 2, -1]} intensity={2.4} color="#B6FF4A" />

          {mode !== 'low' && <CyberTorusReactor pointerRef={pointerRef} detailLevel={mode} />}
          <AmbientParticles count={particleCount} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
