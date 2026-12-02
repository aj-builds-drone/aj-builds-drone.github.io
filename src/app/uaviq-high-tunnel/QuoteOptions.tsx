"use client";

import { useState } from "react";
import styles from "./study.module.css";

type OptionId = "A" | "B" | "C";

interface LineItem {
  title: string;
  buckets: { label: string; isBucket2?: boolean }[];
  scope: string;
  price: string;
}

interface OptionSpec {
  id: OptionId;
  badge: string;
  subBadge: string;
  name: string;
  headline: string;
  subtitle: string;
  total: string;
  budgetSummary: string;
  bucketSplit: string;
  deliveryStatus: string;
  leadTime: string;
  handoverNote: string;
  recommended?: boolean;
  lines: LineItem[];
  procurementNote: string;
  supportNote?: string;
  deliverables: string[];
  exclusions: string[];
  milestoneNote: string;
}

const OPTIONS: OptionSpec[] = [
  {
    id: "A",
    badge: "Option A · Base Build",
    subBadge: "Client Drop-Ships Hardware",
    name: "Option A",
    headline: "Core Airframe Integration & Bench-Verified Build",
    subtitle:
      "Structured to align with UCLA’s Airframe & Assembly budget while reusing the existing X500 autonomy core and adding custom 3D-printed payload integration.",
    total: "$8,900",
    budgetSummary: "Bucket 1: $8,900 · Direct sensors & LiPos",
    bucketSplit: "Bucket 1 (Airframe & Build): $8,900 · Bucket 2 (Sensors & LiPos): Direct by UCLA",
    deliveryStatus: "Bench-Verified Platform",
    leadTime: "Est. 3–4 wks from PO, deposit, frozen spec & parts",
    handoverNote: "2 hrs total handover (60-day window)",
    lines: [
      {
        title: "1. Airframe & 6S Propulsion Assembly",
        buckets: [{ label: "Bucket 1" }],
        scope:
          "Full Holybro X650 V2 frame assembly, uprated T-Motor MN4014 KV400 motors, 45 A ESCs, 16×5.4 carbon propellers, 6S PM08-CAN power distribution, XT90-S anti-spark connector, and flight-controller-switched 12 V blower supply with dedicated RC cut-off.",
        price: "$3,600",
      },
      {
        title: "2. UCLA Autonomy Core & Custom 3D-Printed Payload Integration",
        buckets: [{ label: "Bucket 1" }],
        scope:
          "Mechanical mounting and power/signal harnessing for UCLA’s shipped Pixhawk 6X, Jetson Orin NX, RealSense D455, GPS, and RC receiver; custom CAD fitment and high-temp PA-CF / ASA 3D-printed quick-release releaser mount, sensor brackets, vibration isolation & brass heat-set inserts; mechanical mounting for drop-shipped tunnel sensors (ARK Flow, upward rangefinder; LiDAR mount ready).",
        price: "$4,100",
      },
      {
        title: "3. Bench Verification & Handover Package",
        buckets: [{ label: "Bucket 1" }],
        scope:
          "Prop-off motor spin/direction and current-draw verification, 12 V blower switch and RC cut-off bench validation, weighed mass and center-of-gravity report, as-built wiring diagram, parameter backup, bench verification video, and 2 hours total remote handover support (redeem within 60 days).",
        price: "$1,200",
      },
    ],
    procurementNote:
      "Optional Bucket 1 Hardware Procurement (Airframe, Propulsion, 6S & 12 V Power; excludes LiPo batteries & sensors): approx. +$1,350 plus actual shipping and import duties/tariffs (re-confirmed at current vendor prices; 100% due upfront prior to parts order).",
    deliverables: [
      "Assembled X650-class 6S quadcopter (~2.3× T/W with 1 L releaser)",
      "Custom PA-CF / ASA 3D-printed payload & sensor mounts + 12 V blower rail",
      "Integrated UCLA Pixhawk 6X, Jetson Orin NX & D455 core",
      "As-built BOM, wiring schematic & weighed mass / CG sheet",
      "Bench verification video & 2 hrs total remote handover (60-day window)",
    ],
    exclusions: [
      "PX4 EKF2 sensor fusion, collision prevention & failsafe setup (Option C)",
      "Live flight hover testing & PID/notch tuning (Options B & C)",
      "UCLA autonomy software development & ROS 2 algorithms",
      "On-site tunnel field trials, post-delivery Part 107 ops & biocontrol organisms",
      "Flight batteries, custom hard case/packaging, shipping & sales tax",
    ],
    milestoneNote:
      "50% non-refundable deposit at PO · 30% upon bench sign-off (shipment held until cleared) · 20% invoiced upon carrier pickup (Net 15 commercial / Net 30 public university from invoice date).",
  },
  {
    id: "B",
    badge: "Option B · Recommended Value",
    subBadge: "Two-Budget Split Ready",
    name: "Option B",
    headline: "Flight-Verified & Hover-Tuned Aircraft",
    subtitle:
      "Splits cleanly across UCLA’s Airframe/Assembly budget ($8,900) and their separate Onboard Equipment & Testing budget ($7,000).",
    total: "$15,900",
    budgetSummary: "Bucket 1: $8,900 + Bucket 2: $7,000",
    bucketSplit: "Bucket 1 (Airframe & Build): $8,900 · Bucket 2 (Sensors & Flight Test): $7,000",
    deliveryStatus: "Hover-Verified & PID-Tuned",
    leadTime: "Est. 4–5 wks from PO, deposit, frozen spec & parts",
    handoverNote: "4 hrs total handover (non-cumulative; 60-day window)",
    recommended: true,
    lines: [
      {
        title: "1. Option A Complete Build & Bench Verification",
        buckets: [{ label: "Bucket 1" }],
        scope:
          "Full Holybro X650 V2 6S propulsion build, switched 12 V blower supply with RC cut-off, UCLA Pixhawk/Jetson/D455 core integration, custom high-temp PA-CF / ASA 3D-printed payload & sensor integration, full bench verification, mass/CG report, and wiring documentation.",
        price: "$8,900",
      },
      {
        title: "2. Tunnel Sensor Bring-Up, Carbon Mast & Driver Integration",
        buckets: [{ label: "Bucket 2", isBucket2: true }],
        scope:
          "Custom carbon scanning-LiDAR mast and sensor brackets, DroneCAN/serial harnessing, power/EMI verification, PX4 & Jetson sensor driver configuration, and live telemetry validation for ARK Flow optical flow/downward rangefinder, upward roof rangefinder, and LightWare SF45/B scanning LiDAR.",
        price: "$5,600",
      },
      {
        title: "3. Flight Hover Acceptance & Baseline PID Tune",
        buckets: [{ label: "Bucket 2", isBucket2: true }],
        scope:
          "Tethered safety check, unloaded and 1 L dummy-loaded hover acceptance flights (conducted on AJ Builds Drone in-house 6S shop packs), notch-filter & PID baseline tuning, manual RC override & failsafe verification, .ulg flight-log summary, hover video & 4 hours total remote handover (non-cumulative; redeem within 60 days).",
        price: "$1,400",
      },
    ],
    procurementNote:
      "Optional Non-Battery Hardware Procurement (Split by Budget): Bucket 1 (Airframe/Propulsion/Power): approx. +$1,350 · Bucket 2 (Tunnel Sensors, Spares & Accessories): approx. +$2,150 · Combined: approx. +$3,500 plus actual shipping and import duties/tariffs (excludes LiPo batteries; re-confirmed at vendor prices; 100% due upfront).",
    deliverables: [
      "Everything in Option A (assembled X650 6S platform & docs)",
      "Custom carbon LiDAR mast, sensor bring-up & PX4/Jetson drivers",
      "Unloaded & 1 L dummy-loaded hover flight verification",
      "Baseline PX4 PID & vibration/notch-filter parameter file",
      "Flight-test .ulg log summary, flight video & 4 hrs total handover (60-day window)",
    ],
    exclusions: [
      "Full GPS-denied EKF2 sensor fusion & obstacle collision prevention (Option C)",
      "Jetson Orin NX XRCE-DDS bridge & Gazebo SITL digital twin (Option C)",
      "UCLA autonomy software development & ROS 2 perception models",
      "On-site UCLA high-tunnel trials, post-delivery Part 107 ops & biocontrol organisms",
      "Flight batteries, custom hard case/packaging, shipping & sales tax",
    ],
    milestoneNote:
      "50% non-refundable deposit at PO · 30% upon hover sign-off (shipment held until cleared) · 20% invoiced upon carrier pickup (Net 15 commercial / Net 30 public university from invoice date).",
  },
  {
    id: "C",
    badge: "Option C · Complete Autonomy-Ready",
    subBadge: "Flight Stack + Gazebo Digital Twin",
    name: "Option C",
    headline: "Turnkey Flight-Stack & Simulation Package",
    subtitle:
      "Combines the flight-verified X650 aircraft with a configured GPS-denied PX4/Jetson stack and reproducible Gazebo SITL simulation workspace.",
    total: "$25,900",
    budgetSummary: "Bucket 1: $8,900 + Bucket 2: $17,000",
    bucketSplit: "Bucket 1 (Airframe & Build): $8,900 · Bucket 2 (Sensors, Stack & Sim): $17,000",
    deliveryStatus: "Autonomy-Ready + Digital Twin",
    leadTime: "Est. 6–8 wks from PO, deposit, frozen spec & parts",
    handoverNote: "6 hrs total handover (non-cumulative; 60-day window)",
    lines: [
      {
        title: "1. Options A + B Complete Flight-Verified Aircraft",
        buckets: [
          { label: "Bucket 1: $8,900" },
          { label: "Bucket 2: $7,000", isBucket2: true },
        ],
        scope:
          "Complete X650 6S build, UCLA autonomy core & tunnel sensor/driver integration, custom high-temp PA-CF / ASA 3D-printed payload & sensor integration, carbon scanning-LiDAR mast, unloaded & 1 L dummy-loaded hover acceptance, baseline PID/notch tune, and as-built documentation.",
        price: "$15,900",
      },
      {
        title: "2. GPS-Denied PX4 Flight-Stack & Jetson Integration",
        buckets: [{ label: "Bucket 2", isBucket2: true }],
        scope:
          "Full PX4 EKF2 multi-sensor fusion (ARK Flow + rangefinders + vision pose input), SF45/B obstacle collision prevention, local-origin geofence, Jetson-loss & RC pilot-override failsafes, and Jetson Orin NX XRCE-DDS bridge. Acceptance: XRCE-DDS & visual-odometry ingestion verified using a standard stock or synthetic/mock pose topic (not UCLA’s custom ROS 2 code); GPS-denied EKF2 & SF45/B verified in controlled/open-air test conditions, not inside a physical high-tunnel.",
        price: "$5,500",
      },
      {
        title: "3. Gazebo Harmonic / PX4 SITL Digital Twin Handover",
        buckets: [{ label: "Bucket 2", isBucket2: true }],
        scope:
          "Documented, reproducible X650 high-tunnel simulation workspace (calibrated URDF/SDF model, mass/thrust/inertia profile, tunnel environment, and scripted test missions) ready for UCLA researchers to validate autonomy code safely before physical trials, plus 6 hours total remote handover (non-cumulative; redeem within 60 days).",
        price: "$4,500",
      },
    ],
    procurementNote:
      "Optional Non-Battery Hardware Procurement (Split by Budget): Bucket 1 (Airframe/Propulsion/Power): approx. +$1,350 · Bucket 2 (Tunnel Sensors, Spares & Accessories): approx. +$2,150 · Combined: approx. +$3,500 plus actual shipping and import duties/tariffs (excludes LiPo batteries; re-confirmed at vendor prices; 100% due upfront).",
    supportNote:
      "Optional Post-Handover Engineering Support: Remote tuning, field-trial log review, or UCLA autonomy integration pairing beyond the included 6 hours total at $185/hr (or $1,650 per 10-hour prepaid support block).",
    deliverables: [
      "Everything in Options A & B (hover-tuned X650 6S platform & sensor drivers)",
      "Configured GPS-denied PX4 EKF2 fusion, SF45/B collision prevention & failsafes",
      "Jetson Orin NX XRCE-DDS bridge verified with stock/synthetic pose topic",
      "Reproducible Gazebo Harmonic / PX4 SITL digital twin workspace & mission scripts",
      "6 hrs total remote engineering handover (non-cumulative; 60-day window)",
    ],
    exclusions: [
      "UCLA custom vision-odometry & row-following ROS 2 autonomy development",
      "Physical high-tunnel field trials (EKF2 & SF45/B verified in controlled/open-air tests)",
      "On-site travel, post-delivery FAA Part 107 operations & biocontrol organisms",
      "Flight batteries, custom hard case/packaging, shipping & sales tax",
    ],
    milestoneNote:
      "40% non-refundable deposit at PO · 30% upon hover sign-off (shipment held until cleared) · 30% invoiced upon stack/SITL handover (Net 15 commercial / Net 30 public university from invoice date).",
  },
];

export default function QuoteOptions() {
  const [selected, setSelected] = useState<OptionId>("A");
  const opt = OPTIONS.find((o) => o.id === selected) ?? OPTIONS[0];

  return (
    <div className={styles.quoteWrap}>
      {/* Interactive Option Selector Cards */}
      <div className={styles.quoteCards} role="group" aria-label="Select build quote option">
        {OPTIONS.map((item) => {
          const isActive = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelected(item.id)}
              className={`${styles.quoteCardBtn} ${isActive ? styles.quoteCardActive : ""}`}
            >
              <div className={styles.quoteCardTop}>
                <span className={styles.quoteCardBadge}>
                  {item.name}
                  {item.recommended ? " · Recommended" : ""}
                </span>
                <span className={styles.quoteCardPrice}>{item.total}</span>
              </div>
              <p className={styles.quoteCardTitle}>{item.headline}</p>
              <p className={styles.quoteCardMeta}>{item.budgetSummary}</p>
              <p className={styles.quoteCardSub}>
                {item.leadTime} · {item.handoverNote}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Option Detail View */}
      <div className={styles.quotePanel}>
        <div className={styles.quotePanelHeader}>
          <div>
            <div className={styles.quotePills}>
              <span className={styles.quotePill}>{opt.badge}</span>
              <span className={styles.quotePillMuted}>{opt.subBadge}</span>
            </div>
            <h3>{opt.headline}</h3>
            <p className={styles.quotePanelSub}>{opt.subtitle}</p>
          </div>
          <div className={styles.quotePanelAction}>
            <div className={styles.quoteTotalBlock}>
              <span className={styles.quoteTotalLabel}>{opt.name} Total</span>
              <strong className={styles.quoteTotalValue}>{opt.total}</strong>
              <span className={styles.quoteTotalNote}>Client drop-ships hardware to Austin, TX</span>
            </div>
            <a
              className={styles.pdfBtn}
              href="/docs/UAV-IQ_UCLA_X650_Quote_Options_ABC.pdf"
              download
            >
              Download 4-Page PDF Quote
            </a>
          </div>
        </div>

        {/* KPI Strip */}
        <div className={styles.quoteKpis}>
          <div className={styles.quoteKpi}>
            <span className={styles.quoteKpiLabel}>Total (Labor &amp; Integration)</span>
            <strong className={styles.quoteKpiVal}>{opt.total}</strong>
          </div>
          <div className={styles.quoteKpi}>
            <span className={styles.quoteKpiLabel}>Two-Budget PO Split</span>
            <span className={styles.quoteKpiText}>{opt.bucketSplit}</span>
          </div>
          <div className={styles.quoteKpi}>
            <span className={styles.quoteKpiLabel}>Delivery &amp; Lead Time</span>
            <strong className={styles.quoteKpiSub}>{opt.deliveryStatus}</strong>
            <span className={styles.quoteKpiNote}>{opt.leadTime}</span>
          </div>
        </div>

        {/* 1,000-ft Scope & Pricing Table */}
        <div
          className={styles.quoteTableScroll}
          tabIndex={0}
          role="region"
          aria-label={`${opt.name} scope and pricing breakdown`}
        >
          <table className={styles.quoteTable}>
            <thead>
              <tr>
                <th scope="col">Line Item</th>
                <th scope="col">Scope of Work (1,000-ft View)</th>
                <th scope="col" className={styles.quoteNum}>Price (USD)</th>
              </tr>
            </thead>
            <tbody>
              {opt.lines.map((line) => (
                <tr key={line.title}>
                  <th scope="row" className={styles.quoteItemCell}>
                    <span>{line.title}</span>
                    <div className={styles.quoteTagRow}>
                      {line.buckets.map((b) => (
                        <span
                          key={b.label}
                          className={`${styles.quoteBucket} ${b.isBucket2 ? styles.quoteBucket2 : ""}`}
                        >
                          {b.label}
                        </span>
                      ))}
                    </div>
                  </th>
                  <td>{line.scope}</td>
                  <td className={`${styles.quoteNum} ${styles.quotePriceCell}`}>{line.price}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>
                  {opt.name} Total &mdash; {opt.deliveryStatus} (Client Drop-Ships Parts)
                </th>
                <td className={`${styles.quoteNum} ${styles.quoteGrandCell}`}>{opt.total}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Optional Procurement & Support */}
        <div className={styles.quoteAddon}>
          <p>{opt.procurementNote}</p>
          {opt.supportNote && <p>{opt.supportNote}</p>}
        </div>

        {/* Included Deliverables vs Outside Scope */}
        <div className={styles.quoteTwoCol}>
          <div className={`${styles.quoteListBox} ${styles.quoteIncluded}`}>
            <h4>Included Deliverables</h4>
            <ul>
              {opt.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div className={`${styles.quoteListBox} ${styles.quoteExcluded}`}>
            <h4>Outside {opt.name} Scope</h4>
            <ul>
              {opt.exclusions.map((ex) => (
                <li key={ex}>{ex}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mandatory Logistics, Packaging & Batteries Box */}
        <div className={styles.quoteLogistics}>
          <h4>Client-Provided Shipping, Packaging &amp; Flight Batteries (Required Across All Options)</h4>
          <div className={styles.quoteLogisticsGrid}>
            <p>
              <strong>Prepaid Labels, Packaging &amp; EXW Austin, TX:</strong> Client provides prepaid,
              insured shipping labels for all inbound and outbound shipments AND pays for all outbound
              packaging/crating (supplying a protective flight case/box with foam or reimbursing actual
              reinforced shipping box/crate &amp; foam costs prior to shipment). Outbound aircraft ships
              partially disassembled (props &amp; LiDAR mast removed) under <strong>EXW Austin, TX (FOB Origin)</strong>.
            </p>
            <p>
              <strong>Flight Batteries Handled by Client:</strong> Client purchases all 6S 10,000 mAh LiPo
              flight batteries directly (tax-exempt) and assumes sole responsibility for storage, charging,
              thermal-runaway safety, and Class 9 HazMat transport. AJ Builds Drone tests exclusively on
              in-house 6S shop packs.
            </p>
          </div>
        </div>

        {/* Milestones Pointer */}
        <div className={styles.quoteMilestones}>
          <p>
            <strong>Milestones &amp; Proposal Validity:</strong> {opt.milestoneNote} Non-binding proposal
            valid 30 days from 2 December 2026; binding only upon mutually executed SOW/PO with{" "}
            <strong>AJ Builds Drone (AjayaDesign)</strong>.
          </p>
        </div>

        {/* Expandable Schedule A */}
        <details className={styles.quoteSchedule}>
          <summary>Schedule A: Legal Terms, Technical Acceptance &amp; Risk Allocation (Governs Options A, B &amp; C)</summary>
          <div className={styles.quoteScheduleBody}>
            <div className={styles.quoteClauseGrid}>
              <div className={styles.quoteClause}>
                <h4>1. Contracting Party &amp; Proposal Validity</h4>
                <p>
                  This document is a non-binding commercial proposal valid for 30 days from 2 December 2026
                  and becomes binding only upon mutual execution of a Statement of Work (SOW) or Purchase
                  Order (PO) naming the single Contracting Party (UAV-IQ or The Regents of the University
                  of California / UCLA) and <strong>AJ Builds Drone (AjayaDesign)</strong> (&ldquo;Provider&rdquo;).
                  Standard commercial terms apply; UC Regents flow-down clauses, federal grant compliance
                  certifications, or custom Certificate of Insurance (COI) endorsements require separate written pricing.
                </p>
              </div>
              <div className={styles.quoteClause}>
                <h4>2. Payment Milestones, Shipment Gating &amp; Cancellation</h4>
                <p>
                  <strong>Deposit &amp; Hardware:</strong> Non-refundable deposit due at PO/signing: 50% (Options A &amp; B)
                  or 40% (Option C). 100% of any optional hardware procurement is due upfront prior to ordering
                  (non-refundable once ordered).
                </p>
                <p>
                  <strong>Mandatory Shipment Gating:</strong> The 30% bench/hover sign-off milestone is due upon
                  delivery of the verification video/checklist (deemed accepted if Client reports no written material
                  non-conformity within 5 business days). <strong>Physical shipment will not occur until the 30%
                  pre-shipment milestone payment clears in full.</strong>
                </p>
                <p>
                  <strong>Final Balance &amp; Cancellation:</strong> Final 20% (Options A/B, invoiced upon carrier
                  pickup) or 30% (Option C, invoiced upon stack/SITL handover) due Net 15 from invoice date
                  (commercial) or Net 30 from invoice date (public university PO). Late balances accrue 1.5%/month
                  (or max legal rate); Provider may suspend work or hold shipment while overdue. If Client cancels
                  for convenience, Client <strong>forfeits the non-refundable deposit, or pays work-to-date ($185/hr)
                  plus non-cancellable hardware/material commitments, whichever is greater</strong>.
                </p>
              </div>
              <div className={styles.quoteClause}>
                <h4>3. Scope Freeze, Client Hardware, Credentials &amp; Dormancy</h4>
                <p>
                  Fixed pricing covers one (1) frozen releaser interface specification (CAD/dimensions, dry/wet mass,
                  mounting pattern, 12 V peak inrush &amp; duty cycle) and one (1) fit-check revision; later changes
                  require a written Change Order ($185/hr + materials).
                </p>
                <p>
                  Client must provide <strong>Jetson OS/SSH credentials, current JetPack/PX4 versions, and interface
                  pinouts</strong> with shipped hardware. Reused X500 electronics/OS are integrated <em>as-is</em>;
                  diagnosing faulty or undocumented legacy hardware/software is billed T&amp;M ($185/hr). Estimated lead
                  times begin upon receipt of PO, deposit, frozen releaser spec, and all Client-supplied hardware/credentials.{" "}
                  <strong>If Client parts, specs, or shipping labels are delayed &gt;60 days, delivery dates reset and
                  pricing is subject to re-confirmation.</strong>
                </p>
              </div>
              <div className={styles.quoteClause}>
                <h4>4. Shipping, Packaging &amp; Flight Batteries</h4>
                <p>
                  Client provides prepaid, insured shipping labels for all inbound and outbound shipments AND{" "}
                  <strong>pays for all outbound packaging/crating</strong> (either supplying a protective flight case/box
                  with foam, or reimbursing actual reinforced shipping box/crate and foam packaging costs prior to
                  shipment). Outbound aircraft ships partially disassembled (propellers &amp; carbon LiDAR mast removed)
                  under <strong>EXW Austin, TX (FOB Origin)</strong>; risk of loss passes to Client upon carrier pickup.
                  Client purchases, stores, charges, and ships all 6S 10,000 mAh LiPo flight batteries directly
                  (tax-exempt) and assumes sole Class 9 HazMat and thermal-runaway liability. Provider tests exclusively
                  on in-house 6S shop packs.
                </p>
              </div>
              <div className={styles.quoteClause}>
                <h4>5. Technical Acceptance Criteria &amp; Handover Support</h4>
                <p>
                  <strong>Option A:</strong> Bench video verifying prop-off motor spin/direction, 12 V blower switch &amp;
                  RC cut-off, weighed mass/CG report, and wiring diagram. <strong>Option B:</strong> Option A + live bench
                  telemetry for ARK Flow, rangefinders &amp; SF45/B + unloaded and 1 L dummy-loaded hover video &amp; .ulg
                  log summary. <strong>Option C:</strong> Option B + XRCE-DDS and visual-odometry ingestion verified using a
                  standard stock or synthetic/mock pose topic (not UCLA&rsquo;s custom ROS 2 autonomy code); GPS-denied
                  EKF2 and SF45/B obstacle avoidance verified in controlled/open-air test conditions (not inside a physical
                  high-tunnel); reproducible Gazebo Harmonic / PX4 SITL workspace handover.
                </p>
                <p>
                  <strong>Handover Support:</strong> Includes 2 hrs total (Option A), 4 hrs total (Option B), or 6 hrs
                  total (Option C)&mdash;<strong>non-cumulative</strong>, must be <strong>redeemed within 60 days of
                  delivery</strong>. Additional support: $185/hr (or $1,650 / 10-hr block).
                </p>
              </div>
              <div className={styles.quoteClause}>
                <h4>6. Experimental Prototype, FAA Part 107 &amp; Compliance</h4>
                <p>
                  The aircraft, PA-CF/ASA 3D-printed parts, flight stack, and Gazebo SITL twin are <strong>experimental
                  R&amp;D prototypes</strong>, not FAA type-certificated aircraft. Sizing and SITL outputs are analytical
                  models, not field guarantees. On Options B and C, Provider acts as FAA Part 107 Remote PIC solely during
                  Provider&rsquo;s Austin hover acceptance flights. <strong>For all post-delivery operations across all
                  options, Client is solely responsible</strong> for pre-flight structural inspections (including
                  3D-printed parts), FAA Part 107/Remote ID/airspace rules, USDA/CDFA/biocontrol permits, and verifying
                  NDAA/federal grant component eligibility (BOM contains foreign-origin parts).
                </p>
              </div>
              <div className={styles.quoteClause}>
                <h4>7. Limited Workmanship Remedy &amp; Intellectual Property</h4>
                <p>
                  <strong>30-Day Limited Bench-Workmanship Remedy:</strong> Strictly limited to re-work of defects in
                  Provider&rsquo;s mechanical assembly or wiring for 30 days from delivery; void upon crash, hard landing,
                  thermal overload, unauthorized modification, or firmware/parameter edits. OEM parts and open-source
                  software (PX4, ROS 2, Gazebo, JetPack) carry no Provider warranty.
                </p>
                <p>
                  <strong>Intellectual Property:</strong> AJ Builds Drone (AjayaDesign) retains all background IP,
                  general CAD/3D-mount designs, and PX4/Gazebo templates. Upon full payment, Client receives a
                  non-exclusive, non-transferable license for internal research and operations. Client retains 100%
                  ownership of UCLA&rsquo;s autonomy code and UAV-IQ&rsquo;s releaser IP.
                </p>
              </div>
              <div className={styles.quoteClause}>
                <h4>8. Governing Law &amp; Exclusive Venue</h4>
                <p>
                  This Quote and any resulting SOW/PO are governed by the laws of the <strong>State of Texas</strong>{" "}
                  (excluding conflict-of-law rules), with exclusive venue in the state or federal courts located in{" "}
                  <strong>Travis County, Texas</strong>.
                </p>
              </div>
            </div>

            <div className={styles.quoteConspicuous}>
              <h4>Important Legal Notices &mdash; Express Negligence, Warranty Disclaimer, Liability Cap &amp; Indemnity</h4>
              <p>
                <strong>EXPRESS NEGLIGENCE &amp; PROTOTYPE HARDWARE RISK (TEXAS LAW):</strong> CLIENT RETAINS TITLE TO AND
                ASSUMES SOLE RISK OF LOSS OR DAMAGE TO ALL CLIENT-SUPPLIED AND REUSED HARDWARE (INCLUDING PIXHAWK,
                JETSON, CAMERAS, LIDAR, AND RELEASER) IN TRANSIT, ON THE BENCH, AND DURING FIRST-ARTICLE HOVER ACCEPTANCE
                TESTING (OPTIONS B &amp; C), EVEN IF CAUSED IN WHOLE OR IN PART BY PROVIDER&rsquo;S ORDINARY NEGLIGENCE
                (EXCLUDING PROVIDER&rsquo;S GROSS NEGLIGENCE OR WILLFUL MISCONDUCT).
              </p>
              <p>
                <strong>DISCLAIMER OF WARRANTIES:</strong> EXCEPT FOR THE 30-DAY WORKMANSHIP REMEDY IN CLAUSE 7, ALL
                HARDWARE, 3D-PRINTED PARTS, SOFTWARE, SIMULATIONS, AND SERVICES ARE PROVIDED &ldquo;AS IS&rdquo; AND
                &ldquo;WITH ALL FAULTS,&rdquo; WITHOUT EXPRESS OR IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
                PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
              </p>
              <p>
                <strong>LIMITATION OF LIABILITY:</strong> PROVIDER&rsquo;S TOTAL AGGREGATE LIABILITY UNDER THIS QUOTE OR
                ANY RESULTING SOW/PO SHALL NOT EXCEED FEES ACTUALLY PAID TO PROVIDER UNDER THE APPLICABLE PO. PROVIDER
                SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES, INCLUDING LOST
                PROFITS, LOST GRANT FUNDING, CROP LOSS, PROPERTY DAMAGE, OR PERSONAL INJURY.
              </p>
              <p>
                <strong>POST-DELIVERY INDEMNITY:</strong> TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, CLIENT ASSUMES
                SOLE OPERATIONAL RISK UPON DELIVERY AND SHALL DEFEND, INDEMNIFY, AND HOLD HARMLESS AJ BUILDS DRONE
                (AJAYADESIGN) FROM CLAIMS, PERSONAL INJURY, PROPERTY OR CROP DAMAGE, OR REGULATORY FINES ARISING FROM
                POST-DELIVERY OPERATION, MODIFICATION, BATTERY HANDLING, OR REGULATORY NON-COMPLIANCE.
              </p>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}
