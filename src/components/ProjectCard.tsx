import Image from "next/image";
import Link from "next/link";
import type { HangarProject } from "@/lib/getProjects";

export default function ProjectCard({
  project,
  heading: Heading,
}: {
  project: HangarProject;
  heading: "h2" | "h3";
}) {
  const { title, stage, group, image, imageAlt, text, href, tags } = project;
  return (
    <article className="build-card">
      <div className="build-media">
        <Image
          src={image}
          width={1000}
          height={625}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          alt={imageAlt}
        />
      </div>
      <div className="build-caption">
        <div className="build-meta">
          <span className="build-stage">{stage}</span>
          <span className="build-group">{group}</span>
        </div>
        <Heading>
          {href ? <Link href={href} className="build-link">{title}</Link> : title}
        </Heading>
        <p>{text}</p>
        {tags && tags.length > 0 && (
          <div className="build-tags" aria-label="Technologies used">
            {tags.map((tag) => (
              <span key={tag} className="build-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
