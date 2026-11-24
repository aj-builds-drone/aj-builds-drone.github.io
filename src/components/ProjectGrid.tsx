"use client";

import ProjectCard from "./ProjectCard";
import { useState } from "react";
import type { HangarProject } from "@/lib/getProjects";

const GROUPS = [
  "All",
  "Client reviews",
  "VTOL & airframes",
  "Hardware & avionics",
  "Autonomy & perception",
] as const;

export default function ProjectGrid({ cards }: { cards: HangarProject[] }) {
  const [filter, setFilter] = useState<string>("All");
  const visible = cards.filter((p) => filter === "All" || p.group === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter hangar projects">
        {GROUPS.map((group) => {
          const count = group === "All" ? cards.length : cards.filter((c) => c.group === group).length;
          return (
            <button
              key={group}
              type="button"
              aria-pressed={filter === group}
              onClick={() => setFilter(group)}
            >
              {group} ({count})
            </button>
          );
        })}
      </div>
      <div className="portfolio-grid">
        {visible.map((p) => (
          <ProjectCard key={p.title} project={p} heading="h2" />
        ))}
      </div>
    </>
  );
}
