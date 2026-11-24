import { portfolioMetadata } from "@/lib/portfolioMetadata";
import Link from "next/link";

export const metadata = portfolioMetadata(
  "Drone engineering case studies",
  "Read the UAV-IQ and UCLA high-tunnel aircraft design review.",
  "/case-studies/",
  "/projects/portfolio/high-tunnel.webp",
);

export default function CaseStudiesPage() {
  return (
    <div className="studio">
      <h1>Case studies</h1>
      <section className="editorial-row">
        <p className="eyebrow">UAV-IQ / UCLA</p>
        <div>
          <h2>High-tunnel biocontrol aircraft</h2>
          <p>
            How payload margin and aisle clearance shaped a research team’s
            airframe decision.
          </p>
          <Link className="inline-link" href="/uaviq-high-tunnel/">
            Read the case study
          </Link>
        </div>
      </section>
    </div>
  );
}
