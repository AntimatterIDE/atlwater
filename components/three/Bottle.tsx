"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import * as THREE from "three";

type BottleProps = {
  reducedMotion?: boolean;
  mobileTier?: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  dragYaw: React.MutableRefObject<number>;
};

/** Smooth Catmull-Rom profile → dense lathe (photographic PET silhouette). */
function createLatheFromProfile(
  profile: Array<[number, number]>,
  segments: number,
) {
  const curve = new THREE.CatmullRomCurve3(
    profile.map(([r, y]) => new THREE.Vector3(r, y, 0)),
  );
  const samples = curve.getPoints(80).map((p) => new THREE.Vector2(p.x, p.y));
  const geometry = new THREE.LatheGeometry(samples, segments);
  geometry.computeVertexNormals();
  return geometry;
}

function createLabelTexture() {
  if (typeof document === "undefined") return null;

  const w = 1024;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const field = ctx.createLinearGradient(0, 0, w, 0);
  field.addColorStop(0, "#071525");
  field.addColorStop(0.35, "#0c243f");
  field.addColorStop(0.5, "#143a5c");
  field.addColorStop(0.65, "#0c243f");
  field.addColorStop(1, "#071525");
  ctx.fillStyle = field;
  ctx.fillRect(0, 0, w, h);

  const vignette = ctx.createRadialGradient(
    w / 2,
    h / 2,
    60,
    w / 2,
    h / 2,
    640,
  );
  vignette.addColorStop(0, "rgba(255,255,255,0.05)");
  vignette.addColorStop(1, "rgba(0,0,0,0.4)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#c45a2c";
  ctx.fillRect(0, 0, w, 18);
  ctx.fillRect(0, h - 18, w, 18);

  ctx.strokeStyle = "rgba(148, 201, 220, 0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110, 48);
  ctx.lineTo(w - 110, 48);
  ctx.moveTo(110, h - 48);
  ctx.lineTo(w - 110, h - 48);
  ctx.stroke();

  ctx.strokeStyle = "#7ec8db";
  ctx.lineWidth = 3.5;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(300, 290);
  ctx.lineTo(410, 210);
  ctx.lineTo(500, 268);
  ctx.lineTo(600, 178);
  ctx.lineTo(724, 290);
  ctx.stroke();

  ctx.fillStyle = "#f4f7f8";
  ctx.textAlign = "center";
  ctx.font = "600 56px Georgia, 'Times New Roman', serif";
  ctx.fillText("NORTH GEORGIA", w / 2, 380);

  ctx.fillStyle = "#7ec8db";
  ctx.font = "500 26px Arial, Helvetica, sans-serif";
  ctx.fillText("N A T U R A L   S P R I N G S", w / 2, 430);

  ctx.strokeStyle = "rgba(196, 90, 44, 0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(350, 468);
  ctx.lineTo(674, 468);
  ctx.stroke();

  ctx.fillStyle = "#e8eef2";
  ctx.font = "400 24px Arial, Helvetica, sans-serif";
  ctx.fillText("NATURAL SPRING WATER", w / 2, 520);

  ctx.fillStyle = "rgba(232, 238, 242, 0.7)";
  ctx.font = "500 18px Arial, Helvetica, sans-serif";
  ctx.fillText("CHATSWORTH, GEORGIA", w / 2, 568);

  ctx.fillStyle = "rgba(126, 200, 219, 0.5)";
  ctx.font = "500 14px Arial, Helvetica, sans-serif";
  ctx.fillText("SOURCE TO CERTAINTY", w / 2, 630);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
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
  const liquidRef = useRef<Mesh>(null);
  const segments = mobileTier ? 72 : 128;

  const shellGeometry = useMemo(
    () =>
      createLatheFromProfile(
        [
          [0.0, -0.68],
          [0.1, -0.68],
          [0.26, -0.66],
          [0.34, -0.58],
          [0.39, -0.42],
          [0.415, -0.18],
          [0.425, 0.08],
          [0.422, 0.38],
          [0.41, 0.62],
          [0.38, 0.82],
          [0.3, 0.98],
          [0.2, 1.1],
          [0.148, 1.2],
          [0.138, 1.34],
          [0.142, 1.42],
          [0.165, 1.45],
          [0.165, 1.48],
          [0.12, 1.48],
          [0.0, 1.48],
        ],
        segments,
      ),
    [segments],
  );

  const liquidGeometry = useMemo(
    () =>
      createLatheFromProfile(
        [
          [0.0, -0.58],
          [0.08, -0.58],
          [0.22, -0.56],
          [0.3, -0.48],
          [0.35, -0.32],
          [0.375, -0.1],
          [0.385, 0.12],
          [0.38, 0.4],
          [0.365, 0.62],
          [0.33, 0.78],
          [0.24, 0.9],
          [0.14, 0.98],
          [0.0, 0.98],
        ],
        Math.max(48, Math.floor(segments / 2)),
      ),
    [segments],
  );

  const labelTexture = useMemo(() => createLabelTexture(), []);

  useFrame((state, delta) => {
    if (!group.current) return;

    const idle = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    const targetX = reducedMotion ? 0 : pointer.current.y * 0.1;
    const targetY =
      (reducedMotion ? 0 : pointer.current.x * 0.14) + dragYaw.current + idle;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      5,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      5,
      delta,
    );

    if (liquidRef.current && !reducedMotion) {
      liquidRef.current.position.y =
        -0.02 + Math.sin(state.clock.elapsedTime * 1.2) * 0.004;
    }
  });

  const roughness = mobileTier ? 0.1 : 0.035;

  return (
    <group ref={group} position={[0, -0.12, 0]} scale={1.12}>
      {/* Clear PET shell — physical transmission + env reflections */}
      <mesh geometry={shellGeometry} castShadow>
        <meshPhysicalMaterial
          color="#f7fcff"
          metalness={0}
          roughness={roughness}
          transmission={1}
          thickness={0.7}
          ior={1.46}
          clearcoat={1}
          clearcoatRoughness={0.06}
          specularIntensity={1}
          attenuationColor="#8ec9dc"
          attenuationDistance={1.15}
          envMapIntensity={1.55}
        />
      </mesh>

      {/* Spring water volume */}
      <mesh ref={liquidRef} geometry={liquidGeometry} position={[0, -0.02, 0]}>
        <meshPhysicalMaterial
          color="#2a97b8"
          metalness={0}
          roughness={0.2}
          transparent
          opacity={0.82}
          thickness={1}
          ior={1.33}
          attenuationColor="#176c8a"
          attenuationDistance={0.7}
          envMapIntensity={0.35}
        />
      </mesh>

      {/* Meniscus */}
      <mesh position={[0, 0.96, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.125, 48]} />
        <meshPhysicalMaterial
          color="#9fdbeb"
          metalness={0}
          roughness={0.04}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Cap */}
      <group position={[0, 1.53, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.175, 0.175, 0.16, 48]} />
          <meshStandardMaterial
            color="#0a1c33"
            roughness={0.32}
            metalness={0.18}
          />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.168, 0.168, 0.03, 48]} />
          <meshStandardMaterial
            color="#143255"
            roughness={0.22}
            metalness={0.28}
          />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <torusGeometry args={[0.176, 0.008, 8, 48]} />
          <meshStandardMaterial
            color="#06101c"
            roughness={0.5}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Neck ring */}
      <mesh position={[0, 1.36, 0]}>
        <torusGeometry args={[0.148, 0.012, 12, 48]} />
        <meshStandardMaterial
          color="#d7e8ef"
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>

      {/* Wrap label */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.429, 0.429, 0.52, 64, 1, true]} />
        <meshStandardMaterial
          map={labelTexture ?? undefined}
          color={labelTexture ? "#ffffff" : "#0B1F3A"}
          roughness={0.52}
          metalness={0.05}
          side={THREE.DoubleSide}
          envMapIntensity={0.45}
        />
      </mesh>
    </group>
  );
}
