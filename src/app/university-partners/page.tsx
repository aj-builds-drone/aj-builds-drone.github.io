import { portfolioMetadata } from "@/lib/portfolioMetadata";
import Link from "next/link";

export const metadata = portfolioMetadata(
  "Drone engineering for research labs",
  "Paid design reviews and engineering contracts for research UAV payloads, flight systems and data collection.",
  "/university-partners/",
  "/projects/portfolio/high-tunnel.webp",
);

export default function UniversityPartners() {
  return (
    <div className="studio">
      <header>
        <p className="eyebrow">University research</p>
        <h1>Engineering support for your lab</h1>
        <p className="lede">
          I help research teams match an aircraft to a payload, plan validation
          trials, and collect repeatable data. A paid design review gives your
          team a recommendation it can use to decide what to fund or test next.
        </p>
      </header>
      <section className="editorial-row">
        <h2>High-tunnel biocontrol</h2>
        <div>
          <p>
            For UAV-IQ and the UCLA project, we reviewed how a releaser affected
            altitude control and compared two ways to carry it between crop
            rows.
          </p>
          <Link className="inline-link" href="/uaviq-high-tunnel/">
            Read the design review
          </Link>
        </div>
      </section>
      <section className="editorial-row">
        <h2>Working together</h2>
        <div>
          <p>
            Equipment specifications, proposal budgets, sensor integration, and
            lab handover can be scoped as contract deliverables. Include your
            research question and funding timeline in your inquiry.
          </p>
          <Link className="primary" href="/contact/">
            Discuss your research project
          </Link>
        </div>
      </section>
    </div>
  );
}
