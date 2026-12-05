"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from "three";
import { Scene } from "@/components/three/Scene";

type BottleCanvasProps = {
  reducedMotion: boolean;
  mobileTier: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  dragYaw: React.MutableRefObject<number>;
  onReady: () => void;
  active: boolean;
};

function ReadySignal({ onReady }: { onReady: () => void }) {
  const { gl } = useThree();

  useEffect(() => {
    // Let first Environment + transmission frames settle before reveal
    const id = window.setTimeout(onReady, 420);
    const onContextLost = (event: Event) => {
      event.preventDefault();
    };
    gl.domElement.addEventListener("webglcontextlost", onContextLost, false);
    return () => {
      window.clearTimeout(id);
      gl.domElement.removeEventListener("webglcontextlost", onContextLost);
    };
  }, [gl, onReady]);

  return null;
}

export function BottleCanvas({
  reducedMotion,
  mobileTier,
  pointer,
  dragYaw,
  onReady,
  active,
}: BottleCanvasProps) {
  return (
    <Canvas
      className="absolute inset-0"
      dpr={[1, mobileTier ? 1.5 : 2]}
      shadows={!mobileTier}
      camera={{ position: [0.72, 0.28, 3.05], fov: 28, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: mobileTier ? "default" : "high-performance",
      }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl, camera }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.setClearColor("#000000", 0);
        camera.lookAt(0, 0.15, 0);
      }}
      aria-hidden="true"
    >
      <ReadySignal onReady={onReady} />
      <Scene
        reducedMotion={reducedMotion}
        mobileTier={mobileTier}
        pointer={pointer}
        dragYaw={dragYaw}
      />
    </Canvas>
  );
}
