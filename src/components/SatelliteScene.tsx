"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollState";

function makeCanvasTexture(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Panel({ side }: { side: 1 | -1 }) {
  const tex = useMemo(
    () =>
      makeCanvasTexture(512, 256, (ctx) => {
        const g = ctx.createLinearGradient(0, 0, 512, 256);
        g.addColorStop(0, "#1c3160");
        g.addColorStop(1, "#0a1428");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 512, 256);
        ctx.strokeStyle = "rgba(140,185,255,0.55)";
        ctx.lineWidth = 2;
        for (let x = 0; x <= 512; x += 64) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, 256);
          ctx.stroke();
        }
        for (let y = 0; y <= 256; y += 64) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(512, y);
          ctx.stroke();
        }
      }),
    [],
  );

  return (
    <group position={[side * 3.35, 0, 0]}>
      {/* panel */}
      <mesh>
        <boxGeometry args={[3.6, 0.05, 1.8]} />
        <meshStandardMaterial map={tex} metalness={0.7} roughness={0.28} />
      </mesh>
      {/* frame */}
      <mesh>
        <boxGeometry args={[3.68, 0.04, 1.88]} />
        <meshStandardMaterial color="#9aa6b8" metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  );
}

function SatelliteModel() {
  const group = useRef<THREE.Group>(null);

  const label = useMemo(
    () =>
      makeCanvasTexture(512, 512, (ctx) => {
        ctx.fillStyle = "#e9edf4";
        ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = "#0b0d12";
        ctx.font = "800 150px Impact, 'Arial Narrow', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("AX-XXI", 256, 256);
      }),
    [],
  );

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const p = scrollState.hero;
    const targetY = t * 0.18 + p * Math.PI * 0.9;
    g.rotation.y += (targetY - g.rotation.y) * 0.08;
    g.rotation.x = 0.42 + p * 0.25 + Math.sin(t * 0.5) * 0.04;
    g.rotation.z = -0.08 + Math.sin(t * 0.4) * 0.03;
    g.position.y = Math.sin(t * 0.7) * 0.12;
  });

  return (
    <group ref={group}>
      {/* bus */}
      <mesh>
        <boxGeometry args={[1.5, 1.2, 1.5]} />
        <meshStandardMaterial color="#d7dde8" metalness={0.75} roughness={0.32} />
      </mesh>
      {/* branded face */}
      <mesh position={[0, 0, 0.751]}>
        <planeGeometry args={[1.3, 1.0]} />
        <meshStandardMaterial map={label} metalness={0.2} roughness={0.5} />
      </mesh>
      {/* gold thermal band */}
      <mesh position={[0, -0.45, 0]}>
        <boxGeometry args={[1.56, 0.22, 1.56]} />
        <meshStandardMaterial color="#c9a45a" metalness={0.95} roughness={0.35} />
      </mesh>

      {/* booms */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[s * 1.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.8, 12]} />
          <meshStandardMaterial color="#8d99ac" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
      <Panel side={1} />
      <Panel side={-1} />

      {/* antenna mast + dish */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 10]} />
        <meshStandardMaterial color="#8d99ac" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.28, 0]} rotation={[-0.4, 0, 0]}>
        <sphereGeometry args={[0.32, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
        <meshStandardMaterial
          color="#eef1f7"
          metalness={0.8}
          roughness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* signal beacon */}
      <mesh position={[0, 1.34, 0.12]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#6aa4ff" />
      </mesh>
    </group>
  );
}

export default function SatelliteScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 8.4], fov: 38 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      aria-label="3D model of a satellite"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 4, 6]} intensity={2.6} />
      <pointLight position={[-6, -2, -3]} intensity={40} color="#6aa4ff" />
      <pointLight position={[0, 3, -5]} intensity={25} color="#ffffff" />
      <SatelliteModel />
    </Canvas>
  );
}
