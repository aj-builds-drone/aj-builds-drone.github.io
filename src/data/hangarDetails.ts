type HangarStudy = {
  slug: string;
  title: string;
  stage: string;
  summary: string;
  model: string;
  specs: Record<string, string>;
  softwareStack?: string[];
  focus: string;
  description: string;
  detail: string;
  image: string;
  caption: string;
  mediaTitle: string;
  mediaCaption: string;
  chart: { alt: string; caption: string };
  print: { title: string; caption: string; sliceCaption?: string };
  resultTitle: string;
  evidence: string;
  fieldPhoto?: { src: string; caption: string; width: number; height: number };
};

export const hangarDetails: HangarStudy[] = [
  {
    slug: "thrust-stand",
    mediaTitle: "Force-transfer linkage kinematics",
    mediaCaption:
      "CAD motion study of the swinging motor arm and bell crank transferring static thrust to the calibrated bench scale.",
    model: "thrust-stand",
    title: "Propulsion calibration thrust stand",
    stage: "Propulsion test rig · Fabricated & revised",
    summary:
      "A dedicated propulsion bench fixture built to measure static motor-propeller thrust curves and validate simulation thrust assumptions before airframe integration.",
    specs: {
      "Resolution": "0.1 g bench scale",
      "Mechanism": "Bell-crank linkage",
      "Structure": "Printed PETG + spars",
      "DFM status": "Rev B bearing bore",
    },
    softwareStack: ["Parametric CAD", "Slicer CLI", "DFM Tolerance Review", "Propulsion Testing"],
    focus: "Validating propulsion models on the bench",
    description:
      "Simulation thrust coefficients are only estimates until verified against the physical motor, ESC, and propeller combination. The motor mounts to a low-friction pivoting arm while a rigid link and bell crank redirect horizontal thrust vertically onto a calibrated bench scale. Pivot geometry, prop-wash clearance, and bearing concentricity were analyzed alongside an alternate strain-gauge load-cell architecture.",
    fieldPhoto: {
      src: "/projects/thrust-stand/first-build.webp",
      width: 1100,
      height: 648,
      caption: "First physical assembly with the pendulum arm, bell-crank linkage, and bench scale mounted for fit and calibration checks.",
    },
    detail: "Bell-crank bearing fit & DFM",
    image: "crank",
    caption:
      "The bell crank redirects horizontal propeller thrust onto the vertical measurement pad.",
    chart: {
      alt: "Slicer-estimated filament ranges from 15.0 g for the crank link to 149.8 g for the pivot head across six selected jobs.",
      caption: "Mass breakdown across the six primary printed structural parts. Reprinting the revised bell crank required ~108 g of filament.",
    },
    print: {
      title: "DFM iteration from slicer plate to physical bearing seat",
      caption: "The bell crank prints flat on the build plate. Inspection of the first physical print exposed an internal overhang defect at the upper bearing seat.",
      sliceCaption: "Horizontal toolpath section showing perimeter walls and structural infill around the bearing bore.",
    },
    resultTitle: "What hardware inspection caught",
    evidence:
      "An internal step inside the Rev A bearing bore bridged poorly during FDM printing, preventing the ball bearing from seating dead-square. Replacing the stepped bore with a clean straight-through bore eliminated the unsupported overhang in Rev B. While the digital scale resolves 0.1 g, fixture accuracy is governed by pivot friction, prop-wash tare, and dead-weight lever calibration.",
  },
  {
    slug: "vayu",
    mediaTitle: "Autonomous VTOL transition in simulation",
    mediaCaption:
      "PX4 software-in-the-loop and Gazebo simulation of vertical climb, wing-borne cruise transition, and vertical recovery.",
    model: "vayu",
    title: "Vayu 1:5 lift-and-cruise demonstrator",
    stage: "Uncrewed eVTOL · Architecture & PX4 SITL",
    summary:
      "A 2.1 m lift-and-cruise subscale demonstrator engineered to evaluate coaxial lift-station layout, transition control laws, and single-motor fault tolerance in PX4.",
    specs: {
      "Wingspan": "2.1 m (1:5 scale)",
      "Lift rotors": "4 coaxial pairs (8×)",
      "Autopilot": "PX4 SITL",
      "Fault margin": "1° tilt w/ detection",
    },
    softwareStack: ["PX4 Autopilot", "Gazebo", "Parametric CAD", "PETG + Carbon Structure"],
    focus: "Separating lift from cruise propulsion",
    description:
      "Four coaxial motor pairs provide vertical lift. A separate pusher supplies forward thrust as the wing takes over. The 2.1-metre demonstrator combines printed wing skins with carbon spars and booms. This page follows the uncrewed aircraft, the project’s Track A design.",
    detail: "Coaxial lift station",
    image: "lift-station",
    caption:
      "Two lift rotors share a station on the boom, with the wing and cruise propulsion packaged separately.",
    chart: {
      alt: "Altitude and airspeed over a 189-second PX4 simulation, with wing-borne flight shaded.",
      caption: "Altitude holds near 40 m as the airspeed rises to about 20 m/s. The shaded interval is the fixed-wing mode recorded by PX4. Both traces return toward their starting values during the vertical landing.",
    },
    print: {
      title: "Avionics shelf and boom rib",
      caption: "These PETG components share a saved print plate. The slotted shelf supports the flight electronics. The rib ties the boom into the wing structure. Both are shown in their saved print orientations.",
    },
    resultTitle: "What the scale simulation showed",
    evidence:
      "The scale aircraft completed a 189-second simulated mission, including 110 seconds in fixed-wing flight, and landed 0.1 m from the planned point. In a separate simulated motor-loss case, the aircraft tilted by 5° when the failure went undetected and 1° when PX4 detected it. A printed wing half and boom are the next hardware checks.",
  },
  {
    slug: "trinetra-v4",
    mediaTitle: "Vertical takeoff and hover",
    mediaCaption:
      "Simulation of the V4 aircraft lifting vertically with the tip pods in hover position.",
    model: "trinetra",
    title: "Trinetra V4",
    stage: "Rotor-wing concept · CAD and simulation",
    summary:
      "A spherical aircraft with three removable wings and tilting tip rotors. The same propulsion system is arranged for vertical lift and for whole-body rotor-wing operation.",
    specs: {
      "Center body": "192 mm sphere",
      "Wings": "3 quick-release",
      "Test environment": "Gazebo Harmonic",
      "Hover power delta": "278 W → 135 W",
    },
    softwareStack: ["Gazebo Harmonic", "Rotor-Wing Aero", "Modular CAD", "LW-PLA Shells"],
    focus: "Packaging a reconfigurable aircraft",
    description:
      "The central sphere holds avionics and three slide-in battery cartridges. Three wings attach around its perimeter. Each tip pod can rotate from upward thrust toward a tangential direction, a design intended to spin the wing assembly. Removable modules make battery access and wing attachment part of the flight architecture.",
    detail: "Wing attachment and service access",
    image: "wing-attachment",
    caption:
      "The V4 wing detaches at its root, leaving the central avionics enclosure in place.",
    chart: {
      alt: "Wing lift and vertical propeller force exchange roles twice during a simulated rotor-wing transition.",
      caption: "Around 16 seconds, the spinning wings take over most of the lift. Around 30 seconds, the propellers take it back. The two crossings show the handoff in both directions during the same still-air run.",
    },
    print: {
      title: "The two wing skins on the print bed",
      caption: "The saved lightweight PLA layout stands both wing skins upright. This view shows the orientation of the thin shells before they join the removable wing assembly.",
    },
    resultTitle: "What changed in rotor-wing hover",
    evidence:
      "In the still-air simulation, modeled power fell from 278 W in vertical hover to 135 W when the spinning wings carried most of the lift. Wind tests exposed a different limit. Position error rose from 0.09 m RMS in a steady 5 m/s wind to 0.82 m in the gust case. Physical tests are needed to establish how closely the tip pods and wing assembly follow the model.",
  },
  {
    slug: "mach-x",
    mediaTitle: "Hover test",
    mediaCaption:
      "Gazebo simulation of the nose-up aircraft lifting from the pad.",
    model: "mach-x",
    title: "Mach-X",
    stage: "Electric quadrotor · CAD and simulation",
    summary:
      "A compact electric quadrotor designed to study how airframe drag, propulsion demand, and internal packaging change between hover and fast forward flight.",
    specs: {
      "Configuration": "High-speed quad",
      "CAD gate": "14 clearance checks",
      "Simulation": "Gazebo SITL",
      "Test matrix": "3 flight regimes",
    },
    softwareStack: ["CAD Interference Gate", "Gazebo", "Aero Sensitivity", "Multi-Part Slicing"],
    focus: "Designing around two flight attitudes",
    description:
      "The airframe stands nose-up for launch and pitches forward for the modeled sprint. A narrow central body houses the electronics and battery, while four faired arms carry the motors. The outer shell and internal structure were reviewed together for clearance and assembly access.",
    detail: "Internal packaging",
    image: "internal-layout",
    caption:
      "A cutaway render shows how batteries, propulsion electronics, and structure share the central body.",
    chart: {
      alt: "Simulated model height rises to 4.54 m, holds briefly, then returns to its resting height.",
      caption: "This ten-second Gazebo run isolates vertical launch and landing. The trace is the height of the model origin, which sits above the ground even when the aircraft is resting.",
    },
    print: {
      title: "Eight nacelle parts on one plate",
      caption: "The saved plate groups the four motor pods and four shrouds. The Blender render preserves their orientation and spacing so the paired components can be inspected together.",
      sliceCaption: "A horizontal section from the sliced job shows where the nozzle deposits material in each of the eight parts.",
    },
    resultTitle: "From the digital review to the bench",
    evidence:
      "CAD clearance checks found no overlapping parts in the modeled assembly. Gazebo runs examined launch, forward flight and an orbit. A separate sensitivity study varied the aerodynamic assumptions to see how much the prediction moved. Propulsion bench measurements and independent airflow analysis are the next checks on those predictions.",
  },
];
