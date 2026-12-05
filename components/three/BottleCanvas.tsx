"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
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
    const id = window.setTimeout(onReady, 120);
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
      dpr={[1, mobileTier ? 1.25 : 1.5]}
      camera={{ position: [0.55, 0.35, 3.2], fov: 32 }}
      gl={{
        antialias: !mobileTier,
        alpha: true,
        powerPreference: "default",
      }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.setClearColor("#f4f6f5", 0);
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
