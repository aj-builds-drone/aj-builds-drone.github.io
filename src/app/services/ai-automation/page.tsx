import { portfolioMetadata } from "@/lib/portfolioMetadata";
import Link from "next/link";

export const metadata = portfolioMetadata(
  "UAV data and automation services",
  "Contract engineering for research flight planning, onboard perception, and sensor data pipelines.",
  "/services/ai-automation/",
  "/og-services.jpg",
);

export default function AutomationServices() {
  return (
    <div className="studio">
      <header>
        <p className="eyebrow">Contract engineering</p>
        <h1>Research flight and data systems</h1>
        <p className="lede">
          A research flight is only useful if the data answers your question. I
          work with labs on repeatable survey routes, onboard perception, and
          the path from raw sensor readings to an analysis-ready dataset.
        </p>
      </header>
      <section className="editorial-row">
        <h2>Typical scopes</h2>
        <div>
          <p>
            Flight planning and data pipeline setup for an existing aircraft
            starts at $2,500. Custom platforms with sensor integration start at
            $7,500. A platform with perception models, cloud processing, and
            ongoing support starts at $15,000.
          </p>
        </div>
      </section>
      <section id="quote" className="editorial-row">
        <h2>Scope a project</h2>
        <div>
          <p>
            Share your sensor, collection environment, and the data product you
            need. I’ll propose deliverables and a fee for your project.
          </p>
          <Link className="primary" href="/contact/">
            Discuss a project
          </Link>
        </div>
      </section>
    </div>
  );
}
