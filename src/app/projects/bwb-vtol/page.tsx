import AssemblyViewer from "@/components/AssemblyViewer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeader, StatBox } from "@/components/HUDElements";

const MEDIA = "/projects/bwb-vtol";
const PAGE_URL = "https://aj-builds-drone.github.io/projects/bwb-vtol/";
const SUMMARY =
  "A 3D-printed blended-wing delivery drone with two props and nothing that tilts. It stands on its tail, climbs like a rocket, pitches over and flies as a flying wing, then hovers to drop a 250 g parcel. Designed in Python, checked by a 23-point gate and a premortem, flown through a full delivery in PX4 + Gazebo simulation, and sliced for two printers: printing next.";

export const metadata: Metadata = {
  title: "Blended-Wing Tailsitter: Takes Off Like a Rocket, Flies Like a Plane",
  description: `${SUMMARY} 900 mm span, 1.72 kg with the parcel, PX4.`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Blended-Wing Tailsitter | AJ Builds Drone",
    description: SUMMARY,
    url: PAGE_URL,
    siteName: "AJ Builds Drone",
    type: "article",
    images: [{ url: `${MEDIA}/og.jpg`, width: 1200, height: 630, alt: "The blended-wing tailsitter: a flying wing with two props ahead of its leading edge" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blended-Wing Tailsitter | AJ Builds Drone",
    description: SUMMARY,
    images: [`${MEDIA}/og.jpg`],
  },
};

const STATS = [
  { label: "Span", value: "900", unit: "mm" },
  { label: "All-up weight", value: "1.72", unit: "kg" },
  { label: "Parcel", value: "250", unit: "g" },
  { label: "Cruise (est.)", value: "17", unit: "m/s" },
  { label: "Props", value: "2", unit: "nothing tilts" },
  { label: "Gate checks", value: "23", unit: "passing" },
];

const FLIGHT = [
  ["Vertical takeoff", "Both propellers lift the aircraft from its tail"],
  ["Wing-borne cruise", "The aircraft pitches forward and the wing carries the load"],
  ["Delivery", "The aircraft returns to hover and releases the parcel from its center bay"],
];

const MOVES = [
  { name: "transition", title: "Transition to cruise", text: "Standing on its tail, it pitches over onto its belly and flies on the wing." },
  { name: "drop", title: "Hover delivery", text: "It lifts into the hover, the door swings open, and the parcel slides down the ramp to the ground." },
  { name: "burst", title: "Exploded assembly", text: "44 printed parts, the carbon tubes and the equipment inside." },
  { name: "battery", title: "Battery change", text: "The nose cap comes off and the pack slides out through the nose ring." },
];

const SIM_RESULTS = [
  { item: "Take-off", result: "Straight up to 30 m on both props, the nose within a degree of vertical" },
  { item: "Pitch-over", result: "Onto the wing in 2.5 s" },
  { item: "Cruise", result: "17 m/s at 40 m on 47 % throttle, elevons 3.4° up, nose 7° above the horizon; banks to 49°" },
  { item: "Zoom into hover", result: "From 14 m/s to a slow, nose-up hover in 2.0–2.9 s, about 17 m higher" },
  { item: "Delivery", result: "Parcel released 0.0 m from the target, 8 m up; the hover thrust fell 13.2 % (the parcel is 14.5 % of the weight)" },
  { item: "Landing", result: "Touched down at 0.4 m/s, 0.1 m from home, standing on its tail" },
];

const DESIGN_MARGINS = [
  { item: "Static margin (worst case)", value: "8.1 % (4.2 %)" },
  { item: "Thrust reserve @ 20 % SoC", value: "1.64×" },
  { item: "Hover wind (face / edge)", value: "4.7 / 13.4 m/s" },
  { item: "Elevon servo torque margin", value: "2.3×" },
  { item: "Ground tip-over angle", value: "20°" },
  { item: "Compass-to-power clearance", value: "204 mm" },
];

const GATE_CHECKS = [
  ["Printability", "Every part fits its printer bed; zero LW-PLA vase skins overhang past 32°."],
  ["Clearance & Fit", "Zero overlap across 44 printed solids, avionics, and carbon spars/booms."],
  ["Aerodynamic Balance", "Static margin stays within 4–10 % (≥ 3 % worst-case with mass tolerances)."],
  ["Propulsion Reserve", "≥ 1.6× hover thrust remaining at 20 % battery charge; motors within thermal rating."],
  ["Hover Authority", "Slipstream-immersed elevons hold attitude face-on up to 4.5 m/s wind."],
  ["Autopilot & SITL Sync", "Every generated PX4 v1.17 parameter and Gazebo link inertia passes schema checks."],
];

const PRINT_JOBS = [
  ["Kobra X · LW-PLA skins", "15 plates, one vase-mode skin each · 167 g · ~29.5 hrs"],
  ["Kobra X · LW-PLA fins", "2 plates, dual-wall vertical fins · 55 g · ~11 hrs"],
  ["Kobra S1 · PETG structure", "6 plates by subassembly · 398 g (+87 g support) · ~18.5 hrs"],
  ["G-code audit", "Supports restricted to 17 parts with zero support material inside carbon-spar bores."],
];

const NEXT_STEPS = [
  "Print the LW-PLA flow-calibration skin and one wing panel + PETG pod rib to weigh against modeled mass.",
  "Static-test one 2814 900KV motor + 11×6 prop on the 4S1P P50B pack on the thrust stand and update PX4 hover throttle.",
  "Record actual part weights into measured.json, verify CG balance, bond carbon spars, and run a 3 g static wing sandbag test.",
  "Flash PX4 v1.17 with the back-transition patch, verify elevon phasing props-off, and execute a tethered hover.",
];

const HARDWARE = [
  "Pixhawk 6C Mini running PX4 v1.17 (Duo Tailsitter + custom back-transition patch)",
  "2 × 2814 900KV motors on 11 × 6 props ahead of the leading edge",
  "2 × 40 A ESCs in nacelles + 6 V servo BEC + 4S1P Molicel P50B 21700 pack (72 Wh)",
  "2 × metal-gear elevon servos (6 kg·cm) + center-bay payload latch servo",
  "M10 GPS + compass, digital pitot airspeed sensor, ELRS link",
  "LW-PLA vase skins, PETG structural ribs/feet, carbon spars, booms & fin rods",
];

const STACK = ["Python", "manifold3d", "NumPy", "SciPy", "PX4 v1.17", "Gazebo Harmonic", "C++", "three.js"];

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

export default function BwbVtolPage() {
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
          code="BWB"
          title="BLENDED-WING TAILSITTER"
          as="h1"
          subtitle="A twin-propeller flying wing designed to carry a 250 g parcel. A full delivery mission was tested in PX4 and Gazebo."
        />

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          <div className="lg:col-span-3">
            <AssemblyViewer model="bwb-vtol" title="Blended-wing tailsitter" preview={<Animation name="turntable" alt="The blended-wing tailsitter turning on a turntable: a flying wing with two props ahead of its leading edge and fins through its wing tips" eager />} />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono tracking-wider border bg-accent-orange/10 text-accent-orange border-accent-orange/30">
                <span className="w-1 h-1 rounded-full bg-current pulse-green" />
                IN DEVELOPMENT
              </span>
              <span className="font-mono text-[11px] tracking-wider text-text-secondary">
                v1 · flown in simulation · sliced · printing next
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <StatBox key={s.label} label={s.label} value={s.value} unit={s.unit} />
              ))}
            </div>
          </div>
        </div>

        {/* How it flies */}
        <section className="mb-24">
          <SectionHeader
            code="FLY"
            title="HOW IT FLIES"
            subtitle="A tailsitter: the props lift it in the hover and pull it along in cruise. The elevons sit in their slipstream, so they steer the hover too."
          />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <ol className="lg:col-span-2 space-y-3">
              {FLIGHT.map(([name, text], i) => (
                <li key={name} className="flex gap-4 border border-border-dim rounded-lg bg-surface px-4 py-3">
                  <span className="font-mono text-xs text-accent-green pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm text-text-secondary">
                    <span className="text-foreground font-semibold">{name}:</span> {text}.
                  </span>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-3">
              <Figure caption="Standing on its tail, ready to climb; the hover drop, door open and parcel on the ground; the four feet; a nacelle with its motor; a fin and its foot; the elevons.">
                <Image
                  src={`${MEDIA}/tailsitter.webp`}
                  alt="Six renders of the tailsitter: standing on its tail, dropping the parcel in the hover, its feet, a nacelle, a fin and the elevons"
                  width={1600}
                  height={667}
                  className="block w-full h-auto"
                />
              </Figure>
            </div>
          </div>
        </section>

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
            title="A DELIVERY, IN SIMULATION"
            subtitle="PX4 v1.17 software-in-the-loop with Gazebo Harmonic, flying a model generated from the design with this airframe's own PX4 settings."
          />
          <Figure caption="Gazebo chase footage follows takeoff, transition, payload release and return to the landing point.">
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
                A custom Gazebo model captured propeller airflow over the elevons during hover. Simulated deliveries exposed a control problem as the aircraft slowed for release, which informed a revision to the PX4 back transition.
              </p>
            </div>
            <Figure caption="What PX4 logged on the delivery flight: altitude, airspeed, motors, nose angle and the elevons. The orange line is the parcel release.">
              <Image
                src={`${MEDIA}/sim_log.webp`}
                alt="PX4 flight log plots from the simulated delivery flight"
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
            <Figure caption="Structure: PETG rings, ribs and keel, carbon spars on joiners across the body, the booms in their pod ribs, and the fin rods.">
              <Image src={`${MEDIA}/xray_structure.webp`} alt="X-ray view of the airframe structure" width={1600} height={1000} className="block w-full h-auto" />
            </Figure>
            <Figure caption="Equipment: the battery in the nose with the power module and servo BEC beside it, the avionics above the parcel bay, the GPS behind it, the ESCs in the nacelles.">
              <Image src={`${MEDIA}/xray_equipment.webp`} alt="X-ray view of the battery, avionics, ESCs and servos inside the airframe" width={1600} height={1000} className="block w-full h-auto" />
            </Figure>
            <Figure caption="Cut through the bay: the parcel between the bay ribs with the door under it, the avionics above, and a main spar on either side.">
              <Image src={`${MEDIA}/cut_bay.webp`} alt="Cross-section through the parcel bay" width={1600} height={1000} className="block w-full h-auto" />
            </Figure>
          </div>
        </section>

        {/* Printing */}
        <section className="mb-24">
          <SectionHeader
            code="PRT"
            title="PRINT-READY &amp; VERIFICATION GATE"
            subtitle="Three automated slicer projects across two printers, gated by 23 geometric, aerodynamic, and G-code checks before any filament is used."
          />
          <Figure caption="The 27 PETG structural parts laid out in their saved print orientation.">
            <Image src={`${MEDIA}/print_petg.webp`} alt="The PETG parts laid out in their print orientation" width={1600} height={1000} className="block w-full h-auto" />
          </Figure>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="border border-border-dim rounded-lg bg-surface p-5">
              <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-3">{"// 23-CHECK GATE & PREMORTEM MARGINS"}</h3>
              <dl className="grid grid-cols-2 gap-2.5 mb-5">
                {DESIGN_MARGINS.map((m) => (
                  <div key={m.item} className="rounded border border-border-dim bg-background px-3 py-2.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">{m.item}</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-accent-green">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="space-y-2 text-xs text-text-secondary leading-relaxed">
                {GATE_CHECKS.map(([label, desc]) => (
                  <li key={label} className="flex items-start gap-2">
                    <span className="text-accent-green font-mono shrink-0">✓</span>
                    <span><strong className="text-foreground">{label}:</strong> {desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border-dim rounded-lg bg-surface p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-mono text-xs tracking-widest text-accent-orange mb-3">{"// SLICER PLATE BREAKDOWN"}</h3>
                <ul className="space-y-3 text-sm text-text-secondary leading-relaxed">
                  {PRINT_JOBS.map(([printer, detail]) => (
                    <li key={printer} className="border-b border-border-dim pb-2.5 last:border-0">
                      <span className="font-mono text-xs text-foreground block mb-0.5">{printer}</span>
                      <span className="text-xs">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="font-mono text-[11px] text-text-secondary mt-4 pt-3 border-t border-border-dim">
                Single source of truth: <code className="text-accent-green">params.py</code> drives vortex-lattice aero, CAD solids, mass balance, Gazebo SDF, and PX4 parameters.
              </p>
            </div>
          </div>
        </section>

        {/* Status, BOM & Next Steps */}
        <section className="mb-16">
          <SectionHeader
            code="NXT"
            title="HARDWARE STACK &amp; VALIDATION PLAN"
            subtitle="Designed, verified against a 23-point gate, flown through full delivery in PX4 SITL, and sliced. Physical bench &amp; flight validation next."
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
          <p className="font-mono text-xs tracking-[0.3em] text-accent-green mb-4">▸ HAVE A VTOL IDEA THAT NEEDS TO FLY?</p>
          <h2 className="font-mono text-xl md:text-2xl font-bold tracking-wider mb-4">LET&apos;S MAKE IT FLY</h2>
          <p className="text-text-secondary text-sm max-w-lg mx-auto mb-8">
            Custom VTOL and fixed-wing airframes, from parametric CAD and simulation through the first flight.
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
