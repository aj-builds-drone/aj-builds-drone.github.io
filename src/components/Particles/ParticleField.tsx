"use client";

import { useRef, useMemo, useEffect, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 320;
const SPREAD = 15;

interface ParticleState {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  scale: number;
  phase: number;
}

function createInitialParticles(): ParticleState[] {
  const data: ParticleState[] = [];
  let seed = 42;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    data.push({
      position: new THREE.Vector3(
        (nextRand() - 0.5) * SPREAD,
        (nextRand() - 0.5) * SPREAD,
        (nextRand() - 0.5) * SPREAD * 0.5
      ),
      velocity: new THREE.Vector3(
        (nextRand() - 0.5) * 0.0025,
        (nextRand() - 0.5) * 0.0025,
        (nextRand() - 0.5) * 0.0008
      ),
      scale: nextRand() * 0.45 + 0.2,
      phase: nextRand() * Math.PI * 2,
    });
  }
  return data;
}

function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const particlesRef = useRef<ParticleState[] | null>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const handlePointerMove = useCallback((e: PointerEvent) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, []);

  useEffect(() => {
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [handlePointerMove]);

  useFrame((state) => {
    if (!particlesRef.current) {
      particlesRef.current = createInitialParticles();
    }
    const particles = particlesRef.current;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particles[i];
      p.position.add(p.velocity);
      p.position.y += Math.sin(time * 0.3 + p.phase) * 0.0004;

      const dx = p.position.x - mouse.current.x * 5;
      const dy = p.position.y - mouse.current.y * 5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 3 && dist > 0.001) {
        const force = (3 - dist) * 0.0006;
        p.position.x += (dx / dist) * force;
        p.position.y += (dy / dist) * force;
      }

      if (p.position.x > SPREAD / 2) p.position.x = -SPREAD / 2;
      if (p.position.x < -SPREAD / 2) p.position.x = SPREAD / 2;
      if (p.position.y > SPREAD / 2) p.position.y = -SPREAD / 2;
      if (p.position.y < -SPREAD / 2) p.position.y = SPREAD / 2;

      dummy.position.copy(p.position);
      dummy.scale.setScalar(p.scale * (0.8 + Math.sin(time + p.phase) * 0.2));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <circleGeometry args={[0.02, 6]} />
      <meshBasicMaterial
        color="#00FF41"
        transparent
        opacity={0.11}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </instancedMesh>
  );
}

function ConnectionLines() {
  const lineRef = useRef<THREE.LineSegments>(null!);
  const lineGeom = useMemo(() => {
    const maxLines = 600;
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(maxLines * 6), 3));
    geom.setDrawRange(0, 0);
    return geom;
  }, []);

  useFrame(() => {
    if (!lineRef.current) return;
    const parent = lineRef.current.parent;
    if (!parent) return;
    const mesh = parent.children.find((c) => c instanceof THREE.InstancedMesh) as THREE.InstancedMesh | undefined;
    if (!mesh) return;

    const tempMatrix = new THREE.Matrix4();
    const tempPos = new THREE.Vector3();
    const positions: THREE.Vector3[] = [];

    for (let i = 0; i < Math.min(PARTICLE_COUNT, 160); i++) {
      mesh.getMatrixAt(i, tempMatrix);
      tempPos.setFromMatrixPosition(tempMatrix);
      positions.push(tempPos.clone());
    }

    const attr = lineGeom.getAttribute("position") as THREE.BufferAttribute;
    let lineCount = 0;
    const maxDist = 1.45;

    for (let i = 0; i < positions.length && lineCount < 600; i++) {
      for (let j = i + 1; j < positions.length && lineCount < 600; j++) {
        const d = positions[i].distanceTo(positions[j]);
        if (d < maxDist) {
          const idx = lineCount * 6;
          attr.array[idx] = positions[i].x;
          attr.array[idx + 1] = positions[i].y;
          attr.array[idx + 2] = positions[i].z;
          attr.array[idx + 3] = positions[j].x;
          attr.array[idx + 4] = positions[j].y;
          attr.array[idx + 5] = positions[j].z;
          lineCount++;
        }
      }
    }

    lineGeom.setDrawRange(0, lineCount * 2);
    attr.needsUpdate = true;
  });

  return (
    <lineSegments ref={lineRef} geometry={lineGeom}>
      <lineBasicMaterial
        color="#00FF41"
        transparent
        opacity={0.03}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

export default function ParticleField() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={1}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent", pointerEvents: "none" }}
        frameloop="always"
      >
        <Particles />
        <ConnectionLines />
      </Canvas>
    </div>
  );
}
