"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Link from "next/link";
import ProjectVideo from "./ProjectVideo";
import type { VideoBuild } from "@/lib/getProjects";

type ReelEntry = Pick<VideoBuild, "slug" | "title" | "category" | "youtubeId" | "summary" | "poster">;
const categories = ["All", "Build", "Simulation", "Competition"];

export default function FlightLog({ videos }: { videos: ReelEntry[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-accent-orange tracking-widest">
              [LOG]
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent-orange/50 to-transparent" />
          </div>
          <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-wider">
            FLIGHT LOG & MEDIA REEL
          </h2>
          <p className="mt-2 text-text-secondary text-base max-w-2xl">
            Custom PCB drone builds, PX4 simulation demos, and NXP HoverGames competition entries.

          </p>
        </motion.div>

        {/* Interactive Category Filters */}
        <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.toUpperCase()}
              aria-pressed={cat === activeCategory}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-xs tracking-widest px-3 py-1.5 rounded border shrink-0 transition-colors cursor-pointer ${
                cat === activeCategory
                  ? "border-accent-orange text-accent-orange bg-accent-orange/5"
                  : "border-border-dim text-text-secondary hover:border-border-bright hover:text-foreground"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-text-secondary tracking-wider shrink-0">
            {filtered.length}/{videos.length} ENTRIES
          </span>
        </div>

        {/* Video Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((video, i) => (
              <motion.div
                key={video.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="osd-card rounded-lg overflow-hidden hud-corners group"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-border-dim bg-elevated/50">
                  <span className="font-mono text-xs tracking-widest text-text-secondary">
                    {video.category.toUpperCase()}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-green pulse-green" />
                </div>

                {/* YouTube Facade (loads iframe on click) */}
                <ProjectVideo title={video.title} youtubeId={video.youtubeId} poster={video.poster} />

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-mono text-sm font-bold tracking-wider text-foreground mb-2 group-hover:text-accent-orange transition-colors">
                    <Link href={`/projects/${video.slug}/`}>{video.title}</Link>
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {video.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* YouTube CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://www.youtube.com/@ajayadahal6160"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glitch inline-flex items-center gap-2 px-8 py-3 border border-accent-orange text-accent-orange font-mono text-xs tracking-widest rounded hover:bg-accent-orange/10 transition-colors"
          >
            ▶ VIEW ALL ON YOUTUBE →
          </a>
        </div>
      </div>
    </section>
  );
}
