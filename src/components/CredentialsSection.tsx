"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const credentials = [
  {
    code: "CERT // 01",
    title: "FAA Part 107 Certified",
    subtitle: "Commercial Remote Pilot",
    detail: "Licensed for commercial & research sUAS operations across U.S. airspace",
  },
  {
    code: "ASIC // 02",
    title: "Sr. FPGA Systems Engineer",
    subtitle: "AMD / Xilinx · 8× Spotlight Awards",
    detail: "Silicon-to-Linux hardware debug, SystemVerilog RTL, high-speed serial & Zynq SoCs",
  },
  {
    code: "ACAD // 03",
    title: "M.S. Electrical & Computer Eng.",
    subtitle: "Mississippi State University",
    detail: "12 peer-reviewed research publications across UAVs, RF/5G & embedded systems",
  },
  {
    code: "AERO // 04",
    title: "Manned & Uncrewed Flight",
    subtitle: "60+ Hrs Fixed-Wing · Soloed",
    detail: "Cessna 150 manned flight experience informing full-scale aerodynamics & flight test discipline",
  },
];

const stats = [
  { value: "146+", label: "AUTOMATED CAD CHECKS" },
  { value: "12", label: "PUBLISHED PAPERS" },
  { value: "8×", label: "AMD TECH AWARDS" },
  { value: "60+", label: "MANNED FLIGHT HRS" },
  { value: "107", label: "FAA REMOTE PILOT" },
  { value: "PX4", label: "ROS 2 · GAZEBO · PCB" },
];

export default function CredentialsSection() {
  return (
    <section className="py-24 bg-surface/30 relative overflow-hidden border-t border-border-dim">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-accent-orange tracking-widest">
              [OPS]
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent-orange/50 to-transparent" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-wider">
                PRINCIPAL ENGINEER &amp; CREDENTIALS
              </h2>
              <p className="mt-2 text-text-secondary text-base max-w-3xl">
                Ajaya Dahal · Combining production silicon/embedded engineering rigor with hands-on airframe fabrication, flight-control firmware, and field testing.
              </p>
            </div>
            <Link
              href="/capabilities-deck/"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent-green hover:text-accent-orange transition-colors shrink-0"
            >
              PRINTABLE CAPABILITIES BRIEF →
            </Link>
          </div>
        </motion.div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {credentials.map((cred, i) => (
            <motion.div
              key={cred.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="osd-card rounded-lg p-5 hud-corners flex flex-col"
            >
              <span className="font-mono text-[10px] tracking-widest text-accent-green mb-3">
                {cred.code}
              </span>
              <h3 className="font-mono text-sm font-bold tracking-wider text-foreground mb-1">
                {cred.title}
              </h3>
              <p className="font-mono text-xs text-accent-orange tracking-wider mb-3">
                {cred.subtitle}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed mt-auto">
                {cred.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="bg-background border border-border-dim rounded px-3 py-4 text-center"
            >
              <span className="block font-mono text-2xl text-accent-green font-bold">
                {stat.value}
              </span>
              <span className="block font-mono text-[10px] text-text-secondary tracking-widest mt-1">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Origin Story — Silicon to Flight Test */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 osd-card rounded-lg p-6 md:p-8 hud-corners"
        >
          <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-4">
            {"// ORIGIN STORY — FROM SILICON TO FLIGHT TEST"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-text-secondary leading-relaxed">
            <div className="space-y-4">
              <p>
                I started building aircraft by laying out my own custom flight-controller carrier board around an STM32 microcontroller—not because off-the-shelf controllers didn&apos;t exist, but because I wanted to own every signal path between the gyroscope, GPS, and ESCs. That project passed 10,000+ engineering reads on Hackster.io and led into NXP HoverGames prototypes, ROS 2 vision pipelines, and parametric 3D-printed VTOL airframes.
              </p>
              <p>
                Along the way, I earned my FAA Part 107 certificate and logged 60+ hours flying manned Cessna 150 aircraft through initial solo—grounding every simulation model and autopilot parameter in real-world aerodynamics, trim, and airspace discipline.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                My engineering career at AMD / Xilinx adds a layer few drone consultants bring: debugging complex hardware at the silicon and protocol level. From SystemVerilog RTL, high-speed serial links, and signal integrity to bare-metal firmware and embedded Linux drivers, I treat an aircraft as a coupled hardware-software system where margins are calculated before anything leaves the bench.
              </p>
              <p>
                Today, through <strong className="text-foreground font-semibold">AJ Builds Drone</strong>, I bring that verification-first workflow—custom CAD, automated 100+ check design gates, PX4 + Gazebo Harmonic digital twins, and custom avionics—to university research labs and commercial R&amp;D teams worldwide.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
