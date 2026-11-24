import Link from "next/link";
import { getHangarProjects } from "@/lib/getProjects";

export const metadata = {
  title: "Capabilities Brief",
  description: "Printable one-page UAV & embedded systems capabilities brief for AJ Builds Drone (Ajaya Dahal).",
  robots: "noindex",
};

export default async function CapabilitiesDeckPage() {
  const projects = (await getHangarProjects()).slice(0, 4);

  return (
    <div className="studio print:p-0">
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media print {
            nav, footer, .scanline-overlay, .no-print { display: none !important; }
            body { background: #ffffff !important; color: #111111 !important; }
            .deck-sheet { border: none !important; background: #ffffff !important; color: #111111 !important; padding: 0 !important; }
            .deck-sheet * { color: #111111 !important; border-color: #cccccc !important; background: transparent !important; }
            @page { margin: 0.5in; size: letter; }
          }
        `,
        }}
      />

      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href="/services/"
          className="font-mono text-xs tracking-widest uppercase text-text-secondary hover:text-accent-orange transition-colors"
        >
          ← ENGINEERING SERVICES
        </Link>
        <p className="font-mono text-xs text-text-secondary">
          Tip: Use browser Print (<kbd className="px-1.5 py-0.5 border border-border-bright rounded">Ctrl/Cmd + P</kbd>) to save a clean 1-page PDF for procurement or grant attachments.
        </p>
      </div>

      <div className="deck-sheet rounded-lg border border-border-dim bg-surface p-6 sm:p-10 space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border-bright pb-6">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-accent-orange mb-1">
              CAPABILITIES BRIEF // UAV &amp; EMBEDDED SYSTEMS
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">AJ Builds Drone</h1>
            <p className="text-sm text-text-secondary mt-2 max-w-xl">
              Ajaya Dahal · Principal UAV Systems Contractor &amp; Sr. FPGA Engineer (AMD/Xilinx) · M.S. ECE (Mississippi State University)
            </p>
          </div>
          <div className="font-mono text-xs text-text-secondary sm:text-right space-y-1 shrink-0">
            <div className="text-accent-green font-bold">✓ FAA PART 107 CERTIFIED</div>
            <div>Austin, TX · Worldwide Remote &amp; Field</div>
            <div>ajayadesign@gmail.com</div>
            <div>aj-builds-drone.github.io</div>
          </div>
        </header>

        {/* Core Capabilities */}
        <section>
          <h2 className="font-mono text-sm tracking-widest uppercase text-accent-orange mb-4">
            Core Contract Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Platform & Payload Design Reviews",
                desc: "Independent thrust-margin, CG/inertia, sensor placement, and risk audits for research & commercial payloads.",
              },
              {
                title: "Custom VTOL & Multirotor Engineering",
                desc: "Parametric Python CAD, 100+ check verification gates, LW-PLA/PETG + carbon airframes, and static thrust testing.",
              },
              {
                title: "PX4, ROS 2 & Gazebo Digital Twins",
                desc: "Software-in-the-loop mission validation, custom transition tuning, stereo depth/LiDAR perception, and GPS-denied ops.",
              },
              {
                title: "Custom STM32 PCBs & FPGA Avionics",
                desc: "KiCad carrier boards, bare-metal/Linux drivers, SystemVerilog RTL, and Zynq UltraScale+ hardware integration.",
              },
            ].map((s) => (
              <div key={s.title} className="border border-border-dim rounded p-4 bg-background/50">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground mb-1.5">
                  {s.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Representative Programs */}
        <section>
          <h2 className="font-mono text-sm tracking-widest uppercase text-accent-orange mb-4">
            Representative Engineering Programs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((p) => (
              <div key={p.title} className="border border-border-dim rounded p-4 bg-background/50">
                <div className="font-mono text-[10px] uppercase tracking-wider text-accent-green mb-1">
                  {p.stage}
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{p.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-2.5">{p.text}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded border border-border-dim text-text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Credentials */}
        <section className="border-t border-border-dim pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-text-secondary space-y-1">
            <strong className="font-mono uppercase tracking-wider text-foreground block">
              Credentials &amp; Track Record
            </strong>
            <span>FAA Part 107 Remote Pilot · 60+ Hrs Fixed-Wing (Soloed) · 12 Peer-Reviewed Publications · 8× AMD Engineering Awards</span>
          </div>
          <Link href="/contact/" className="no-print primary shrink-0 !m-0">
            Request Scoped Quote
          </Link>
        </section>
      </div>
    </div>
  );
}
