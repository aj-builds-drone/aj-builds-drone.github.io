"use client";

import { useState } from "react";
import styles from "./study.module.css";

export default function BaselineViewer() {
  const [frame, setFrame] = useState(0);
  return (
    <div className={styles.turntable}>
      <div
        role="img"
        aria-label={`Commercial-frame aircraft and underslung releaser, rotated ${frame * 12} degrees`}
        style={{
          backgroundPosition: `${(frame % 6) * 20}% ${Math.floor(frame / 6) * 25}%`,
        }}
      />
      <label>
        Rotate aircraft
        <input
          type="range"
          min="0"
          max="29"
          value={frame}
          aria-valuetext={`${frame * 12} degrees`}
          onChange={(event) => setFrame(Number(event.target.value))}
        />
      </label>
    </div>
  );
}
