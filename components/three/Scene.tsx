"use client";

import { ContactShadows } from "@react-three/drei";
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
      <ambientLight intensity={0.85} />
      <directionalLight
        position={[3.5, 6, 4]}
        intensity={1.65}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-3, 2, -2]} intensity={0.7} color="#7EC8DB" />
      <pointLight position={[0, 2.2, 2.5]} intensity={0.45} color="#ffffff" />
      <Bottle
        reducedMotion={reducedMotion}
        mobileTier={mobileTier}
        pointer={pointer}
        dragYaw={dragYaw}
      />
      <ContactShadows
        position={[0, -0.62, 0]}
        opacity={0.35}
        scale={6}
        blur={2.4}
        far={3}
      />
    </>
  );
}
