import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="work-card">
      <div className="work-media">
        <span className="work-badge">{project.categoryLabel}</span>

        {project.logo ? (
          <div className="work-logo-stage">
            <Image
              src={project.logo}
              alt={`${project.client} logo`}
              width={project.logoWidth ?? 320}
              height={project.logoHeight ?? 160}
            />
          </div>
        ) : (
          <div className="work-monogram">{project.client}</div>
        )}

        <span className="work-creative-note">{project.creativeNote}</span>
      </div>

      <div className="work-header">
        <h3 className="work-client">{project.client}</h3>
        <span className="work-industry">{project.industry}</span>
      </div>

      <div className="work-details">
        <div>
          <strong>Services:</strong> {project.services.join(" · ")}
        </div>
        <div>{project.overview}</div>
      </div>
    </article>
  );
}
