import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-border-dim">
        <div className="md:col-span-5 space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-accent-green rounded-full pulse-green" aria-hidden="true" />
            <strong className="font-mono text-sm tracking-widest uppercase text-foreground">
              AJ Builds Drone
            </strong>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed max-w-md">
            Ajaya Dahal · Principal UAV &amp; Embedded Systems Engineer. Paid airframe design reviews, PX4/ROS 2 integration, Gazebo digital twins, and custom avionics.
          </p>
          <p className="font-mono text-xs text-text-secondary tracking-wider pt-1">
            FAA Part 107 Certified · Austin, TX · Worldwide Remote &amp; Field Ops
          </p>
        </div>

        <div className="md:col-span-3 space-y-2">
          <p className="font-mono text-xs tracking-widest uppercase text-accent-orange">
            Navigation
          </p>
          <ul className="space-y-1.5 text-sm text-text-secondary">
            <li><Link href="/projects/">The Hangar (Portfolio)</Link></li>
            <li><Link href="/uaviq-high-tunnel/">UCLA / UAV-IQ Case Study</Link></li>
            <li><Link href="/services/">Engineering Services</Link></li>
            <li><Link href="/capabilities-deck/">Printable Capabilities Brief</Link></li>
            <li><Link href="/contact/">Project Inquiries (RFQ)</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2">
          <p className="font-mono text-xs tracking-widest uppercase text-accent-orange">
            Direct &amp; Technical Profiles
          </p>
          <ul className="space-y-1.5 text-sm text-text-secondary">
            <li>
              <a href="mailto:ajayadesign@gmail.com" className="font-mono text-xs text-foreground underline underline-offset-4">
                ajayadesign@gmail.com
              </a>
            </li>
            <li className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono text-xs">
              <a href="https://github.com/ajayadahal" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/ajaya-dahal-137b94108/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="https://scholar.google.com/citations?user=86hOknYAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Scholar ↗</a>
              <a href="https://www.hackster.io/ajayadahal" target="_blank" rel="noopener noreferrer">Hackster ↗</a>
              <a href="https://www.youtube.com/@ajayadahal6160" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
              <a href="https://ajayadahal.github.io" target="_blank" rel="noopener noreferrer">Engineering Bio ↗</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-text-secondary">
        <span>© {new Date().getFullYear()} AJ Builds Drone · Ajaya Dahal</span>
        <span className="hidden sm:inline text-[11px]">
          Press <kbd className="px-1.5 py-0.5 rounded border border-border-bright bg-surface text-foreground">`</kbd> for GCS engineering console
        </span>
      </div>
    </footer>
  );
}
