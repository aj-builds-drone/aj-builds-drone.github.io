import { portfolioMetadata } from "@/lib/portfolioMetadata";
import Link from "next/link";

export const metadata = portfolioMetadata(
  "Drone Engineering Services & Consulting",
  "Paid UAV design reviews and scoped engineering contracts for custom airframe integration, PX4/ArduPilot flight control, ROS 2 perception, Gazebo simulation, and custom PCB/FPGA avionics.",
  "/services/",
  "/og-services.jpg",
);

const pillars = [
  {
    code: "SVC-01",
    title: "Paid Platform & Payload Design Review",
    typical: "Fixed-scope technical audit · 1–2 weeks",
    summary:
      "For research labs and engineering teams selecting an airframe, adding a heavy sensor/releaser payload, or diagnosing instability in an existing prototype before spending months on hardware changes.",
    deliverables: [
      "Propulsion thrust-to-weight, hover-margin, and motor-asymmetry analysis",
      "Center-of-gravity, payload mounting, and sensor field-of-view packaging audit",
      "Written engineering trade-off report with Option A / Option B recommendations",
      "Prioritized bench, tethered-hover, and field validation test plan",
    ],
    proofHref: "/uaviq-high-tunnel/",
    proofLabel: "See the UCLA / UAV-IQ design review →",
  },
  {
    code: "SVC-02",
    title: "Custom Airframe, VTOL & Hardware Integration",
    typical: "Milestone engineering contract",
    summary:
      "End-to-end mechanical and propulsion integration for multirotor, fixed-wing, and VTOL platforms—from parametric Python CAD and automated print/clearance gates through bench thrust testing and maiden flight.",
    deliverables: [
      "Parametric CAD assemblies (build123d / manifold3d) & 3D-printable LW-PLA / PETG + carbon structures",
      "Automated mass-balance, interference, and slicer verification gates",
      "Flight controller integration (Pixhawk / PX4 / ArduPilot), ESC/servo harnessing & EMI mitigation",
      "Static thrust bench characterization and flight-test readiness sign-off",
    ],
    proofHref: "/projects/vtol-plane/",
    proofLabel: "Inspect the 123-gate Tilt-Rotor VTOL →",
  },
  {
    code: "SVC-03",
    title: "Autonomy, Perception & Gazebo Digital Twins",
    typical: "Milestone engineering contract",
    summary:
      "Software-in-the-loop simulation environments and onboard perception pipelines that let your team validate transitions, GPS-denied navigation, and payload releases safely before risking hardware.",
    deliverables: [
      "Custom Gazebo Harmonic worlds and physics-accurate vehicle SDF/URDF models",
      "PX4 SITL / HITL configuration, custom transition logic, and automated `.ulg` flight-log analysis",
      "ROS 2 offboard control nodes, OAK-D / RealSense stereo depth, and 2D/3D LiDAR integration",
      "Reproducible simulation test harness handed over to your engineering team",
    ],
    proofHref: "/projects/bwb-vtol/",
    proofLabel: "See the BWB Tailsitter SITL mission →",
  },
  {
    code: "SVC-04",
    title: "Custom Avionics, STM32 PCBs & FPGA Systems",
    typical: "Scoped hardware / firmware contract",
    summary:
      "When off-the-shelf flight controllers or companion boards fall short: custom carrier PCBs, bare-metal/RTOS microcontroller firmware, SystemVerilog RTL, and embedded Linux integration.",
    deliverables: [
      "Custom KiCad schematics, multi-layer PCB layout, and BOM sourcing for STM32 & sensor carriers",
      "SystemVerilog RTL design, high-speed serial interfaces, and Zynq UltraScale+ SoC integration",
      "Embedded Linux device trees, kernel drivers, and deterministic sensor timestamping",
      "Bench bring-up, hardware-software co-debug, and handover documentation",
    ],
    proofHref: "/projects/stm32-rth-drone/",
    proofLabel: "See the custom STM32 PCB quadcopter →",
  },
];

export default function Services() {
  return (
    <div className="studio">
      <header>
        <p className="eyebrow">[SVC] Consulting &amp; contract engineering</p>
        <h1>UAV engineering services</h1>
        <p className="lede">
          Bring the technical decision your team needs to make, the payload you need to fly, and the operating environment. Every engagement is scoped around concrete deliverables, verification gates, and clear handover artifacts.
        </p>
      </header>

      {pillars.map((p) => (
        <section key={p.code} className="editorial-row">
          <div>
            <p className="eyebrow">[{p.code}]</p>
            <h2>{p.title}</h2>
            <p className="font-mono text-xs text-accent-green mt-3">{p.typical}</p>
          </div>
          <div>
            <p>{p.summary}</p>
            <ul className="mt-5 space-y-2">
              {p.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="font-mono text-xs text-accent-orange mt-1 shrink-0">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link className="inline-link" href={p.proofHref}>
              {p.proofLabel}
            </Link>
          </div>
        </section>
      ))}

      <section className="editorial-row">
        <div>
          <p className="eyebrow">[PRC] Engagement workflow</p>
          <h2>How we work together</h2>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { step: "01 // BRIEF", title: "Technical Intake", desc: "Share your payload mass/power, environment, existing hardware, and target timeline." },
              { step: "02 // SCOPE", title: "Written Proposal", desc: "Receive a fixed-fee design review quote or milestone engineering SOW with acceptance criteria." },
              { step: "03 // DELIVER", title: "Verified Handover", desc: "Receive CAD, code, simulation logs, BOMs, and test protocols your team owns and can build upon." },
            ].map((s) => (
              <div key={s.step} className="rounded border border-border-dim bg-surface p-4">
                <span className="font-mono text-[11px] tracking-widest text-accent-orange">{s.step}</span>
                <h3 className="font-mono text-sm font-bold text-foreground mt-1.5 mb-1.5">{s.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p>
            Focused platform reviews and flight-data pipeline setups typically begin at $2,500; custom airframe, simulation, and hardware integration contracts are priced by milestone based on complexity.
          </p>
          <div>
            <Link className="primary" href="/contact/">
              Discuss a project
            </Link>
            <Link className="inline-link" href="/capabilities-deck/">
              Printable capabilities brief
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
