import AssemblyViewer from "@/components/AssemblyViewer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeader, StatBox } from "@/components/HUDElements";

const MEDIA = "/projects/vtol-plane";
const PAGE_URL = "https://aj-builds-drone.github.io/projects/vtol-plane/";
const SUMMARY =
  "A 3D-printed tilt-rotor tricopter VTOL: every part generated in Python, sliced from the command line, checked by a 123-check verification gate and flown in PX4 + Gazebo simulation.";

export const metadata: Metadata = {
  title: "Tilt-Rotor VTOL Plane — 3D-Printed, Designed in Python",
  description: `${SUMMARY} 1478 mm span, ~2 kg, PX4 on a Pixhawk 6C.`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Tilt-Rotor VTOL Plane | AJ Builds Drone",
    description: SUMMARY,
    url: PAGE_URL,
    siteName: "AJ Builds Drone",
    type: "article",
    images: [{ url: `${MEDIA}/og.jpg`, width: 1200, height: 630, alt: "The 3D-printed tilt-rotor VTOL plane, motors up for hover" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tilt-Rotor VTOL Plane | AJ Builds Drone",
    description: SUMMARY,
    images: [`${MEDIA}/og.jpg`],
  },
};

const STATS = [
  { label: "Span", value: "1478", unit: "mm" },
  { label: "All-up weight", value: "~2.0", unit: "kg" },
  { label: "Cruise (est.)", value: "~18", unit: "m/s" },
  { label: "Hover (est.)", value: "~7", unit: "min" },
  { label: "Autopilot", value: "PX4", unit: "Pixhawk 6C" },
  { label: "Gate checks", value: "123", unit: "passing" },
];

const MOVES = [
  { name: "transition", title: "Hover → cruise", text: "The yokes swing the front motors from straight up to straight ahead." },
  { name: "burst", title: "Exploded assembly", text: "Every part moves out along the way it goes together, electronics included." },
  { name: "battery", title: "Battery change", text: "One nylon screw holds the nose; the pack slides out through the coupler ring." },
  { name: "service", title: "Servicing", text: "Every control servo sits on a screwed hatch, and the yokes lift off their pods." },
];

const SIM_RESULTS = [
  { item: "Hover", result: "Front motors at 47 % of full thrust, rear at 34 %: what the mass balance predicted" },
  { item: "Front transition", result: "8.5 s, past 14 m/s at 7.6 s" },
  { item: "Cruise", result: "18.2 m/s on 10 % of full thrust" },
  { item: "Control", result: "Roll 1.9°, pitch 1.8° RMS in fixed-wing flight, turns included" },
  { item: "Back transition", result: "6.6 s from 18 m/s to a hover" },
  { item: "Landing", result: "0.0 m from home, on the pad" },
];

const GATE_CHECKS = [
  ["Fits & Tolerances", "Every spigot, coupler, frame, ring, and servo hatch checked with adhesive clearance."],
  ["Aerodynamic Surface", "Every bonded LW-PLA skin joint flush within 0.15 mm with zero surface creases."],
  ["Routing & Clearance", "Carbon spars, joiners, 16 mm tail boom, and full wire harnesses verified interference-free."],
  ["Tilt Kinematics", "Full tilt-yoke sweep, propeller tip clearances, and hex-driver tool access verified."],
  ["Mass & Thrust Margin", "CG band, static margin, and front hover demand capped ≤ 60 % of available motor thrust."],
  ["Zero-Support Slicing", "Every G-code extrusion line verified against the layer below—zero unsupported mid-air walls."],
];

const NEXT_STEPS = [
  "Run LW-PLA extrusion-flow test prints and verify spigot, servo-hatch, closing wingtip, and internal wing-web fits.",
  "Static-test SunnySky X2814 900KV + 12 in prop option on the thrust stand to validate the modeled ~18 min hover configuration.",
  "Weigh printed hardware, re-solve exact CG balance from measured masses, and conduct unpowered trim glide checks.",
  "Complete props-off actuator endurance checks, tethered hover tuning, and altitude-buffered transition trials.",
];

const HARDWARE = [
  "Pixhawk 6C running PX4 v1.17 (Generic Tiltrotor VTOL)",
  "3 × Emax ECOII 2807 1700KV (2 tilting front, 1 fixed rear; 3S long-hover option: SunnySky X2814 900KV)",
  "3 × 50 A DShot ESCs + 4S 5000 mAh LiPo",
  "2 × direct-drive tilt servos + 4 aileron & 2 V-tail ruddervator servos on removable hatches",
  "M10 GPS + compass, digital pitot airspeed sensor, ELRS receiver",
  "Single-wall LW-PLA skins with integral spanwise webs, PETG structure, carbon spars & 16 mm tail boom",
];

const STACK = ["Python", "build123d", "NumPy", "SciPy", "Slicer CLI", "PX4 v1.17", "Gazebo Harmonic", "three.js", "GitHub Actions"];

function Animation({ name, alt, eager = false }: { name: string; alt: string; eager?: boolean }) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`${MEDIA}/${name}_still.webp`} />
      <img
        src={`${MEDIA}/${name}.webp`}
        alt={alt}
        width={800}
        height={500}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block w-full h-auto"
      />
    </picture>
  );
}

function Figure({ children, caption }: { children: ReactNode; caption: ReactNode }) {
  return (
    <figure className="osd-card rounded-lg overflow-hidden">
      {children}
      <figcaption className="px-4 py-3 border-t border-border-dim text-sm text-text-secondary leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function VtolPlanePage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects/"
          className="inline-block mb-8 font-mono text-xs tracking-widest text-text-secondary hover:text-accent-orange transition-colors"
        >
          ← THE HANGAR
        </Link>

        <SectionHeader
          code="VTL"
          title="TILT-ROTOR VTOL PLANE"
          as="h1"
          subtitle="A printed tricopter designed for vertical takeoff and wing-borne cruise. PX4 and Gazebo were used to evaluate both transitions before fabrication."
        />

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          <div className="lg:col-span-3">
            <AssemblyViewer model="vtol-plane" title="Tilt-rotor VTOL" preview={<Animation name="turntable" alt="The VTOL plane turning on a turntable: a tilt-rotor tricopter with a V-tail, motors up for hover" eager />} />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono tracking-wider border bg-accent-orange/10 text-accent-orange border-accent-orange/30">
                <span className="w-1 h-1 rounded-full bg-current pulse-green" />
                IN DEVELOPMENT
              </span>
              <span className="font-mono text-[11px] tracking-wider text-text-secondary">
                v0.2 · flown in simulation · test prints next
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <StatBox key={s.label} label={s.label} value={s.value} unit={s.unit} />
              ))}
            </div>
          </div>
        </div>

        <p className="max-w-3xl text-text-secondary leading-relaxed mb-16">
          Two front motors pivot for cruise while a fixed rear motor shares the hover load.
          Removable hatches keep the battery and servos accessible inside the printed airframe.
        </p>

        {/* Animations */}
        <section className="mb-24">
          <SectionHeader code="MOV" title="AIRFRAME MOTION" subtitle="Design renders show the moving parts and service access." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOVES.map((m) => (
              <Figure
                key={m.name}
                caption={
                  <>
                    <span className="font-mono text-xs tracking-wider text-accent-orange">{m.title.toUpperCase()}.</span>{" "}
                    {m.text}
                  </>
                }
              >
                <Animation name={m.name} alt={`${m.title}: ${m.text}`} />
              </Figure>
            ))}
          </div>
        </section>

        {/* Simulation */}
        <section className="mb-24">
          <SectionHeader
            code="SIM"
            title="FLOWN IN SIMULATION"
            subtitle="PX4 v1.17 software-in-the-loop with Gazebo Harmonic, on a model generated from the design and this airframe's own PX4 settings."
          />
          <Figure
            caption="The check flight (3 min 42 s, chase camera): vertical takeoff to 30 m, the front transition, a 950 × 400 m circuit at 40 m with four 50° banked turns, the back transition on a 450 m final and a vertical landing on the pad."
          >
            <video controls preload="none" playsInline poster={`${MEDIA}/sim_poster.webp`} className="block w-full h-auto bg-black">
              <source src={`${MEDIA}/sim_flight.mp4`} type="video/mp4" />
            </video>
          </Figure>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="space-y-6">
              <div className="border border-border-dim rounded-lg bg-surface p-5">
                <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-3">{"// RESULTS"}</h3>
                <dl className="divide-y divide-border-dim">
                  {SIM_RESULTS.map((r) => (
                    <div key={r.item} className="grid grid-cols-3 gap-3 py-2 text-sm">
                      <dt className="font-mono text-xs tracking-wider text-text-secondary uppercase pt-0.5">{r.item}</dt>
                      <dd className="col-span-2 text-foreground">{r.result}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                In early simulations, the aircraft stopped accelerating before PX4 completed the transition to cruise. Revising the transition criteria let it complete the circuit. Heavier simulated builds also showed why hover thrust needs a bench test.
              </p>
            </div>
            <Figure caption="What PX4 logged on the check flight: altitude, airspeed, motor and tilt commands, attitude.">
              <Image
                src={`${MEDIA}/sim_log.webp`}
                alt="PX4 flight log plots from the simulated check flight"
                width={1210}
                height={1210}
                className="block w-full h-auto bg-[#0f141a]"
              />
            </Figure>
          </div>
        </section>

        {/* Inside */}
        <section className="mb-24">
          <SectionHeader code="INS" title="INSIDE THE AIRFRAME" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Figure caption="Structure: PETG rings, ribs and frames, carbon wing spars on joiners through the fuselage, and the 16 mm tail boom.">
              <Image src={`${MEDIA}/xray_structure.webp`} alt="X-ray view of the airframe structure" width={1600} height={1000} className="block w-full h-auto" />
            </Figure>
            <Figure caption="Electronics bay: battery, flight controller, ESC block and cable runs, each checked to fit clear of the skin.">
              <Image src={`${MEDIA}/xray_equipment.webp`} alt="X-ray view of the electronics and cables inside the fuselage" width={1600} height={1000} className="block w-full h-auto" />
            </Figure>
            <Figure caption="Wing root cut: spanwise webs printed as part of the single vase wall stiffen the 0.5 mm skin.">
              <Image src={`${MEDIA}/wing_webs.webp`} alt="Cut through the wing root showing the internal webs and spars" width={1600} height={1000} className="block w-full h-auto" />
            </Figure>
          </div>
        </section>

        {/* Printing & 123-Check Gate */}
        <section className="mb-24">
          <SectionHeader
            code="PRT"
            title="PRINT-READY &amp; 123-CHECK CI GATE"
            subtitle="Every part is oriented, sliced from the command line, and audited down to individual G-code toolpaths on every push before filament is used."
          />
          <Figure caption="The seven PETG plates as sliced, drawn directly from the G-code: perimeters, infill, bridges, and brims.">
            <Image src={`${MEDIA}/sliced_petg.webp`} alt="The seven PETG plates as the slicer prints them" width={1600} height={706} className="block w-full h-auto" />
          </Figure>

          <div className="mt-6 border border-border-dim rounded-lg bg-surface p-5">
            <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-3">{"// AUTOMATED 123-CHECK VERIFICATION MATRIX"}</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-text-secondary leading-relaxed">
              {GATE_CHECKS.map(([label, desc]) => (
                <li key={label} className="flex items-start gap-2 rounded border border-border-dim bg-background p-3">
                  <span className="text-accent-green font-mono shrink-0">✓</span>
                  <span><strong className="text-foreground">{label}:</strong> {desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Status, BOM & Next Steps */}
        <section className="mb-16">
          <SectionHeader
            code="NXT"
            title="HARDWARE STACK &amp; VALIDATION PLAN"
            subtitle="Parametric CAD, CLI slicing, 123-check gate, and full-circuit PX4 SITL transitions complete. Print-fit and bench propulsion tests next."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-border-dim rounded-lg bg-surface p-5">
              <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-3">{"// PRE-MAIDEN TEST SEQUENCE"}</h3>
              <ol className="space-y-3">
                {NEXT_STEPS.map((s, i) => (
                  <li key={s} className="flex gap-3.5 text-sm text-text-secondary leading-relaxed">
                    <span className="font-mono text-xs text-accent-green pt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border border-border-dim rounded-lg bg-surface p-5 space-y-6">
              <div>
                <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-3">{"// BILL OF MATERIALS"}</h3>
                <ul className="space-y-1.5">
                  {HARDWARE.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-text-secondary font-mono">
                      <span className="text-accent-green mt-0.5 shrink-0">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-2.5">{"// ENGINEERING & SOFTWARE STACK"}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {STACK.map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-background border border-border-dim rounded text-xs font-mono text-accent-green tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-16 border-t border-border-dim pt-16 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-accent-green mb-4">▸ NEED AN AIRFRAME LIKE THIS?</p>
          <h2 className="font-mono text-xl md:text-2xl font-bold tracking-wider mb-4">LET&apos;S BUILD YOUR NEXT DRONE</h2>
          <p className="text-text-secondary text-sm max-w-lg mx-auto mb-8">
            Custom VTOL, fixed-wing and multirotor platforms, from parametric CAD and simulation through maiden flight.
          </p>
          <Link
            href="/contact"
            className="btn-glitch inline-flex items-center gap-2 px-10 py-4 bg-accent-orange text-black font-mono text-sm tracking-widest font-bold rounded hover:bg-accent-orange/90 transition-colors"
          >
            ▶ REQUEST FOR QUOTE
          </Link>
        </div>
      </div>
    </div>
  );
}
