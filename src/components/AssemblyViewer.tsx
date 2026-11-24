"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import styles from "./AssemblyViewer.module.css";

const detailViews: Record<string, [string, string]> = {
  "bwb-vtol": ["Internal structure", "Payload bay"],
  "vtol-plane": ["Tilt mechanism", "V-tail assembly"],
  "thrust-stand": ["Measurement linkage", "Pivot and motor mount"],
  vayu: ["Lift rotors", "Control surfaces"],
  trinetra: ["Battery cartridges", "Tip propulsion pods"],
  "mach-x": ["Arms and hub", "Propulsion assemblies"],
};

export default function AssemblyViewer({
  model,
  title,
  preview,
}: {
  model: string;
  title: string;
  preview?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("assembled");
  const [frame, setFrame] = useState(0);
  const [zoom, setZoom] = useState(false);
  const drag = useRef<{ x: number; frame: number } | null>(null);
  const rotate = (step: number) =>
    setFrame((f) => ((f < 24 ? f : 0) + step + 24) % 24);
  const preset = ["Front", "Side", "Top"][frame - 24];
  const angle = preset ?? `${frame * 15}°`;
  const views = [
    ["assembled", "Assembled"],
    ["exploded", "Exploded"],
    ...detailViews[model].map((name, i) => [`detail-${i + 1}`, name]),
  ];
  const label = views.find(([value]) => value === mode)?.[1];
  return (
    <section className={styles.viewer} aria-label={`${title} assembly viewer`}>
      <div className={styles.header}>
        <h2>Interactive 3D assembly</h2>
        {open && <button onClick={() => setOpen(false)}>Close viewer</button>}
      </div>
      {!open ? (
        <button
          className={styles.preview}
          onClick={() => setOpen(true)}
          aria-label={`Explore ${title} interactive 360-degree and exploded CAD assembly`}
        >
          {preview ?? (
            <Image
              src={`/projects/portfolio/${model}.webp`}
              width={1000}
              height={624}
              alt={`${title} studio render`}
            />
          )}
          <span>⟳ Inspect 360° &amp; exploded CAD</span>
        </button>
      ) : (
        <>
          <div
            className={styles.stage}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              drag.current = { x: e.clientX, frame: frame < 24 ? frame : 0 };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!drag.current) return;
              const delta = Math.round((e.clientX - drag.current.x) / 14);
              setFrame((((drag.current.frame + delta) % 24) + 24) % 24);
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
          >
            <div
              className={styles.frame}
              role="img"
              aria-label={`${title}, ${label}, ${angle}`}
              style={{
                backgroundImage: `url(/projects/assembly-views/${model}/${mode}.webp)`,
                backgroundPosition: `${(frame % 6) * 20}% ${Math.floor(frame / 6) * 25}%`,
                transform: zoom ? "scale(1.4)" : undefined,
              }}
            />
          </div>
          <div className={styles.controls}>
            <label>
              Assembly view
              <select value={mode} onChange={(e) => setMode(e.target.value)}>
                {views.map(([value, name]) => (
                  <option key={value} value={value}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <div className={styles.tools}>
              <button onClick={() => rotate(-1)} aria-label="Rotate left">
                ←
              </button>
              <button onClick={() => rotate(1)} aria-label="Rotate right">
                →
              </button>
              {["Front", "Side", "Top"].map((v, i) => (
                <button
                  key={v}
                  aria-pressed={frame === 24 + i}
                  onClick={() => setFrame(24 + i)}
                >
                  {v}
                </button>
              ))}
              <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
                Zoom
              </button>
              <button
                onClick={() => {
                  setFrame(0);
                  setMode("assembled");
                  setZoom(false);
                }}
              >
                Reset
              </button>
            </div>
          </div>
          <p className={styles.help}>
            Drag across the image or use the arrows to rotate. Choose a
            component group to inspect it separately.
          </p>
        </>
      )}
    </section>
  );
}
