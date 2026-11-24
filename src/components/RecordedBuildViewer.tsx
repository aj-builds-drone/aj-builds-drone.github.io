"use client";

import Image from "next/image";
import { useState } from "react";
import type { VideoBuild } from "@/lib/getProjects";
import ProjectVideo from "./ProjectVideo";
import styles from "./AssemblyViewer.module.css";

type Props = Pick<VideoBuild, "title" | "youtubeId" | "poster" | "stills">;

export default function RecordedBuildViewer({ title, youtubeId, poster, stills }: Props) {
  const [selected, setSelected] = useState("Video");
  const still = stills.find(({ label }) => label === selected);
  return (
    <section className={styles.viewer} aria-label={`${title} media`}>
      <div className={styles.header}>
        <h2>Project footage</h2>
        <a className="text-sm underline" href={`https://www.youtube.com/watch?v=${youtubeId}`}>Watch on YouTube ↗</a>
      </div>
      <div className="mx-auto max-w-3xl bg-black">
        {still ? (
          <Image src={still.src} width={960} height={540} alt={still.caption} className="w-full aspect-video object-contain" />
        ) : <ProjectVideo title={title} youtubeId={youtubeId} poster={poster} />}
      </div>
      <div className={styles.controls} role="group" aria-label="Select media">
        {["Video", ...stills.map(({ label }) => label)].map((label) => (
          <button key={label} type="button" aria-pressed={label === selected} onClick={() => setSelected(label)}>
            {label}
          </button>
        ))}
      </div>
      {still && <p className={styles.help}>{still.caption}</p>}
    </section>
  );
}
