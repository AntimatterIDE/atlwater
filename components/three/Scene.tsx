"use client";

import {
  ContactShadows,
  Environment,
  Lightformer,
} from "@react-three/drei";
import { Bottle } from "@/components/three/Bottle";

type SceneProps = {
  reducedMotion: boolean;
  mobileTier: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  dragYaw: React.MutableRefObject<number>;
};

export function Scene({
  reducedMotion,
  mobileTier,
  pointer,
  dragYaw,
}: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.18} />
      <directionalLight
        position={[3.4, 5.8, 3.6]}
        intensity={1.55}
        castShadow={!mobileTier}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />
      <directionalLight
        position={[-3.6, 2.4, -2]}
        intensity={0.65}
        color="#9fd4e6"
      />
      <spotLight
        position={[0.2, 4.4, 2.4]}
        angle={0.42}
        penumbra={0.85}
        intensity={1.25}
        color="#ffffff"
      />

      {/* Opaque backplate — glass transmission needs something to refract */}
      <mesh position={[0, 0.2, -1.35]} receiveShadow>
        <circleGeometry args={[1.55, 64]} />
        <meshStandardMaterial
          color="#0d1c2c"
          roughness={0.92}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[0, 0.35, -1.34]}>
        <circleGeometry args={[1.05, 64]} />
        <meshStandardMaterial
          color="#16324a"
          roughness={0.85}
          metalness={0.08}
          transparent
          opacity={0.85}
        />
      </mesh>

      <Environment
        background={false}
        resolution={mobileTier ? 128 : 256}
        environmentIntensity={1.05}
      >
        <group rotation={[-Math.PI / 3.2, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={4}
            position={[0, 5.5, 0]}
            scale={[14, 3.5, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[-5.5, 1.6, -1]}
            scale={[4.5, 7, 1]}
            color="#d7eef7"
          />
          <Lightformer
            form="rect"
            intensity={2.8}
            position={[5.5, 1.3, 0.5]}
            scale={[4.5, 7, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            position={[0, 0.4, 5.5]}
            scale={[9, 3.5, 1]}
            color="#f4fbff"
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            position={[0, 2.2, -4.5]}
            scale={5.5}
            color="#7ec8db"
          />
        </group>
      </Environment>

      <Bottle
        reducedMotion={reducedMotion}
        mobileTier={mobileTier}
        pointer={pointer}
        dragYaw={dragYaw}
      />

      <ContactShadows
        position={[0, -0.78, 0]}
        opacity={0.55}
        scale={8}
        blur={2.6}
        far={4}
        resolution={mobileTier ? 512 : 1024}
        color="#02080f"
      />
    </>
  );
}
