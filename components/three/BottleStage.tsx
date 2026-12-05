"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useReducedMotion } from "motion/react";

const BottleCanvas = dynamic(
  () =>
    import("@/components/three/BottleCanvas").then((mod) => mod.BottleCanvas),
  { ssr: false },
);

type StageState = "poster" | "loading" | "ready" | "error";

class StageErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getMobileSnapshot() {
  const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
  const saveData =
    "connection" in navigator &&
    Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData,
    );
  return mq.matches || saveData;
}

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

function getVisibilitySnapshot() {
  return !document.hidden;
}

function subscribeWebGL(cb: () => void) {
  window.addEventListener("online", cb);
  return () => window.removeEventListener("online", cb);
}

function getWebGLSnapshot() {
  return supportsWebGL();
}

export function BottleStage() {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const dragYaw = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const [state, setState] = useState<StageState>("poster");
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(true);

  const mobileTier = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    () => false,
  );
  const tabVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true,
  );
  const hasWebGL = useSyncExternalStore(
    subscribeWebGL,
    getWebGLSnapshot,
    () => false,
  );

  const allow3d = !reduceMotion && hasWebGL && !failed;
  const stageState: StageState = !allow3d
    ? "error"
    : state === "poster"
      ? "loading"
      : state;

  const onReady = useCallback(() => setState("ready"), []);
  const onError = useCallback(() => {
    setFailed(true);
    setState("error");
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!rootRef.current || reduceMotion) return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointer.current = {
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    };

    if (dragging.current) {
      const delta = event.clientX - lastX.current;
      lastX.current = event.clientX;
      const next = dragYaw.current + delta * 0.005;
      dragYaw.current = Math.max(-0.6, Math.min(0.6, next));
    }
  };

  const resetOrientation = () => {
    dragYaw.current = 0;
    pointer.current = { x: 0, y: 0 };
  };

  const active = inView && tabVisible && stageState !== "error";
  const showCanvas = allow3d;

  return (
    <div
      ref={rootRef}
      className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-[var(--radius-control)] bg-stone-100 lg:max-w-none"
      onPointerMove={onPointerMove}
      onPointerDown={(event) => {
        dragging.current = true;
        lastX.current = event.clientX;
        rootRef.current?.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        dragging.current = false;
        rootRef.current?.releasePointerCapture(event.pointerId);
      }}
      onPointerLeave={() => {
        dragging.current = false;
        if (!reduceMotion) pointer.current = { x: 0, y: 0 };
      }}
      role="img"
      aria-label="Provisional three-dimensional rendering of a North Georgia Natural Springs water bottle"
    >
      <Image
        src="/posters/bottle-poster.svg"
        alt=""
        fill
        priority
        className={`object-cover transition-opacity duration-700 ${
          stageState === "ready" ? "opacity-0" : "opacity-100"
        }`}
        sizes="(max-width: 1024px) 90vw, 420px"
      />

      {showCanvas ? (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            stageState === "ready" ? "opacity-100" : "opacity-0"
          }`}
        >
          <StageErrorBoundary onError={onError}>
            <BottleCanvas
              reducedMotion={Boolean(reduceMotion)}
              mobileTier={mobileTier}
              pointer={pointer}
              dragYaw={dragYaw}
              onReady={onReady}
              active={active}
            />
          </StageErrorBoundary>
        </div>
      ) : null}

      {stageState === "loading" ? (
        <p className="pointer-events-none absolute bottom-4 left-4 rounded bg-white/80 px-2 py-1 text-xs text-mineral-600">
          Preparing product stage…
        </p>
      ) : null}

      {stageState === "ready" ? (
        <div className="absolute bottom-3 right-3 flex gap-2">
          <button
            type="button"
            className="rounded-[var(--radius-control)] bg-white/90 px-2 py-1 text-xs font-medium text-navy-900 shadow-sm"
            onClick={resetOrientation}
          >
            Reset view
          </button>
        </div>
      ) : null}

      <p className="sr-only">
        Interactive product visualization. Essential product information is
        available as text on this page. Packaging shown is provisional until
        approved product artwork is supplied.
      </p>
    </div>
  );
}
