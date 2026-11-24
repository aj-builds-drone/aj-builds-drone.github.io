import Link from "next/link";
import { portfolioMetadata } from "@/lib/portfolioMetadata";
import { getHangarProjects } from "@/lib/getProjects";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata = portfolioMetadata(
  "The Hangar | UAV Engineering Portfolio",
  "Client UAV design reviews, parametric VTOL airframes, PX4 + Gazebo Harmonic digital twins, custom STM32 flight controllers, and propulsion test rigs by Ajaya Dahal.",
  "/projects/",
  "/og-projects.jpg",
);

export default async function ProjectsPage() {
  const projects = await getHangarProjects();

  return (
    <div className="studio">
      <header>
        <p className="eyebrow">[HGR] Engineering portfolio &amp; case studies</p>
        <h1>The hangar</h1>
        <p className="lede">
          Paid client platform reviews, parametric VTOL airframes with interactive 360° CAD, PX4 + Gazebo Harmonic flight simulations, custom PCB avionics, and bench test hardware.
        </p>
      </header>

      <ProjectGrid cards={projects} />

      <section className="editorial-row">
        <div>
          <p className="eyebrow">[RFQ] Custom engineering</p>
          <h2>Need an airframe review or custom platform?</h2>
        </div>
        <div>
          <p>
            Bring your payload mass, mission profile, and operating constraints. I scope paid design reviews and milestone engineering contracts covering airframe packaging, PX4/ROS 2 autonomy, Gazebo SITL verification, and flight hardware.
          </p>
          <Link className="primary" href="/contact/">
            Discuss a project
          </Link>
          <Link className="inline-link" href="/services/">
            View engagement scopes
          </Link>
        </div>
      </section>
    </div>
  );
}
