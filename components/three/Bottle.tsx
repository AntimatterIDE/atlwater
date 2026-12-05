"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";
import * as THREE from "three";

type BottleProps = {
  reducedMotion?: boolean;
  mobileTier?: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  dragYaw: React.MutableRefObject<number>;
};

function createBottleGeometry() {
  const points: THREE.Vector2[] = [];
  points.push(new THREE.Vector2(0.22, 1.55));
  points.push(new THREE.Vector2(0.22, 1.42));
  points.push(new THREE.Vector2(0.16, 1.35));
  points.push(new THREE.Vector2(0.18, 1.18));
  points.push(new THREE.Vector2(0.34, 1.05));
  points.push(new THREE.Vector2(0.42, 0.95));
  points.push(new THREE.Vector2(0.45, 0.7));
  points.push(new THREE.Vector2(0.46, 0.2));
  points.push(new THREE.Vector2(0.44, -0.15));
  points.push(new THREE.Vector2(0.4, -0.45));
  points.push(new THREE.Vector2(0.32, -0.58));
  points.push(new THREE.Vector2(0.0, -0.6));
  return new THREE.LatheGeometry(points, 48);
}

function createLabelTexture() {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#0B1F3A";
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = "#F4F6F5";
  ctx.font = "600 36px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("NORTH GEORGIA", 256, 200);

  ctx.fillStyle = "#5EC8E0";
  ctx.font = "500 22px Arial, sans-serif";
  ctx.fillText("NATURAL SPRINGS", 256, 245);

  ctx.strokeStyle = "#2F6F8F";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(140, 270);
  ctx.lineTo(372, 270);
  ctx.stroke();

  ctx.fillStyle = "#E8ECEA";
  ctx.font = "400 18px Arial, sans-serif";
  ctx.fillText("NATURAL SPRING WATER", 256, 310);

  ctx.fillStyle = "#E0893A";
  ctx.font = "500 14px Arial, sans-serif";
  ctx.fillText("CHATSWORTH, GEORGIA", 256, 345);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function Bottle({
  reducedMotion,
  mobileTier,
  pointer,
  dragYaw,
}: BottleProps) {
  const group = useRef<Group>(null);
  const geometry = useMemo(() => createBottleGeometry(), []);
  const labelTexture = useMemo(() => createLabelTexture(), []);

  useFrame((_, delta) => {
    if (!group.current) return;
    const targetX = reducedMotion ? 0 : pointer.current.y * 0.08;
    const targetY =
      (reducedMotion ? 0 : pointer.current.x * 0.1) + dragYaw.current;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      6,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      6,
      delta,
    );
  });

  return (
    <group ref={group} position={[0, -0.15, 0]} scale={1.15}>
      <mesh geometry={geometry} castShadow>
        <meshPhysicalMaterial
          color="#cfeaf2"
          roughness={mobileTier ? 0.3 : 0.18}
          metalness={0}
          transparent
          opacity={mobileTier ? 0.78 : 0.58}
          transmission={mobileTier ? 0 : 0.45}
          thickness={0.35}
          ior={1.4}
        />
      </mesh>

      <mesh position={[0, -0.05, 0]} scale={[0.88, 0.72, 0.88]}>
        <cylinderGeometry args={[0.42, 0.4, 1.05, 48]} />
        <meshPhysicalMaterial
          color="#5ec8e0"
          roughness={0.35}
          metalness={0}
          transparent
          opacity={mobileTier ? 0.45 : 0.55}
          transmission={mobileTier ? 0 : 0.2}
        />
      </mesh>

      <mesh position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.18, 32]} />
        <meshStandardMaterial color="#0B1F3A" roughness={0.45} metalness={0.1} />
      </mesh>

      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.455, 0.455, 0.42, 48, 1, true]} />
        <meshStandardMaterial
          map={labelTexture ?? undefined}
          color={labelTexture ? "#ffffff" : "#0B1F3A"}
          roughness={0.55}
          metalness={0}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.62, 0]} receiveShadow>
        <circleGeometry args={[0.55, 48]} />
        <meshStandardMaterial color="#0B1F3A" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}
