"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";

const DroneScene = dynamic(() => import("./DroneModel/DroneScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 z-0 flex items-center justify-center" aria-hidden="true">
      <div className="flex flex-col items-center gap-3 opacity-60">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border border-accent-green/30 rounded-full" />
          <div className="absolute inset-0 border-2 border-accent-green border-t-transparent rounded-full animate-spin" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-accent-green/70 animate-pulse">LOADING 3D</span>
      </div>
    </div>
  ),
});

const capabilities = [
  { label: "CLIENT UAV DESIGN REVIEWS", status: "DELIVERED" },
  { label: "PX4 & ARDUPILOT AUTOPILOT", status: "FLOWN" },
  { label: "CUSTOM KICAD & STM32 AVIONICS", status: "FLOWN" },
  { label: "GAZEBO HARMONIC DIGITAL TWINS", status: "VALIDATED" },
  { label: "PARAMETRIC PYTHON CAD & VTOL", status: "146+ GATE CHECKS" },
  { label: "ROS 2 DEPTH & VISION TRACKING", status: "SIMULATED" },
  { label: "FPGA & EMBEDDED LINUX", status: "AMD / XILINX" },
  { label: "FAA PART 107 REMOTE PILOT", status: "CERTIFIED" },
];

export default function HeroSection() {
  const [dateStr, setDateStr] = useState("----/--/--");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setDateStr(new Date().toISOString().split("T")[0]);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-15 z-0"
        poster="/videos/posters/hero-drone.jpg"
      >
        <source src="/videos/hero-drone.webm" type="video/webm" />
        <source src="/videos/hero-drone.mp4" type="video/mp4" />
      </video>

      {/* Subtle telemetry horizon sweep */}
      <div className="absolute inset-0 scan-sweep overflow-hidden z-[1] pointer-events-none" aria-hidden="true" />

      {/* Grid fade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-[1] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16" style={{ pointerEvents: "none" }}>
        <div className="pointer-events-none absolute right-4 top-20 h-24 w-28 md:inset-y-0 md:right-0 md:h-full md:w-[44%]" aria-hidden="true">
          <DroneScene />
        </div>

        {/* HUD top bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-4 pr-32 min-h-20 mb-4 md:pr-0 md:min-h-0 md:mb-8"
        >
          <div className="w-2 h-2 bg-accent-green pulse-green" />
          <span className="font-mono text-[11px] tracking-[0.25em] text-accent-green uppercase">
            AJ BUILDS DRONE // UAV SYSTEMS CONTRACTOR · AUSTIN, TX
          </span>
          <div className="h-px flex-1 bg-accent-green/20" />
          <span className="hidden md:inline font-mono text-[11px] text-text-secondary">
            {dateStr}
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mb-8"
        >
          <h1 className="font-mono text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight break-words w-full max-w-3xl overflow-hidden">
            <span className="text-foreground">Custom UAV systems,</span>
            <br />
            <span className="text-accent-orange">flight software &amp;</span>
            <br />
            <span className="text-accent-green">simulation engineering.</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="text-text-secondary max-w-2xl text-lg sm:text-xl leading-relaxed mb-10"
        >
          I’m Ajaya Dahal — Sr. FPGA Systems Engineer and FAA Part 107 remote pilot. I deliver paid airframe &amp; payload design reviews, PX4/ROS 2 autonomy, Gazebo digital twins, and custom flight hardware for research labs and commercial teams.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <Link
            href="/contact"
            className="btn-glitch inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent-orange text-black font-mono text-sm tracking-widest font-bold rounded hover:bg-accent-orange/90 transition-colors"
            style={{ pointerEvents: "auto" }}
          >
            <span>▶</span> Discuss a project
          </Link>
          <Link
            href="/projects"
            className="btn-glitch inline-flex items-center justify-center gap-2 px-8 py-4 border border-accent-green text-accent-green font-mono text-sm tracking-widest rounded hover:bg-accent-green/10 transition-colors"
            style={{ pointerEvents: "auto" }}
          >
            <span>◈</span> View hangar
          </Link>
        </motion.div>

        {/* Capability Status Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="border-t border-b border-border-dim py-3 overflow-hidden"
        >
          <div className="flex items-center">
            <span className="font-mono text-[11px] tracking-widest text-accent-orange mr-4 shrink-0">
              SYSTEMS STACK ▸
            </span>
            <div className="overflow-hidden flex-1">
              <div className="ticker-scroll flex items-center gap-6 whitespace-nowrap w-max">
                {[...capabilities, ...capabilities].map((cap, i) => (
                  <span key={i} className="inline-flex items-center gap-2 font-mono text-xs">
                    <span className="w-1 h-1 rounded-full bg-accent-green" />
                    <span className="text-text-secondary">{cap.label}</span>
                    <span className="text-accent-green">[{cap.status}]</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
