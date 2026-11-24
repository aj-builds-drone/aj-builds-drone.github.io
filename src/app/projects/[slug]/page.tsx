import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import RecordedBuildViewer from "@/components/RecordedBuildViewer";
import { getAllVideoBuilds } from "@/lib/getProjects";
import AssemblyViewer from "@/components/AssemblyViewer";
import { hangarDetails } from "@/data/hangarDetails";
import { portfolioMetadata } from "@/lib/portfolioMetadata";

type Props = { params: Promise<{ slug: string }> };

async function projectFor(slug: string) {
  return hangarDetails.find((project) => project.slug === slug)
    ?? (await getAllVideoBuilds()).find((project) => project.slug === slug)
    ?? notFound();
}

export async function generateStaticParams() {
  return [...hangarDetails, ...await getAllVideoBuilds()].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = await projectFor((await params).slug);
  const meta = portfolioMetadata(
    p.title,
    p.summary,
    `/projects/${p.slug}/`,
    "poster" in p ? p.poster : `/projects/portfolio/${p.model}.webp`,
  );
  if ("archived" in p && p.archived) {
    return { ...meta, robots: { index: false, follow: true } };
  }
  return meta;
}

function ProjectFigure({ src, width, height, alt, caption }: {
  src: string; width: number; height: number; alt: string; caption: string;
}) {
  return (
    <figure>
      <a href={src} aria-label={`Open full-size image. ${alt}`} className="block overflow-hidden rounded border border-border-dim hover:border-accent-green transition-colors">
        <Image src={src} width={width} height={height} alt={alt} className="w-full h-auto" />
      </a>
      <figcaption className="pt-3 text-sm leading-relaxed text-text-secondary">{caption}</figcaption>
    </figure>
  );
}

export default async function HangarDetail({ params }: Props) {
  const p = await projectFor((await params).slug);
  const recordedStill = "stills" in p ? p.stills.at(-1) : undefined;
  const resultPhoto = recordedStill
    ? { ...recordedStill, width: 960, height: 540 }
    : "fieldPhoto" in p ? p.fieldPhoto : undefined;

  const stack = "softwareStack" in p && p.softwareStack ? p.softwareStack : [];
  const bom = "bom" in p && p.bom ? p.bom : [];
  const extLinks = "links" in p && p.links ? p.links : undefined;

  return (
    <article className="studio">
      <Link
        href="/projects/"
        className="inline-block mb-8 font-mono text-xs tracking-widest uppercase text-text-secondary hover:text-accent-orange transition-colors"
      >
        ← THE HANGAR
      </Link>

      <header>
        <p className="eyebrow">[HGR] {p.stage}</p>
        <h1>{p.title}</h1>
        <p className="lede">{p.summary}</p>
        {stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5" aria-label="Engineering stack">
            {stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 rounded border border-border-dim bg-surface text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="grid gap-x-8 md:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] md:items-center mt-4">
        {"youtubeId" in p ? (
          <RecordedBuildViewer title={p.title} youtubeId={p.youtubeId} poster={p.poster} stills={p.stills} />
        ) : (
          <AssemblyViewer model={p.model} title={p.title} />
        )}
        <div className="space-y-4">
          <dl aria-label="Project specifications" className="grid grid-cols-2 gap-2.5">
            {Object.entries(p.specs).map(([label, value]) => (
              <div key={label} className="min-w-0 rounded border border-border-dim bg-surface px-3.5 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">{label}</dt>
                <dd className="mt-1.5 font-mono text-sm font-semibold text-accent-green">{value}</dd>
              </div>
            ))}
          </dl>

          {extLinks && (extLinks.code || extLinks.hackster || extLinks.cad || extLinks.site || extLinks.youtube) && (
            <div className="rounded border border-border-dim bg-surface p-4 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent-orange">
                External verification &amp; logs
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">
                {extLinks.code && (
                  <a href={extLinks.code} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-accent-orange">
                    Source Repository (GitHub) ↗
                  </a>
                )}
                {extLinks.hackster && (
                  <a href={extLinks.hackster} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-accent-orange">
                    Full Build Write-Up (Hackster) ↗
                  </a>
                )}
                {extLinks.cad && (
                  <a href={extLinks.cad} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-accent-orange">
                    CAD &amp; Gerber Files ↗
                  </a>
                )}
                {extLinks.site && (
                  <a href={extLinks.site} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-accent-orange">
                    Project Documentation Site ↗
                  </a>
                )}
                {extLinks.youtube && (
                  <a href={extLinks.youtube} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-accent-orange">
                    Demo Footage (YouTube) ↗
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="editorial-row">
        <div>
          <p className="eyebrow">Architecture</p>
          <h2>{p.focus}</h2>
        </div>
        <div>
          <p>{p.description}</p>
          {"diagramCaption" in p && (
            <div className="mt-6">
              <ProjectFigure
                src={`/projects/${p.slug}/system-overview.webp`}
                width={1184}
                height={768}
                alt={`Functional diagram of the ${p.title} systems`}
                caption={p.diagramCaption}
              />
            </div>
          )}
        </div>
      </section>

      {bom.length > 0 && (
        <section className="editorial-row">
          <div>
            <p className="eyebrow">Bill of materials</p>
            <h2>Hardware &amp; subsystem stack</h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {bom.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded border border-border-dim bg-surface px-4 py-3 font-mono text-xs text-foreground"
              >
                <span className="text-accent-green shrink-0 mt-0.5">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {"model" in p && (
        <>
          <section className="editorial-row">
            <div>
              <p className="eyebrow">Design detail</p>
              <h2>{p.detail}</h2>
            </div>
            <figure>
              <Image
                src={`/projects/${p.slug}/${p.image}.webp`}
                width={1000}
                height={625}
                alt={p.caption}
                className="w-full h-auto rounded border border-border-dim"
              />
              <figcaption className="pt-3 text-sm text-text-secondary">{p.caption}</figcaption>
            </figure>
          </section>
          <section className="editorial-row">
            <div>
              <p className="eyebrow">Dynamic verification</p>
              <h2>{p.mediaTitle}</h2>
            </div>
            <figure>
              <video
                width={960}
                height={540}
                controls
                playsInline
                preload="none"
                poster={`/projects/${p.slug}/review.webp`}
                aria-label={p.mediaTitle}
                className="w-full h-auto rounded border border-border-dim bg-black"
              >
                <source src={`/projects/${p.slug}/review.mp4`} type="video/mp4" />
              </video>
              <figcaption className="pt-3 text-sm text-text-secondary">{p.mediaCaption}</figcaption>
            </figure>
          </section>
        </>
      )}

      <section className="editorial-row">
        <div>
          <p className="eyebrow">Validation</p>
          <h2>{p.resultTitle}</h2>
          {resultPhoto && <p>{p.evidence}</p>}
        </div>
        {resultPhoto ? (
          <figure>
            <Image
              src={resultPhoto.src}
              width={resultPhoto.width}
              height={resultPhoto.height}
              alt={resultPhoto.caption}
              className="w-full h-auto rounded border border-border-dim"
            />
            <figcaption className="pt-3 text-sm text-text-secondary">{resultPhoto.caption}</figcaption>
          </figure>
        ) : (
          <p>{p.evidence}</p>
        )}
      </section>

      {"model" in p && (
        <>
          <section className="editorial-row">
            <div>
              <p className="eyebrow">Quantitative data</p>
              <h2>{p.slug === "thrust-stand" ? "Component mass breakdown" : "Simulation telemetry"}</h2>
            </div>
            <ProjectFigure
              src={`/projects/${p.slug}/test-results.webp`}
              width={1184}
              height={824}
              alt={p.chart.alt}
              caption={p.chart.caption}
            />
          </section>
          <section className="editorial-row">
            <div>
              <p className="eyebrow">Print preparation</p>
              <h2>{p.print.title}</h2>
            </div>
            <div className="grid gap-8">
              <ProjectFigure
                src={`/projects/${p.slug}/print-layout.webp`}
                width={960}
                height={640}
                alt={p.print.title}
                caption={p.print.caption}
              />
              {p.print.sliceCaption && (
                <ProjectFigure
                  src={`/projects/${p.slug}/slice-preview.webp`}
                  width={1184}
                  height={768}
                  alt={`Sliced cross-section of the ${p.slug === "mach-x" ? "nacelle plate" : "bell crank"}`}
                  caption={p.print.sliceCaption}
                />
              )}
              {p.slug === "thrust-stand" && (
                <ProjectFigure
                  src="/projects/thrust-stand/bearing-seat.webp"
                  width={960}
                  height={350}
                  alt="Close-up of the bearing seat on the first printed bell crank"
                  caption="Rev A print inspection exposed the internal overhang inside the bearing seat; Rev B replaced it with a clean straight-through bore."
                />
              )}
            </div>
          </section>
        </>
      )}

      <section className="editorial-row">
        <div>
          <p className="eyebrow">[RFQ] Engineering inquiries</p>
          <h2>Commission a similar study or build</h2>
        </div>
        <div>
          <p>
            Working on a custom airframe, payload integration, or autonomous PX4/ROS 2 workflow? Send your operating constraints and timeline for a scoped design review or engineering quote.
          </p>
          <Link className="primary" href="/contact/">
            Discuss an engineering project
          </Link>
          <Link className="inline-link" href="/projects/">
            Back to full hangar
          </Link>
        </div>
      </section>
    </article>
  );
}
