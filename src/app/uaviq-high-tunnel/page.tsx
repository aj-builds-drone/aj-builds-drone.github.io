import BaselineViewer from "./BaselineViewer";
import FlightComparison from "./FlightComparison";
import QuoteOptions from "./QuoteOptions";
import Image from "next/image";
import { portfolioMetadata } from "@/lib/portfolioMetadata";
import styles from "./study.module.css";

export const metadata = portfolioMetadata(
  "High-tunnel biocontrol UAV | Client case study",
  "How payload analysis, airframe design and PX4 flight simulation informed a platform recommendation for UAV-IQ and the UCLA high-tunnel project.",
  "/uaviq-high-tunnel/",
  "/projects/portfolio/ucla.webp",
);

export default function CaseStudy() {
  return (
    <article className={`studio ${styles.study}`}>
      <header className="hero-split">
        <div>
          <p className="eyebrow">UAV-IQ / UCLA · Engineering case study</p>
          <h1>Keeping a loaded drone steady between crop rows</h1>
          <p className="lede">
            The team’s X500 could carry a biocontrol releaser, but it lost altitude
            during corrections inside the tunnel. We evaluated two airframes and
            recommended a one-litre configuration for the first physical trials.
          </p>
          <div className="flex flex-wrap gap-5 items-center">
            <a className="inline-link" href="#simulation">Watch the simulated flight</a>
            <a className="inline-link" href="#quote">View build options &amp; quote</a>
          </div>
        </div>
        <figure>
          <Image src="/projects/portfolio/high-tunnel.webp" width={1200} height={750}
            alt="Concept view of the aircraft flying between crop beds beneath the high-tunnel roof" priority />
          <figcaption>Operating environment · High-tunnel concept rendering</figcaption>
        </figure>
      </header>

      <section className="editorial-row">
        <h2>Why the X500 dipped</h2>
        <div>
          <p>To move sideways, a quadcopter tilts. Holding height through that turn takes extra thrust. With the releaser and autonomy hardware aboard, we estimated the X500 had only about 1.3 times its loaded weight in available thrust. That left little room to recover near the canopy.</p>
          <p>The team also evaluated buying an off-the-shelf indoor inspection drone (ModalAI Starling 2 Max). Our trade-off audit ruled it out for payload trials: its 500 g rated payload was less than half the 1,073 g 1-litre releaser before mounting hardware, its 43 Wh pack could not sustain the 60 W dispenser blower alongside flight loads, and its Qualcomm QRB5165 compute stack would have forced UCLA to port existing Jetson Orin NX autonomy models.</p>
        </div>
      </section>

      <section className="editorial-row">
        <div>
          <p className="eyebrow">System architecture</p>
          <h2>Reuse, replace &amp; add</h2>
        </div>
        <div className="space-y-4">
          <p>Rather than discarding UCLA’s autonomy stack, the recommended baseline preserved their flight controller and companion computer while upgrading propulsion margin and tunnel-specific sensing:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded border border-border-dim bg-surface p-4">
              <span className="font-mono text-xs uppercase tracking-wider text-accent-green block mb-2">Reuse (UCLA Core)</span>
              <ul className="space-y-1.5 text-xs text-text-secondary leading-relaxed">
                <li>▸ Pixhawk 6X + Jetson Orin NX baseboard</li>
                <li>▸ Intel RealSense D455 depth camera</li>
                <li>▸ 12 A UBEC, telemetry radio &amp; RC link</li>
              </ul>
            </div>
            <div className="rounded border border-border-dim bg-surface p-4">
              <span className="font-mono text-xs uppercase tracking-wider text-accent-orange block mb-2">Replace (Propulsion)</span>
              <ul className="space-y-1.5 text-xs text-text-secondary leading-relaxed">
                <li>▸ X650-class frame + T-Motor MN4014 KV400</li>
                <li>▸ 45 A ESCs + 16×5.4 carbon props on 6S 10 Ah</li>
                <li>▸ ARK Flow optical flow + canopy rangefinder</li>
              </ul>
            </div>
            <div className="rounded border border-border-dim bg-surface p-4">
              <span className="font-mono text-xs uppercase tracking-wider text-foreground block mb-2">Add (Tunnel Safety)</span>
              <ul className="space-y-1.5 text-xs text-text-secondary leading-relaxed">
                <li>▸ LightWare SF45/B scanning LiDAR</li>
                <li>▸ Upward roof/truss clearance rangefinder</li>
                <li>▸ FC-switched 12 V blower supply + fiducial pad</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="options">
        <p className="eyebrow">Airframe review</p>
        <h2 id="options">Two ways to carry the same releaser</h2>
        <p className="lede">Both concepts retained UCLA’s onboard computer and navigation software. The decision was how much new hardware to introduce before the team could run a useful payload trial.</p>
        <div className={styles.options}>
          <div className={styles.option}>
            <BaselineViewer />
            <div><span className="build-stage">Option A · Recommended first trial</span>
              <h3>Commercial frame, underslung releaser</h3>
              <p>An X650-class frame gave the one-litre aircraft an estimated thrust-to-weight ratio of 2.3. We prescribed downward ranging for canopy height, scanning lidar for clearance, and a marked pad for repeatable landings.</p>
              <p>A two-litre payload reduced the estimated margin. At four litres, our review called for a larger aircraft.</p>
            </div>
          </div>
          <div id="option-b" className={styles.option}>
            <Image src="/projects/portfolio/side-pod.webp" width={1100} height={800}
              alt="CAD view of the custom frame with the cylindrical releaser carried beside the fuselage" />
            <div><span className="build-stage">Option B · Custom-frame study</span>
              <h3>Side pods on a purpose-built frame</h3>
              <p>Moving the releaser beside the aircraft gave the team more flexibility over payload access and placement. It also introduced a lateral load that changed as material was dispensed.</p>
              <p>We compared layouts in CAD, then tested whether their differences showed up in individual motor demand, row tracking, and clearance at the tunnel doors.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="simulation" className={styles.section} aria-labelledby="flight-heading">
        <p className="eyebrow">Gazebo Harmonic / PX4 · Software-in-the-loop</p>
        <h2 id="flight-heading">Flying the side-pod design through two tunnels</h2>
        <p className="lede">We ran PX4 autopilot firmware against a simulated aircraft and tunnel environment. The mission followed crop rows, triggered six modeled releases, crossed a windy outdoor gap, and landed. Simulated odometry stood in for UCLA’s vision system, so field localization remained an open test.</p>
        <FlightComparison />
      </section>

      <section className="editorial-row">
        <div><p className="eyebrow">Simulation finding</p><h2>Level hover hid uneven motor loading</h2></div>
        <div>
          <p>Two one-litre layouts had the same modeled takeoff mass. Both held a nearly level hover. In the initial layout, however, the hardest-working motor averaged almost 15 percentage points more throttle than the least-loaded motor. That difference fell below two points in the balanced layout.</p>
          <figure className={styles.chart}>
            <figcaption>Spread between highest and lowest mean motor command in simulated hover</figcaption>
            <div><span>Initial layout</span><b>14.8 pp</b><i style={{width:"98.67%"}} /></div>
            <div><span>Balanced layout</span><b>1.6 pp</b><i style={{width:"10.67%"}} /></div>
          </figure>
          <p>Watching attitude alone would have missed the cost of carrying the pod off-centre. The motor logs showed which layout left more room for a correction.</p>
        </div>
      </section>

      <section id="quote" className={styles.section} aria-labelledby="quote-heading">
        <p className="eyebrow">Build proposal · Reference X650-HT-2026-ABC · 2 December 2026</p>
        <h2 id="quote-heading">X650 build options &amp; quote</h2>
        <p className="lede">
          Three modular build packages structured for UCLA&rsquo;s two-budget split, where UCLA drop-ships
          hardware directly (tax-exempt), provides prepaid shipping labels and outbound packaging, and
          purchases/handles its own 6S flight batteries.
        </p>
        <QuoteOptions />
      </section>

    </article>
  );
}
