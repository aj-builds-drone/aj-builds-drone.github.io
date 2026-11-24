import mockProjects from "@/data/mock-projects.json";

export interface ProjectSpec {
  [key: string]: string;
}

export interface ProjectLinks {
  [key: string]: string;
}

export interface ProjectStill {
  label: string;
  caption: string;
  src: string;
}

export interface Project {
  id: string;
  archived?: boolean;
  title: string;
  subtitle: string;
  /** What it is, shown in the card header ("IOT//..."); UAV when absent. */
  kind?: string;
  thumbnail: string;
  /** Locally hosted project render or video thumbnail. */
  image?: string;
  status: string;
  bom: string[];
  softwareStack: string[];
  description: string;
  specs: ProjectSpec;
  links?: ProjectLinks;
  videoReview?: {
    category: string;
    focus: string;
    diagramCaption: string;
    resultTitle: string;
    evidence: string;
    stills: ProjectStill[];
  };
}

export async function getProjects(): Promise<Project[]> {
  return mockProjects as unknown as Project[];
}

function toVideoBuild(p: Project) {
  if (!p.videoReview || !p.links?.youtube) return [];
  const youtubeId = new URL(p.links.youtube).searchParams.get("v");
  if (!youtubeId) throw new Error(`Missing YouTube video ID for ${p.id}`);
  return [{
    slug: p.id,
    archived: Boolean(p.archived),
    title: p.title,
    summary: p.subtitle,
    description: p.description,
    specs: p.specs,
    bom: p.bom,
    softwareStack: p.softwareStack,
    links: p.links,
    stage: p.status.toLowerCase(),
    poster: p.image ?? p.thumbnail,
    youtubeId,
    ...p.videoReview,
  }];
}

export async function getAllVideoBuilds() {
  const projects = await getProjects();
  return projects.flatMap(toVideoBuild);
}

export async function getVideoBuilds() {
  const all = await getAllVideoBuilds();
  return all.filter((b) => !b.archived);
}

export type VideoBuild = Awaited<ReturnType<typeof getAllVideoBuilds>>[number];

export type HangarProject = {
  title: string;
  group: "Client reviews" | "VTOL & airframes" | "Hardware & avionics" | "Autonomy & perception";
  stage: string;
  text: string;
  image: string;
  imageAlt: string;
  href: string;
  tags: string[];
};

const curatedHangar: HangarProject[] = [
  {
    title: "UCLA / UAV-IQ high-tunnel drone",
    group: "Client reviews",
    stage: "Paid client design review",
    image: "/projects/portfolio/ucla.webp",
    imageAlt: "Studio CAD render of the UCLA / UAV-IQ high-tunnel biocontrol quadcopter",
    href: "/uaviq-high-tunnel/",
    text: "Evaluated two airframe architectures and motor-load asymmetry in PX4 + Gazebo to stabilize a biocontrol releaser inside GPS-denied crop tunnels.",
    tags: ["Payload Sizing", "PX4 SITL", "Gazebo Harmonic", "3D LiDAR"],
  },
  {
    title: "Blended-wing tailsitter",
    group: "VTOL & airframes",
    stage: "23-gate CAD · PX4 SITL",
    image: "/projects/portfolio/bwb-vtol.webp",
    imageAlt: "Studio CAD render of the twin-propeller blended-wing tailsitter VTOL",
    href: "/projects/bwb-vtol/",
    text: "Twin-propeller flying wing that launches vertically from its tail, transitions to wing-borne cruise, and hovers to release a 250 g payload from its center bay.",
    tags: ["Python CAD", "PX4 Patch", "Custom Aero", "LW-PLA / PETG"],
  },
  {
    title: "Tilt-rotor VTOL plane",
    group: "VTOL & airframes",
    stage: "123-gate CAD · PX4 SITL",
    image: "/projects/portfolio/vtol-plane.webp",
    imageAlt: "Studio CAD render of the 1.48 m tilt-rotor tricopter VTOL aircraft",
    href: "/projects/vtol-plane/",
    text: "A 1.48 m parametric tricopter with tilting front nacelles, verified through a 123-check automated CAD gate and full-circuit PX4 transition flights.",
    tags: ["build123d", "PX4 SITL", "Slicer CLI", "123 Checks"],
  },
  {
    title: "STM32 custom-PCB RTH quadcopter",
    group: "Hardware & avionics",
    stage: "Flown · Custom avionics",
    image: "/projects/portfolio/stm32-rth-drone.webp",
    imageAlt: "Custom STM32 flight-controller quadcopter assembled for outdoor autonomous return-to-home flight testing",
    href: "/projects/stm32-rth-drone/",
    text: "Custom KiCad flight-controller carrier board and bare-metal STM32F103 firmware integrated on an F450 airframe with autonomous GPS return-to-home.",
    tags: ["STM32F103", "KiCad PCB", "GPS RTH", "C / C++"],
  },
  {
    title: "Vayu 1:5 lift-and-cruise demonstrator",
    group: "VTOL & airframes",
    stage: "Uncrewed eVTOL · PX4 SITL",
    image: "/projects/portfolio/vayu.webp",
    imageAlt: "Studio CAD render of the 2.1 m Vayu lift-and-cruise eVTOL demonstrator",
    href: "/projects/vayu/",
    text: "A 2.1 m subscale demonstrator separating four coaxial lift pairs from pusher cruise propulsion, tested across 189 s PX4 transitions and motor-out cases.",
    tags: ["2.1 m Span", "8× Lift Rotors", "Fault Tolerance", "PX4 SITL"],
  },
  {
    title: "PX4 depth & vision target tracking",
    group: "Autonomy & perception",
    stage: "ROS 2 · Offboard SITL",
    image: "/projects/portfolio/px4-roi-tracking.webp",
    imageAlt: "ROS 2 target detection and OAK-D stereo depth tracking pipeline driving PX4 offboard control",
    href: "/projects/px4-roi-tracking/",
    text: "Closed-loop ROS 2 perception pipeline fusing YOLO visual detections with stereo depth range to drive autonomous PX4 offboard target tracking.",
    tags: ["ROS 2", "OAK-D Depth", "YOLO", "PX4 Offboard"],
  },
  {
    title: "Trinetra V4 rotor-wing",
    group: "VTOL & airframes",
    stage: "CAD · Gazebo Harmonic",
    image: "/projects/portfolio/trinetra.webp",
    imageAlt: "Studio CAD render of the spherical Trinetra V4 rotor-wing aircraft",
    href: "/projects/trinetra-v4/",
    text: "Modular spherical airframe with three quick-release wings and tilting tip pods, comparing conventional hover power against whole-body rotor-wing lift.",
    tags: ["Rotor-Wing", "Tilting Pods", "Gazebo Harmonic", "8 Sim Cases"],
  },
  {
    title: "Mach-X high-speed quadrotor",
    group: "VTOL & airframes",
    stage: "14-check CAD · Gazebo",
    image: "/projects/portfolio/mach-x.webp",
    imageAlt: "Studio CAD render of the Mach-X streamlined electric quadrotor",
    href: "/projects/mach-x/",
    text: "Streamlined nose-up quadrotor investigating airframe drag, internal avionics clearance, and attitude transitions between launch and high-speed sprint.",
    tags: ["Aero Packaging", "14 CAD Checks", "Gazebo", "FDM Nacelles"],
  },
  {
    title: "Propulsion calibration thrust stand",
    group: "Hardware & avionics",
    stage: "Bench test rig · Fabricated",
    image: "/projects/portfolio/thrust-stand.webp",
    imageAlt: "Studio CAD render of the pivoting bell-crank propulsion thrust stand",
    href: "/projects/thrust-stand/",
    text: "Pivoting bell-crank bench fixture built and revised to measure static motor-propeller thrust curves and calibrate simulation propulsion models.",
    tags: ["Static Thrust", "Bell Crank", "DFM Revision", "PETG"],
  },
  {
    title: "HoverGames sample delivery UAV",
    group: "Hardware & avionics",
    stage: "Flown · NXP competition award",
    image: "/projects/portfolio/hovergames-2.webp",
    imageAlt: "Flight-tested NXP HoverGames quadcopter prototype during field evaluation",
    href: "/projects/hovergames-2/",
    text: "NXP HoverGames Challenge 2 bonus-prize prototype pairing an FMUK66 + i.MX 8M NavQ quadcopter with ultrasonic landing sensing and cloud dispatch.",
    tags: ["NXP FMUK66", "i.MX 8M NavQ", "PX4", "Award Winner"],
  },
  {
    title: "Multi-vehicle hazard sampling ranger",
    group: "Autonomy & perception",
    stage: "UAV + Rover · Gazebo",
    image: "/projects/portfolio/hovergames-3-hazard.webp",
    imageAlt: "Gazebo simulation of an S500 quadcopter deploying a gas-sensing ground rover",
    href: "/projects/hovergames-3-hazard/",
    text: "Heterogeneous aerial-ground mission architecture transporting an NXP sensor rover via quadcopter into an industrial site for BME688 gas confirmation.",
    tags: ["UAV + Rover", "ROS", "BME688 Sensor", "Gazebo"],
  },
  {
    title: "Collide-O-Scope roadside telemetry",
    group: "Hardware & avionics",
    stage: "Field-tested · Industry sponsor",
    image: "/projects/portfolio/collide-o-scope.webp",
    imageAlt: "System architecture of the Collide-O-Scope LoRa and cellular roadside impact sensor network",
    href: "/projects/collide-o-scope/",
    text: "Led a 5-engineer hardware team for industry sponsor Atwood Fence Co., delivering a field-tested LoRa + cellular guardrail impact sensor and cloud alert stack.",
    tags: ["Team Lead (5)", "LoRa + Cellular", "Embedded C++", "Field Tested"],
  },
];

export async function getHangarProjects(): Promise<HangarProject[]> {
  return curatedHangar;
}
