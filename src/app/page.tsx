import HeroSection from "@/components/HeroSection";
import ServiceMatrix from "@/components/ServiceMatrix";
import CredentialsSection from "@/components/CredentialsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FlightLog from "@/components/FlightLog";
import TelemetryDashboard from "@/components/Telemetry/TelemetryDashboard";
import GitHubActivity from "@/components/GitHubActivity";
import DroneBuilder from "@/components/DroneBuilder/DroneBuilder";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import VideoBackground from "@/components/VideoBackground";
import { getHangarProjects, getVideoBuilds } from "@/lib/getProjects";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";

export default async function Home() {
  const [projects, videoBuilds] = await Promise.all([getHangarProjects(), getVideoBuilds()]);
  const reel = videoBuilds.map(({ slug, title, category, youtubeId, summary, poster }) => (
    { slug, title, category, youtubeId, summary, poster }
  ));
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Featured Case Studies & Flagship Airframes (Immediately below Hero) */}
      <section id="selected-builds" className="py-24 border-t border-border-dim scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-accent-orange tracking-widest">
              [HGR]
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent-orange/50 to-transparent" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-wider">
                FEATURED ENGINEERING &amp; CASE STUDIES
              </h2>
              <p className="mt-2 text-text-secondary text-base max-w-2xl">
                A paid client payload integration study and two parametric VTOL airframes validated in PX4 + Gazebo Harmonic before fabrication.
              </p>
            </div>
            <Link
              href="/projects/"
              className="hidden sm:inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent-orange hover:text-foreground transition-colors shrink-0"
            >
              EXPLORE FULL HANGAR ({projects.length}) →
            </Link>
          </div>

          <div className="portfolio-grid featured-builds">
            {featured.map((project) => (
              <ProjectCard key={project.title} project={project} heading="h3" />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/projects/"
              className="btn-glitch inline-flex items-center gap-2 px-6 py-3 border border-accent-orange text-accent-orange font-mono text-xs tracking-widest rounded hover:bg-accent-orange/10 transition-colors"
            >
              EXPLORE FULL HANGAR ({projects.length}) →
            </Link>
          </div>
        </div>
      </section>

      {/* Contract Service Matrix */}
      <ServiceMatrix />

      {/* Principal Engineer Credentials */}
      <CredentialsSection />

      {/* Research Labs & Industrial Inspection */}
      <section className="py-24 border-t border-border-dim">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-accent-green tracking-widest">[LAB]</span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent-green/50 to-transparent" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-7">
              <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-wider mb-4">
                ACADEMIC LABS &amp; COMMERCIAL R&amp;D
              </h2>
              <p className="text-text-secondary text-base leading-relaxed">
                Most teams lose months buying an undersized airframe or debugging flight oscillations in the field. For UAV-IQ and the UCLA high-tunnel project, we diagnosed why a loaded X500 lost altitude during row corrections, modeled motor-thrust asymmetry in PX4 + Gazebo, and delivered a concrete platform specification for physical trials.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right self-end">
              <Link
                href="/uaviq-high-tunnel/"
                className="btn-glitch inline-flex items-center gap-2 px-7 py-3.5 border border-accent-green text-accent-green font-mono text-xs tracking-widest rounded hover:bg-accent-green/10 transition-colors"
              >
                READ THE UCLA / UAV-IQ CASE STUDY →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { code: "01", title: "Platform & Payload Sizing", desc: "Independent thrust-margin, mass-balance, and sensor-clearance audits before your team commits hardware budget." },
              { code: "02", title: "Grant & Proposal Engineering", desc: "Defensible equipment specs, itemized BOMs, and technical justifications for NSF, USDA, DOE, and SBIR/STTR submissions." },
              { code: "03", title: "GPS-Denied & Tunnel Ops", desc: "3D/2D LiDAR clearance, downward canopy ranging, and visual-inertial navigation for greenhouses, bridges, and industrial sites." },
              { code: "04", title: "Turnkey Prototype Handover", desc: "Parametric CAD, custom PCBs, tuned PX4/ArduPilot parameters, SITL test harness, and operator documentation." },
            ].map((item) => (
              <div key={item.title} className="osd-card rounded-lg p-6">
                <span className="font-mono text-xs text-accent-green tracking-widest">[{item.code}]</span>
                <h3 className="font-mono text-sm font-bold tracking-wider mt-3 mb-2 text-foreground">{item.title}</h3>
                <p className="text-text-secondary text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flight Log — Embedded Video Builds & SITL Demos */}
      <FlightLog videos={reel} />

      {/* GCS Flight-State & Telemetry Model */}
      <section className="relative overflow-hidden border-t border-border-dim">
        <VideoBackground mp4="/videos/search-rescue.mp4" webm="/videos/search-rescue.webm" poster="/videos/posters/search-rescue.jpg" opacity={0.05} />
        <TelemetryDashboard />
      </section>

      {/* Propulsion & Payload Sizing Estimator */}
      <section className="relative overflow-hidden border-t border-border-dim">
        <VideoBackground mp4="/videos/inspection.mp4" webm="/videos/inspection.webm" poster="/videos/posters/inspection.jpg" opacity={0.04} />
        <DroneBuilder />
      </section>

      {/* Service Area Map */}
      <ServiceAreaMap />

      {/* GitHub Engineering Activity */}
      <GitHubActivity />

      {/* Engineering Endorsements */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-24 grid-bg relative border-t border-border-dim">
        <VideoBackground mp4="/videos/night-ops.mp4" webm="/videos/night-ops.webm" poster="/videos/posters/night-ops.jpg" opacity={0.08} />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <div className="font-mono text-[11px] tracking-[0.3em] text-accent-green mb-5">
            ▸ INQUIRIES &amp; SCOPING
          </div>
          <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-wider mb-4">
            SCOPE AN ENGINEERING ENGAGEMENT
          </h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto leading-relaxed">
            Share your payload, operating environment, and schedule. You’ll receive a clear technical scope, deliverables list, and fixed or milestone fee for a design review or build contract.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact/"
              className="btn-glitch inline-flex items-center gap-2 px-10 py-4 bg-accent-orange text-black font-mono text-sm tracking-widest font-bold rounded hover:bg-accent-orange/90 transition-colors"
            >
              Discuss a project
            </Link>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 px-8 py-4 border border-border-bright text-foreground font-mono text-sm tracking-widest rounded hover:border-accent-orange hover:text-accent-orange transition-colors"
            >
              VIEW ENGAGEMENT SCOPES →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
