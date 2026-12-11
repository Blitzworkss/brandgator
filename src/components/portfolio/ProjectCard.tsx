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

        <div className="work-stage-footer">
          <span>{project.industry}</span>
        </div>
      </div>

      <div className="work-header">
        <h3 className="work-client">{project.client}</h3>
        <span className="work-industry">{project.categoryLabel}</span>
      </div>

      <div className="work-details">
        <div className="work-service-tags">
          {project.services.map((service) => (
            <span key={service} className="work-service-tag">
              {service}
            </span>
          ))}
        </div>
        <p>{project.overview}</p>
      </div>
    </article>
  );
}
