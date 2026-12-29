/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";

/**
 * Interactive 3D mascot: a teddy bear with the Solar Flare flame as its head.
 * Three.js is loaded from a CDN the first time this component mounts, so no
 * npm install is needed. Drag to rotate; it spins by itself and pauses when
 * off-screen. Visitors who prefer reduced motion get a still, draggable model.
 */
const THREE_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

let threePromise: Promise<any> | null = null;
function loadThree(): Promise<any> {
  const w = window as any;
  if (w.THREE) return Promise.resolve(w.THREE);
  if (!threePromise) {
    threePromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = THREE_URL;
      s.async = true;
      s.onload = () => resolve(w.THREE);
      s.onerror = () => {
        threePromise = null;
        reject(new Error("Could not load Three.js"));
      };
      document.head.appendChild(s);
    });
  }
  return threePromise;
}

export default function MascotBear({ height = 460 }: { height?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [spinning, setSpinning] = useState(true);
  const spinRef = useRef(true);
  const drawRef = useRef<() => void>(() => {});
  const startRef = useRef<() => void>(() => {});

  useEffect(() => {
    spinRef.current = spinning;
    if (spinning) startRef.current();
    else drawRef.current();
  }, [spinning]);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    loadThree()
      .then((THREE) => {
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) {
          spinRef.current = false;
          setSpinning(false);
        }

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.set(0, 0.6, 12);
        camera.lookAt(0, 0.3, 0);

        scene.add(new THREE.HemisphereLight(0xffffff, 0x555566, 0.9));
        const key = new THREE.DirectionalLight(0xffffff, 0.9);
        key.position.set(4, 6, 8);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xff8a33, 0.5);
        rim.position.set(-6, 2, -5);
        scene.add(rim);

        const mat = (c: number, rough = 0.75) =>
          new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0.05, side: THREE.DoubleSide });
        const charcoal = mat(0x2d2d33);
        const orange = mat(0xff6a00, 0.55);
        const gold = mat(0xffb800, 0.5);
        const dark = mat(0x101012, 0.9);
        const jersey = mat(0x17171a, 0.85);
        const mouthMat = mat(0x6e1a10, 0.8);
        const tongueMat = mat(0xe8503a, 0.7);
        const eyeMat = new THREE.MeshStandardMaterial({
          color: 0xffe14d, emissive: 0xffc400, emissiveIntensity: 0.9, roughness: 0.4,
        });

        const root = new THREE.Group();
        scene.add(root);

        const ball = (m: any, r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => {
          const g = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 32), m);
          g.position.set(x, y, z);
          g.scale.set(sx, sy, sz);
          root.add(g);
          return g;
        };

        ball(charcoal, 1.35, 0, -1.25, 0, 1, 1.12, 0.88);
        ball(charcoal, 0.5, -1.55, -0.85, 0.1, 1, 1.35, 1).rotation.z = -0.5;
        ball(charcoal, 0.5, 1.55, -0.85, 0.1, 1, 1.35, 1).rotation.z = 0.5;
        ball(orange, 0.34, -1.85, -1.5, 0.15);
        ball(orange, 0.34, 1.85, -1.5, 0.15);
        ball(charcoal, 0.62, -0.78, -2.65, 0.35, 1, 0.9, 1.15);
        ball(charcoal, 0.62, 0.78, -2.65, 0.35, 1, 0.9, 1.15);
        ball(orange, 0.34, -0.78, -2.72, 0.95, 1, 0.8, 0.5);
        ball(orange, 0.34, 0.78, -2.72, 0.95, 1, 0.8, 0.5);
        ball(orange, 0.28, 0, -2.0, -1.1);

        const jTheta = 2.3;
        const shirt = new THREE.Mesh(
          new THREE.SphereGeometry(1.42, 48, 36, 0, Math.PI * 2, 0, jTheta),
          jersey,
        );
        shirt.position.set(0, -1.25, 0);
        shirt.scale.set(1, 1.12, 0.9);
        root.add(shirt);
        const hem = new THREE.Mesh(
          new THREE.TorusGeometry(1.42 * Math.sin(jTheta), 0.07, 12, 64),
          orange,
        );
        hem.rotation.x = Math.PI / 2;
        hem.position.y = -1.25 + 1.42 * Math.cos(jTheta) * 1.12;
        hem.scale.set(1, 0.9, 1);
        root.add(hem);
        const sleeveL = ball(jersey, 0.58, -1.5, -0.55, 0.1, 1, 0.85, 1.05);
        sleeveL.rotation.z = -0.5;
        const sleeveR = ball(jersey, 0.58, 1.5, -0.55, 0.1, 1, 0.85, 1.05);
        sleeveR.rotation.z = 0.5;
        const cuffL = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 10, 40), orange);
        cuffL.position.set(-1.62, -0.98, 0.1);
        cuffL.rotation.set(Math.PI / 2, 0, -0.5);
        root.add(cuffL);
        const cuffR = cuffL.clone();
        cuffR.position.x = 1.62;
        cuffR.rotation.z = 0.5;
        root.add(cuffR);

        const label = (lines: { text: string; size: number; color: string; y: number }[]) => {
          const c = document.createElement("canvas");
          c.width = 512;
          c.height = 512;
          const g = c.getContext("2d")!;
          g.textAlign = "center";
          g.textBaseline = "middle";
          lines.forEach((l) => {
            g.fillStyle = l.color;
            g.font = `900 ${l.size}px Impact, "Arial Narrow", Arial, sans-serif`;
            g.fillText(l.text, 256, l.y);
          });
          const t = new THREE.CanvasTexture(c);
          t.anisotropy = 4;
          return new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.FrontSide });
        };
        const chest = new THREE.Mesh(
          new THREE.PlaneGeometry(0.95, 0.95),
          label([
            { text: "SF", size: 300, color: "#FF6A00", y: 230 },
            { text: "SOLAR FLARE", size: 60, color: "#FFB800", y: 420 },
          ]),
        );
        chest.position.set(0, -0.82, 1.23);
        chest.rotation.x = -0.12;
        root.add(chest);
        const back = new THREE.Mesh(
          new THREE.PlaneGeometry(1.5, 1.5),
          label([
            { text: "FLARE", size: 110, color: "#FFFFFF", y: 120 },
            { text: "10", size: 330, color: "#FFB800", y: 330 },
          ]),
        );
        back.position.set(0, -1.1, -1.2);
        back.rotation.y = Math.PI;
        root.add(back);

        const head = new THREE.Group();
        head.position.set(0, 0.55, 0);
        head.scale.setScalar(0.95);
        root.add(head);

        const s = new THREE.Shape();
        s.moveTo(0, -1.2);
        s.bezierCurveTo(0.95, -1.2, 1.35, -0.45, 1.18, 0.25);
        s.bezierCurveTo(1.1, 0.65, 0.85, 0.8, 0.8, 1.3);
        s.bezierCurveTo(0.6, 1.0, 0.5, 0.8, 0.4, 0.65);
        s.bezierCurveTo(0.5, 1.25, 0.3, 1.75, 0.05, 2.25);
        s.bezierCurveTo(-0.15, 1.75, -0.3, 1.5, -0.45, 1.3);
        s.bezierCurveTo(-0.5, 1.05, -0.7, 1.1, -0.85, 0.95);
        s.bezierCurveTo(-1.2, 0.6, -1.35, 0.1, -1.18, -0.3);
        s.bezierCurveTo(-1.0, -0.9, -0.6, -1.2, 0, -1.2);
        const outer = new THREE.Mesh(
          new THREE.ExtrudeGeometry(s, { depth: 0.7, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.09, bevelSegments: 4, curveSegments: 24 }),
          orange,
        );
        outer.position.z = -0.35;
        head.add(outer);
        const inner = new THREE.Mesh(
          new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 24 }),
          gold,
        );
        inner.scale.set(0.7, 0.6, 1);
        inner.position.set(0, 0.42, 0.5);
        head.add(inner);

        const face = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 32), dark);
        face.scale.set(0.84, 0.78, 0.16);
        face.position.set(0, -0.4, 0.62);
        head.add(face);

        const eye = (side: number) => {
          const sh = new THREE.Shape();
          sh.moveTo(-0.3, 0.1);
          sh.lineTo(0.3, -0.12);
          sh.lineTo(0.18, 0.12);
          sh.lineTo(-0.1, 0.2);
          sh.lineTo(-0.3, 0.1);
          const e = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false }), eyeMat);
          e.position.set(0.4 * side, -0.14, 0.8);
          e.scale.x = side;
          e.rotation.z = side * 0.1;
          head.add(e);
        };
        eye(-1);
        eye(1);

        const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.46, 40, Math.PI, Math.PI), mouthMat);
        mouth.position.set(0, -0.52, 0.8);
        head.add(mouth);
        const tongue = new THREE.Mesh(new THREE.CircleGeometry(0.2, 28, Math.PI, Math.PI), tongueMat);
        tongue.position.set(0, -0.84, 0.805);
        tongue.scale.y = 1.1;
        head.add(tongue);
        const smile = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 12, 48, Math.PI), gold);
        smile.rotation.z = Math.PI;
        smile.position.set(0, -0.52, 0.81);
        head.add(smile);
        const capL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), gold);
        capL.position.set(-0.46, -0.52, 0.81);
        head.add(capL);
        const capR = capL.clone();
        capR.position.x = 0.46;
        head.add(capR);
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 16), orange);
        nose.position.set(0, -0.3, 0.82);
        nose.scale.set(1.3, 0.8, 0.7);
        head.add(nose);

        const resize = () => {
          const w = canvas.clientWidth;
          const h = canvas.clientHeight;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        window.addEventListener("resize", resize);
        resize();

        let rotY = -0.35;
        let rotX = 0.06;
        let dragging = false;
        let visible = true;
        let lx = 0;
        let ly = 0;
        let raf = 0;
        let running = false;

        const draw = () => {
          root.rotation.y = rotY;
          root.rotation.x = rotX;
          root.position.y = 0.45;
          renderer.render(scene, camera);
        };
        const tick = () => {
          if (cancelled) return;
          if ((!spinRef.current && !dragging) || !visible) {
            running = false;
            draw();
            return;
          }
          if (spinRef.current && !dragging) rotY += 0.008;
          draw();
          raf = requestAnimationFrame(tick);
        };
        const start = () => {
          if (running) return;
          running = true;
          raf = requestAnimationFrame(tick);
        };
        drawRef.current = draw;
        startRef.current = start;

        const down = (e: PointerEvent) => {
          dragging = true;
          lx = e.clientX;
          ly = e.clientY;
          canvas.setPointerCapture(e.pointerId);
          canvas.style.cursor = "grabbing";
        };
        const up = () => {
          dragging = false;
          canvas.style.cursor = "grab";
        };
        const move = (e: PointerEvent) => {
          if (!dragging) return;
          rotY += (e.clientX - lx) * 0.01;
          rotX = Math.max(-0.5, Math.min(0.5, rotX + (e.clientY - ly) * 0.005));
          lx = e.clientX;
          ly = e.clientY;
          if (!spinRef.current) draw();
        };
        canvas.addEventListener("pointerdown", down);
        canvas.addEventListener("pointerup", up);
        canvas.addEventListener("pointermove", move);

        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
        });
        io.observe(canvas);

        draw();
        if (spinRef.current) start();

        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          window.removeEventListener("resize", resize);
          canvas.removeEventListener("pointerdown", down);
          canvas.removeEventListener("pointerup", up);
          canvas.removeEventListener("pointermove", move);
          scene.traverse((o: any) => {
            if (o.geometry) o.geometry.dispose();
          });
          renderer.dispose();
        };
      })
      .catch(() => setFailed(true));

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  if (failed) return null;

  return (
    <div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="3D model of the Solar Flare mascot: a teddy bear with a flame-shaped head, a big smile and a black Solar Flare jersey"
        style={{ width: "100%", height, display: "block", touchAction: "none", cursor: "grab" }}
      />
      <div className="flex items-center justify-between gap-3 px-1 pt-2">
        <span className="text-[13px]" style={{ color: "#5a5a60" }}>
          Drag to rotate
        </span>
        <button
          onClick={() => setSpinning((v) => !v)}
          aria-pressed={spinning}
          className="px-4 py-1.5 font-condensed font-black text-[14px] tracking-[0.1em] uppercase hover:bg-[#0e0e10] hover:text-white transition-colors duration-200"
          style={{ border: "2px solid #0e0e10", color: "#0e0e10" }}
        >
          {spinning ? "Pause spin" : "Start spin"}
        </button>
      </div>
    </div>
  );
}
