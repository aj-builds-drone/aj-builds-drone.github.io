"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TerminalLine {
  type: "input" | "output" | "error" | "system";
  text: string;
}

const BOOT_SEQUENCE: TerminalLine[] = [
  { type: "system", text: "AJ BUILDS DRONE // GCS Engineering Console v2.5" },
  { type: "system", text: "Type 'help' to inspect capabilities, active airframes, or engagement scopes." },
  { type: "system", text: "" },
];

const COMMANDS: Record<string, () => TerminalLine[]> = {
  help: () => [
    { type: "output", text: "Available commands:" },
    { type: "output", text: "  status     — Validated flight & engineering stack" },
    { type: "output", text: "  projects   — Hangar case studies & R&D builds" },
    { type: "output", text: "  services   — Consulting & contract scopes" },
    { type: "output", text: "  skills     — Hardware, firmware & autonomy stack" },
    { type: "output", text: "  whoami     — Principal engineer credentials" },
    { type: "output", text: "  contact    — Open RFQ inquiry form" },
    { type: "output", text: "  neofetch   — System architecture" },
    { type: "output", text: "  clear      — Clear console" },
    { type: "output", text: "  exit       — Close console" },
  ],
  status: () => [
    { type: "output", text: "┌────────────────────────────────────────────────────────┐" },
    { type: "output", text: "│  SYSTEMS READINESS                                     │" },
    { type: "output", text: "├────────────────────────────────────────────────────────┤" },
    { type: "output", text: "│  Client UAV Design Reviews ............ DELIVERED      │" },
    { type: "output", text: "│  PX4 & Custom STM32 Flight Control .... FLOWN          │" },
    { type: "output", text: "│  Gazebo Harmonic SITL Digital Twins ... VALIDATED      │" },
    { type: "output", text: "│  Parametric Python CAD & Print Gates .. 146+ CHECKS    │" },
    { type: "output", text: "│  FPGA / RTL / Embedded Linux .......... AMD / XILINX   │" },
    { type: "output", text: "│  FAA Part 107 Remote Pilot ............ CERTIFIED      │" },
    { type: "output", text: "└────────────────────────────────────────────────────────┘" },
  ],
  projects: () => [
    { type: "output", text: "THE HANGAR (/projects):" },
    { type: "output", text: "  [01] UCLA / UAV-IQ High-Tunnel Drone .. CLIENT CASE STUDY" },
    { type: "output", text: "  [02] Blended-Wing Tailsitter VTOL ..... 23-GATE + PX4 SITL" },
    { type: "output", text: "  [03] Tilt-Rotor Tricopter VTOL ........ 123-GATE + PX4 SITL" },
    { type: "output", text: "  [04] STM32 Custom KiCad RTH Quad ...... FLOWN HARDWARE" },
    { type: "output", text: "  [05] Vayu 1:5 Lift+Cruise eVTOL ....... PX4 SITL STUDY" },
    { type: "output", text: "  [06] PX4 + ROS 2 Depth Vision Track ... AUTONOMY / SITL" },
    { type: "output", text: "  [07] Trinetra V4 Spherical Rotor-Wing . CAD + HARMONIC" },
    { type: "output", text: "  [08] Mach-X High-Speed Quadrotor ...... CAD + GAZEBO" },
    { type: "output", text: "  [09] Pendulum Propulsion Thrust Stand . BENCH TEST RIG" },
    { type: "output", text: "  [10] HoverGames Sample & Hazard UAVs .. NXP PROTOTYPES" },
    { type: "output", text: "" },
    { type: "system", text: "Navigate to /projects/ for interactive 360° CAD & telemetry." },
  ],
  services: () => [
    { type: "output", text: "CONTRACT ENGAGEMENT SCOPES (/services):" },
    { type: "output", text: "  [SVC-01] Paid Platform & Payload Design Review" },
    { type: "output", text: "  [SVC-02] Custom Airframe, CAD & Hardware Integration" },
    { type: "output", text: "  [SVC-03] PX4 / ROS 2 Autonomy & Gazebo Digital Twins" },
    { type: "output", text: "  [SVC-04] Custom STM32 PCBs, FPGA RTL & Embedded Linux" },
    { type: "output", text: "" },
    { type: "system", text: "Type 'contact' to open a scoped project inquiry." },
  ],
  skills: () => [
    { type: "output", text: "TECHNICAL STACK:" },
    { type: "output", text: "  ╔══════════════════════════════════════════════════╗" },
    { type: "output", text: "  ║ Flight:    PX4 · ArduPilot · MAVLink · STM32     ║" },
    { type: "output", text: "  ║ Autonomy:  ROS 2 · Gazebo Harmonic · VIO / SLAM  ║" },
    { type: "output", text: "  ║ Airframe:  Python CAD (build123d) · LW-PLA/PETG  ║" },
    { type: "output", text: "  ║ Silicon:   SystemVerilog · Zynq FPGA · KiCad PCB ║" },
    { type: "output", text: "  ╚══════════════════════════════════════════════════╝" },
  ],
  contact: () => [
    { type: "output", text: "INQUIRY CHANNELS:" },
    { type: "output", text: "  RFQ Form . /contact/" },
    { type: "output", text: "  Email .... ajayadesign@gmail.com" },
    { type: "output", text: "  GitHub ... github.com/ajayadahal" },
    { type: "output", text: "  LinkedIn . linkedin.com/in/ajaya-dahal-137b94108" },
    { type: "output", text: "" },
    { type: "system", text: "Redirecting to /contact/ in 2s..." },
  ],
  whoami: () => [
    { type: "output", text: "Ajaya Dahal — AJ Builds Drone" },
    { type: "output", text: "Principal UAV Systems Contractor & Sr. FPGA Engineer (AMD/Xilinx)" },
    { type: "output", text: "FAA Part 107 Certified · 60+ Hrs Fixed-Wing (Cessna 150 Soloed)" },
    { type: "output", text: "M.S. Electrical & Computer Engineering — Mississippi State Univ." },
    { type: "output", text: "12 Publications · 8x AMD Engineering Awards · Austin, TX" },
  ],
  neofetch: () => [
    { type: "output", text: "     ___       __" },
    { type: "output", text: "    /   |     / /" },
    { type: "output", text: "   / /| |    / /    AJ Builds Drone" },
    { type: "output", text: "  / ___ | __/ /     ─────────────────" },
    { type: "output", text: " /_/  |_|/___/      OS: Next.js 16 + React 19" },
    { type: "output", text: "                    Shell: TypeScript 5 (strict)" },
    { type: "output", text: "    ╳──────╳        WM: Tailwind CSS 4" },
    { type: "output", text: "   ╱ \\    ╱ \\       Renderer: Three.js r183" },
    { type: "output", text: "  ╱   \\  ╱   \\      Animation: Framer Motion 12" },
    { type: "output", text: "  ╲   ╱  ╲   ╱      Testing: Playwright + Axe" },
    { type: "output", text: "   ╲ ╱    ╲ ╱       Hosting: GitHub Pages" },
    { type: "output", text: "    ╳──────╳        Theme: Ground Control HUD" },
  ],
};

export default function TerminalOverlay() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([...BOOT_SEQUENCE]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Toggle on backtick key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input/textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "`") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Auto-focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();
      const newLines: TerminalLine[] = [
        ...lines,
        { type: "input", text: `operator@gcs:~$ ${cmd}` },
      ];

      if (trimmed === "clear") {
        setLines([...BOOT_SEQUENCE]);
        return;
      }
      if (trimmed === "exit") {
        setOpen(false);
        return;
      }

      const handler = COMMANDS[trimmed];
      if (handler) {
        newLines.push(...handler());

        // Special: contact command navigates after delay
        if (trimmed === "contact") {
          setTimeout(() => {
            window.location.href = "/contact";
          }, 3000);
        }
      } else if (trimmed === "") {
        // Empty command, just show prompt
      } else {
        newLines.push({
          type: "error",
          text: `Command not found: '${trimmed}'. Type 'help' for available commands.`,
        });
      }

      setLines(newLines);
      setHistory((prev) => [cmd, ...prev]);
      setHistIdx(-1);
    },
    [lines]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (histIdx < history.length - 1) {
        const idx = histIdx + 1;
        setHistIdx(idx);
        setInput(history[idx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx > 0) {
        const idx = histIdx - 1;
        setHistIdx(idx);
        setInput(history[idx]);
      } else {
        setHistIdx(-1);
        setInput("");
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const getLineColor = (type: TerminalLine["type"]) => {
    switch (type) {
      case "input": return "text-accent-orange";
      case "error": return "text-accent-red";
      case "system": return "text-accent-green";
      default: return "text-text-secondary";
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-x-0 top-0 z-[9998] flex justify-center pt-16 px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="w-full max-w-3xl bg-[#0a0a0a]/95 backdrop-blur-md border border-accent-green/30 rounded-lg shadow-2xl shadow-accent-green/5 overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#111]/80 border-b border-accent-green/20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-green pulse-green" />
                <span className="font-mono text-[11px] tracking-widest text-accent-green">
                  GCS TERMINAL
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-text-secondary">
                  Press ` or ESC to close
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="text-text-secondary hover:text-accent-red transition-colors font-mono text-sm"
                  aria-label="Close terminal"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Terminal body */}
            <div
              ref={scrollRef}
              className="p-4 h-[50vh] max-h-[400px] overflow-y-auto font-mono text-sm leading-relaxed"
            >
              {lines.map((line, i) => (
                <div key={i} className={getLineColor(line.type)}>
                  {line.text || "\u00A0"}
                </div>
              ))}
              {/* Input line */}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-accent-orange shrink-0">operator@gcs:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent outline-none text-foreground caret-accent-green font-mono text-sm"
                  autoComplete="off"
                  spellCheck={false}
                  aria-label="Terminal input"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
