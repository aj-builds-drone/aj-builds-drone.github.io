"use client";

import { useState } from "react";
import styles from "./study.module.css";

// Metrics from each complete tunnel mission, including the portions outside the excerpt.
// Errors and clearances are expressed in centimetres.
const runs = [
  { file: "1l-mid360", label: "1 L · Single pod with Mid-360 lidar", note: "The lower-left inset shows the simulated 3D point cloud. Watch how the tunnel structure appears as the aircraft moves along the row.", error: 6.8, clearance: 71.7 },
  { file: "1l-sf45b", label: "1 L · Single pod with SF45/B scanning lidar", note: "This run carries the scanning lidar on the one-litre airframe. Compare its scan view with the Mid-360 point cloud.", error: 6.9, clearance: 71.5 },
  { file: "tunnel-flight", label: "1 L · Balanced single pod", note: "The balanced single-pod run provides the reference for the other one-litre layouts.", error: 7.0, clearance: 71.3 },
  { file: "1l-twin", label: "1 L · Twin pods", note: "Two half-litre pods split the payload across the airframe. The total capacity matches the one-litre single-pod runs.", error: 7.0, clearance: 71.0 },
  { file: "1l-reference", label: "1 L · Single pod with centred battery", note: "This is the comparison layout from the hover analysis below. Its flight path looks similar even though individual motor loads differed.", error: 6.7, clearance: 70.0 },
  { file: "2l-single", label: "2 L · Single pod", note: "The higher-capacity single pod flew the same route, allowing the team to compare tracking and doorway clearance under a heavier load.", error: 6.8, clearance: 70.3 },
  { file: "2l-sf45b", label: "2 L · Single pod with SF45/B scanning lidar", note: "This run combines the larger single pod with a scanning lidar for the passage between crop rows.", error: 7.0, clearance: 71.1 },
  { file: "2l-twin", label: "2 L · Twin pods", note: "Two one-litre pods distribute the larger payload across the airframe for the same tunnel mission.", error: 7.2, clearance: 70.4 },
];

export default function FlightComparison() {
  const [file, setFile] = useState(runs[0].file);
  const run = runs.find((item) => item.file === file) ?? runs[0];
  const media = `/projects/high-tunnel/${run.file}`;

  return (
    <>
      <div className={styles.selector}>
        <label htmlFor="flight-configuration">Flight configuration</label>
        <select id="flight-configuration" value={file} onChange={(event) => setFile(event.target.value)}>
          {runs.map((item) => <option key={item.file} value={item.file}>{item.label}</option>)}
        </select>
      </div>
      <figure className={styles.flight}>
        <video key={file} controls playsInline preload="none" width={850} height={402}
          poster={`${media}.webp`} aria-label={`Gazebo flight recording: ${run.label}`}>
          <source src={`${media}.mp4`} type="video/mp4" />
          <track kind="captions" label="English" srcLang="en" src="/projects/high-tunnel/tunnel-flight.vtt" />
        </video>
        <figcaption>30-second Gazebo excerpt · {run.note}</figcaption>
      </figure>
      <dl className={styles.metrics} aria-label={`Full simulated mission results: ${run.label}`}>
        <div><dt>Modeled releases</dt><dd>6</dd></div>
        <div><dt>Row cross-track error, RMS</dt><dd>{run.error.toFixed(1)} cm</dd></div>
        <div><dt>Minimum door clearance</dt><dd>{run.clearance.toFixed(1)} cm</dd></div>
      </dl>
    </>
  );
}
