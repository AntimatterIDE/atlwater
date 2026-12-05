"use client";

import dynamic from "next/dynamic";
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
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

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
  const mq = window.matchMedia("(max-width: 768px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getMobileSnapshot() {
  const mq = window.matchMedia("(max-width: 768px)");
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

const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };

export function BottleStage({
  layout = "stage",
  tone = "light",
}: {
  layout?: "stage" | "plate";
  tone?: "light" | "dark";
}) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const dragYaw = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const [state, setState] = useState<StageState>("poster");
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(true);
  const [mode, setMode] = useState<"photo" | "spin">("photo");

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, springConfig);
  const springY = useSpring(rawY, springConfig);
  const rotateX = useTransform(springY, [-1, 1], [10, -10]);
  const rotateY = useTransform(springX, [-1, 1], [-14, 14]);
  const shiftX = useTransform(springX, [-1, 1], [-18, 18]);
  const shiftY = useTransform(springY, [-1, 1], [-10, 10]);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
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

  const allow3d = mounted && !reduceMotion && hasWebGL && !failed;
  const stageState: StageState = !allow3d
    ? "error"
    : state === "poster"
      ? mode === "spin"
        ? "loading"
        : "poster"
      : state;

  const onReady = useCallback(() => setState("ready"), []);
  const onError = useCallback(() => {
    setFailed(true);
    setState("error");
    setMode("photo");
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

  // Plate hero: track the whole window so the bottle moves even under copy.
  useEffect(() => {
    if (layout !== "plate" || reduceMotion) return;

    const onMove = (event: PointerEvent) => {
      if (!rootRef.current || !inView) return;
      const rect = rootRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      const clampedX = Math.max(-1, Math.min(1, x));
      const clampedY = Math.max(-1, Math.min(1, y));
      pointer.current = { x: clampedX, y: clampedY };
      rawX.set(clampedX);
      rawY.set(clampedY);
    };

    const onLeave = () => {
      pointer.current = { x: 0, y: 0 };
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
    };
  }, [layout, reduceMotion, inView, rawX, rawY]);

  const setPointerFromEvent = (event: {
    clientX: number;
    clientY: number;
  }) => {
    if (!rootRef.current || reduceMotion || layout === "plate") return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    const clampedX = Math.max(-1, Math.min(1, x));
    const clampedY = Math.max(-1, Math.min(1, y));
    pointer.current = { x: clampedX, y: clampedY };
    rawX.set(clampedX);
    rawY.set(clampedY);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    setPointerFromEvent(event);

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
    rawX.set(0);
    rawY.set(0);
  };

  const active =
    inView && tabVisible && mode === "spin" && stageState !== "error";
  const showCanvas = allow3d && mode === "spin";
  const livePhoto = mode === "photo" && !reduceMotion;

  return (
    <div
      ref={rootRef}
      className={
        layout === "plate"
          ? "relative h-full min-h-[58svh] w-full md:min-h-0"
          : "relative aspect-[3/4] w-full max-w-md lg:max-w-none"
      }
      onPointerMove={onPointerMove}
      onPointerDown={(event) => {
        if (mode === "spin") {
          dragging.current = true;
          lastX.current = event.clientX;
          rootRef.current?.setPointerCapture(event.pointerId);
        }
      }}
      onPointerUp={(event) => {
        dragging.current = false;
        rootRef.current?.releasePointerCapture(event.pointerId);
      }}
      onPointerLeave={() => {
        dragging.current = false;
        if (!reduceMotion) {
          pointer.current = { x: 0, y: 0 };
          rawX.set(0);
          rawY.set(0);
        }
      }}
      role="img"
      aria-label="North Georgia Natural Springs water bottle product visualization"
    >
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
          mode === "spin" && stageState === "ready" ? "opacity-0" : "opacity-100"
        }`}
        style={{ perspective: "1400px" }}
      >
        <motion.div
          className={`relative flex h-full w-full items-center justify-center ${
            layout === "plate" ? "" : "bottle-packshot"
          }`}
          animate={livePhoto ? { y: [0, -18, 0] } : undefined}
          transition={
            livePhoto
              ? { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
              : undefined
          }
        >
          <motion.div
            className="relative flex h-full w-full items-center justify-center will-change-transform"
            style={
              livePhoto
                ? {
                    rotateX,
                    rotateY,
                    x: shiftX,
                    y: shiftY,
                    transformStyle: "preserve-3d",
                    transformPerspective: 1400,
                  }
                : undefined
            }
          >
            {layout === "plate" ? (
              <div
                className={`pointer-events-none absolute bottom-[4%] left-1/2 h-[8%] w-[42%] -translate-x-1/2 rounded-[100%] blur-2xl ${
                  tone === "dark" ? "bg-aqua/25" : "bg-ink/25"
                }`}
                aria-hidden="true"
              />
            ) : null}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                layout === "plate"
                  ? "/posters/bottle-cutout.webp"
                  : "/posters/bottle-hero.jpg"
              }
              alt=""
              className={
                layout === "plate"
                  ? tone === "dark"
                    ? "relative z-[1] h-full w-full object-contain object-center drop-shadow-[0_30px_60px_rgba(126,200,219,0.22)]"
                    : "relative z-[1] h-full w-full object-contain object-center drop-shadow-[0_28px_50px_rgba(7,11,18,0.28)]"
                  : "h-full w-full object-contain"
              }
              decoding="async"
              draggable={false}
              onError={(event) => {
                const el = event.currentTarget;
                if (el.src.includes("bottle-cutout")) {
                  el.src = "/posters/bottle-hero.jpg";
                }
              }}
            />
          </motion.div>
        </motion.div>
      </div>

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

      {mode === "spin" && stageState === "loading" ? (
        <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-ice/70">
          Rendering product
        </p>
      ) : null}

      <div
        className={`absolute bottom-3 right-3 flex gap-2 ${layout === "plate" ? "hidden" : ""}`}
      >
        {allow3d ? (
          <button
            type="button"
            className="border border-ice/25 bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ice backdrop-blur-sm transition hover:border-ember/60 hover:text-white"
            onClick={() => {
              if (mode === "photo") {
                setState("poster");
                setMode("spin");
              } else {
                setMode("photo");
                resetOrientation();
              }
            }}
          >
            {mode === "photo" ? "3D Spin" : "Photo"}
          </button>
        ) : null}
        {mode === "spin" && stageState === "ready" ? (
          <button
            type="button"
            className="border border-ice/25 bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ice backdrop-blur-sm transition hover:border-ember/60 hover:text-white"
            onClick={resetOrientation}
          >
            Reset
          </button>
        ) : null}
      </div>

      <p className="sr-only">
        Interactive product visualization. Essential product information is
        available as text on this page. Packaging shown is provisional until
        approved product artwork is supplied.
      </p>
    </div>
  );
}
