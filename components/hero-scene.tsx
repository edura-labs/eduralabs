"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

type ProgressRef = React.RefObject<number> | { current: number };

export type HeroSceneProps = {
  /** 0 = loosely scattered, 1 = assembled. Read every frame; mutate `.current`, no re-render needed. */
  progress: ProgressRef;
  /** Colour of the single accent block. */
  accent: string;
  /** Page surface colour; the other blocks use it so they read as clay. */
  surface: string;
  /** Optional tiny "kiln" spark tile (one small block). Omit to hide. */
  spark?: string;
  className?: string;
  /** Called once if the device renders this scene too slowly; the hero then shows the static picture. */
  onSlow?: () => void;
};

type Block = {
  size: [number, number, number];
  /** assembled position */
  to: [number, number, number];
  /** scattered position + rotation */
  from: [number, number, number];
  rot: [number, number, number];
  accent?: boolean;
  spark?: boolean;
  /** idle float phase */
  phase: number;
};

const G = 0.045; // gap between assembled blocks

// Assembled: a calm stepped form — base slab, cube + two half-blocks (one accent),
// a bridging top slab, a small cap cube and a loose outrider cube.
const BLOCKS: Block[] = [
  { size: [2.2 - G, 0.5 - G, 1.1 - G], to: [0, 0.25, 0], from: [-0.5, 0.05, 0.3], rot: [0.05, -0.35, 0.08], phase: 0.0 },
  { size: [1.05 - G, 1.0 - G, 1.05 - G], to: [-0.56, 1.0, 0], from: [-2.1, 1.25, -0.5], rot: [0.4, 0.5, -0.25], phase: 1.3 },
  { size: [1.05 - G, 0.5 - G, 1.05 - G], to: [0.56, 0.75, 0], from: [1.85, 0.6, 0.6], rot: [-0.3, 0.6, 0.2], phase: 2.1 },
  { size: [1.05 - G, 0.5 - G, 1.05 - G], to: [0.56, 1.25, 0], from: [0.55, 1.55, -1.3], rot: [0.35, -0.5, 0.3], phase: 3.4 },
  { size: [2.2 - G, 0.5 - G, 1.1 - G], to: [0, 1.75, 0], from: [-0.5, 2.25, -0.9], rot: [-0.2, 0.3, -0.18], phase: 4.2 },
  { size: [0.55 - G, 0.55 - G, 0.55 - G], to: [-0.6, 2.275, 0.12], from: [-1.85, 2.2, 0.8], rot: [0.7, 0.4, 0.5], phase: 5.0 },
  // the glaze tile, pressed with the dimple, crowning the form
  { size: [0.8 - G, 0.34 - G, 0.8 - G], to: [0.55, 2.17, 0.05], from: [1.55, 2.4, 0.4], rot: [0.55, -0.35, 0.4], phase: 3.0, accent: true },
  { size: [0.55 - G, 0.55 - G, 0.55 - G], to: [1.5, 0.275, 0.35], from: [2.35, 1.6, 0.1], rot: [-0.5, -0.7, 0.4], phase: 0.7 },
  { size: [0.3 - G, 0.3 - G, 0.3 - G], to: [1.5, 0.7, 0.35], from: [0.9, 2.75, 0.9], rot: [0.6, 0.9, -0.4], phase: 2.7, spark: true },
];
const ACCENT_TOP = 0.34 - G; // accent block height, for the dimple

const Y_OFFSET = -1.15; // centre the assembled form vertically

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10); // smootherstep

function Blocks({ progress, accent, surface, spark }: Omit<HeroSceneProps, "className">) {
  const layout = useRef<THREE.Group>(null);
  const floor = useRef<THREE.Mesh>(null);
  // One baked soft shadow (radial gradient) — no extra render passes, unlike ContactShadows.
  const shadowTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d")!;
    // shadow tint = the page surface pushed toward ink (no raw colours; follows light/dark tokens)
    const tint = new THREE.Color(surface).multiplyScalar(0.18);
    const rgb = `${Math.round(tint.r * 255)},${Math.round(tint.g * 255)},${Math.round(tint.b * 255)}`;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, `rgba(${rgb},0.55)`);
    g.addColorStop(0.45, `rgba(${rgb},0.32)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [surface]);
  useEffect(() => () => shadowTex.dispose(), [shadowTex]);
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const smoothed = useRef(progress.current ?? 0);
  const finePointer = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    [],
  );

  const data = useMemo(
    () =>
      BLOCKS.map((b) => ({
        from: new THREE.Vector3(b.from[0], b.from[1] + Y_OFFSET, b.from[2]),
        to: new THREE.Vector3(b.to[0], b.to[1] + Y_OFFSET, b.to[2]),
        qFrom: new THREE.Quaternion().setFromEuler(new THREE.Euler(...b.rot)),
        qTo: new THREE.Quaternion(),
      })),
    [],
  );
  const dimple = useMemo(() => new THREE.Color(accent).multiplyScalar(0.62).getStyle(), [accent]);
  const size = useThree((s) => s.size);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 20);
    // critically-damped-ish follow so scroll jumps never snap
    const target = clamp01(progress.current ?? 0);
    smoothed.current += (target - smoothed.current) * (1 - Math.exp(-dt * 6));
    const p = smoothed.current;
    const t = state.clock.elapsedTime;
    const n = data.length;
    const stagger = 0.07;
    const span = 1 - stagger * (n - 1);

    for (let i = 0; i < n; i++) {
      const m = meshes.current[i];
      if (!m) continue;
      const d = data[i];
      const k = ease(clamp01((p - i * stagger) / span));
      const idle = 1 - 0.85 * k; // float settles as it assembles
      m.position.lerpVectors(d.from, d.to, k);
      m.position.y += Math.sin(t * 0.6 + BLOCKS[i].phase) * 0.07 * idle;
      m.quaternion.slerpQuaternions(d.qFrom, d.qTo, k);
      m.rotateY(Math.sin(t * 0.35 + BLOCKS[i].phase) * 0.05 * idle);
    }

    const fm = floor.current;
    if (fm) {
      // shadow tightens and darkens as blocks come down to rest
      (fm.material as THREE.MeshBasicMaterial).opacity = 0.2 + 0.45 * p;
      fm.scale.set(1.3 - 0.3 * p, 1.3 - 0.3 * p, 1);
    }
    const g = group.current;
    const l = layout.current;
    if (g && l) {
      // Composition: big and pushed right on wide screens (text sits left); big and centred in its own band on portrait.
      const aspect = size.width / Math.max(1, size.height);
      const wide = aspect >= 1.1;
      const vp = state.viewport.getCurrentViewport(state.camera, [0, 0, 0]);
      l.position.x = wide ? vp.width * 0.27 : 0;
      l.position.y = wide ? vp.height * 0.02 : -vp.height * 0.04;
      l.scale.setScalar(wide ? Math.min(1.05, vp.width / 8.6) : Math.min(0.95, vp.width / 3.6));
      const px = finePointer ? state.pointer.x : 0;
      const py = finePointer ? state.pointer.y : 0;
      const baseY = -0.55 + p * 0.25; // slow quarter-turn settle as it assembles
      const f = 1 - Math.exp(-dt * 2.5);
      g.rotation.y += (baseY + px * 0.12 - g.rotation.y) * f;
      g.rotation.x += (-py * 0.06 - g.rotation.x) * f;
    }
  });

  return (
    <group ref={layout}>
    <group ref={group}>
      {BLOCKS.map((b, i) => (b.spark && !spark ? null : (
        <RoundedBox
          key={i}
          ref={(el) => {
            meshes.current[i] = el;
          }}
          args={b.size}
          radius={Math.min(...b.size) * 0.26}
          smoothness={4}
          bevelSegments={4}
        >
          {b.accent ? (
            <meshStandardMaterial color={accent} roughness={0.55} metalness={0} />
          ) : b.spark ? (
            <meshStandardMaterial color={spark} roughness={0.6} metalness={0} />
          ) : (
            <meshStandardMaterial color={surface} roughness={0.92} metalness={0} />
          )}
          {b.accent && (
            // "the dimple": a shallow round press on the top face (no CSG — a darker inset disc)
            <mesh position={[0, ACCENT_TOP / 2 - 0.006, 0]}>
              <cylinderGeometry args={[0.2, 0.185, 0.02, 40]} />
              <meshStandardMaterial color={dimple} roughness={0.7} metalness={0} />
            </mesh>
          )}
        </RoundedBox>
      )))}
      <mesh ref={floor} rotation-x={-Math.PI / 2} position={[0.34, Y_OFFSET - 0.004, 0.04]} renderOrder={-1}>
        <planeGeometry args={[3.9, 2.1]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
    </group>
  );
}

function CameraAim() {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    camera.lookAt(0, 0, 0);
  }, [camera]);
  return null;
}

/**
 * Measures real rendering speed instead of guessing from the core count (iPhones report 2 cores
 * whatever they have, and Brave randomises it). Skips the first frames (shader compile), then
 * averages 60 rendered frames; under ~28 fps the device is too slow and the static picture takes over.
 */
function PerfProbe({ onSlow }: { onSlow?: () => void }) {
  const n = useRef(0);
  const total = useRef(0);
  useFrame((_, delta) => {
    if (!onSlow || n.current > 75) return;
    n.current++;
    if (n.current <= 15) return;
    total.current += Math.min(delta, 0.25); // a resumed tab can report one huge delta
    if (n.current === 75 && total.current / 60 > 1 / 28) onSlow();
  });
  return null;
}

export default function HeroScene({ progress, accent, surface, spark, className, onSlow }: HeroSceneProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", width: "100%", height: "100%" }}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        flat
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        camera={{ position: [5.2, 3.6, 7.4], fov: 30, near: 0.1, far: 50 }}
        style={{ background: "transparent" }}
        aria-hidden
      >
        <CameraAim />
        <PerfProbe onSlow={onSlow} />
        {/* flat (no tone mapping) keeps the putty true to the page colour; intensities are ×π-scaled */}
        <hemisphereLight args={["white", surface, 0.95]} />
        <ambientLight intensity={1.05} />
        <directionalLight position={[-2.5, 6, 4]} intensity={1.45} />
        <directionalLight position={[5, 1.5, 2]} intensity={0.3} />
        <Blocks progress={progress} accent={accent} surface={surface} spark={spark} />
      </Canvas>
    </div>
  );
}
